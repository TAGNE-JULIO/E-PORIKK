export const ACCESS_TOKEN_KEY = "landingpage_token";
export const MEMBERSHIP_DRAFT_KEY = "gi.draft";
export const MEMBERSHIP_CLAIM_KEY = "gi.claim";

export function readSession(key: string): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(key);
}

export function writeSession(key: string, value: string) {
  sessionStorage.setItem(key, value);
}

export function clearSession(key: string) {
  sessionStorage.removeItem(key);
}

export function readToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function saveToken(token: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}
