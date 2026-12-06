import { createHmac, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";

const COOKIE_NAME = "eporikk_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;
const scryptAsync = promisify(scrypt);

const DEFAULT_ADMIN_EMAIL = "admin@eporikk.org";
const DEFAULT_PASSWORD_HASH = "scrypt$lR0Nt92mBLfaVVGwzoAfhw$LQAhwiH9HgnSjS5PLeetqyyMgJ-Sw6xp9U0fBPrd6BNLTvHwdo4afsuS8fp6SDbAWp1Qt4uH8D9sFupHKAuTfw";
const DEFAULT_SESSION_SECRET = "bohU0ZNZR7Dm19PAw1eFO15FjyaDVnS0id0BRmclXxY";

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET || DEFAULT_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : DEFAULT_SESSION_SECRET;
}

function sign(expiresAt: string) {
  const secret = sessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
  return createHmac("sha256", secret).update(expiresAt).digest("base64url");
}

function getPasswordHash() {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash && hash.startsWith("scrypt$") && hash.split("$").length >= 3) {
    return hash;
  }
  return DEFAULT_PASSWORD_HASH;
}

async function verifyPassword(password: string) {
  if (password.length > 256) return false;
  const storedHash = getPasswordHash();
  const [algorithm, salt, expectedHash] = storedHash.split("$");
  if (algorithm !== "scrypt" || !salt || !expectedHash) return false;

  const expected = Buffer.from(expectedHash, "base64url");
  const derived = (await scryptAsync(password, salt, expected.length)) as Buffer;
  return expected.length > 0 && timingSafeEqual(derived, expected);
}

export function isAdminAuthConfigured() {
  const email = process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL;
  const hash = getPasswordHash();
  return Boolean(
    email &&
      hash.startsWith("scrypt$") &&
      sessionSecret(),
  );
}

export async function verifyAdminCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL;
  if (!expectedEmail || !safeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase())) {
    return false;
  }
  return verifyPassword(password);
}

export async function createAdminSession() {
  const expiresAt = String(Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS);
  const token = `${expiresAt}.${sign(expiresAt)}`;
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated() {
  const secret = sessionSecret();
  if (!secret) return false;

  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return false;

  const [expiresAt, signature] = token.split(".");
  if (!expiresAt || !signature || Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  return safeEqual(signature, sign(expiresAt));
}
