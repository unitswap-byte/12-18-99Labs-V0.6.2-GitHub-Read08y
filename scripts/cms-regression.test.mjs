import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";

// Exercise the actual server functions and signing logic with cookie/SQL
// adapters in memory. No network, real passwords or real database required.
const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const moduleUrl = (source) => "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const tsUrl = (source) => moduleUrl(stripTypeScriptTypes(source));
const cookies = new Map();
let dbFailure = false;
let historyFailure = false;
let version = 1;
let overrides = {};
let history = [];
const sql = async (strings, ...values) => {
  if (dbFailure) throw new Error("test DB offline");
  const q = strings.join("?").replace(/\s+/g, " ").trim().toLowerCase();
  if (q.startsWith("select version")) return [{ version }];
  if (q.startsWith("update content_meta")) return [{ version: ++version }];
  if (q.includes("from content_overrides where key")) return overrides[values[0]] ? [overrides[values[0]]] : [];
  if (q.startsWith("select key, en, zh") && q.includes("from content_overrides")) {
    return Object.entries(overrides).map(([key, value]) => ({ key, ...value, updated_at: "2026-01-01T00:00:00Z" }));
  }
  if (q.startsWith("select id, batch_id")) return [...history].reverse();
  if (q.startsWith("insert into content_overrides")) {
    const [key, en, zh] = values; overrides[key] = { en, zh }; return [];
  }
  if (q.startsWith("delete from content_overrides")) { delete overrides[values[0]]; return []; }
  if (q.startsWith("insert into content_history")) {
    if (historyFailure) throw new Error("history write failed");
    const [batch_id, key, en_before, zh_before, en_after, zh_after] = values;
    history.push({ id: history.length + 1, batch_id, key, en_before, zh_before, en_after, zh_after, created_at: "2026-01-01T00:00:00Z" }); return [];
  }
  throw new Error("Unexpected query " + q);
};
sql.transaction = async (work) => {
  const snapshot = structuredClone({ overrides, history, version });
  try { return await work(sql); }
  catch (err) { ({ overrides, history, version } = snapshot); throw err; }
};
globalThis.__cmsTestCookies = cookies;
globalThis.__cmsTestSql = sql;
const cookieModule = moduleUrl(`
export const getCookie = (name) => globalThis.__cmsTestCookies.get(name);
export const setCookie = (name, value) => globalThis.__cmsTestCookies.set(name, value);
export const deleteCookie = (name) => globalThis.__cmsTestCookies.delete(name);
`);
const dbModule = moduleUrl("export const getSql = async () => globalThis.__cmsTestSql;");
const catalogModule = tsUrl(read("src/lib/content-catalog.ts"));
const authModule = tsUrl(read("src/lib/admin-session.server.ts").replace('"@tanstack/react-start/server"', JSON.stringify(cookieModule)));
const cmsModule = tsUrl(read("src/lib/cms-engine.server.ts")
  .replace('"@/lib/admin-session.server"', JSON.stringify(authModule))
  .replace('"@/lib/content-catalog"', JSON.stringify(catalogModule))
  .replace('"@/lib/db"', JSON.stringify(dbModule)));
const fnStub = moduleUrl(`
export function createServerFn() {
 let validate = x => x;
 return { validator(v) { validate = v; return this; }, handler(h) { return (args = {}) => h({data: validate(args.data)}); } };
}
`);
const api = await import(tsUrl(read("src/lib/content.functions.ts")
  .replace('"@tanstack/react-start"', JSON.stringify(fnStub))
  .replaceAll('"./admin-session.server"', JSON.stringify(authModule))
  .replaceAll('"./cms-engine.server"', JSON.stringify(cmsModule))));
const site = (action, password, studio) => api.siteAccess({ data: { action, password, studio } });
const admin = (action, data = {}) => api.adminApi({ data: { action, ...data } });

process.env.VERCEL = "1";
process.env.WEBSITE_ACCESS_PASSWORD = "test-site-pass";
process.env.ADMIN_EDIT_PASSWORD = "test-admin-pass";
process.env.ADMIN_SESSION_SECRET = "test-only-secret-not-for-production";
delete process.env.DATABASE_URL;

test("site and admin passwords are independent; unconfigured DB does not prevent site access", async () => {
  assert.equal((await site("login", "test-admin-pass")).error, "invalid");
  assert.equal((await admin("login", { password: "test-site-pass" })).error, "invalid");
  assert.equal((await site("login", "test-site-pass")).unlocked, true);
  assert.equal((await admin("session")).error, "unauthorized");
  assert.equal((await admin("login", { password: "test-admin-pass" })).error, "db_missing");
  assert.equal(cookies.has("labs_admin"), false);
  await site("logout");
  assert.equal((await site("session")).unlocked, false);
});

test("DB connection errors report failure, not wrong password or a false admin session", async () => {
  process.env.DATABASE_URL = "postgresql://test.invalid/test";
  dbFailure = true;
  assert.equal((await admin("login", { password: "test-admin-pass" })).error, "db_unavailable");
  assert.equal(cookies.has("labs_admin"), false);
  dbFailure = false;
});

test("successful admin login permits preview but not ordinary site access", async () => {
  assert.equal((await admin("login", { password: "test-admin-pass" })).authed, true);
  assert.equal((await site("session", undefined, true)).unlocked, true);
  assert.equal((await site("session")).unlocked, false);
});

test("invalid batch rejected before any writes; valid bilingual save increments version and history", async () => {
  const change = { key: "brand", en: "99 LABS test", zh: "99 LABS 测试" };
  const rejected = await admin("save", { changes: [change, {key:"notAllowed", en:"x", zh:"y"}] });
  assert.equal(rejected.error, "rejected");
  assert.deepEqual(overrides, {});
  const valid = await admin("save", { changes: [change] });
  assert.equal(valid.ok, true);
  assert.deepEqual(valid.overrides.brand, {en:change.en, zh:change.zh});
  assert.equal(valid.history[0].key, "brand");
  assert.equal(valid.version, 2);
  assert.deepEqual((await api.getPublicContent()).overrides.brand, valid.overrides.brand);
  assert.deepEqual((await admin("session")).overrides.brand, valid.overrides.brand);
});

test("failed history write rolls back the entire content update", async () => {
  historyFailure = true;
  const result = await admin("save", { changes: [{key:"brand", en:"unsaved", zh:"未保存"}] });
  assert.equal(result.error, "db_unavailable");
  assert.equal(overrides.brand.en, "99 LABS test");
  assert.equal(version, 2);
  historyFailure = false;
});

test("logout clears admin permission; unauthorized readers cannot obtain saved content or edit", async () => {
  await admin("logout");
  assert.equal(await api.getPublicContent(), null);
  assert.equal((await admin("save", {changes:[{key:"brand",en:"x",zh:"y"}]})).error, "unauthorized");
  await site("login", "test-site-pass");
  assert.equal((await api.getPublicContent()).overrides.brand.en, "99 LABS test");
  assert.equal((await admin("session")).error, "unauthorized");
  await site("logout");
});

test("misconfigured site auth reports config error; forged cookie fails validation", async () => {
  delete process.env.WEBSITE_ACCESS_PASSWORD;
  assert.equal((await site("login", "test-site-pass")).error, "config");
  cookies.set("labs_site", "site."+(Date.now()+60000)+".forged");
  assert.equal((await site("session")).unlocked, false);
  cookies.clear();
});

test("no public export controls or source archives are shipped", () => {
  const p = read("page.tsx");
  assert.doesNotMatch(p, /(?:downloadWhitepaperPdf|downloadWhitepaperHtml|downloadProjectBrief|downloadCompliancePdf|downloadIpoCsv|downloadIpoIcs|triggerDownload)\s*\(/);
  assert.doesNotMatch(p, /\bdownload\s*=/);
  for (const name of readdirSync(new URL("public", root), { recursive: true })) {
    assert.doesNotMatch(String(name), /\.(?:zip|map|tar|tgz|gz)$/i);
  }
  assert.match(read("src/components/admin-studio.tsx"), /disabled=\{loggingIn\}/);
  assert.match(read("src/components/admin-studio.tsx"), /role="alert"/);
});
