import { clearToken, readToken, saveToken } from "@/lib/storage";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api/backend";

export class ApiError extends Error {
  status: number;
  detail?: string;
  code?: string;

  constructor(status: number, message: string, detail?: string, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
    this.code = code;
  }
}

const networkErrorMessage = () =>
  "Connexion impossible. Vérifie ta connexion internet et réessaie.";

const statusMessages: Record<number, string> = {
  400: "Certaines informations sont invalides. Vérifie les champs et réessaie.",
  401: "Ta session a expiré. Reconnecte-toi pour continuer.",
  403: "Tu n'as pas la permission d'effectuer cette action.",
  404: "Introuvable. Cet élément a peut-être été déplacé ou supprimé.",
  408: "La requête a pris trop de temps. Réessaie.",
  409: "Conflit avec des données déjà enregistrées.",
  422: "Certaines informations sont invalides. Vérifie les champs et réessaie.",
  429: "Trop de tentatives. Attends un moment avant de réessayer.",
};

function toUserMessage(status: number, detail?: string): string {
  const trimmed = detail?.trim();
  if (trimmed) {
    const lower = trimmed.toLowerCase();
    if (/invalid credentials/.test(lower)) {
      return "E-mail ou mot de passe incorrect. Vérifie tes identifiants et réessaie.";
    }
    if (/invalid session|session expired|unauthorized/.test(lower)) {
      return statusMessages[401]!;
    }
    if (/already exists/.test(lower)) {
      return "Cet élément existe déjà.";
    }
    if (trimmed.length <= 160 && trimmed.includes(" ") && !/https?:|[{}[\]]/.test(trimmed)) {
      return trimmed;
    }
  }
  if (status >= 500) return "Un problème est survenu de notre côté. Réessaie dans un instant.";
  return statusMessages[status] ?? "Une erreur est survenue. Réessaie.";
}

async function refreshAccessToken(): Promise<string | null> {
  try {
    const res = await fetch(`${API_URL}/auth/refresh`, { method: "POST", credentials: "include" });
    if (!res.ok) return null;
    const data = (await res.json()) as { accessToken: string };
    saveToken(data.accessToken);
    return data.accessToken;
  } catch {
    return null;
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
  retryOn401 = true,
): Promise<T> {
  const token = readToken();
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include",
      headers: {
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(0, networkErrorMessage());
  }

  if (response.status === 401 && retryOn401) {
    const refreshed = await refreshAccessToken();
    if (refreshed) return apiFetch(path, init, false);
    clearToken();
  }

  if (!response.ok) {
    let detail: string | undefined;
    let code: string | undefined;
    try {
      const body = (await response.json()) as {
        message?: string | string[] | { message?: string; code?: string };
        code?: string;
        errors?: { message?: string }[];
      };
      code = body.code;
      const msg = body.message;
      if (Array.isArray(msg)) detail = msg.join(", ");
      else if (typeof msg === "object" && msg && "message" in msg) {
        detail = msg.message;
        code = msg.code ?? code;
      } else if (typeof msg === "string") detail = msg;
      const fromErrors = body.errors?.map((e) => e.message).filter(Boolean);
      if (fromErrors?.length) detail = [...new Set(fromErrors)].join(" ");
    } catch {
      /* ignore */
    }
    throw new ApiError(response.status, toUserMessage(response.status, detail), detail, code);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export type MembershipApplyInput = {
  firstName: string;
  lastName: string;
  birthDate: string;
  level: string;
  matricule?: string;
  email: string;
  phone: string;
  sex: "H" | "F";
  department: string;
};

export function applyForMembership(payload: MembershipApplyInput) {
  return apiFetch<{ token: string }>("/memberships/apply", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function claimMembership(token: string, password: string) {
  return apiFetch<{ accessToken: string; user: unknown; role: unknown }>("/memberships/claim", {
    method: "POST",
    body: JSON.stringify({ token, password }),
  });
}

export type MembershipPaymentInput = {
  msisdn: string;
  operateur: "MTN" | "ORANGE";
};

export function startMembershipPayment(payload: MembershipPaymentInput, idempotencyKey: string) {
  return apiFetch<{ message?: string; statut?: string }>("/memberships/pay", {
    method: "POST",
    headers: { "Idempotency-Key": idempotencyKey },
    body: JSON.stringify(payload),
  });
}

export function login(email: string, password: string) {
  return apiFetch<{ accessToken: string; user: unknown; role: unknown }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logout() {
  try {
    await fetch(`${API_URL}/auth/logout`, { method: "POST", credentials: "include" });
  } catch {
    /* ignore */
  }
  clearToken();
}

export function requestPasswordCode(email: string) {
  return apiFetch<void>("/auth/password/forgot", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export type GoodieItem = {
  id: string;
  titre: string;
  description?: string;
  prix?: number;
  eventDate?: string;
  images?: { url?: string }[];
};

export function listGoodies() {
  return apiFetch<GoodieItem[]>("/goodies");
}

/*
|--------------------------------------------------------------------------
| Espace Membre & Cotisations Mensuelles
|--------------------------------------------------------------------------
*/
export type MemberMonthStatus = {
  month: number;
  name: string;
  state: "paid" | "current" | "late" | "upcoming";
  amountFcfa: number;
  paidAt: string | null;
  reference: string | null;
};

export type MemberDashboardData = {
  member: {
    id: number;
    name: string;
    firstName?: string;
    lastName?: string;
    email: string;
    phone?: string;
    matricule: string;
    department: string;
    level: string;
    role: string;
    imageUrl?: string;
    bio?: string;
    membershipFeePaid: boolean;
    memberSince: string;
  };
  stats: {
    year: number;
    totalPaidFcfa: number;
    paidCount: number;
    totalMonths: number;
    isUpToDate: boolean;
    monthlyRateFcfa: number;
  };
  months: MemberMonthStatus[];
  digitalCard: {
    title: string;
    association: string;
    matricule: string;
    holderName: string;
    department: string;
    status: string;
    validUntil: string;
    qrValidationCode: string;
  };
  upcomingEvents: Array<{
    id: number;
    title: string;
    description: string;
    event_date: string;
    location?: string;
  }>;
};

export type PayContributionInput = {
  month: number;
  year: number;
  amountFcfa: number;
  paymentMethod: "mobile_money" | "card";
  paymentOperator: string;
  phone?: string;
};

export type MemberContributionRecord = {
  id: number;
  memberId?: number;
  month: number;
  year: number;
  amountFcfa: number;
  paymentMethod: string;
  paymentOperator: string | null;
  phone?: string | null;
  transactionReference: string;
  status: string;
  paidAt: string | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type ContributionReceipt = {
  reference: string;
  monthName: string;
  month: number;
  year: number;
  amountFcfa: number;
  paidAt: string;
  paymentMethod: string;
  operator: string;
  phone?: string;
  memberName: string;
  matricule?: string;
};

export function getMemberDashboard() {
  return apiFetch<MemberDashboardData>("/member/dashboard");
}

export function getMemberContributions() {
  return apiFetch<MemberContributionRecord[]>("/member/contributions");
}

export function payMonthlyContribution(payload: PayContributionInput) {
  return apiFetch<{
    success: boolean;
    message: string;
    receipt: ContributionReceipt;
  }>("/member/contributions/pay", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateMemberProfile(payload: Record<string, unknown>) {
  return apiFetch<{ message: string; member: Record<string, unknown> }>("/member/profile", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
