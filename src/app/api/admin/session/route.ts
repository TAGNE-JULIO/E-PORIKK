import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthConfigured,
  isAdminAuthenticated,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  if (!isAdminAuthConfigured()) {
    return Response.json({ message: "La connexion administrateur n'est pas configurée." }, { status: 503 });
  }
  if (!(await isAdminAuthenticated())) {
    return Response.json({ authenticated: false }, { status: 401 });
  }
  return Response.json({ authenticated: true });
}

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return Response.json({ message: "La connexion administrateur n'est pas configurée." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as { email?: unknown; password?: unknown };
    if (typeof body.email !== "string" || typeof body.password !== "string") {
      return Response.json({ message: "E-mail ou mot de passe incorrect." }, { status: 401 });
    }
    const valid = await verifyAdminCredentials(body.email, body.password);
    if (!valid) {
      return Response.json({ message: "E-mail ou mot de passe incorrect." }, { status: 401 });
    }

    await createAdminSession();
    return Response.json({ authenticated: true });
  } catch {
    return Response.json({ message: "Impossible de traiter la demande." }, { status: 400 });
  }
}

export async function DELETE() {
  await clearAdminSession();
  return Response.json({ authenticated: false });
}
