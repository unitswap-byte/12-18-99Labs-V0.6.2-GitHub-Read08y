import { useEffect, useMemo, useRef, useState } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { History, LogOut, RotateCcw, Search } from "lucide-react";
import { adminApi } from "@/lib/content.functions";
import { CONTENT_DEFAULTS, CONTENT_PAGE_OF } from "@/lib/content-catalog";
import { previewPathPrefix } from "@/lib/preview-path-prefix";

type Lang = "en" | "zh";
type OverrideMap = Record<string, { en: string; zh: string }>;
type HistoryRow = {
  id: number;
  key: string;
  enBefore: string;
  zhBefore: string;
  enAfter: string;
  zhAfter: string;
  createdAt: string;
};

const PAGES: { id: string; en: string; zh: string; module: string; sub: string }[] = [
  { id: "overview", en: "Overview", zh: "总览", module: "home", sub: "" },
  { id: "home", en: "Home", zh: "首页", module: "home", sub: "" },
  { id: "markets", en: "Markets", zh: "市场", module: "markets", sub: "us-token" },
  { id: "ipo", en: "IPO Center", zh: "IPO 中心", module: "markets", sub: "ipo" },
  { id: "preipo", en: "Pre-IPO", zh: "Pre-IPO", module: "markets", sub: "pre-ipo" },
  { id: "trade", en: "Trade & Earn", zh: "交易与收益", module: "trade-earn", sub: "" },
  { id: "nft", en: "NFT Nodes", zh: "NFT 节点", module: "nft-nodes", sub: "" },
  { id: "governance", en: "Governance", zh: "治理", module: "governance", sub: "" },
  { id: "docs", en: "Docs & Compliance", zh: "文档与合规", module: "docs", sub: "" },
  { id: "institutional", en: "Institutional", zh: "机构", module: "institutional", sub: "" },
  { id: "account", en: "My Account", zh: "我的账户", module: "account", sub: "profile" },
  { id: "global", en: "Global Navigation & Common Text", zh: "全局导航与通用文案", module: "home", sub: "" },
  { id: "history", en: "Version History", zh: "历史版本", module: "home", sub: "" },
];

const UI = {
  en: {
    brand: "99 LABS · Admin Studio",
    loginTitle: "Admin sign-in",
    loginBody: "Admin password only. The website access password cannot open this studio.",
    password: "Admin password",
    enter: "Enter studio",
    loggingIn: "Signing in…",
    config: "Admin authentication is not configured. Check the admin password and session secret in Vercel.",
    dbMissing: "Database not configured. Add DATABASE_URL in Vercel and redeploy.",
    dbUnavailable: "Database connection or schema unavailable. Check the connection string and migration logs.",
    service: "The admin service is temporarily unavailable. Please retry.",
    expired: "Session expired. Sign in again.",
    unsavedWarning: "There are unsaved changes. Wait for saving to finish or retry before leaving.",
    invalidCopy: "Invalid text: use plain text, up to 4,000 characters per field.",
    bad: "Incorrect password.",
    rate: "Too many attempts. Wait a few minutes.",
    checking: "Checking session…",
    search: "Search copy",
    saving: "Saving",
    saved: "Saved",
    dirty: "Unsaved",
    failed: "Save failed",
    retry: "Retry",
    history: "History",
    undo: "Undo last edit",
    restoreAll: "Restore all defaults",
    logout: "Log out",
    overviewTitle: "Two access levels",
    overviewBody: "Website access and admin editing use different passwords. This studio edits static bilingual copy only. Source code cannot be downloaded from the site.",
    pages: "Pages",
    edit: "Edit",
    preview: "Live preview",
    english: "English",
    chinese: "Chinese",
    defEn: "Default English",
    defZh: "Default Chinese",
    updated: "Updated",
    restore: "Restore default",
    empty: "No copy matches this filter.",
    confirmTitle: "Restore every edited line?",
    confirmBody: "Saved copy returns to the original dictionary. This can be undone from History.",
    cancel: "Cancel",
    confirm: "Restore defaults",
    studio: "Studio",
    previewLang: "Preview",
    before: "Before",
    after: "After",
    close: "Close",
    note: "Edits update the preview immediately and save about 2 seconds after you stop typing.",
    locked: "Only titles, descriptions, buttons, navigation and disclaimers. Code, prices and rules are not editable.",
  },
  zh: {
    brand: "99 LABS · 内容管理后台",
    loginTitle: "管理员登录",
    loginBody: "只能使用管理员密码。网站访问密码不能进入后台。",
    password: "管理员密码",
    enter: "进入后台",
    loggingIn: "正在验证并加载后台…",
    config: "管理员认证尚未配置，请检查 Vercel 的后台密码和签名密钥。",
    dbMissing: "数据库尚未配置，请在 Vercel 添加 DATABASE_URL 后重新部署。",
    dbUnavailable: "数据库连接或表结构异常，请检查连接字符串及迁移日志。",
    service: "后台服务暂不可用，请稍后重试。",
    expired: "登录状态已过期，请重新登录。",
    unsavedWarning: "还有未保存文案，请等待保存完成或重试后再离开。",
    invalidCopy: "文案格式不正确，每个字段最多 4000 字符，只允许纯文本。",
    bad: "密码不正确。",
    rate: "尝试次数过多，请稍后再试。",
    checking: "正在检查登录状态…",
    search: "搜索文案",
    saving: "保存中",
    saved: "已保存",
    dirty: "未保存",
    failed: "保存失败",
    retry: "重试",
    history: "历史版本",
    undo: "撤销最近修改",
    restoreAll: "全部恢复默认",
    logout: "退出登录",
    overviewTitle: "两级权限",
    overviewBody: "网站访问和后台改文案使用两个不同的密码。这里只能改静态中英文文案，不能从网站下载源码。",
    pages: "页面",
    edit: "编辑",
    preview: "实时预览",
    english: "英文",
    chinese: "中文",
    defEn: "默认英文",
    defZh: "默认中文",
    updated: "更新于",
    restore: "恢复默认",
    empty: "没有符合筛选的文案。",
    confirmTitle: "恢复全部已改文案？",
    confirmBody: "已保存内容会回到原始词典。可在历史版本中撤销。",
    cancel: "取消",
    confirm: "确认恢复",
    studio: "后台语言",
    previewLang: "预览",
    before: "修改前",
    after: "修改后",
    close: "关闭",
    note: "输入时右侧预览会立即更新，停止输入约 2 秒后自动保存。",
    locked: "只能改标题、说明、按钮、导航和免责声明。代码、价格和业务规则不能改。",
  },
};

function sitePath(path: string) {
  if (typeof window === "undefined") return path;
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
  return `${prefix}${path}`;
}

export function AdminStudio() {
  const [uiLang, setUiLang] = useState<Lang>("zh");
  const [previewLang, setPreviewLang] = useState<Lang>("en");
  const [phase, setPhase] = useState<"checking" | "login" | "studio">("checking");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [commandBusy, setCommandBusy] = useState(false);
  const savingRef = useRef(false);
  const loginBusy = useRef(false);
  const [pageId, setPageId] = useState("overview");
  const [query, setQuery] = useState("");
  const [pane, setPane] = useState<"pages" | "edit" | "preview">("edit");
  const [narrow, setNarrow] = useState(false);
  const [overrides, setOverrides] = useState<OverrideMap>({});
  const [updatedAt, setUpdatedAt] = useState<Record<string, string>>({});
  const [drafts, setDrafts] = useState<Record<string, { en: string; zh: string }>>({});
  const [version, setVersion] = useState(1);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [status, setStatus] = useState<"saved" | "saving" | "dirty" | "error">("saved");
  const [pageNo, setPageNo] = useState(0);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const draftsRef = useRef(drafts);
  const saveTimer = useRef(0);
  const t = UI[uiLang];
  draftsRef.current = drafts;
  function errorMessage(code: unknown) {
    if (code === "rate") return t.rate;
    if (code === "invalid") return t.bad;
    if (code === "config") return t.config;
    if (code === "db_missing") return t.dbMissing;
    if (code === "db_unavailable") return t.dbUnavailable;
    if (code === "unauthorized") return t.expired;
    if (code === "rejected") return t.invalidCopy;
    return t.service;
  }

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const apply = () => setNarrow(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  function takeBundle(data: {
    version?: number;
    overrides?: OverrideMap;
    updatedAt?: Record<string, string>;
    history?: HistoryRow[];
  }) {
    if (typeof data.version === "number") setVersion(data.version);
    setOverrides(data.overrides ?? {});
    setUpdatedAt(data.updatedAt ?? {});
    setHistory(data.history ?? []);
    draftsRef.current = {};
    setDrafts({});
    setSaveError("");
    setStatus("saved");
  }

  useEffect(() => {
    let stop = false;
    adminApi({ data: { action: "session" } })
      .then((data) => {
        if (stop) return;
        if (data && "authed" in data && data.authed) {
          takeBundle(data);
          setPhase("studio");
        } else {
          if (data && "error" in data && data.error !== "unauthorized") setLoginError(errorMessage(data.error));
          setPhase("login");
        }
      })
      .catch(() => {
        if (!stop) { setLoginError(t.service); setPhase("login"); }
      });
    return () => {
      stop = true;
    };
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const page of PAGES) map[page.id] = 0;
    for (const key of Object.keys(CONTENT_DEFAULTS.en)) {
      const page = CONTENT_PAGE_OF[key] || "global";
      map[page] = (map[page] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return Object.keys(CONTENT_DEFAULTS.en)
      .filter((key) => (CONTENT_PAGE_OF[key] || "global") === pageId)
      .filter((key) => {
        if (!q) return true;
        const en = `${CONTENT_DEFAULTS.en[key]} ${overrides[key]?.en ?? ""} ${drafts[key]?.en ?? ""}`.toLowerCase();
        const zh = `${CONTENT_DEFAULTS.zh[key] ?? ""} ${overrides[key]?.zh ?? ""} ${drafts[key]?.zh ?? ""}`.toLowerCase();
        return key.toLowerCase().includes(q) || en.includes(q) || zh.includes(q);
      })
      .sort();
  }, [pageId, query, overrides, drafts]);

  const pageSize = 20;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice(pageNo * pageSize, pageNo * pageSize + pageSize);

  function valueOf(key: string) {
    const draft = drafts[key];
    const saved = overrides[key];
    return {
      en: draft?.en ?? saved?.en ?? CONTENT_DEFAULTS.en[key] ?? "",
      zh: draft?.zh ?? saved?.zh ?? CONTENT_DEFAULTS.zh[key] ?? "",
    };
  }

  function previewMap() {
    const map: OverrideMap = {};
    for (const key of Object.keys(CONTENT_DEFAULTS.en)) {
      const value = valueOf(key);
      if (value.en !== CONTENT_DEFAULTS.en[key] || value.zh !== (CONTENT_DEFAULTS.zh[key] ?? "")) {
        map[key] = value;
      }
    }
    return map;
  }

  function pushPreview() {
    const frame = frameRef.current?.contentWindow;
    if (!frame) return;
    const page = PAGES.find((item) => item.id === pageId) ?? PAGES[0];
    frame.postMessage(
      { source: "99labs-admin", type: "nav", module: page.module, sub: page.sub, lang: previewLang },
      window.location.origin,
    );
    frame.postMessage(
      { source: "99labs-admin", type: "draft", overrides: previewMap(), version },
      window.location.origin,
    );
  }

  useEffect(() => {
    if (phase !== "studio") return;
    const onReady = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.source === frameRef.current?.contentWindow && event.data?.source === "99labs-preview" && event.data?.type === "ready") pushPreview();
    };
    window.addEventListener("message", onReady);
    return () => window.removeEventListener("message", onReady);
  }, [phase, pageId, previewLang, drafts, overrides, version]);

  useEffect(() => {
    if (phase !== "studio") return;
    pushPreview();
    // previewMap closes over latest drafts; this effect is the live-preview pump.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, pageId, previewLang, drafts, overrides, version]);

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (savingRef.current || Object.keys(draftsRef.current).length) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      window.clearTimeout(saveTimer.current);
    };
  }, []);

  async function saveNow() {
    if (savingRef.current) return;
    const pending = draftsRef.current;
    const keys = Object.keys(pending).slice(0, 200);
    if (!keys.length) { setStatus("saved"); return; }
    const changes = keys.map((key) => ({ key, en: pending[key].en, zh: pending[key].zh }));
    savingRef.current = true;
    setStatus("saving");
    setSaveError("");
    let success = false;
    try {
      const data = await adminApi({ data: { action: "save", changes } });
      if (!data || !data.ok || !("overrides" in data)) {
        setSaveError(errorMessage(data && "error" in data ? data.error : undefined));
        setStatus("error");
        return;
      }
      const next = { ...draftsRef.current };
      for (const change of changes) {
        const still = next[change.key];
        if (still && still.en === change.en && still.zh === change.zh) delete next[change.key];
      }
      draftsRef.current = next;
      setDrafts(next);
      setVersion(data.version);
      setOverrides(data.overrides);
      setUpdatedAt(data.updatedAt);
      setHistory(data.history);
      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel("99labs-content-v1");
        channel.postMessage({ version: data.version });
        channel.close();
      }
      success = true;
      setStatus(Object.keys(next).length ? "dirty" : "saved");
    } catch {
      setSaveError(t.service);
      setStatus("error");
    } finally {
      savingRef.current = false;
      if (success && Object.keys(draftsRef.current).length) {
        window.clearTimeout(saveTimer.current);
        saveTimer.current = window.setTimeout(() => void saveNow(), 2000);
      }
    }
  }

  function edit(key: string, field: Lang, raw: string) {
    const current = draftsRef.current[key] ?? valueOf(key);
    const next = { ...draftsRef.current, [key]: { ...current, [field]: raw } };
    draftsRef.current = next;
    setDrafts(next);
    setStatus("dirty");
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => void saveNow(), 2000);
  }

  async function run(action: string, extra: { key?: string; id?: number } = {}) {
    if (savingRef.current || Object.keys(draftsRef.current).length) { setSaveError(t.unsavedWarning); return; }
    savingRef.current = true;
    setCommandBusy(true);
    setStatus("saving");
    setSaveError("");
    try {
      const data = await adminApi({ data: { action, ...extra } });
      if (!data || !("ok" in data) || !data.ok || !("overrides" in data)) {
        setSaveError(errorMessage(data && "error" in data ? data.error : undefined));
        setStatus("error");
        return;
      }
      takeBundle(data);
      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel("99labs-content-v1");
        channel.postMessage({ ok: true });
        channel.close();
      }
    } catch {
      setSaveError(t.service);
      setStatus("error");
    } finally {
      savingRef.current = false;
      setCommandBusy(false);
      if (Object.keys(draftsRef.current).length) {
        window.clearTimeout(saveTimer.current);
        saveTimer.current = window.setTimeout(() => void saveNow(), 2000);
      }
    }
  }

  async function login(event: React.FormEvent) {
    event.preventDefault();
    if (loginBusy.current) return;
    loginBusy.current = true;
    setLoggingIn(true);
    setLoginError("");
    try {
      const data = await adminApi({ data: { action: "login", password } });
      if (!data || !("authed" in data) || !data.authed) {
        setLoginError(errorMessage(data && "error" in data ? data.error : undefined));
        return;
      }
      setPassword("");
      takeBundle(data);
      setPhase("studio");
    } catch {
      setLoginError(t.service);
    } finally {
      loginBusy.current = false;
      setLoggingIn(false);
    }
  }

  async function logout() {
    if (savingRef.current || Object.keys(draftsRef.current).length) {
      setSaveError(t.unsavedWarning);
      return;
    }
    try {
      const data = await adminApi({ data: { action: "logout" } });
      if (!data?.ok) { setSaveError(t.service); return; }
      window.clearTimeout(saveTimer.current);
      setPhase("login");
      setOverrides({});
      draftsRef.current = {};
      setDrafts({});
      setPassword("");
      setSaveError("");
      setLoginError("");
    } catch { setSaveError(t.service); }
  }

  const statusLabel = status === "saving" ? t.saving : status === "dirty" ? t.dirty : status === "error" ? t.failed : t.saved;
  const statusTone = status === "error" ? "text-rose-300 border-rose-800" : status === "saved" ? "text-emerald-300 border-emerald-800" : "text-amber-200 border-amber-800";

  if (phase === "checking") {
    return <main className="grid min-h-dvh place-items-center bg-slate-950 text-slate-400">{t.checking}</main>;
  }

  if (phase === "login") {
    return (
      <main className="grid min-h-dvh place-items-center bg-slate-950 px-4 text-slate-100">
        <form onSubmit={login} className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-lg bg-purple-600 text-sm font-black">99</div>
            <h1 className="text-xl font-black tracking-wide">99 LABS</h1>
            <p className="mt-2 text-sm text-slate-300">{t.loginTitle}</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">{t.loginBody}</p>
          </div>
          <label htmlFor="admin-password" className="mb-2 block text-xs text-slate-300">{t.password}</label>
          <input
            id="admin-password"
            data-testid="admin-password"
            type="password"
            autoComplete="current-password"
            required
            disabled={loggingIn}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm outline-none focus:border-purple-500"
          />
          {loginError && <p role="alert" className="mt-3 text-sm text-rose-300">{loginError}</p>}
          <button type="submit" data-testid="admin-login" disabled={loggingIn} aria-busy={loggingIn} className="mt-5 h-12 w-full rounded-lg bg-purple-600 text-sm font-bold text-white hover:bg-purple-500 disabled:opacity-60">
            {loggingIn ? t.loggingIn : t.enter}
          </button>
        </form>
      </main>
    );
  }

  const editor = (
    <div className="flex h-full min-h-0 flex-col bg-slate-950">
      <div className="border-b border-slate-800 px-4 py-3">
        <div className="text-xs font-bold uppercase tracking-wider text-purple-300">{t.edit}</div>
        <p className="mt-1 text-xs leading-5 text-slate-500">{t.note}</p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
        {visible.length === 0 && <p className="text-sm text-slate-500">{t.empty}</p>}
        <div className="space-y-3">
          {visible.map((key) => {
            const value = valueOf(key);
            const changed = value.en !== CONTENT_DEFAULTS.en[key] || value.zh !== (CONTENT_DEFAULTS.zh[key] ?? "");
            return (
              <article key={key} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate font-mono text-xs text-purple-300">{key}</div>
                    <div className="text-[11px] text-slate-500">{PAGES.find((item) => item.id === (CONTENT_PAGE_OF[key] || "global"))?.[uiLang]}</div>
                  </div>
                  <button type="button" onClick={() => void run("restore-key", { key })} className="shrink-0 rounded-md border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-purple-700">
                    {t.restore}
                  </button>
                </div>
                <label className="mb-1 block text-[11px] text-slate-400">{t.english}</label>
                <textarea disabled={commandBusy} maxLength={4000} value={value.en} rows={2} onChange={(event) => edit(key, "en", event.target.value)} className="mb-2 w-full resize-y rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-purple-600" />
                <label className="mb-1 block text-[11px] text-slate-400">{t.chinese}</label>
                <textarea disabled={commandBusy} maxLength={4000} value={value.zh} rows={2} onChange={(event) => edit(key, "zh", event.target.value)} className="w-full resize-y rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-purple-600" />
                <div className="mt-2 space-y-1 text-[11px] leading-5 text-slate-500">
                  <div>{t.defEn}: {CONTENT_DEFAULTS.en[key]}</div>
                  <div>{t.defZh}: {CONTENT_DEFAULTS.zh[key]}</div>
                  <div>{changed ? `${t.updated} ${updatedAt[key] || "—"}` : t.saved}</div>
                </div>
              </article>
            );
          })}
        </div>
        {pageCount > 1 && (
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <button type="button" disabled={pageNo === 0} onClick={() => setPageNo((n) => Math.max(0, n - 1))} className="rounded-md border border-slate-700 px-3 py-2 disabled:opacity-40">{t.cancel === "取消" ? "上一页" : "Previous"}</button>
            <span>{pageNo + 1} / {pageCount}</span>
            <button type="button" disabled={pageNo + 1 >= pageCount} onClick={() => setPageNo((n) => n + 1)} className="rounded-md border border-slate-700 px-3 py-2 disabled:opacity-40">{t.cancel === "取消" ? "下一页" : "Next"}</button>
          </div>
        )}
      </div>
    </div>
  );

  const pagesNav = (
    <nav className="flex h-full min-h-0 flex-col bg-slate-950">
      <div className="border-b border-slate-800 px-3 py-3 text-xs font-bold uppercase tracking-wider text-purple-300">{t.pages}</div>
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
        {PAGES.map((page) => (
          <button
            key={page.id}
            type="button"
            onClick={() => {
              setPageId(page.id);
              setPageNo(0);
              if (narrow) setPane("edit");
            }}
            className={`flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${pageId === page.id ? "bg-purple-600 text-white" : "text-slate-300 hover:bg-slate-900"}`}
          >
            <span className="truncate">{uiLang === "zh" ? page.zh : page.en}</span>
            <span className="ml-2 font-mono text-[10px] opacity-70">{counts[page.id] || 0}</span>
          </button>
        ))}
      </div>
    </nav>
  );

  const preview = (
    <div className="flex h-full min-h-0 flex-col bg-slate-950">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-3 py-2">
        <span className="text-xs font-bold text-slate-300">{t.preview}</span>
        <div className="flex rounded-lg border border-slate-800 p-0.5">
          {(["en", "zh"] as Lang[]).map((lang) => (
            <button key={lang} type="button" onClick={() => setPreviewLang(lang)} className={`rounded-md px-3 py-1 text-xs ${previewLang === lang ? "bg-purple-600 text-white" : "text-slate-400"}`}>
              {lang === "en" ? "EN" : "中文"}
            </button>
          ))}
        </div>
      </div>
      <iframe
        ref={frameRef}
        title="99 Labs preview"
        src={sitePath("/?studio=1")}
        onLoad={pushPreview}
        className="min-h-0 w-full flex-1 border-0 bg-slate-950"
      />
    </div>
  );

  const overviewPanel = (
    <div className="h-full overflow-y-auto bg-slate-950 p-6">
      <h2 className="text-lg font-black">{t.overviewTitle}</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">{t.overviewBody}</p>
      <div className="mt-6 space-y-3 text-sm">
        <div className="rounded-xl border border-slate-800 p-4"><b>Level 1</b><p className="mt-1 text-slate-400">{uiLang === "zh" ? "网站访问密码只用于打开 Demo。" : "Website password only opens the demo."}</p></div>
        <div className="rounded-xl border border-slate-800 p-4"><b>Level 2</b><p className="mt-1 text-slate-400">{uiLang === "zh" ? "管理员密码只用于编辑文案。" : "The admin password only edits copy."}</p></div>
      </div>
    </div>
  );

  const historyPanel = (
    <div className="h-full overflow-y-auto bg-slate-950 p-4">
      <h2 className="mb-3 text-lg font-black">{t.history}</h2>
      {history.length === 0 && <p className="text-sm text-slate-500">{t.empty}</p>}
      <div className="space-y-3">
        {history.map((row) => (
          <div key={row.id} className="rounded-xl border border-slate-800 p-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <b className="font-mono text-purple-300">{row.key}</b>
              <span className="text-slate-500">{row.createdAt}</span>
            </div>
            <p className="mt-2 text-slate-500">{t.before}: {row.enBefore} / {row.zhBefore}</p>
            <p className="mt-1 text-slate-200">{t.after}: {row.enAfter} / {row.zhAfter}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const center = pageId === "overview" ? overviewPanel : pageId === "history" ? historyPanel : editor;

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-slate-950 text-slate-100" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-800 px-3 py-2">
        <div className="mr-auto flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded bg-purple-600 text-[11px] font-black">99</div>
          <div className="text-sm font-black tracking-wide">{t.brand}</div>
        </div>
        <label className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute left-2 top-2 h-4 w-4 text-slate-500" />
          <input value={query} onChange={(event) => { setQuery(event.target.value); setPageNo(0); }} placeholder={t.search} className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 pl-8 pr-3 text-sm outline-none focus:border-purple-600" />
        </label>
        <div className="flex rounded-lg border border-slate-800 p-0.5" aria-label={t.studio}>
          {(["zh", "en"] as Lang[]).map((lang) => (
            <button key={lang} type="button" onClick={() => setUiLang(lang)} className={`rounded-md px-2 py-1 text-xs ${uiLang === lang ? "bg-slate-800 text-white" : "text-slate-400"}`}>{lang === "zh" ? "中文" : "EN"}</button>
          ))}
        </div>
        <span className={`rounded-full border px-2 py-1 text-[11px] ${statusTone}`}>{statusLabel}</span>
        {status === "error" && <button type="button" onClick={() => void saveNow()} className="rounded-md border border-rose-800 px-2 py-1 text-xs text-rose-200">{t.retry}</button>}
        <button type="button" onClick={() => setHistoryOpen(true)} className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-700 px-2 text-xs"><History className="h-3.5 w-3.5" />{t.history}</button>
        <button type="button" onClick={() => void run("undo")} className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-700 px-2 text-xs"><RotateCcw className="h-3.5 w-3.5" />{t.undo}</button>
        <button type="button" onClick={() => setConfirmOpen(true)} className="h-9 rounded-md border border-slate-700 px-2 text-xs">{t.restoreAll}</button>
        <button type="button" onClick={() => void logout()} className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-700 px-2 text-xs"><LogOut className="h-3.5 w-3.5" />{t.logout}</button>
      </header>
      {saveError && <p role="alert" className="shrink-0 px-3 py-2 text-xs text-rose-300">{saveError}</p>}
      <p className="shrink-0 border-b border-slate-900 px-3 py-1.5 text-[11px] text-slate-500">{t.locked}</p>
      {narrow && (
        <div className="grid shrink-0 grid-cols-3 border-b border-slate-800">
          {(["pages", "edit", "preview"] as const).map((id) => (
            <button key={id} type="button" onClick={() => setPane(id)} className={`h-11 text-sm ${pane === id ? "bg-purple-600 text-white" : "text-slate-400"}`}>
              {id === "pages" ? t.pages : id === "edit" ? t.edit : t.preview}
            </button>
          ))}
        </div>
      )}
      <div className="min-h-0 flex-1">
        {narrow ? (
          <div className="h-full">{pane === "pages" ? pagesNav : pane === "edit" ? center : preview}</div>
        ) : (
          <Group orientation="horizontal" className="h-full" id="admin-studio">
            <Panel defaultSize="18%" minSize="14%" id="pages">{pagesNav}</Panel>
            <Separator className="w-1.5 bg-slate-800 hover:bg-purple-700" />
            <Panel defaultSize="42%" minSize="28%" id="editor">{center}</Panel>
            <Separator className="w-1.5 bg-slate-800 hover:bg-purple-700" />
            <Panel defaultSize="40%" minSize="24%" id="preview">{preview}</Panel>
          </Group>
        )}
      </div>
      {historyOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/80 p-4" onClick={() => setHistoryOpen(false)}>
          <div className="max-h-[80dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-5" onClick={(event) => event.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold">{t.history}</h2>
              <button type="button" onClick={() => setHistoryOpen(false)} className="text-sm text-slate-400">{t.close}</button>
            </div>
            {history.length === 0 && <p className="text-sm text-slate-500">{t.empty}</p>}
            <div className="space-y-3">
              {history.map((row) => (
                <div key={row.id} className="rounded-xl border border-slate-800 p-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <b className="font-mono text-purple-300">{row.key}</b>
                    <span className="text-slate-500">{row.createdAt}</span>
                  </div>
                  <p className="mt-2 text-slate-500">{t.before}: {row.enBefore} / {row.zhBefore}</p>
                  <p className="mt-1 text-slate-200">{t.after}: {row.enAfter} / {row.zhAfter}</p>
                  <button type="button" onClick={() => void run("restore-history", { id: row.id })} className="mt-2 rounded-md border border-purple-800 px-2 py-1 text-purple-200">{t.restore}</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {confirmOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-base font-bold">{t.confirmTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{t.confirmBody}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmOpen(false)} className="h-10 rounded-lg border border-slate-700 px-3 text-sm">{t.cancel}</button>
              <button type="button" onClick={() => { setConfirmOpen(false); void run("restore-all"); }} className="h-10 rounded-lg bg-purple-600 px-3 text-sm font-bold text-white">{t.confirm}</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
