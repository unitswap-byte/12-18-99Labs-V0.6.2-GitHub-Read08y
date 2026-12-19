import { getSql } from "@/lib/db";
import { CONTENT_DEFAULTS } from "@/lib/content-catalog";
import { authConfigured, clearAdminSession, limited, noteFailure, passwordMatches, readAdminSession, writeAdminSession } from "@/lib/admin-session.server";

type Change = { key: string; en: string; zh: string };

export type PublicContent = {
  version: number;
  overrides: Record<string, { en: string; zh: string }>;
};

export type HistoryRow = {
  id: number;
  batchId: string;
  key: string;
  enBefore: string;
  zhBefore: string;
  enAfter: string;
  zhAfter: string;
  createdAt: string;
};

export type AdminBundle = PublicContent & {
  ok: true;
  authed: true;
  updatedAt: Record<string, string>;
  history: HistoryRow[];
};

const KEY_RE = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;

function allowlist() {
  return new Set(Object.keys(CONTENT_DEFAULTS.en));
}

function cleanText(value: unknown) {
  if (typeof value !== "string") return { ok: false as const, value: "" };
  if (value.length > 4000) return { ok: false as const, value: "" };
  const trimmed = value.replace(/\u0000/g, "");
  if (/[<>]/.test(trimmed) || /javascript:/i.test(trimmed)) return { ok: false as const, value: "" };
  return { ok: true as const, value: trimmed };
}

function defaultsOf(key: string) {
  return {
    en: CONTENT_DEFAULTS.en[key] ?? "",
    zh: CONTENT_DEFAULTS.zh[key] ?? CONTENT_DEFAULTS.en[key] ?? "",
  };
}

async function readVersion(sql: Awaited<ReturnType<typeof getSql>>) {
  const rows = await sql<{ version: number }>`select version from content_meta where id = 1`;
  return Number(rows[0]?.version ?? 1);
}

async function bumpVersion(sql: Awaited<ReturnType<typeof getSql>>) {
  const rows = await sql<{ version: number }>`
    update content_meta
    set version = version + 1, updated_at = now()
    where id = 1
    returning version
  `;
  return Number(rows[0]?.version ?? 1);
}

export async function readPublic(): Promise<PublicContent> {
  const sql = await getSql();
  const version = await readVersion(sql);
  const rows = await sql<{ key: string; en: string; zh: string }>`
    select key, en, zh from content_overrides
  `;
  const overrides: PublicContent["overrides"] = {};
  const allowed = allowlist();
  for (const row of rows) {
    if (!allowed.has(row.key)) continue;
    overrides[row.key] = { en: row.en, zh: row.zh };
  }
  return { version, overrides };
}

async function readBundle(existingSql?: Awaited<ReturnType<typeof getSql>>): Promise<AdminBundle> {
  const sql = existingSql ?? await getSql();
  const version = await readVersion(sql);
  const rows = await sql<{ key: string; en: string; zh: string; updated_at: string }>`
    select key, en, zh,
      to_char(updated_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') as updated_at
    from content_overrides
  `;
  const historyRows = await sql<{
    id: number;
    batch_id: string;
    key: string;
    en_before: string;
    zh_before: string;
    en_after: string;
    zh_after: string;
    created_at: string;
  }>`
    select id, batch_id, key, en_before, zh_before, en_after, zh_after,
      to_char(created_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') as created_at
    from content_history
    order by id desc
    limit 40
  `;
  const overrides: PublicContent["overrides"] = {};
  const updatedAt: Record<string, string> = {};
  const allowed = allowlist();
  for (const row of rows) {
    if (!allowed.has(row.key)) continue;
    overrides[row.key] = { en: row.en, zh: row.zh };
    updatedAt[row.key] = row.updated_at;
  }
  return {
    ok: true,
    authed: true,
    version,
    overrides,
    updatedAt,
    history: historyRows.map((row) => ({
      id: Number(row.id),
      batchId: row.batch_id,
      key: row.key,
      enBefore: row.en_before,
      zhBefore: row.zh_before,
      enAfter: row.en_after,
      zhAfter: row.zh_after,
      createdAt: row.created_at,
    })),
  };
}

async function displayed(sql: Awaited<ReturnType<typeof getSql>>, key: string) {
  const rows = await sql<{ en: string; zh: string }>`
    select en, zh from content_overrides where key = ${key}
  `;
  if (rows[0]) return { en: rows[0].en, zh: rows[0].zh };
  return defaultsOf(key);
}

async function writeKey(
  sql: Awaited<ReturnType<typeof getSql>>,
  key: string,
  en: string,
  zh: string,
) {
  const base = defaultsOf(key);
  if (en === base.en && zh === base.zh) {
    await sql`delete from content_overrides where key = ${key}`;
    return;
  }
  await sql`
    insert into content_overrides (key, en, zh, updated_at)
    values (${key}, ${en}, ${zh}, now())
    on conflict (key) do update set en = excluded.en, zh = excluded.zh, updated_at = now()
  `;
}

async function applyChanges(changes: Change[]) {
  const allowed = allowlist();
  const sanitized: Change[] = [];
  for (const change of changes) {
    if (!change || typeof change.key !== "string" || !KEY_RE.test(change.key) || !allowed.has(change.key)) return { ok: false as const, error: "rejected" };
    const en = cleanText(change.en);
    const zh = cleanText(change.zh);
    if (!en.ok || !zh.ok) return { ok: false as const, error: "rejected" };
    sanitized.push({ key: change.key, en: en.value, zh: zh.value });
  }
  const sql = await getSql();
  return sql.transaction(async (tx) => {
    // Serialize CMS writes across serverless instances. Content, history and
    // version commit together; no partially saved batches or false versions.
    await tx`select version from content_meta where id = 1 for update`;
    const batchId = crypto.randomUUID();
    let wrote = 0;
    for (const change of sanitized) {
      const before = await displayed(tx, change.key);
      if (before.en === change.en && before.zh === change.zh) continue;
      await writeKey(tx, change.key, change.en, change.zh);
      await tx`
        insert into content_history (batch_id, key, en_before, zh_before, en_after, zh_after)
        values (${batchId}, ${change.key}, ${before.en}, ${before.zh}, ${change.en}, ${change.zh})
      `;
      wrote += 1;
    }
    if (wrote) await bumpVersion(tx);
    return { ...await readBundle(tx), saved: wrote };
  });
}

async function undoLast() {
  const sql = await getSql();
  const latest = await sql<{ batch_id: string }>`
    select batch_id from content_history order by id desc limit 1
  `;
  const batchId = latest[0]?.batch_id;
  if (!batchId) return readBundle();
  const rows = await sql<{ key: string; en_before: string; zh_before: string }>`
    select key, en_before, zh_before from content_history
    where batch_id = ${batchId}
    order by id asc
  `;
  const changes = rows.map((row) => ({ key: row.key, en: row.en_before, zh: row.zh_before }));
  return applyChanges(changes);
}

async function restoreHistory(id: number) {
  const sql = await getSql();
  const rows = await sql<{ key: string; en_after: string; zh_after: string }>`
    select key, en_after, zh_after from content_history where id = ${id}
  `;
  const row = rows[0];
  if (!row || row.key === "*") return readBundle();
  return applyChanges([{ key: row.key, en: row.en_after, zh: row.zh_after }]);
}

async function restoreAll() {
  const sql = await getSql();
  const rows = await sql<{ key: string; en: string; zh: string }>`select key, en, zh from content_overrides`;
  if (!rows.length) return readBundle();
  return applyChanges(rows.map((row) => ({ key: row.key, en: defaultsOf(row.key).en, zh: defaultsOf(row.key).zh })));
}

export async function dispatch(input: {
  action?: string;
  password?: string;
  changes?: Change[];
  key?: string;
  id?: number;
}) {
  const action = input.action || "";
  if (action === "login") {
    if (!authConfigured("admin")) return { ok: false as const, error: "config" };
    if (limited("admin")) return { ok: false as const, error: "rate" };
    if (!passwordMatches(input.password || "")) {
      noteFailure("admin");
      return { ok: false as const, error: "invalid" };
    }
    if (process.env.VERCEL === "1" && !(process.env.DATABASE_URL || "").trim()) {
      return { ok: false as const, error: "db_missing" };
    }
    let bundle: AdminBundle;
    try {
      bundle = await readBundle();
    } catch {
      return { ok: false as const, error: "db_unavailable" };
    }
    await writeAdminSession();
    return bundle;
  }
  if (action === "logout") {
    clearAdminSession();
    return { ok: true as const, authed: false as const };
  }
  const authed = await readAdminSession();
  if (!authed) return { ok: false as const, error: "unauthorized" };
  if (process.env.VERCEL === "1" && !(process.env.DATABASE_URL || "").trim()) return { ok: false as const, error: "db_missing" };
  try {
  if (action === "bundle" || action === "session") return await readBundle();
  if (action === "save") return await applyChanges(Array.isArray(input.changes) ? input.changes.slice(0, 200) : []);
  if (action === "restore-key" && input.key) {
    const base = defaultsOf(input.key);
    return await applyChanges([{ key: input.key, en: base.en, zh: base.zh }]);
  }
  if (action === "restore-history" && typeof input.id === "number") return await restoreHistory(input.id);
  if (action === "undo") return await undoLast();
  if (action === "restore-all") return await restoreAll();
  return { ok: false as const, error: "unknown" };
  } catch {
    return { ok: false as const, error: "db_unavailable" };
  }
}
