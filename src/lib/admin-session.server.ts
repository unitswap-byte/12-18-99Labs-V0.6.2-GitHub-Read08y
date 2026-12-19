import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";

const COOKIE = "labs_admin";
const SITE_COOKIE = "labs_site";
const MAX_AGE = 60 * 60 * 12;

function secret() {
  const value = (process.env.ADMIN_SESSION_SECRET || "").trim();
  if (!value) throw new Error("ADMIN_SESSION_SECRET is required");
  return value;
}

function websitePassword() {
  return (process.env.WEBSITE_ACCESS_PASSWORD || "").trim();
}

function expectedPassword() {
  return (process.env.ADMIN_EDIT_PASSWORD || "").trim();
}

export function authConfigured(role: "site" | "admin") {
  const password = role === "site" ? websitePassword() : expectedPassword();
  return Boolean(password && (process.env.ADMIN_SESSION_SECRET || "").trim());
}

const failures = new Map<string, number[]>();

export function limited(bucket: string) {
  const now = Date.now();
  const prev = (failures.get(bucket) || []).filter((time) => now - time < 10 * 60 * 1000);
  failures.set(bucket, prev);
  return prev.length >= 8;
}

export function noteFailure(bucket: string) {
  const prev = failures.get(bucket) || [];
  prev.push(Date.now());
  failures.set(bucket, prev);
}

function bytesToB64Url(bytes: Uint8Array) {
  let raw = "";
  for (const b of bytes) raw += String.fromCharCode(b);
  return btoa(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function sign(body: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return bytesToB64Url(new Uint8Array(sig));
}

function safeEqual(a: string, b: string) {
  const enc = new TextEncoder();
  const aa = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(aa.length, bb.length);
  let diff = aa.length ^ bb.length;
  for (let i = 0; i < len; i += 1) diff |= (aa[i] ?? 0) ^ (bb[i] ?? 0);
  return diff === 0;
}

export function passwordMatches(password: string) {
  const expected = expectedPassword();
  if (!expected) return false;
  return safeEqual(password.trim(), expected);
}

export function websitePasswordMatches(password: string) {
  const expected = websitePassword();
  if (!expected) return false;
  return safeEqual(password.trim(), expected);
}

export async function readAdminSession() {
  const token = getCookie(COOKIE);
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const body = `${parts[0]}.${parts[1]}`;
  const expected = await sign(body);
  return safeEqual(parts[2] || "", expected);
}

export async function writeAdminSession() {
  const exp = Date.now() + MAX_AGE * 1000;
  const body = `v1.${exp}`;
  const token = `${body}.${await sign(body)}`;
  setCookie(COOKIE, token, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: MAX_AGE,
  });
}

export function clearAdminSession() {
  deleteCookie(COOKIE, { path: "/" });
}

export async function readSiteSession() {
  const token = getCookie(SITE_COOKIE);
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "site") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const body = `${parts[0]}.${parts[1]}`;
  const expected = await sign(body);
  return safeEqual(parts[2] || "", expected);
}

export async function writeSiteSession() {
  const exp = Date.now() + MAX_AGE * 1000;
  const body = `site.${exp}`;
  const token = `${body}.${await sign(body)}`;
  setCookie(SITE_COOKIE, token, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: MAX_AGE,
  });
}

export function clearSiteSession() {
  deleteCookie(SITE_COOKIE, { path: "/" });
}
