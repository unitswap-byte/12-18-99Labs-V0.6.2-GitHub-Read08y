/**
 * AST bilingual transform: page-0.3.tsx -> page-0.5.tsx
 * No global string/regex replacement of source text.
 */
import fs from "node:fs";
import parser from "@babel/parser";
import _traverse from "@babel/traverse";
import _generate from "@babel/generator";
import _t from "@babel/types";

const traverse = _traverse.default || _traverse;
const generate = _generate.default || _generate;
const b = _t;

const SRC = "/workspace/artifacts/page-0.3.tsx";
const OUT = "/workspace/artifacts/page-0.5.tsx";
const PHRASES_PATH = "/tmp/i18n/phrases.json";
const MAP_PATH = "/tmp/i18n/map.json";

const CJK = /[\u3400-\u9fff]/;
const SKIP_ROOTS = new Set(["DICT", "PORTABLE_CSS", "REFERENCE_IMAGE"]);
const SKIP_ATTR = new Set([
  "className", "href", "src", "id", "key", "rel", "target", "type", "inputMode", "viewBox",
  "d", "stroke", "fill", "style", "role", "xmlns", "strokeWidth", "preserveAspectRatio",
  "htmlFor", "autoComplete", "name", "method", "action", "encType", "accept", "pattern",
  "min", "max", "step", "width", "height", "cx", "cy", "r", "x", "y", "x1", "y1", "x2", "y2",
  "points", "offset", "stopColor", "gradientUnits", "clipPath", "mask", "transform",
  "aria-hidden", "colSpan", "rowSpan", "tabIndex", "download", "crossOrigin", "referrerPolicy",
  "datetime", "open", "disabled", "checked", "readOnly", "multiple", "selected", "hidden",
  "draggable", "contentEditable", "spellCheck", "dir", "slot", "as", "fetchPriority",
  "sizes", "srcSet", "media", "integrity", "nonce", "httpEquiv", "property", "charSet",
  "data-testid", "xmlnsXlink", "viewbox", "fillRule", "clipRule", "strokeLinecap",
  "strokeLinejoin", "dominantBaseline", "textAnchor", "alignmentBaseline"
]);
const KEEP_LITERAL = new Set([
  "简体中文", "English", "EN", "中文", "99 Labs", "99 LABS", "99N", "99K", "99C"
]);
const CHECKER_CODES = new Set(["通过", "文件不匹配", "离线", "过期", "合法更新"]);
const DISPLAY_MEMBER = new Set([
  "status", "name", "title", "label", "info", "description", "summary", "note", "intro",
  "detail", "message", "empty", "role", "desc", "evidence", "sourceLabel", "text",
  "option", "group", "heat", "sentiment", "result", "phase"
]);
const DISPLAY_ID = new Set([
  "title", "label", "empty", "message", "notice", "detail", "info", "description",
  "summary", "note", "intro", "name", "status", "option", "evidence", "text", "role",
  "desc", "group", "error"
]);
const UI_ATTR = new Set(["placeholder", "title", "aria-label", "alt", "label"]);
const DISPLAY_PROP_KEYS = new Set([
  "label", "title", "info", "name", "description", "summary", "note", "intro", "detail",
  "message", "empty", "role", "desc", "text", "group", "placeholder", "alt", "error",
  "refreshPlan"
]);

const code = fs.readFileSync(SRC, "utf8");
const ast = parser.parse(code, {
  sourceType: "module",
  plugins: ["jsx", "typescript"],
  errorRecovery: false
});

function rootName(path) {
  const decl = path.findParent((p) => p.isVariableDeclarator() && p.node.id?.type === "Identifier" && !p.getFunctionParent());
  return decl?.node.id?.name || null;
}
function jsxAttrName(path) {
  let cur = path;
  while (cur) {
    if (cur.isJSXAttribute()) return cur.node.name?.name || null;
    if (cur.isJSXElement() || cur.isJSXFragment() || cur.isFunction()) break;
    cur = cur.parentPath;
  }
  return null;
}
function isInsideTCall(path) {
  const p = path.parent;
  return p?.type === "CallExpression" && p.callee?.type === "Identifier" && (p.callee.name === "t" || p.callee.name === "translate" || p.callee.name === "tKey");
}
function isLogicPosition(path) {
  if (isInsideTCall(path)) return true;
  const root = rootName(path);
  if (root && SKIP_ROOTS.has(root)) return true;
  const p = path.parent;
  if (!p) return true;
  if ((p.type === "ObjectProperty" || p.type === "ObjectMethod") && p.key === path.node) return true;
  if (p.type === "ImportDeclaration" || p.type === "ExportSpecifier" || p.type === "ExportNamedDeclaration") return true;
  if (p.type === "BinaryExpression" && ["===", "!==", "==", "!="].includes(p.operator)) return true;
  if (p.type === "MemberExpression") return true;
  if (p.type === "SwitchCase" || p.type === "AssignmentPattern") return true;
  if (p.type === "CallExpression") {
    const c = p.callee;
    if (c.type === "MemberExpression" && !c.computed && c.property?.name === "includes" && p.arguments[0] === path.node) return true;
    if (c.type === "Identifier" && /^useState\d*$/.test(c.name) && p.arguments[0] === path.node && path.node.type === "StringLiteral" && CHECKER_CODES.has(path.node.value)) return true;
    if (c.type === "Identifier" && c.name === "runNodeTask" && p.arguments.indexOf(path.node) >= 5) return true;
  }
  if (p.type === "ArrayExpression") {
    const gp = path.parentPath?.parent;
    if (gp?.type === "ObjectProperty") {
      const k = gp.key?.name || gp.key?.value;
      if (k === "results") return true;
    }
  }
  if (p.type === "ObjectProperty" && p.value === path.node) {
    const k = p.key?.name || p.key?.value;
    if (k === "status" || k === "state" || k === "id" || k === "kind" || k === "type" || k === "mode" || k === "side" || k === "market" || k === "code" || k === "symbol" || k === "provider" || k === "sourceUrl" || k === "address" || k === "href" || k === "className") return true;
  }
  const attr = jsxAttrName(path);
  if (attr && (attr === "status" || attr === "state" || SKIP_ATTR.has(attr) || attr.startsWith("data-") || attr.startsWith("on"))) return true;
  return false;
}

function looksLikeCode(s) {
  const t = s.trim();
  if (!t) return true;
  if (KEEP_LITERAL.has(t)) return true;
  if (/^https?:\/\//.test(t)) return true;
  if (/^[\d\s$%.,+\-–—/×x#:()（）[\]{}|]+$/.test(t)) return true;
  if (/^(USDT|USDC|ETH|BTC|WBTC|WETH|HKD|USD|SOL|EVM|NFT|IPO|IDO|KYC|KYT|SPV|NAV|APY|TVL|LP|RWA|DEMO|MOCK|OKX|SEC|FINRA|SIPC|PDF|SHA-256|ERC-1155)$/i.test(t)) return true;
  if (/^[A-Z0-9_./:+\-]{1,16}$/.test(t) && !CJK.test(t)) return true;
  if (/^[a-z][a-z0-9_-]{0,24}$/.test(t)) return true;
  if (t.length <= 1 && !CJK.test(t)) return true;
  return false;
}

function shouldTranslateString(path, raw) {
  if (typeof raw !== "string") return false;
  if (isLogicPosition(path)) return false;
  const trimmed = raw.trim();
  if (!trimmed || KEEP_LITERAL.has(trimmed)) return false;
  if (CJK.test(trimmed)) return true;
  if (looksLikeCode(trimmed)) return false;
  const attr = jsxAttrName(path);
  if (path.parent?.type === "JSXElement" || path.parent?.type === "JSXFragment") {
    return /[A-Za-z]{3,}/.test(trimmed);
  }
  if (attr && UI_ATTR.has(attr)) return /[A-Za-z\u3400-\u9fff]{2,}/.test(trimmed);
  if (path.parent?.type === "ObjectProperty" && path.parent.value === path.node) {
    const k = path.parent.key?.name || path.parent.key?.value;
    if (DISPLAY_PROP_KEYS.has(String(k))) return /[A-Za-z]{2,}/.test(trimmed);
    return /[A-Za-z]{3,}/.test(trimmed) && trimmed.includes(" ");
  }
  if (path.parent?.type === "ArrayExpression") {
    return /[A-Za-z]{3,}/.test(trimmed) && trimmed.includes(" ") && trimmed.length < 180;
  }
  if (path.parent?.type === "ConditionalExpression" || path.parent?.type === "ReturnStatement" || path.parent?.type === "JSXExpressionContainer" || path.parent?.type === "BinaryExpression") {
    return /[A-Za-z]{3,}/.test(trimmed) && trimmed.includes(" ") && trimmed.length < 220;
  }
  return false;
}

function shouldTranslateQuasi(path, raw) {
  if (typeof raw !== "string" || !raw.trim()) return false;
  const root = rootName(path);
  if (root && SKIP_ROOTS.has(root)) return false;
  if (isInsideTCall(path)) return false;
  const trimmed = raw.trim();
  if (KEEP_LITERAL.has(trimmed)) return false;
  return CJK.test(raw);
}

const phrases = new Map();
function remember(text) {
  const keyText = text.trim();
  if (!keyText) return null;
  if (!phrases.has(keyText)) phrases.set(keyText, phrases.size + 1);
  return keyText;
}

// Pass 1 — collect, no mutation
traverse(ast, {
  StringLiteral(path) {
    if (shouldTranslateString(path, path.node.value)) remember(path.node.value);
  },
  JSXText(path) {
    const raw = path.node.value;
    if (!raw || !raw.trim()) return;
    if (shouldTranslateString(path, raw)) remember(raw);
  },
  TemplateLiteral(path) {
    if (rootName(path) && SKIP_ROOTS.has(rootName(path))) return;
    for (const q of path.node.quasis) {
      const cooked = q.value.cooked ?? "";
      if (shouldTranslateQuasi(path, cooked)) remember(cooked);
    }
  }
});

// Status/state canonical phrases that stay as literals but must reverse-map on display.
const canonical = new Set();
traverse(ast, {
  StringLiteral(path) {
    const root = rootName(path);
    if (root && SKIP_ROOTS.has(root)) return;
    const s = path.node.value.trim();
    if (!s) return;
    const p = path.parent;
    if (p?.type === "ObjectProperty" && p.value === path.node) {
      const k = p.key?.name || p.key?.value;
      if ((k === "status" || k === "state") && (CJK.test(s) || /[A-Za-z]/.test(s)) && s.length < 80) canonical.add(s);
    }
    if (p?.type === "ArrayExpression") {
      const gp = path.parentPath?.parent;
      if (gp?.type === "ObjectProperty" && (gp.key?.name === "results" || gp.key?.value === "results")) canonical.add(s);
    }
    if (CHECKER_CODES.has(s)) canonical.add(s);
  },
  JSXText(path) {
    // already in phrases
  }
});
for (const s of canonical) {
  if (!KEEP_LITERAL.has(s)) remember(s);
}

if (process.argv.includes("--collect")) {
  const list = [...phrases.keys()];
  fs.writeFileSync(PHRASES_PATH, JSON.stringify(list, null, 2));
  console.log(JSON.stringify({ phrases: list.length, canonical: canonical.size }, null, 2));
  process.exit(0);
}

if (!fs.existsSync(MAP_PATH)) {
  console.error("Missing translation map", MAP_PATH);
  process.exit(1);
}
const external = JSON.parse(fs.readFileSync(MAP_PATH, "utf8"));

// Existing semantic dictionary (deduped). Chinese values are real strings.
const SEED = {
  brand: ["99 LABS", "99 LABS"],
  connect: ["Connect", "连接"],
  connecting: ["Connecting…", "连接中…"],
  tokenizedUS: ["Tokenized US Equities", "代币化美国股票"],
  tokenizedHK: ["Tokenized HK Equities", "代币化香港股票"],
  tokenizedUSSub: ["Underlying security reference prices and simulated token quotes.", "底层证券参考价格与模拟代币报价。"],
  tokenizedSecurityDemo: ["Tokenized Security Demo", "证券化代币 DEMO"],
  underlyingPrice: ["Underlying Reference Price", "底层参考价格"],
  simulatedQuote: ["Simulated Token Quote", "模拟代币报价"],
  buy: ["Buy", "买入"],
  sell: ["Sell", "卖出"],
  english: ["English", "English"],
  chinese: ["简体中文", "简体中文"],
  lockExit: ["Lock / Exit Demo", "锁定 / 退出演示"],
  accessPassword: ["Access Password", "访问密码"],
  enterPassword: ["Enter your access password", "请输入访问密码"],
  incorrectPassword: ["Incorrect password. Please try again.", "密码错误，请重试。"],
  checkingAccess: ["Checking access permissions…", "正在检查访问权限…"],
  search: ["Search assets / projects / docs…", "搜索资产 / 项目 / 文档…"],
  notifications: ["Notifications", "通知"],
  walletConnect: ["Connect Wallet", "连接钱包"],
  selectWallet: ["Select a wallet to continue", "选择钱包类型以继续"],
  demoMode: ["Demo mode · No real assets involved", "演示模式 · 不涉及真实资产"],
  disconnect: ["Disconnect", "断开连接"],
  myAccount: ["My Account", "我的账户"],
  certified: ["Certified", "已认证"],
  pendingCert: ["Pending Certification", "待认证"],
  home: ["Home", "首页"],
  markets: ["Markets", "市场"],
  tradeEarn: ["Trade & Earn", "交易与收益"],
  nftNodes: ["NFT Nodes", "NFT 节点"],
  governance: ["Governance", "治理"],
  docs: ["Docs & Compliance", "文档与合规"],
  institutional: ["Institutional", "机构"],
  refresh: ["Refresh", "刷新"],
  loading: ["Loading…", "加载中…"],
  noData: ["No Data Available", "暂无数据"],
  confirm: ["Confirm", "确认"],
  cancel: ["Cancel", "取消"],
  close: ["Close", "关闭"],
  success: ["Success", "成功"],
  error: ["Error", "错误"],
  mock: ["Mock", "模拟"],
  demo: ["Demo", "演示"],
  searchPlaceholder: ["Search assets / projects / docs…", "搜索资产 / 项目 / 文档…"],
  notifyCenter: ["Notification Center", "通知中心"],
  personalProfile: ["Personal Profile", "个人资料"],
  complianceStatus: ["Compliance Status", "合规状态"],
  myWallet: ["My Wallet", "我的钱包"],
  myAssets: ["My Assets", "我的资产"],
  myRights: ["My Rights", "我的权益"],
  applications: ["Applications & Orders", "申请与订单"],
  history: ["History", "历史记录"],
  security: ["Security & Support", "安全与支持"],
  enterMyAccount: ["Enter My Account →", "进入我的账户 →"],
  walletConnected: ["Wallet Connected", "钱包已连接"],
  demoNetwork: ["Demo Network", "演示网络"],
  certifiedMock: ["Certified (Mock)", "已认证（模拟）"]
};

const en = {};
const zh = {};
const phraseToKey = {};
function addEntry(key, enText, zhText) {
  if (en[key] != null && en[key] !== enText) return false;
  en[key] = enText;
  zh[key] = zhText;
  if (zhText && phraseToKey[zhText] == null) phraseToKey[zhText] = key;
  if (enText && enText !== zhText && phraseToKey[enText] == null) phraseToKey[enText] = key;
  return true;
}
for (const [key, pair] of Object.entries(SEED)) addEntry(key, pair[0], pair[1]);

const FORCE = {
  "日": ["Sun", "日"],
  "一": ["Mon", "一"],
  "二": ["Tue", "二"],
  "三": ["Wed", "三"],
  "四": ["Thu", "四"],
  "五": ["Fri", "五"],
  "六": ["Sat", "六"],
  "年": ["-", "年"],
  "月": ["", "月"],
  "港股": ["HK", "港股"],
  "美股": ["US", "美股"],
  "代码": ["Code", "代码"],
  "合计": ["Total", "合计"],
  "费": ["Fee", "费"],
  "底层": ["Underlying", "底层"],
  "组": ["sets", "组"],
  "条": ["items", "条"],
  "关闭": ["Close", "关闭"],
  "买入": ["Buy", "买入"],
  "卖出": ["Sell", "卖出"],
  "可用": ["Available", "可用"],
  "说明": ["Details", "说明"],
  "通过": ["Pass", "通过"],
  "文件不匹配": ["File mismatch", "文件不匹配"],
  "离线": ["Offline", "离线"],
  "过期": ["Expired", "过期"],
  "合法更新": ["Valid update", "合法更新"],
  "已更新": ["Updated", "已更新"],
  "已接通": ["Connected", "已接通"],
  "已确定": ["Confirmed", "已确定"],
  "待确认": ["Pending confirmation", "待确认"],
  "Demo 暂定": ["Provisional demo", "Demo 暂定"],
  "未来规划": ["Planned", "未来规划"],
  "未接通": ["Not connected", "未接通"],
  "Demo 已接通": ["Demo connected", "Demo 已接通"],
  "Demo 规则": ["Demo rules", "Demo 规则"],
  "Demo 参数": ["Demo parameter", "Demo 参数"],
  "Demo 定义": ["Demo definition", "Demo 定义"],
  "部分实现": ["Partially implemented", "部分实现"],
  "证券化代币 DEMO": ["Tokenized Security Demo", "证券化代币 DEMO"],
  "证券化代币 Demo": ["Tokenized Security Demo", "证券化代币 DEMO"],
  "· 证券化代币 DEMO": ["· Tokenized Security Demo", "· 证券化代币 DEMO"],
  "Buy 买入": ["Buy", "买入"],
  "Sell 卖出": ["Sell", "卖出"],
  "广生堂药业": ["Cosunter Pharmaceutical", "广生堂药业"],
  "方盛制药": ["Fangsheng Pharmaceutical", "方盛制药"],
  "飞天诚信": ["Feitian Technologies", "飞天诚信"],
  "神州高铁": ["China High-Speed Railway", "神州高铁"],
  "欧普康视": ["Euclid Vision", "欧普康视"],
  "绝味食品": ["Juewei Food", "绝味食品"],
  "爱德新能源": ["Aide New Energy", "爱德新能源"],
  "灵心巧手": ["Lingxin Qiaoshou", "灵心巧手"],
  "大疆创新": ["DJI", "大疆创新"],
  "小红书": ["Xiaohongshu", "小红书"],
  "先通医药-B": ["Sinotau Pharma-B", "先通医药-B"],
  "先通医药-B · 模拟申购": ["Sinotau Pharma-B · Simulated subscription", "先通医药-B · 模拟申购"],
  "inactive": ["Inactive", "未启用"],
  "running": ["Running", "运行中"],
  "ERROR": ["Error", "错误"],
  "Verified": ["Verified", "已核实"],
  "Documented": ["Documented", "已记载"],
  "Available": ["Available", "可认购"],
  "Allocation Full": ["Allocation Full", "额度已满"],
  "Mock": ["Mock", "模拟"],
  "Pending": ["Pending", "待定"],
  "Demo": ["Demo", "演示"]
};
let forceN = 0;
for (const [phrase, pair] of Object.entries(FORCE)) {
  if (!phrases.has(phrase) && !canonical.has(phrase)) continue;
  const key = "f" + String(++forceN).padStart(3, "0");
  addEntry(key, pair[0], pair[1]);
  phraseToKey[phrase] = key;
}

const missing = [];
for (const phrase of phrases.keys()) {
  if (phraseToKey[phrase]) continue;
  // Seed match on either side
  let reused = null;
  for (const [key, pair] of Object.entries(SEED)) {
    if (pair[0] === phrase || pair[1] === phrase) { reused = key; break; }
  }
  if (reused) {
    phraseToKey[phrase] = reused;
    continue;
  }
  const hit = external[phrase];
  if (!hit || typeof hit.en !== "string" || typeof hit.zh !== "string" || !hit.en.trim()) {
    missing.push(phrase);
    continue;
  }
  if (hit.en.includes("t(") || hit.zh.includes("t(")) {
    missing.push(phrase);
    continue;
  }
  const key = "p" + String(phrases.get(phrase)).padStart(4, "0");
  addEntry(key, hit.en, hit.zh);
  phraseToKey[phrase] = key;
}
if (missing.length) {
  fs.writeFileSync("/tmp/i18n/missing.json", JSON.stringify(missing, null, 2));
  console.error("Missing translations:", missing.length);
  console.error(missing.slice(0, 20));
  process.exit(2);
}

function escapeTemplate(s) {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}
function keyFor(raw) {
  const phrase = raw.trim();
  const key = phraseToKey[phrase];
  if (!key) throw new Error("No key for " + JSON.stringify(phrase));
  return key;
}
function tCall(raw) {
  return b.callExpression(b.identifier("t"), [b.stringLiteral(keyFor(raw))]);
}

// Rename parameter bindings called `t` so they do not shadow the translator.
traverse(ast, {
  Function(path) {
    const binding = path.scope.getOwnBinding("t");
    if (binding && binding.kind === "param") {
      const next = path.scope.hasBinding("tabItem") ? "tabItem2" : "tabItem";
      path.scope.rename("t", next);
    }
  }
});

// Replace strings.
traverse(ast, {
  StringLiteral(path) {
    if (!shouldTranslateString(path, path.node.value)) return;
    const call = tCall(path.node.value);
    if (path.parent.type === "JSXAttribute") {
      path.replaceWith(b.jsxExpressionContainer(call));
    } else {
      path.replaceWith(call);
    }
  },
  JSXText(path) {
    const raw = path.node.value;
    if (!raw || !raw.trim() || !shouldTranslateString(path, raw)) return;
    const nodes = [];
    if (/^\s/.test(raw)) nodes.push(b.jsxText(" "));
    nodes.push(b.jsxExpressionContainer(tCall(raw)));
    if (/\s$/.test(raw) && raw.trim().length) nodes.push(b.jsxText(" "));
    path.replaceWithMultiple(nodes);
  },
  TemplateLiteral: {
    exit(path) {
      if (rootName(path) && SKIP_ROOTS.has(rootName(path))) return;
      const { quasis, expressions } = path.node;
      const needs = quasis.some((q) => shouldTranslateQuasi(path, q.value.cooked ?? ""));
      if (!needs) return;
      const parts = [];
      for (let i = 0; i < quasis.length; i++) {
        const cooked = quasis[i].value.cooked ?? "";
        if (cooked && shouldTranslateQuasi(path, cooked)) parts.push({ k: "t", v: cooked });
        else if (cooked) parts.push({ k: "s", v: cooked });
        if (i < expressions.length) parts.push({ k: "e", v: expressions[i] });
      }
      // Collapse into a template where t() calls are expressions.
      const newQuasis = [];
      const newExprs = [];
      let buf = "";
      const flushQuasi = (tail) => {
        newQuasis.push(b.templateElement({ raw: escapeTemplate(buf), cooked: buf }, tail));
        buf = "";
      };
      if (!parts.length) return;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (part.k === "s") buf += part.v;
        else {
          flushQuasi(false);
          newExprs.push(part.k === "t" ? tCall(part.v) : part.v);
        }
      }
      flushQuasi(true);
      if (newQuasis.length !== newExprs.length + 1) {
        throw new Error("template shape broken at line " + path.node.loc?.start.line);
      }
      path.replaceWith(b.templateLiteral(newQuasis, newExprs));
    }
  }
});

// Wrap dynamic display fields so stored canonical phrases retranslate.
function shouldWrapDisplay(expr) {
  if (!expr) return false;
  if (expr.type === "CallExpression") return false;
  if (expr.type === "Identifier" && DISPLAY_ID.has(expr.name)) return true;
  if (expr.type === "MemberExpression" && !expr.computed && expr.property?.type === "Identifier" && DISPLAY_MEMBER.has(expr.property.name)) return true;
  return false;
}
traverse(ast, {
  JSXExpressionContainer(path) {
    if (path.parent.type === "JSXAttribute") {
      const n = path.parent.name?.name;
      if (!UI_ATTR.has(n)) return;
    }
    const expr = path.node.expression;
    if (!shouldWrapDisplay(expr)) return;
    path.node.expression = b.callExpression(b.identifier("t"), [expr]);
  }
});

// Convert module-level data objects/arrays that call t() into getters.
const program = ast.program;
const toConvert = [];
traverse(ast, {
  VariableDeclarator(path) {
    if (path.getFunctionParent()) return;
    if (path.node.id?.type !== "Identifier") return;
    const init = path.node.init;
    if (!init || (init.type !== "ObjectExpression" && init.type !== "ArrayExpression")) return;
    let callsT = false;
    path.traverse({
      CallExpression(p) {
        if (p.node.callee?.type === "Identifier" && p.node.callee.name === "t") callsT = true;
      }
    });
    if (!callsT) return;
    toConvert.push(path);
  }
});
const getters = [];
for (const path of toConvert) {
  const name = path.node.id.name;
  const getter = "get" + name;
  const init = path.node.init;
  const binding = path.scope.getBinding(name);
  const refs = binding ? binding.referencePaths.filter((ref) => ref.node && !ref.findParent((p) => p.isFunctionDeclaration() && p.node.id?.name === getter)) : [];
  const fn = b.functionDeclaration(
    b.identifier(getter),
    [],
    b.blockStatement([b.returnStatement(init)])
  );
  const stmt = path.parentPath;
  if (!stmt?.node || stmt.node.type !== "VariableDeclaration") continue;
  if (stmt.node.declarations.length === 1) stmt.replaceWith(fn);
  else {
    path.remove();
    stmt.insertAfter(fn);
  }
  for (const ref of refs) {
    if (!ref.node || ref.removed) continue;
    ref.replaceWith(b.callExpression(b.identifier(getter), []));
  }
  getters.push(name);
}

// Inject useLang() into PascalCase components that call t and are not the provider.
function componentName(path) {
  if (path.isFunctionDeclaration() && path.node.id && /^[A-Z]/.test(path.node.id.name)) return path.node.id.name;
  if ((path.isFunctionExpression() || path.isArrowFunctionExpression()) && path.parent.type === "VariableDeclarator" && path.parent.id?.type === "Identifier" && /^[A-Z]/.test(path.parent.id.name)) {
    return path.parent.id.name;
  }
  return null;
}
function bodyCallsT(path) {
  let hit = false;
  path.traverse({
    CallExpression(p) {
      if (p.node.callee?.type === "Identifier" && p.node.callee.name === "t") hit = true;
    }
  });
  return hit;
}
function hasOwnUseLang(path) {
  if (path.node.body.type !== "BlockStatement") return false;
  for (const st of path.node.body.body) {
    if (st.type !== "VariableDeclaration") continue;
    const text = generate(st, { compact: true, comments: false }).code;
    if (text.includes("useLang(")) return true;
  }
  return false;
}
const hookDecl = b.variableDeclaration("const", [
  b.variableDeclarator(
    b.objectPattern([b.objectProperty(b.identifier("t"), b.identifier("t"), false, true)]),
    b.callExpression(b.identifier("useLang"), [])
  )
]);
traverse(ast, {
  Function(path) {
    const name = componentName(path);
    if (!name || name === "PortablePage") return;
    if (!bodyCallsT(path)) return;
    if (hasOwnUseLang(path)) return;
    if (path.node.body.type !== "BlockStatement") {
      path.node.body = b.blockStatement([
        b.cloneNode(hookDecl, true),
        b.returnStatement(path.node.body)
      ]);
    } else {
      path.node.body.body.unshift(b.cloneNode(hookDecl, true));
    }
  }
});

// Point PortablePage at translate() and sync currentLang every render.
traverse(ast, {
  FunctionDeclaration(path) {
    if (path.node.id?.name !== "PortablePage") return;
    const body = path.node.body.body;
    let inserted = false;
    for (let i = 0; i < body.length; i++) {
      const st = body[i];
      if (st.type === "VariableDeclaration") {
        for (const d of st.declarations) {
          if (d.id?.type === "ArrayPattern" && d.id.elements?.some((el) => el?.type === "Identifier" && el.name === "lang") && !inserted) {
            body.splice(i + 1, 0, b.expressionStatement(
              b.assignmentExpression("=", b.identifier("currentLang"), b.identifier("lang"))
            ));
            inserted = true;
          }
          if (d.id?.type === "Identifier" && d.id.name === "t") {
            d.init = b.arrowFunctionExpression(
              [b.identifier("input")],
              b.callExpression(b.identifier("translate"), [b.identifier("lang"), b.identifier("input")])
            );
          }
        }
      }
    }
    if (!inserted) throw new Error("PortablePage lang binding not found");
  }
});

// Replace old DICT + tKey with the generated runtime. Keep LangContext and useLang.
const dictDecl = ast.program.body.find((st) => st.type === "VariableDeclaration" && st.declarations.some((d) => d.id?.name === "DICT"));
if (!dictDecl) throw new Error("DICT missing");
function objOf(entries) {
  return b.objectExpression(entries.map(([k, v]) => b.objectProperty(b.identifier(k), b.stringLiteral(v))));
}
dictDecl.declarations[0].init = b.objectExpression([
  b.objectProperty(b.identifier("en"), objOf(Object.entries(en))),
  b.objectProperty(b.identifier("zh"), objOf(Object.entries(zh)))
]);

const phraseDecl = b.variableDeclaration("const", [
  b.variableDeclarator(
    b.identifier("PHRASE_TO_KEY"),
    b.objectExpression(Object.entries(phraseToKey).map(([phrase, key]) => b.objectProperty(b.stringLiteral(phrase), b.stringLiteral(key))))
  )
]);
const runtime = parser.parse(`
let currentLang = "en";
function translate(lang, input) {
  if (typeof input !== "string") return input;
  const table = (DICT[lang] || DICT.en);
  if (Object.prototype.hasOwnProperty.call(DICT.en, input)) return table[input] ?? DICT.en[input] ?? input;
  const key = PHRASE_TO_KEY[input];
  if (key) return table[key] ?? DICT.en[key] ?? input;
  return input;
}
function t(input) { return translate(currentLang, input); }
`, { sourceType: "module" }).program.body;

const tKeyIdx = ast.program.body.findIndex((st) => st.type === "FunctionDeclaration" && st.id?.name === "tKey");
const insertAt = tKeyIdx >= 0 ? tKeyIdx : ast.program.body.indexOf(dictDecl) + 1;
ast.program.body.splice(insertAt, 0, phraseDecl, ...runtime);

const output = generate(ast, {
  jsescOption: { minimal: true },
  compact: false,
  comments: true,
  retainLines: false
}, code).code;

fs.writeFileSync(OUT, output);
console.log(JSON.stringify({
  out: OUT,
  bytes: output.length,
  keys: Object.keys(en).length,
  phraseLinks: Object.keys(phraseToKey).length,
  getters
}, null, 2));
