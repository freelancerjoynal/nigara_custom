import { createHmac, randomInt, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "ncw_admin";
const OTP_COOKIE_NAME = "ncw_admin_otp";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const OTP_TTL_MS = 1000 * 60 * 10;

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "ncw-dev-secret";
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

export function getAdminEmail() {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("hex");
}

export function createSessionToken() {
  const issuedAt = Date.now().toString();
  return `${issuedAt}.${sign(issuedAt)}`;
}

export function verifySessionToken(token?: string | null) {
  if (!token) return false;
  const [issuedAt, signature] = token.split(".");
  if (!issuedAt || !signature) return false;
  const expected = sign(issuedAt);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  const age = Date.now() - Number(issuedAt);
  return Number.isFinite(age) && age >= 0 && age <= SESSION_TTL_MS;
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE_NAME)?.value);
}

export async function setAdminSession() {
  const store = await cookies();
  store.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function verifyPassword(input: string) {
  const expected = getAdminPassword();
  if (!expected || !input) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyAdminEmail(input: string) {
  const expected = getAdminEmail();
  const value = (input || "").trim().toLowerCase();
  if (!expected || !value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createOtpCode() {
  return String(randomInt(100000, 1000000));
}

export function hashOtp(email: string, code: string) {
  return createHmac("sha256", getSecret()).update(`${email.toLowerCase()}:${code}`).digest("hex");
}

export function verifyOtpHash(email: string, code: string, hash: string) {
  const expected = hashOtp(email, code);
  const a = Buffer.from(expected);
  const b = Buffer.from(hash);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createOtpToken(otpId: string) {
  const issuedAt = Date.now().toString();
  const payload = `${otpId}.${issuedAt}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyOtpToken(token?: string | null) {
  if (!token) return null;
  const [otpId, issuedAt, signature] = token.split(".");
  if (!otpId || !issuedAt || !signature) return null;
  const payload = `${otpId}.${issuedAt}`;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const age = Date.now() - Number(issuedAt);
  if (!Number.isFinite(age) || age < 0 || age > OTP_TTL_MS) return null;
  return { otpId, issuedAt: Number(issuedAt) };
}

export async function setOtpPendingCookie(token: string) {
  const store = await cookies();
  store.set(OTP_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: OTP_TTL_MS / 1000,
  });
}

export async function getOtpPendingCookie() {
  const store = await cookies();
  return store.get(OTP_COOKIE_NAME)?.value || null;
}

export async function clearOtpPendingCookie() {
  const store = await cookies();
  store.set(OTP_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export const adminCookieName = COOKIE_NAME;
export const otpCookieName = OTP_COOKIE_NAME;
