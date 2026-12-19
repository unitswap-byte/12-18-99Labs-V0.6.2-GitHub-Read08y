import { createServerFn } from "@tanstack/react-start";

export type ContentChange = { key: string; en: string; zh: string };

export const getPublicContent = createServerFn({ method: "GET" }).handler(async () => {
  const session = await import("./admin-session.server");
  try {
    if (!(await session.readSiteSession()) && !(await session.readAdminSession())) return null;
    const { readPublic } = await import("./cms-engine.server");
    return await readPublic();
  } catch {
    // The site can display its built-in demo text while the CMS is unavailable.
    return null;
  }
});

export const adminApi = createServerFn({ method: "POST" })
  .validator((input: {
    action: string;
    password?: string;
    changes?: ContentChange[];
    key?: string;
    id?: number;
  }) => {
    if (!input || typeof input.action !== "string" || input.action.length > 40) {
      throw new Error("Invalid request");
    }
    return {
      action: input.action,
      password: typeof input.password === "string" ? input.password.slice(0, 200) : undefined,
      changes: Array.isArray(input.changes) ? input.changes.slice(0, 200) : undefined,
      key: typeof input.key === "string" ? input.key.slice(0, 80) : undefined,
      id: typeof input.id === "number" ? input.id : undefined,
    };
  })
  .handler(async ({ data }) => {
    try {
      const { dispatch } = await import("./cms-engine.server");
      return await dispatch(data);
    } catch {
      // Never forward SQL errors, connection strings or secrets to the browser.
      return { ok: false as const, error: "service" as const };
    }
  });

export const siteAccess = createServerFn({ method: "POST" })
  .validator((input: { action?: string; password?: string; studio?: boolean }) => {
    const action = input?.action === "login" || input?.action === "logout" ? input.action : "session";
    return {
      action,
      password: typeof input?.password === "string" ? input.password.slice(0, 200) : "",
      studio: input?.studio === true,
    };
  })
  .handler(async ({ data }) => {
    const session = await import("./admin-session.server");
    if (data.action === "logout") {
      session.clearSiteSession();
      return { ok: true as const, unlocked: false as const };
    }
    if (data.action === "login") {
      if (!session.authConfigured("site")) return { ok: false as const, error: "config" as const, unlocked: false as const };
      if (session.limited("site")) return { ok: false as const, error: "rate" as const, unlocked: false as const };
      if (!session.websitePasswordMatches(data.password)) {
        session.noteFailure("site");
        return { ok: false as const, error: "invalid" as const, unlocked: false as const };
      }
      await session.writeSiteSession();
      return { ok: true as const, unlocked: true as const };
    }
    const unlocked = (await session.readSiteSession()) || (data.studio && (await session.readAdminSession()));
    return { ok: true as const, unlocked };
  });
