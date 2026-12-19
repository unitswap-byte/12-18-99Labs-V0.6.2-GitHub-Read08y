// @ts-nocheck
// 99 Labs V0.6.2 — TanStack Start route, imported by src/routes/index.tsx.
// Admin copy is stored in PostgreSQL; private configuration belongs in server environment variables.
"use client";

import React, { createContext, useContext, useState as useLangState } from "react";
import { getPublicContent, siteAccess } from "./src/lib/content.functions";
import { previewPathPrefix } from "./src/lib/preview-path-prefix";

type DocLang = "en" | "zh";

type Block = { heading?: string; paragraphs: string[] };

function whitepaperBlocks(lang: DocLang): { title: string; kicker: string; blocks: Block[] } {
  if (lang === "zh") {
    return {
      title: "99 Labs 演示白皮书",
      kicker: "99 LABS  ·  DEMO  ·  非正式发行文件",
      blocks: [
        {
          paragraphs: [
            "以下内容仅供授权访问者在线预览。它不是招股书、不是监管备案，也不构成任何证券、代币或投资产品的要约、招揽或投资建议。",
            "演示站内的价格、申购、持仓、节点奖励和治理权重均为模拟数据。完成操作不会产生真实权益，也不会对接真实经纪账户。",
          ],
        },
        {
          heading: "平台在演示什么",
          paragraphs: [
            "99 Labs 演示把 Pre-IPO 份额、已上市股票参考价格和监控节点放在同一个界面里：市场、IPO 中心、交易与收益、NFT 节点、治理、文档与机构和账户。",
            "香港与美国 IPO 日历来自公开资料缓存，约 45 分钟刷新一次。缺少官方确认日期时，日历保持空白，不编造预期。",
          ],
        },
        {
          heading: "文档访问",
          paragraphs: [
            "本演示站仅提供在线查阅，不提供文件或源码下载服务。",
            "IPO 日历展示公开资料索引，可通过项目原始来源核对。",
          ],
        },
        {
          heading: "使用边界",
          paragraphs: [
            "请把所有金额、份额、认证状态和奖励都当成 Demo。需要核对某家公司时，请点项目卡片上的原始来源链接。",
            "若正式白皮书日后发布，应以盖章 PDF 或监管披露文件为准。本文件可以被替换，不代表 99 Labs 已完成任何发行。",
          ],
        },
      ],
    };
  }
  return {
    title: "99 Labs Demo Whitepaper",
    kicker: "99 LABS  ·  DEMO  ·  NOT AN OFFERING",
    blocks: [
      {
        paragraphs: [
          "This content is available for online review by authorized demo visitors only. It is not a prospectus, not a regulatory filing, and not an offer, solicitation, or investment recommendation.",
          "Prices, subscriptions, balances, node rewards, and governance weights inside the demo are simulated. Actions do not create real entitlements and do not connect to a brokerage account.",
        ],
      },
      {
        heading: "What the demo shows",
        paragraphs: [
          "The demo places Pre-IPO exposure, listed-equity reference prices, and monitoring nodes in one interface: Markets, IPO Center, Trade & Earn, NFT Nodes, Governance, Docs, Institutional, and Account.",
          "Hong Kong and US IPO dates come from a public-source cache that refreshes about every 45 minutes. Unconfirmed dates stay off the calendar.",
        ],
      },
      {
        heading: "Document access",
        paragraphs: [
          "The demo provides online review only; it does not offer file or source-code downloads.",
          "The IPO calendar displays public-source indexes; original information can be checked through source links.",
        ],
      },
      {
        heading: "Limits",
        paragraphs: [
          "Treat every amount, share count, certification state, and reward as a demo. To check a company, use the source link on its card.",
          "If an official whitepaper is published later, that stamped PDF or regulatory disclosure controls. This file can be replaced and does not mean an offering is open.",
        ],
      },
    ],
  };
}

const COMPLIANCE: Record<string, { en: Block[]; zh: Block[] }> = {
  sec: {
    en: [{ paragraphs: ["Demo note only. This card illustrates how a US broker-dealer framework might be described. It is not an SEC registration, exemption claim, or legal opinion."] }],
    zh: [{ paragraphs: ["仅供演示。这张卡片用来说明美国经纪商框架在界面里如何呈现，不是 SEC 注册、豁免声明或法律意见。"] }],
  },
  finra: {
    en: [{ paragraphs: ["Demo note only. Pre-IPO access rules shown in the product are simulated gates. They do not admit anyone to a real private placement."] }],
    zh: [{ paragraphs: ["仅供演示。产品里的 Pre-IPO 准入是模拟闸门，不会让任何人进入真实私募或配售。"] }],
  },
  sipc: {
    en: [{ paragraphs: ["Demo note only. Custody labels in the interface do not mean assets are held by a SIPC member or any custodian."] }],
    zh: [{ paragraphs: ["仅供演示。界面上的托管标签不表示资产由 SIPC 成员或任何托管机构持有。"] }],
  },
  sfc: {
    en: [{ paragraphs: ["Demo note only. Hong Kong compliance copy is illustrative. It is not an SFC licence, circular, or authorization."] }],
    zh: [{ paragraphs: ["仅供演示。香港合规文案仅作界面示意，不是证监会牌照、通函或认可文件。"] }],
  },
  opinion: {
    en: [{ paragraphs: ["Demo template only. The user opinion letter is a placeholder layout. It has no signatory, no firm, and no legal effect."] }],
    zh: [{ paragraphs: ["仅供演示。用户意见书是版式占位，没有签署方、没有律所，也没有法律效力。"] }],
  },
};

// ===== Unified Bilingual Dictionary =====
const DICT = {
  en: {
    brand: "99 LABS",
    adminEntry: "ADMIN",
    lockSite: "Lock",
    connect: "Connect",
    connecting: "Connecting…",
    tokenizedUS: "Tokenized US Equities",
    tokenizedHK: "Tokenized HK Equities",
    tokenizedUSSub: "Underlying security reference prices and simulated token quotes.",
    tokenizedSecurityDemo: "Tokenized Security Demo",
    underlyingPrice: "Underlying Reference Price",
    simulatedQuote: "Simulated Token Quote",
    buy: "Buy",
    sell: "Sell",
    english: "English",
    chinese: "简体中文",
    lockExit: "Lock / Exit Demo",
    accessPassword: "Access Password",
    enterPassword: "Enter your access password",
    incorrectPassword: "Incorrect password. Please try again.",
    checkingAccess: "Checking access permissions…",
    search: "Search assets / projects / docs…",
    notifications: "Notifications",
    walletConnect: "Connect Wallet",
    selectWallet: "Select a wallet to continue",
    demoMode: "Demo mode · No real assets involved",
    disconnect: "Disconnect",
    myAccount: "My Account",
    certified: "Certified",
    pendingCert: "Pending Certification",
    home: "Home",
    markets: "Markets",
    tradeEarn: "Trade & Earn",
    nftNodes: "NFT Nodes",
    governance: "Governance",
    docs: "Docs & Compliance",
    institutional: "Institutional",
    refresh: "Refresh",
    loading: "Loading…",
    noData: "No Data Available",
    confirm: "Confirm",
    cancel: "Cancel",
    close: "Close",
    success: "Success",
    error: "Error",
    mock: "Mock",
    demo: "Demo",
    searchPlaceholder: "Search assets / projects / docs…",
    notifyCenter: "Notification Center",
    personalProfile: "Personal Profile",
    complianceStatus: "Compliance Status",
    myWallet: "My Wallet",
    myAssets: "My Assets",
    myRights: "My Rights",
    applications: "Applications & Orders",
    history: "History",
    security: "Security & Support",
    enterMyAccount: "Enter My Account →",
    walletConnected: "Wallet Connected",
    demoNetwork: "Demo Network",
    certifiedMock: "Certified (Mock)",
    f001: "Sun",
    f002: "Mon",
    f003: "Tue",
    f004: "Wed",
    f005: "Thu",
    f006: "Fri",
    f007: "Sat",
    f008: "-",
    f009: "",
    f010: "HK",
    f011: "US",
    f012: "Code",
    f013: "Total",
    f014: "Underlying",
    f015: "sets",
    f016: "items",
    f017: "Close",
    f018: "Buy",
    f019: "Sell",
    f020: "Available",
    f021: "Details",
    f022: "Pass",
    f023: "File mismatch",
    f024: "Offline",
    f025: "Expired",
    f026: "Valid update",
    f027: "Updated",
    f028: "Confirmed",
    f029: "Pending confirmation",
    f030: "Provisional demo",
    f031: "Not connected",
    f032: "Demo connected",
    f033: "Demo rules",
    f034: "Demo parameter",
    f035: "Demo definition",
    f036: "Partially implemented",
    f037: "Tokenized Security Demo",
    f038: "· Tokenized Security Demo",
    f039: "Buy",
    f040: "Sell",
    f041: "Cosunter Pharmaceutical",
    f042: "Fangsheng Pharmaceutical",
    f043: "Feitian Technologies",
    f044: "China High-Speed Railway",
    f045: "Euclid Vision",
    f046: "Juewei Food",
    f047: "Aide New Energy",
    f048: "Lingxin Qiaoshou",
    f049: "DJI",
    f050: "Xiaohongshu",
    f051: "Sinotau Pharma-B",
    f052: "Sinotau Pharma-B · Simulated subscription",
    f053: "Inactive",
    f054: "Running",
    f055: "Error",
    f056: "Verified",
    f057: "Documented",
    f058: "Available",
    f059: "Allocation Full",
    f060: "Mock",
    f061: "Pending",
    f062: "Demo",
    p0001: "Listing Application Filed",
    p0002: "Expected Offering / Pricing Pending",
    p0003: "Offering Open",
    p0004: "Upcoming Listing",
    p0005: "Postponed or Withdrawn",
    p0006: "Filing Documents",
    p0007: "Subscription Opens",
    p0008: "Subscription Closes",
    p0009: "Postponed / Withdrawn",
    p0010: "Application Filed",
    p0011: "Pending Listing (Grey Market)",
    p0012: "No successful update yet",
    p0013: "Just Updated",
    p0014: "45-Minute Cache",
    p0015: "Last Successful Cache",
    p0017: "Unified Public IPO Data Service",
    p0018: "Last successful update:",
    p0019: "(display time) · Request-driven server cache: 45 minutes",
    p0021: "Offering Price Range",
    p0022: "Expected Listing Date",
    p0023: "Filing Date",
    p0024: "US Eastern Time (ET)",
    p0025: "Hong Kong Time (HKT)",
    p0026: "· Updated",
    p0027: "Month View",
    p0028: "List View",
    p0031: "HK = Hong Kong Time (HKT) · US = US Eastern Time (ET)",
    p0041: "Corresponding offerings",
    p0042: "No verified events on this date",
    p0043: "Unconfirmed expected dates are not written to the calendar.",
    p0044: "No verified calendar events under the current filter",
    p0045: "When data is missing, the empty state is kept and no expected dates are generated.",
    p0046: "Confirmed by source materials",
    p0047: "Expected date (unconfirmed)",
    p0048: "· View source materials ↗",
    p0049: "Search company / code / news…",
    p0050: "Newest first ↓",
    p0051: "Earliest first ↑",
    p0052: "Related offerings:",
    p0053: "· Original text ↗",
    p0054: "No verified news under the current filter",
    p0055: "Only summary indexes of official documents are generated; third-party news is not copied in full.",
    p0056: "No simulated IPO subscription records for the current wallet",
    p0057: "After a simulated subscription, records sync here and to My Account automatically.",
    p0059: "Hong Kong IPOs",
    p0060: "US IPOs",
    p0061: "IPO Calendar",
    p0062: "Subscription Records",
    p0063: "IPO News",
    p0064: "Cloud IPO HTTP",
    p0065: "No successful cloud data",
    p0066: "Unable to update for now; showing the latest successful data",
    p0067: "IPO data service temporarily unavailable:",
    p0068: "Unknown error",
    p0069: "Simulated Subscription",
    p0070: "No verified offerings under the current filter",
    p0071: "Offering dates or statuses not confirmed by official documents are not filled in.",
    p0072: "Scope: documents from the last 30 days and confirmed events in the next 30 days. An S-1 / F-1 only means filing documents have been submitted and cannot by itself be treated as a public subscription; undisclosed prices and dates are shown uniformly as “Pending”.",
    p0073: "Fetching SEC EDGAR public filings…",
    p0074: "The first request may take a few seconds.",
    p0075: "No successfully retrieved and verifiable US offerings for the current status",
    p0076: "Public sources have no confirmable records under this filter; simulated stand-ins for real offerings are not generated.",
    p0077: "Close Subscription Dialog",
    p0079: "Mock flow · No broker order is submitted",
    p0080: "Subscription lots (50 shares per lot)",
    p0081: "Simulated Reserved Amount",
    p0082: "Confirm Simulated Subscription",
    p0083: "Live Reference",
    p0084: "Delayed Reference",
    p0085: "Cached Reference",
    p0086: "Simulated Data",
    p0087: "Data Unavailable",
    p0088: "Ethereum",
    p0089: "Wrapped Ether",
    p0090: "Tether USD",
    p0091: "USD Coin",
    p0092: "Wrapped Bitcoin",
    p0093: "Bitcoin (native asset)",
    p0094: "UNISWAP_API_KEY is not configured or a live quote is unavailable; prices are for Demo only and do not reflect the current market.",
    p0095: "Official product mapping verified. Full contract addresses and available routes are resolved dynamically by the server. Real trades are not executed when they are not currently configured.",
    p0096: "Official asset names verified; 99 Labs dTOKEN is a Mock ledger asset only.",
    p0097: "NFT identity credential",
    p0098: "Node identity, tier, and admission credential",
    p0099: "Ecosystem reward token",
    p0100: "IDO eligibility, node-task rewards, and ecosystem incentives",
    p0101: "Governance rights token",
    p0102: "IPO / Pre-IPO eligibility and primary governance weight",
    p0103: "Tencent Holdings",
    p0104: "Alibaba Group-W",
    p0105: "Meituan-W",
    p0106: "Xiaomi Corporation-W",
    p0107: "BYD Company",
    p0108: "Hong Kong Exchanges and Clearing",
    p0109: "AIA Group",
    p0110: "NetEase-S",
    p0111: "Microsoft",
    p0112: "Apple",
    p0113: "Alphabet",
    p0114: "Amazon",
    p0115: "Meta",
    p0116: "Tesla",
    p0117: "Broadcom",
    p0119: "Tokenized security Demo referencing US-listed equities; issuance network, contracts, and legal rights are all pending confirmation.",
    p0121: "Tokenized security Demo referencing Hong Kong-listed equities; the underlying price and the token quote are separate fields.",
    p0122: "IPO Center",
    p0123: "Displays public offering information and provides simulated subscriptions. It does not connect a broker account and does not submit a real subscription.",
    p0124: "Pre-IPO Private Equity",
    p0125: "A tokenization concept and simulated subscription for economic interests in pre-listing equity. Membership is an independent Mock status, and formal rules are pending confirmation.",
    p0126: "border-slate-700 bg-slate-900 text-slate-400",
    p0127: "border-purple-800 bg-purple-950/50 text-purple-300",
    p0128: "border-emerald-800 bg-emerald-950/50 text-emerald-300",
    p0129: "border-amber-800 bg-amber-950/50 text-amber-300",
    p0130: "border-blue-800 bg-blue-950/50 text-blue-300",
    p0131: "Demo trend",
    p0133: "Issuance pending confirmation",
    p0134: "Watchlist",
    p0135: "Underlying security reference price",
    p0136: "Demo snapshot · Not a live quote",
    p0137: "Simulated token quote",
    p0138: "Independent quote field",
    p0139: "Official mapping verified",
    p0141: "→ Ondo",
    p0142: "→ 99 Labs",
    p0143: "Contract / route: UNAVAILABLE · Real trades are not executed when a dynamic server result has not been obtained",
    p0144: "Ondo official materials ↗",
    p0145: "Ondo mapping: UNAVAILABLE · No verifiable official HK equity mapping was found; an “on” suffix is not added on our own.",
    p0146: "% · Demo",
    p0147: "Asset details →",
    p0151: "The underlying security is a reference underlier only. The token quote is an independent Mock field and does not mean an FX conversion has been completed or that real reserves exist.",
    p0152: "Network, smart contract address, issuer, custody arrangement, and securities legal rights:",
    p0154: "Data basis: product Demo snapshot, 2026-11-18; not a basis for investment or trading.",
    p0155: "SpaceX",
    p0156: "Extremely High",
    p0157: "OpenAI",
    p0158: "xAI",
    p0159: "Very High",
    p0160: "Anthropic",
    p0161: "ByteDance",
    p0162: "MARKETS · WEB3 SECURITIES",
    p0163: "02 Securities Markets",
    p0164: "Real underlying security references × simulated tokenized securities. All buys and sells are local Mock orders.",
    p0166: "Pre-IPO membership access · Independent Mock status",
    p0167: "Specific eligibility rules are not yet confirmed. This only demonstrates the access toggle and does not infer any real threshold.",
    p0168: "✓ Demo membership enabled",
    p0169: "Enable Demo membership status",
    p0170: "Pre-IPO premier RWA tokenization marketplace",
    p0171: "The original five assets and the independent simulated subscription flow are fully retained.",
    p0172: "Valuation:",
    p0173: "Minimum:",
    p0174: "10 USDT",
    p0175: "Heat:",
    p0176: "Watchlist:",
    p0177: "Sentiment:",
    p0178: "Simulate Demo Trade",
    p0179: "Demo membership required",
    p0180: "Dimension",
    p0181: "Traditional Pre-IPO",
    p0182: "99 Labs target mechanism",
    p0183: "Minimum investment",
    p0184: "$100,000+ is typical",
    p0185: "10 USDT (original Demo setting, pending verification)",
    p0186: "Liquidity window",
    p0187: "Usually locked for a long period",
    p0188: "Secondary trading is the target, pending compliance and technical verification",
    p0189: "Trading hours",
    p0190: "Manual process on business days",
    p0191: "24/7 target mechanism",
    p0192: "Settlement efficiency",
    p0193: "15–30 business days is typical",
    p0194: "T+0 target mechanism",
    p0195: "Look-through and risk control",
    p0196: "Primarily offline KYC",
    p0197: "Target: associate KYC/KYT with on-chain addresses",
    p0198: "Search name / code / token…",
    p0199: "Current wallet · Unified activity records",
    p0200: "No simulated records for this activity",
    p0201: "Enter a quantity greater than 0 with at most 4 decimal places",
    p0202: "Insufficient simulated balance",
    p0203: "Insufficient simulated holdings",
    p0204: "Tokenized security Mock order",
    p0206: "Token Demo quote",
    p0207: "Simulated balance",
    p0208: "Current simulated holdings",
    p0209: "Quantity (up to 4 decimal places)",
    p0210: "Estimated amount",
    p0211: "Fee (Demo rate 0.25%)",
    p0212: "Estimated payment",
    p0213: "Estimated proceeds",
    p0214: "Confirm simulation",
    p0217: "A. Profile",
    p0218: "B. Compliance status",
    p0219: "C. Wallet",
    p0220: "D. My assets",
    p0221: "E. DeFi / NFT",
    p0222: "F. My entitlements",
    p0223: "G. Applications and orders",
    p0224: "H. History",
    p0225: "I. Security and support",
    p0226: "1. KYC identity verification",
    p0227: "Mock identity verification; real identity documents are not collected",
    p0228: "2. Jurisdiction and suitability",
    p0229: "Mock questionnaire and restricted-jurisdiction check",
    p0230: "3. Wallet Binding",
    p0231: "Mock signature binding; private keys or seed phrases are not requested",
    p0232: "4. KYT wallet risk screening",
    p0233: "Mock on-chain risk check",
    p0234: "MY ACCOUNT · ADMISSION / ASSETS / ORDERS",
    p0238: "User profile",
    p0239: "Country / region",
    p0240: "Investor type",
    p0241: "Mock profile · Real identity data is not stored",
    p0242: "Guest → Connect Wallet → KYC → Suitability → Wallet Binding → KYT → Admission complete. Everything below is a Mock demo and does not constitute an actual compliance approval.",
    p0243: "✓ Mock completed",
    p0244: "Please connect a wallet first",
    p0245: "Please complete the previous step first",
    p0246: "Start Mock check",
    p0247: "✓ Account admission complete (Mock)",
    p0248: "Status",
    p0249: "Connected",
    p0250: "Not connected",
    p0251: "Wallet type",
    p0252: "Address",
    p0253: "USDT simulated balance",
    p0254: "HKD simulated balance",
    p0255: "USDT available simulated balance",
    p0256: "HKD available simulated balance",
    p0257: "No simulated holdings",
    p0258: "Pre-IPO membership access (Mock)",
    p0259: "Independent status; formal eligibility rules are not confirmed.",
    p0260: "Governance credential",
    p0261: "Quota tier",
    p0262: "Governance power",
    p0263: "IDO eligibility",
    p0265: "No simulated applications or orders",
    p0266: "No simulated trade history",
    p0267: "99N identity credential",
    p0269: "· Self-operated binding",
    p0270: "· Custodial lock",
    p0271: "Available / staked",
    p0272: "Governance weight:",
    p0273: "LP position:",
    p0275: "Checker report:",
    p0277: "Eligibility: IDO pending configuration · IPO",
    p0278: "· Pre-IPO",
    p0279: "Reset Demo data for the current wallet",
    p0280: "Security settings",
    p0281: "Two-factor authentication",
    p0282: "Device management",
    p0283: "Notification settings",
    p0284: "Support / tickets",
    p0285: "Help Center",
    p0286: "Original retained",
    p0287: "· Fee",
    p0288: "NFT purchase",
    p0289: "NFT staking",
    p0290: "IDO participation",
    p0291: "Claim rewards",
    p0292: "Reserved activity-record interface",
    p0293: "The unified model already supports the following types, but the business logic is not implemented, so no user records are generated.",
    p0294: "No records · Not connected",
    p0295: "Independent Mock status; eligibility rules pending business confirmation",
    p0296: "Invalid quantity format",
    p0297: "Simulated fill; the unified ledger has been updated",
    p0298: "Subscription lots must be a positive integer",
    p0299: "Insufficient HKD simulated balance",
    p0301: "Simulated IPO subscription has been written to the unified ledger",
    p0302: "Simulated Pre-IPO subscription amount must be at least 10 USDT",
    p0303: "Insufficient USDT simulated balance",
    p0304: "Simulated Pre-IPO subscription has been written to the unified ledger",
    p0305: "The order wallet does not match the current wallet",
    p0306: "A Sepolia mint cannot be used as a Mock debit order",
    p0307: "This 99N order has already been posted and cannot be minted or debited again",
    p0308: "99N Genesis Node Sale",
    p0309: "99N has been added to NFT holdings and synced to the unified records",
    p0310: "Native BTC and WBTC must not be treated as the same asset; this Demo does not support BTC cross-chain conversion",
    p0311: "Enter a valid swap amount",
    p0312: "Mock execution · Reference data",
    p0313: "Mock swap completed, received",
    p0314: "Insufficient available simulated balance",
    p0315: "Single-token staking",
    p0316: "Mock staking · Demo reward parameters",
    p0317: "Mock stake recorded",
    p0318: "Insufficient simulated holdings available to redeem",
    p0319: "Single-token redemption",
    p0320: "Mock redemption recorded",
    p0321: "Insufficient simulated balance for both tokens",
    p0322: "Liquidity",
    p0323: "Mock LP · Pool reference",
    p0324: "Mock liquidity added",
    p0325: "No simulated LP position for this pool",
    p0326: "Mock liquidity removed",
    p0327: "Class C Demo Node NFT",
    p0328: "Claimed 1 test NFT; no real purchase is involved",
    p0329: "Not enough available NFTs",
    p0330: "RWA Checker self-operated node",
    p0331: "Self-operated Checker bound (Mock)",
    p0332: "Mock scheduled task",
    p0333: "SHA-256 compared with the Mock registered version",
    p0334: "Authorized Mock data-service response check",
    p0335: "Mock report publish time and validity period check",
    p0336: "Mock signature, authorization update, and version-record check",
    p0337: "Node is not running",
    p0338: "Custody record does not exist",
    p0339: "RWA Checker self-operated check",
    p0340: "RWA Checker custody check",
    p0341: "· Monitoring report generated",
    p0342: "Mock check complete; logs, reports, and claimable rewards have been updated",
    p0343: "level requires",
    p0344: "available NFTs; bound or already custodied NFTs cannot be reused",
    p0345: "level delegated custody",
    p0346: "Mock custody",
    p0347: "days · reward parameters",
    p0348: "% (not APY)",
    p0349: "Custody has started; the NFT is locked",
    p0350: "Not yet due; the NFT remains locked",
    p0351: "Custody has matured; the NFT is unlocked",
    p0352: "No rewards available to claim",
    p0353: "Node task rewards",
    p0354: "Mock node rewards claimed",
    p0355: "This wallet has already voted on this proposal",
    p0356: "This wallet has no governance weight available",
    p0357: "Mock governance vote ·",
    p0358: "Mock governance vote written to the unified record",
    p0359: "Please connect a Demo wallet first",
    p0360: "Purchase quantity must be a positive integer",
    p0361: "99N Genesis Sale is sold out",
    p0362: "Tier 1 is limited to Mock whitelist wallets",
    p0363: "This wallet has reached Tier",
    p0364: "purchase limit",
    p0365: "units",
    p0366: "Quantity exceeds Tier",
    p0367: "per-wallet purchase limit",
    p0368: "units; cross-tier purchases cannot be used to bypass the limit",
    p0369: "Remaining total inventory is insufficient; overselling is prohibited",
    p0370: "99N Mock purchase successful",
    p0371: "Sold out",
    p0372: "In progress",
    p0373: "Ended",
    p0374: "Not started",
    p0375: "99 LABS SELF-OPERATED · GENESIS SALE",
    p0376: "99N Genesis Sale",
    p0377: "99-tier price ladder | 98,901 99N NFTs | Mock simulated sale",
    p0379: "Mock sale",
    p0380: "Sepolia test",
    p0381: "Why buy 99N?",
    p0382: "NFT node identity",
    p0383: "Participation credential for RWA Checker tasks",
    p0384: "Asset-proof verification",
    p0385: "Monitors file integrity, availability, and timeliness",
    p0386: "Self-operated",
    p0387: "Bind a device and receive authorized Mock tasks",
    p0388: "Delegated custody",
    p0389: "Assigned to an operator by S/A/B/C grade",
    p0390: "Valid service contribution",
    p0391: "Produces logs, exception alerts, and monitoring reports",
    p0392: "99K eligibility",
    p0393: "Calculated in the future from real service and formal rules; currently Mock only",
    p0394: "99N is a technical participation credential, not a securities business license; future rewards must not be paid directly from proceeds of subsequent NFT purchases.",
    p0395: "Current Tier",
    p0396: "Current price",
    p0397: "Next Tier",
    p0398: "Remaining in current tier",
    p0399: "Total issuance",
    p0400: "Simulated allocation",
    p0401: "Stage",
    p0402: "Theoretical raise",
    p0403: "Preset 99-tier price curve",
    p0404: "Strict geometric progression; each tier increases by about",
    p0405: "Not a secondary-market valuation or a promise of returns",
    p0406: "T42 cap lifted",
    p0407: "Tier 1—33",
    p0408: "Tier 34—66",
    p0409: "Tier 67—99",
    p0410: "Tier",
    p0411: "Price",
    p0412: "Allocated / remaining",
    p0413: "Theoretical raise per tier",
    p0414: "Cumulative theoretical raise",
    p0415: "Wallet purchase limit",
    p0416: "Tiered purchase limits lifted",
    p0417: "Subscription",
    p0418: "Mock whitelist",
    p0419: "Not whitelisted",
    p0420: "Revoke Mock whitelist",
    p0421: "Grant Mock whitelist to the current wallet",
    p0422: "Simulated USDT balance:",
    p0423: "Wallet purchase limit:",
    p0424: "Tiered purchase limits lifted (still subject to inventory and balance)",
    p0425: "Simulated filled amount:",
    p0426: "99N purchase quantity",
    p0427: "Order preview",
    p0428: "Total:",
    p0429: "Confirm Mock purchase",
    p0430: "Sale Tiers 1–99 represent only price, inventory, and purchase limits; node grades S/A/B/C are post-purchase operating and custody conditions. The two grading systems must not be mixed.",
    p0431: "MetaMask not detected",
    p0433: "Connection cancelled or failed",
    p0434: "Switched to Ethereum Sepolia (11155111)",
    p0435: "Sepolia switch failed; please confirm in the wallet",
    p0436: "99 Labs Sepolia 99N test authorization",
    p0437: "Test authorization signature completed",
    p0438: "Signature cancelled or failed",
    p0439: "Ethereum Sepolia test entry",
    p0440: "CONTRACT NOT DEPLOYED",
    p0441: "Chain ID 11155111. The testnet is used only for minting, authorization, and lock verification, and does not collect real funds of $500—$7,000.",
    p0442: "Connect MetaMask",
    p0443: "Switch to Sepolia",
    p0444: "Test signature",
    p0445: "No wallet address yet",
    p0446: "· Signed",
    p0447: "Test mint: awaiting contract deployment",
    p0448: "Implementation status",
    p0449: "✓ MetaMask connection, signing, and network-switch entry points",
    p0450: "✓ Source code for the ERC-1155 contract and the custody-lock contract",
    p0451: "✓ Design for total supply, order replay protection, and batch balances",
    p0452: "— Contract address / mint transaction: not yet deployed",
    p0453: "Blocker: no user-approved deployment account, Sepolia RPC, or test ETH.",
    p0454: "Sepolia Etherscan ↗",
    p0455: "99 LABS RESONANCE PROGRAM",
    p0456: "99 Labs ecosystem resonance",
    p0457: "Institutional and ecosystem-partner whitelist → 99-tier 99N sale → self-operated nodes or delegated custody → 99K rewards and subsequent IDO eligibility.",
    p0458: "99N → 99K path",
    p0459: "99N provides node identity; completing authorized Mock verification tasks creates claimable 99K. The first purchase round does not require holding 99K in advance.",
    p0460: "99N → 99C eligibility path",
    p0461: "After an independent eligibility lock and review, 99N ecosystem identity can connect to 99C-related primary assets and governance eligibility; specific quotas remain configured in the back office.",
    p0462: "The 30-day ecosystem eligibility lock and S/A/B/C node custody lockups are different mechanisms. They do not currently occupy the same NFT automatically or double-count eligibility; the formal eligibility-lock action is not yet connected.",
    p0463: "99N NFT | 99-tier node sale mechanism",
    p0464: "Using the tiered pricing and lower-tier purchase limits of Aethir node licenses as a reference, 99 Labs builds a self-operated 99N Demo: 99 tiers, 999 units per tier, and a theoretical total of 98,901. Sale Tiers are fully separate from node operating grades S/A/B/C.",
    p0465: "Starting price",
    p0466: "Final-tier price",
    p0467: "Per-tier increase",
    p0468: "Program-calculated",
    p0469: "Sole Demo calculation basis",
    p0470: "P(t) = 500 × (7000 / 500)^((t−1)/98). On-page fill prices are rounded to the cent. The strict formula gives Tier 42",
    p0471: ", Tier 50",
    p0472: ", total",
    p0473: "; versus the reference chart provided this round",
    p0474: "differs by",
    p0475: ". The reference chart uses another per-tier rounding basis. To prevent two prices on the same order, Demo fills use the strict formula throughout. The chart below is a 99 Labs reference table regenerated from that formula and does not copy the prior brand graphic.",
    p0476: "Program-generated reference chart for the 99N sale plan; click to enlarge",
    p0477: "Program-generated reference chart for the 99N sale plan · click to enlarge",
    p0478: "Quantity",
    p0479: "Cumulative",
    p0480: "Tiered purchase limits are lifted from tier 42",
    p0481: "Participation flow",
    p0482: "Connect wallet → check eligibility → select quantity → cross-tier order preview → Mock confirmation or Sepolia test mint → 99N is added to NFT holdings.",
    p0483: "Use and risk",
    p0484: "99N can enter the self-operated Checker, delegated custody, and ecosystem eligibility paths. It is not a securities business license; theoretical fundraising, ladder prices, and future rights do not represent actual fills, investment returns, or regulatory approval.",
    p0485: "Verified every Monday at 09:00 (Hong Kong time); Refresh supported",
    p0486: "Request failed; retain No Data Available and do not generate projects.",
    p0487: "Official source",
    p0488: "Officially disclosed raise",
    p0489: "Allocation / Vesting",
    p0490: "Verification",
    p0491: "· Open official project page ↗",
    p0492: "DAO Maker official project window",
    p0493: "Reading Last Successful Cache",
    p0494: "Refreshing…",
    p0495: "Manual verification",
    p0496: "Status:",
    p0497: "Loading",
    p0498: "· Last attempt:",
    p0499: "Last success:",
    p0500: "No successful cache yet",
    p0501: "Source:",
    p0502: "DAO Maker official Launchpad ↗",
    p0503: "The past three months and the next three months",
    p0504: "Only projects with an official source and a verifiable date are shown",
    p0505: "There are no verifiable official projects in the current window. Unconfirmed dates, prices, allocations, and vesting are not estimated.",
    p0506: "DAO Maker official historical cases",
    p0507: "Historical reference only, with a traceable source; not mixed into the current project window",
    p0508: "Six-month rolling project calendar",
    p0509: "Window:",
    p0510: "to",
    p0511: "Reading",
    p0512: ". Events are created only for officially confirmed dates; historical cases do not occupy the current calendar.",
    p0513: "No verified calendar events in the current window",
    p0514: "Promotional previews and unconfirmed dates are not written as confirmed events.",
    p0515: "The 99N initial sale does not require holding 99K. The 99K threshold for external IDOs is not yet configured, so no false participation records are generated.",
    p0516: "No 99N sale, IDO, or claim records yet",
    p0517: "A. Genesis Sale",
    p0518: "B. Resonance",
    p0519: "C. Project plaza",
    p0520: "D. June calendar",
    p0521: "E. My records",
    p0522: "Rules and the 99-tier table",
    p0523: "99N Genesis Sale is currently the only executable Launchpad purchase flow. The DAO Maker section shows only official sources and an accurate empty state. The Sepolia contract is not yet deployed, and the page will not mark testnet readiness as live.",
    p0524: "TRADE & EARN · MOCK EXECUTION",
    p0525: "02 Trade & Earn",
    p0526: "A. Trade",
    p0527: "B. DeFi",
    p0528: "C. Launchpad",
    p0529: "Balance",
    p0530: "Estimated receive",
    p0531: "Minimum estimated receive (0.5% Demo slippage):",
    p0532: "Confirm Mock swap",
    p0533: "Quote summary",
    p0534: "Awaiting quote",
    p0535: "Network: Ethereum · Execution fee: 0.30% (Demo)",
    p0536: "Gas estimate:",
    p0537: "Temporarily unavailable",
    p0538: "Updated:",
    p0539: "Show technical details",
    p0540: "Route:",
    p0541: "Sell contract:",
    p0542: "No EVM contract address",
    p0543: "Buy contract:",
    p0544: "Quote valid until:",
    p0545: "Gas shows only the USD estimate returned by a real quote. Local Mock does not generate or deduct fictitious gas. BTC and WBTC are always treated as different assets.",
    p0546: "Stablecoins",
    p0547: "Major assets",
    p0548: "Oracle",
    p0549: "Governance assets",
    p0550: "Stablecoin basket",
    p0551: "USDT / USDC",
    p0552: "99K ecosystem staking",
    p0553: "99C governance staking",
    p0554: "ETH single asset",
    p0555: "BTC single asset",
    p0556: "ETH / USDT LP",
    p0557: "Dual-asset LP",
    p0558: "WBTC / USDT LP",
    p0559: "USDC / USDT LP",
    p0560: "Liquidity manager",
    p0561: "Multi-pool rebalancing",
    p0562: "Auto-compound strategy",
    p0563: "Demo compound",
    p0564: "Lending",
    p0565: "Yield aggregation",
    p0567: "Yield records",
    p0568: "99K / 99C single-asset Mock staking",
    p0569: "Reward parameters are configurable Demo values, not an APY commitment.",
    p0570: "Current parameters:",
    p0571: "Stake",
    p0572: "Redeem",
    p0573: "Current single-asset position",
    p0574: "· Demo parameters",
    p0575: "Protocol:",
    p0576: "Unavailable",
    p0577: "TVL:",
    p0578: "24h volume:",
    p0579: "APY:",
    p0580: "Add Mock LP",
    p0581: "Remove all",
    p0582: "10 lending pools (Aave-style information structure)",
    p0583: "· Deposit",
    p0584: "· Borrow",
    p0585: "Demo liquidity",
    p0586: "10 yield strategies",
    p0587: "Demo target parameters",
    p0588: "· Mock LP",
    p0589: "No LP position",
    p0590: "No realized DeFi yield has been claimed; no false records are generated.",
    p0591: "All MOCK",
    p0592: "For product-structure demonstration only; not connected to a live protocol, on-chain parameters are not verified, and no real positions or yield are created.",
    p0593: "Hash consistency",
    p0594: "Compare the SHA-256 of the Mock disclosed file with the registered version",
    p0595: "Network availability",
    p0596: "Check whether the authorized Mock data service or file is reachable",
    p0597: "Timeliness check",
    p0598: "Check whether the NAV report or asset proof is overdue",
    p0599: "Signature and version",
    p0600: "Verify the signature, authorized updates, and retention of prior versions",
    p0601: "text-red-300 border-red-900",
    p0602: "text-amber-300 border-amber-900",
    p0603: "text-emerald-300 border-emerald-900",
    p0604: "Checker device status",
    p0606: "Online",
    p0607: "Not bound",
    p0608: "Task addresses are issued by the Mock scheduler. Users do not enter addresses, scan private files, or probe unauthorized servers.",
    p0609: "Device:",
    p0610: "Valid Mock tasks:",
    p0611: "99N locked:",
    p0612: "Bind 1 99N and start",
    p0613: "Four Mock verification tasks",
    p0614: "Simulated:",
    p0615: "Receive the assignment and execute",
    p0616: "Task logs and monitoring reports",
    p0617: "Latest",
    p0618: "entries · isolated by wallet",
    p0619: "· Report",
    p0620: "No report yet; one is generated automatically after any authorized Mock task runs.",
    p0621: "All figures below are Demo parameters and do not represent actual SPV clients, service fees, cash flows, returns, or distributions. NFT sale proceeds and monitoring service-fee income are shown separately and are not combined.",
    p0622: "Active SPV projects",
    p0623: "12 MOCK",
    p0624: "Monitored files",
    p0625: "48 MOCK",
    p0626: "Tasks today",
    p0627: "Valid tasks",
    p0628: "Node online rate",
    p0629: "96.4% MOCK",
    p0630: "Monitoring service fees",
    p0631: "$18,000 MOCK",
    p0632: "Task reward pool",
    p0633: "36,000 99K MOCK",
    p0634: "Allocation pending claim",
    p0635: "99N NFT · RWA CHECKER NETWORK · MOCK",
    p0636: "03 NFT Nodes",
    p0637: "99N is a technical participation credential, not a securities business license. Nodes monitor file integrity, availability, and timeliness, and do not independently prove that the underlying equity is authentic or that the valuation is correct.",
    p0638: "A. Node center",
    p0639: "B. My 99N",
    p0640: "C. 99K rewards",
    p0641: "Checker value",
    p0642: "NFT acquisition",
    p0643: "Who pays",
    p0644: "Proposed to be purchased, as ongoing monitoring services, by SPV managers, Pre-IPO project managers, and asset-issuance service providers.",
    p0645: "What nodes do",
    p0646: "Run four authorized Mock checks and produce exception alerts, logs, and availability reports.",
    p0647: "Where rewards come from",
    p0648: "In production, rewards should be supported by real monitoring revenue, valid task contribution, and formal rules; currently there are only Mock rewards.",
    p0649: "Test claim entry (retained)",
    p0650: "Genesis Sale is already connected under Trade & Earn → Launchpad. This entry keeps a free local flow test and does not consume 99-tier inventory.",
    p0651: "Claim 1 Demo 99N",
    p0652: "99N scope of use",
    p0653: "May be used for a self-operated Checker, delegated custody, and future eligibility based on valid service contribution. It does not automatically confer a qualification to sell securities, open accounts, distribute, place, or provide investment advice.",
    p0654: "S/A/B/C are custody-lock grades, fully independent of the 99-tier sale ladder and of institutional operating scale.",
    p0655: "level custody",
    p0656: "days",
    p0657: "Mock task parameters",
    p0658: "(not APY)",
    p0659: "Authorize and delegate",
    p0660: "level · locked",
    p0661: "Operator online · MOCK",
    p0662: "Expiry",
    p0663: "· Executed",
    p0664: "Mock tasks",
    p0665: "Operator-executed verification",
    p0666: "Expiry has been simulated in the Demo",
    p0667: "Simulate expiry",
    p0668: "Unlock",
    p0669: "Available 99N",
    p0670: "Self-bind",
    p0671: "Custody lock",
    p0672: "Total held",
    p0673: "Task rewards pending claim · MOCK",
    p0674: "Claim Mock rewards",
    p0675: "Cumulative claimed · MOCK",
    p0676: "There is currently no real monitoring revenue. Production rewards must be supported by real service revenue, valid tasks, and formal rules, and must not be paid directly from later NFT purchase proceeds.",
    p0677: "Quarterly review of node reward parameters",
    p0678: "The governance pool should review 99K node task reward parameters each quarter.",
    p0679: "Pre-IPO risk-disclosure template upgrade",
    p0680: "Standardize the display order of eligibility checks and risk disclosures.",
    p0681: "GOVERNANCE · DEMO WEIGHTED POOL",
    p0682: "05 Governance & Rights",
    p0683: "A. Dual-token governance",
    p0684: "B. Governance rights",
    p0685: "C. Governance Credential",
    p0686: "Holdings + Staking:",
    p0687: "Governance Pool Weight:",
    p0688: "80% / 20% is the split between the two governance weight pools: a wallet's share of each eligible supply, multiplied by the corresponding weight. It does not mean each token is fixed at 80% or 20%. All parameters are configurable and for Demo use only. Current governance weights:",
    p0689: "Deadline",
    p0690: "For",
    p0691: "Against",
    p0692: "Abstain",
    p0693: "IDO Eligibility (99K)",
    p0694: "Threshold pending back-office configuration",
    p0695: "IPO Eligibility (99C)",
    p0696: "Pre-IPO Eligibility (99C)",
    p0697: "Pending configuration",
    p0698: "Demo Eligible",
    p0699: "Demo criteria not met",
    p0700: "Current configuration:",
    p0701: "; official rules are pending business confirmation.",
    p0702: "99 LABS GOVERNANCE CREDENTIAL",
    p0703: "Demo Governance Credential",
    p0704: "Wallet:",
    p0705: "Effective scope: the current Demo wallet and unified records",
    p0706: "Governance History",
    p0707: "· Weight",
    p0708: "No governance voting records yet",
    p0712: "Smart Card Security",
    p0714: "Rail Transit",
    p0716: "Medical Tech",
    p0719: "Clean Energy",
    p0720: "Moderna",
    p0721: "Frequency Therapeutics",
    p0722: "AMTD Digital",
    p0723: "Digital Financials",
    p0724: "Oxford Nanopore",
    p0725: "Gene Sequencing",
    p0727: "AI / Robotics",
    p0728: "World-leading precision hand-control technology for embodied-intelligence robots, with a proposed target allocation to be locked in.",
    p0730: "Aero Tech",
    p0731: "The undisputed global leader in drones, with an extremely scarce primary-market spot channel for proprietary legacy shares.",
    p0733: "Social / AI",
    p0734: "A leading lifestyle community and AI precision-recommendation platform, with the final window reserved before a secondary-market listing.",
    p0735: "bg-emerald-950/60 text-emerald-400 border-emerald-900/60",
    p0736: "bg-amber-950/60 text-amber-400 border-amber-900/60",
    p0737: "bg-blue-950/60 text-blue-400 border-blue-900/60",
    p0738: "bg-slate-800/60 text-slate-400 border-slate-700/60",
    p0739: "Wallet connected. Please complete the Mock onboarding process in order.",
    p0740: "Please connect your wallet before completing the unified onboarding process.",
    p0741: "This action requires completion of the Mock process for KYC, suitability, Wallet Binding, and KYT.",
    p0742: "Confirm reset of all Demo balances, positions, and records for the current wallet? This does not affect other wallets.",
    p0743: "Demo data for the current wallet has been reset.",
    p0744: "Please connect a Demo wallet before setting an independent member Mock status.",
    p0745: "Trade order no longer valid",
    p0746: "Onboarding re-check failed at submission",
    p0747: "Please enable the independent Pre-IPO Demo membership status first.",
    p0748: "DEMO：SEC Framework",
    p0749: "DEMO：Pre-IPO Access",
    p0750: "DEMO：Institutional Custody",
    p0751: "DEMO：Institutional Compliance",
    p0752: "DEMO: User Opinion Letter",
    p0753: "DEMO Documents",
    p0760: "⚠️ CONCEPT DEMO | INSTITUTIONAL SANDBOX FOR BROKERAGE PARTNERS – NO REAL SECURITIES TRANSACTIONS ARE EXECUTED.",
    p0761: "Pre-IPO × Web3 Securities",
    p0762: "● MAIN",
    p0765: "Examples: SpaceX, Pre-IPO, Governance Token, SPV",
    p0767: "【Demo Tentative】New Pre-IPO asset listed",
    p0768: "2 min ago",
    p0769: "【Pending confirmation】IDO project participation rules are being updated",
    p0770: "1 hour ago",
    p0771: "Wallet Connected ·",
    p0772: "Verified (Mock)",
    p0773: "· Demo Network",
    p0774: "USDT Balance",
    p0775: "HKD Balance",
    p0776: "Pre-IPO Access",
    p0777: "Demo Member",
    p0779: "Independent Mock",
    p0788: "Go to My Account →",
    p0789: "MetaMask",
    p0790: "OKX Wallet",
    p0791: "SOL / EVM",
    p0792: "Phantom",
    p0793: "Demo Trade ·",
    p0794: "· Current price $",
    p0795: "Demo trade successful (simulated)",
    p0796: "Does not involve real assets or a real allocation",
    p0797: "Investment Amount (USDT)",
    p0798: "Minimum Subscription",
    p0799: "Estimated Units",
    p0800: "Confirm Demo Subscription",
    p0801: "Risk disclaimer limits / REGULATORY COMPLIANCE BOUNDARY:",
    p0802: "Token certificates on this platform are defined as",
    p0803: "Economic Exposure Token (economic interest token)",
    p0804: ", and do not constitute direct equity under corporate law and carry no direct voting rights.",
    p0805: "Strictly prohibits residents of the United States, Canada, and Mainland China",
    p0806: "and other restricted jurisdictions from substantive access and operations.",
    p0807: "Sitemap",
    p0808: "Home Main Terminal",
    p0809: "Asset Marketplace",
    p0810: "Track Record Ledger",
    p0811: "Why Partner",
    p0812: "Value Proposition",
    p0813: "Integration Models",
    p0814: "Regulatory",
    p0815: "● SPV Structure",
    p0816: "● Compliance Framework",
    p0817: "● Risk Disclosure",
    p0818: "Platform Context",
    p0819: "99 Labs provides a Pre-IPO and Web3 securities concept-demo workspace for institutional product exploration.",
    p0820: "© 2026 99 Labs. All rights reserved. · Concept Demo Only",
    p0821: "Next-Gen Institutional Infrastructure",
    p0822: "Tokenized Pre-IPO Stocks on Chain",
    p0823: "1:1 SPV-Backed RWA Infrastructure",
    p0824: "Jointly launched by multiple traditional financial institutions,",
    p0825: "99 Labs Pre-IPO RWA Platform",
    p0826: "focuses on Pre-IPO equity and real-world asset (RWA) tokenization, providing institutional-grade infrastructure for tokenized securities, digital asset issuance, on-chain trading and settlement.",
    p0827: "ASSET MARKETPLACE ↗",
    p0828: "FOR PARTNERS →",
    p0829: "🛡 RWA Tokenization",
    p0830: "Real-World Asset Infrastructure",
    p0831: "🛡 Pre-IPO Access",
    p0832: "Private Equity Tokenization",
    p0833: "🛡 Institutional Custody",
    p0834: "Asset Safeguarding Framework",
    p0835: "🛡 Institutional Compliance",
    p0836: "KYC / AML / KYT Framework",
    p0837: "⚡ OPERATIONAL CAPACITY: KYC/AML AUTOMATED PROTOCOLS",
    p0838: "⚡ SPV 1:1 TRUE HOLDINGS REAL-TIME AUDITED",
    p0839: "⚡ ECONOMIC EXPOSURE TOKEN COMPLIANCE BOUNDARIES",
    p0840: "⚡ RESTRICTED REGIONS ACCESSIBILITY ENFORCEMENT PROTOCOLS",
    p0841: "RWA × WEB3 BUSINESS MATRIX",
    p0842: "Dual-Track Business Gateway",
    p0843: "Distinct securities and Web3-native services connected through a unified simulated onboarding framework.",
    p0844: "A. Securities & RWA Markets",
    p0845: "Pre-IPO Private Equity (Members Only)",
    p0846: "B. Web3-Native Services",
    p0847: "IDO Launchpad",
    p0848: "Explore →",
    p0849: "LAYER 01 · PROVEN TRUST LAYER",
    p0850: "Layer 01: Historical Exit Track Record",
    p0851: "View Full Track Record →",
    p0852: "LAYER 02 · CURRENT ASSET PIPELINE",
    p0853: "Layer 02：Current Asset Pipeline",
    p0854: "Target Asset Pipeline Under Evaluation, Subject to allocation and due diligence.",
    p0855: "LAYER 03 · VALUE PROPOSITION",
    p0856: "Why Leading Exchanges Partner With Us",
    p0857: "Real Institutional Assets",
    p0858: "Authentic Pre-IPO equity and core RWA assets across high technology, AI, and biopharma. Unbacked tokens are excluded, protecting the platform reputation.",
    p0859: "New User & Capital Inflow",
    p0860: "Flagship assets such as SpaceX and OpenAI are used as anchor names to help exchanges attract high-net-worth clients from traditional finance and reach a broader audience.",
    p0861: "Sustainable Asset Pipeline",
    p0862: "A continuous supply of quality Pre-IPO and RWA assets, helping exchanges build a long-term, stable, and repeatable Launchpad pipeline rather than relying on one-off issuances.",
    p0863: "LAYER 04 · BUSINESS MODELS",
    p0864: "Three Partnership Models",
    p0865: "API Integration",
    p0866: "Exchanges call our asset-marketplace liquidity API directly, with the front end seamlessly embedded in their own systems so users place and settle orders on your platform.",
    p0867: "White Label",
    p0868: "We provide a full set of independent theme skins, a settlement middle office, and a compliance safety layer, fully rebranded to the exchange and ready for one-click go-live.",
    p0869: "Launchpad Partnership",
    p0870: "A cooperation channel for quality Pre-IPO / RWA projects to enter an exchange ecosystem quickly. The exchange provides traffic and trading scenarios; we provide assets and structuring support, jointly driving market exposure, user growth, and liquidity.",
    p0871: "LAYER 05 · COMPLIANCE FLOW",
    p0872: "How It Works · Four-Step Operating Framework",
    p0873: "01 / SPV Shareholding",
    p0874: "Through a dedicated SPV established in Delaware or the Cayman Islands, users receive economic exposure to shares of the target Pre-IPO company. Users obtain a 1:1 on-chain digital certificate corresponding to that economic interest. The underlying shares are held by the SPV, and a user opinion letter confirms the mapping of interests, achieving asset segregation and look-through of entitlements.",
    p0875: "02 / Token Issuance",
    p0876: "Smart contracts map equity interests 1:1 into on-chain tokens. Issuance is fully linked to actual SPV holdings and is subject to third-party compliance audit, with emphasis on real shareholding and a traceable path.",
    p0877: "03 / 7x24 Trading",
    p0878: "Integrated with partner exchanges to support 7×24 high-speed matching for traditional compliant investors and Web3 users, with real-time tracing and settlement of the asset path under the user opinion letter.",
    p0879: "04 / IPO Exit",
    p0880: "When the target company completes a main-board IPO or a liquidity event such as a buyback, corresponding interests are settled to users preferably in tokenized-share form. Alternatively, liquidation may be completed in USD, USDC, or similar fiat form. Settlement relies on the SPV structure and the user opinion letter confirmation mechanism to ensure compliant look-through of the interest mapping.",
    p0881: "View full How It Works →",
    p0882: "Explore the Pre-IPO Tokenization Opportunity？",
    p0883: "Explore Asset Marketplace →",
    p0884: "01 Platform Overview",
    p0885: "Platform Overview",
    p0886: "How It Works",
    p0887: "02 Pre-IPO / RWA",
    p0888: "Pre-IPO Introduction",
    p0889: "SPV Structure",
    p0890: "Asset Entitlement Confirmation and Mapping",
    p0891: "Subscription Process",
    p0892: "IPO / Liquidity Exit Mechanism",
    p0893: "03 NFT",
    p0894: "NFT Introduction",
    p0895: "Role of NFTs",
    p0896: "How to Obtain an NFT",
    p0897: "NFT Holding and Transfer",
    p0898: "Relationship Between NFTs and Nodes",
    p0899: "04 Node System",
    p0900: "RWA Checker Business Model",
    p0901: "Paying Clients and Service Revenue",
    p0902: "Four Types of Verification Tasks",
    p0903: "Self-Operated and Custodial Nodes",
    p0904: "Permitted Scale of Institutional Operations",
    p0905: "Service Allocation and Risk Boundaries",
    p0906: "Node Introduction",
    p0907: "Role of Nodes",
    p0908: "Node Tiers",
    p0909: "Node Entitlements",
    p0910: "Node Purchase",
    p0911: "Node Rewards",
    p0912: "05 Mining Token System",
    p0913: "Mining Token Introduction",
    p0914: "How Mining Tokens Are Generated",
    p0915: "Relationship Between Mining Tokens and NFT Staking",
    p0916: "Uses of Mining Tokens",
    p0917: "Mining Token Claim",
    p0918: "Mining Token Circulation Rules",
    p0919: "06 Governance",
    p0920: "Governance Token Introduction",
    p0921: "How to Obtain Governance Tokens",
    p0922: "Governance Entitlements",
    p0923: "Voting / Rebate Entitlements Pending Confirmation",
    p0924: "07 IDO / Digital Asset Issuance",
    p0925: "IDO Introduction",
    p0926: "Project Participation Process",
    p0927: "Participation Eligibility",
    p0928: "Governance Whitelist",
    p0929: "Release / Vesting",
    p0930: "Claim",
    p0931: "08 Trade & Earn",
    p0932: "Token-to-Token Swap",
    p0933: "NFT Secondary Market",
    p0934: "IDO Token Circulation",
    p0935: "Third-Party Exchanges",
    p0936: "Returns Explanation",
    p0937: "Future DeFi",
    p0938: "09 Compliance & Risk",
    p0939: "Investor Suitability",
    p0940: "Jurisdictional Restrictions",
    p0941: "Compliance Framework",
    p0942: "Risk Disclosure",
    p0943: "User Terms",
    p0944: "Privacy Policy",
    p0945: "10 Company and Background",
    p0946: "Historical Track Record",
    p0947: "Institutional Partnerships",
    p0948: "Institutional Background",
    p0949: "Partnership Models",
    p0950: "11 Help Center",
    p0951: "Common Operations",
    p0952: "Customer Support",
    p0953: "Tickets / Support",
    p0954: "Whitepaper",
    p0955: "Demo information for online review only. Not an offering, filing, or investment advice.",
    p0956: "Core Business",
    p0957: "GPU Compute Leasing",
    p0958: "Pre-IPO SPV Tokenization and Asset Monitoring",
    p0959: "Clients",
    p0960: "AI Compute Clients",
    p0961: "Proposed: SPV administrators and Pre-IPO project administrators",
    p0962: "Core Risks",
    p0963: "Whether compute tasks are actually executed",
    p0964: "Whether asset proofs have been tampered with, revoked, expired, or are offline",
    p0965: "Checker Role",
    p0966: "Verify GPU task results",
    p0967: "Verify the integrity, availability, and timeliness of asset proofs",
    p0968: "Objects of Verification",
    p0969: "GPU Task Results",
    p0970: "NAV, shareholding proofs, asset disclosure documents, and snapshots",
    p0971: "Data Source",
    p0972: "GPU Task System",
    p0973: "Data authorized and published by the SPV administrator or the custody system",
    p0974: "User Participation",
    p0975: "Checker NFT, self-run or custodial",
    p0976: "99N NFT, self-run or custodial",
    p0977: "Service Revenue",
    p0978: "Fee mechanism related to compute services",
    p0979: "Proposed ongoing RWA monitoring service fee",
    p0980: "Reward Basis",
    p0981: "Effective service contribution under the agreement",
    p0982: "Proposed valid monitoring tasks and service contribution",
    p0983: "RWA Checker Business Model: Benchmarked Against Aethir Checker",
    p0984: "For mechanism research reference only. Unverified profit-sharing ratios are not stated as fact. Official Aethir materials:",
    p0985: "Checker FAQ ↗",
    p0986: "Dimension",
    p0987: "Aethir Benchmark Mechanism",
    p0988: "99 Labs RWA Checker",
    p0989: "For the SPV",
    p0990: "Continuous online monitoring, integrity checks, NAV timeliness, lawful version updates, anomaly alerts, and audit trails.",
    p0991: "For Investors / Exchanges",
    p0992: "Display proof status and monitoring results to improve information availability and transparency.",
    p0993: "Capability Boundaries",
    p0994: "A matching hash only proves that a file is identical to the registered version. It cannot independently prove that the equity is genuine, the valuation is correct, or legal title is valid.",
    p0995: "Historical Exit Track Record and Official Audit Log",
    p0996: "Ticker / Code",
    p0997: "Project Name",
    p0998: "Industry Sector",
    p0999: "Multiplier",
    p1001: "Our Heritage · Brand Legacy and Hundred-Billion Equity-Capital DNA",
    p1002: "2007 - 2015 / Early Private Equity Development Phase",
    p1003: "Built expertise in private equity screening, due diligence and exit execution during the formative years of China's alternative investment market.",
    p1004: "2015 - 2025 / Global Capital Markets Expansion",
    p1005: "Established institutional multi-chain custody and settlement infrastructure in partnership with traditional financial institutions.",
    p1006: "2026 to Present / 99 Labs Pre-IPO RWA Portal",
    p1007: "Combining 20 years of traditional equity investment experience with Web3 digital innovation, and officially launching 1:1 equity-mapping tokenization infrastructure for leading global trading venues and broker-dealers.",
    p1008: "REGULATORY CREDENTIALS MATRIX",
    p1009: "99 Labs Institutional-Grade Compliance Verification Credentials for Business Conduct",
    p1010: "RWA Tokenization Framework",
    p1011: "Framework Orientation",
    p1012: "Federal disclosure documents are proposed to be designed by reference to the core guidance of the U.S. Investment Advisers Act, in order to promote data transparency and look-through compliance review of the underlying SPV and asset trust units.",
    p1013: "FINRA Broker-Dealer Pathway",
    p1014: "Execution Route",
    p1015: "It is proposed to introduce an independent third-party licensed broker-dealer that meets FINRA practice rules to support block settlement. All critical clearing pipelines would be connected to anti-money laundering (AML) monitoring and long-term traceable review.",
    p1016: "SIPC Asset Safeguard",
    p1017: "Custody Model",
    p1018: "Underlying securities settlement accounts are proposed to reference SIPC member-level standards for account segregation. A fully independent single-asset special purpose vehicle (Segregated SPV) is used so that core equity interests are strictly separated from the parent entity.",
    p1019: "Regional Regulatory Alignment",
    p1020: "Regional Synergy",
    p1021: "Designed for future collaboration with professional trustees and custodians under applicable regional regulatory frameworks to support institutional-grade settlement.",
    p1022: "Download compliance note →",
    p1023: "How It Works · Commercial and Trading Compliance Closed Loop",
    p1024: "From real-asset entitlement confirmation to on-chain trading and through to IPO exit, we provide partners with a complete, implementable closed loop for Pre-IPO RWA asset supply and trading.",
    p1025: "SPV Shareholding",
    p1026: "Core Differences:",
    p1027: "The target structure uses real SPV shareholding plus a pass-through of rights under the User Opinion Letter, rather than a purely synthetic mirror note.",
    p1028: "View the sample User Opinion Letter template →",
    p1029: "For partners: real-asset title confirmation and bankruptcy-remote protection",
    p1030: "Token Issuance",
    p1031: "Smart contracts map equity interests 1:1 into on-chain tokens. Issuance is fully linked to real SPV holdings and is open to third-party compliance audit.",
    p1032: "On-chain mapping certificates correspond to the underlying SPV interest, with a traceable asset source, structure, and User Opinion Letter holding path.",
    p1033: "For partners: a compliant structure plus auditable on-chain certificates",
    p1034: "24/7 Trading",
    p1035: "Core API or white-label delivery. Settlement ledgers are confirmed against the User Opinion Letter, so users can trade at high frequency directly on major partner exchanges.",
    p1036: "LIVE TRADING ENVIRONMENT",
    p1037: "Settlement Ledger",
    p1038: "✓ User Opinion Linked",
    p1039: "Trading Hours",
    p1040: "Settlement",
    p1041: "T+0 Instant",
    p1042: "KYC / AML Status",
    p1043: "Verified & Real-time",
    p1044: "For partners: fast integration plus support for 24/7 trading scenarios",
    p1045: "IPO Exit",
    p1046: "For partners: a full closed loop plus automated settlement",
    p1047: "● Bankruptcy Remote Legal Insulation Mode",
    p1048: "Each tokenized product is paired with its own single-asset special purpose vehicle (Single-Asset Segregated Portfolio Structure), so the shares held are fully insulated, legally and physically, from bankruptcy risk at the advisory firm's parent.",
    p1049: "✓ Designed to fully align with global SEC applicable securities tokenized standards.",
    p1050: "✓ Tier-1 escrow alignment models mapping direct financial transfer settlement ledgers seamlessly.",
    p1051: "PLEASE READ THIS REGULATORY ACCREDITATION NOTICE THOROUGHLY BEFORE RUNNING ANY SIMULATION.",
    p1052: "Tokenized private market assets entail extreme volatility and market liquidity risks. Prior parent entities exit velocity does not manifest identical trajectory curves.",
    p1053: "99 Labs Platform Overview",
    p1054: "A Demo portal connecting Pre-IPO / RWA assets with Web3-native business. Securities assets, NFT identity, ecosystem rewards, and governance rights stay clearly separated.",
    p1055: "Markets: HK & US equity tokens, plus IPO and Pre-IPO entry",
    p1056: "Trade & Earn: Swap, DeFi, and the only Launchpad entry",
    p1057: "99N / 99K / 99C: three separate roles for identity, rewards, and governance",
    p1058: "Unified wallet ledger: balances, positions, applications, staking, and governance records are isolated by wallet",
    p1059: "99N NFT Introduction",
    p1060: "99N is the participation credential for RWA Checker node tasks. It is not a substitute for 99K / 99C balances, and it is not a securities business license.",
    p1061: "Connect a self-operated Checker or entrust an operator",
    p1062: "Records holdings, binding, locking, and valid Mock tasks",
    p1063: "Does not automatically confer qualifications for securities sales, account opening, distribution, placement, or investment advice",
    p1064: "Role of 99N",
    p1065: "Eligible holders may run or delegate an RWA Checker to monitor the integrity, availability, and timeliness of authorized asset proofs.",
    p1066: "Produces task logs and monitoring reports",
    p1067: "Valid service contributions may be linked to future 99K rules",
    p1068: "There is no real service revenue at present. Rewards are Mock only",
    p1069: "How to Obtain 99N",
    p1070: "Launchpad is connected to the 99-tier Mock sale. NFT Nodes also keep a free test claim.",
    p1071: "Genesis Sale: 99 tiers × 999 units",
    p1072: "Free test claims do not use 99-tier inventory",
    p1073: "The Sepolia contract has not been deployed",
    p1074: "Holding and Transfer of 99N",
    p1075: "Available, bound, and in-custody states are recorded separately on the wallet ledger.",
    p1076: "An NFT that is bound or in custody cannot be reused",
    p1077: "The official transfer function is not yet connected",
    p1078: "No transfer record is created before it is connected",
    p1079: "How 99N Relates to Nodes",
    p1080: "Node identity is represented by 99N. A completed Mock check creates claimable 99K.",
    p1081: "A self-operated node locks 1 NFT",
    p1082: "Custody tiers are configured as S / A / B / C",
    p1083: "Tasks and rewards both go into the unified record",
    p1084: "The intended primary paying clients are SPV managers, Pre-IPO project managers, and asset-issuance service providers. Exchanges, investment institutions, project sponsors, and Web3 platforms are potential partners or beneficiaries only, and are not treated as already contracted.",
    p1085: "Proposed flow: service contract → platform fee → Checker execution → quality verification → rewards under official rules",
    p1086: "Service-fee revenue and NFT sale proceeds are accounted for separately",
    p1087: "Project counts, service fees, the reward pool, and 99K allocations on the page are all marked Mock",
    p1088: "Four RWA Checker Verification Tasks",
    p1089: "Task addresses are issued by the Mock scheduler. It does not scan a user's private files or probe unauthorized servers.",
    p1090: "Hash consistency: Pass / File mismatch",
    p1091: "Network availability: Pass / Offline",
    p1092: "Timeliness: Pass / Expired",
    p1093: "Signature and version: Pass / Legitimate update; prior versions stay on record",
    p1094: "Self-Operated Nodes and Custodial Nodes",
    p1095: "A self-operated node locks 99N and the device receives authorized tasks. A custodial node is run by an operator, which shows tasks, reports, and Mock rewards.",
    p1096: "Self-operated: bind a device and view online status and reports",
    p1097: "Custody: S/A/B/C lock 999/99/9/1 NFTs for 365/180/90/30 days respectively",
    p1098: "Neither mode accesses real SPV materials",
    p1099: "Institution / Branch Checker Permitted Operating Scale",
    p1100: "Discussion draft of the technical-service cooperation scale: Standard Checker 9 units, Flagship Node 99 units, and City Data Center 999 units or more.",
    p1101: "Indicative minimum amounts of $4,500 / $45,000 / $450,000 are discussion parameters only",
    p1102: "Does not cover the dynamic execution price across the 99 tiers, and is not an S/A/B/C custody tier",
    p1103: "A technical participation credential is not a permission to operate a securities business, distribute, place, or give investment advice",
    p1104: "Service-Fee Allocation and Risk Boundaries",
    p1105: "Future rewards must be supported by real monitoring revenue, valid task contribution, and official allocation rules. They cannot be paid directly by later NFT purchasers.",
    p1106: "There is no real monitoring revenue at present. All service fees and rewards are Mock",
    p1107: "A matching hash does not prove that the underlying equity exists, is correctly valued, or has valid legal title",
    p1108: "Asset authenticity still depends on trusted sources such as the custodian, the registrar, and the auditor",
    p1109: "Node System Introduction",
    p1110: "The RWA Checker Demo covers the closed loop of 99N binding, self-operated and custodial tasks, logs and reports, and 99K Mock rewards.",
    p1111: "Self-Operated",
    p1112: "Authorized Tasks and Reports",
    p1113: "Runs four Mock checks: hash consistency, network availability, timeliness, and signature and version.",
    p1114: "Does not scan private files or unauthorized servers",
    p1115: "Each task keeps a unified record and a monitoring report",
    p1116: "Does not replace legal due diligence, an audit, or proof of asset authenticity",
    p1117: "Parameters for the four S / A / B / C tiers remain configurable.",
    p1118: "NFT quantity and custody days are Demo parameters",
    p1119: "Reward parameters are not an APY",
    p1120: "Official tier entitlements are pending confirmation",
    p1121: "Identity credentials, task eligibility, and 99K rewards are the current scope.",
    p1122: "Does not automatically grant IPO / Pre-IPO eligibility",
    p1123: "No return is promised",
    p1124: "Extended entitlements are pending governance confirmation",
    p1125: "The 99N Genesis Sale is connected at Trade & Earn → Launchpad, with Mock inventory, cross-tier pricing, and unified records.",
    p1126: "99 tiers, 999 units per tier",
    p1127: "A Mock fill syncs NFT positions and My Account",
    p1128: "Sepolia contract source is prepared but not yet deployed",
    p1129: "NFT Lock and Custody",
    p1130: "Once an NFT enters a node or custody, it is locked and can be unlocked only at maturity.",
    p1131: "Prevents the same NFT from being reused",
    p1132: "The Demo supports simulated maturity",
    p1133: "Official timing and exit rules are pending confirmation",
    p1134: "Node-task rewards are denominated only in 99K. Only valid task contributions are simulated. This is not real revenue or a return.",
    p1135: "Claimable amounts and cumulative amounts claimed are recorded separately",
    p1136: "After a claim, the 99K balance and the unified history are updated",
    p1137: "Production rewards must be supported by real service revenue and official rules",
    p1138: "99K Ecosystem Reward Token",
    p1139: "99K is used for node rewards, IDO Demo eligibility, and ecosystem incentives.",
    p1140: "Not the same as a 99N NFT",
    p1141: "Does not carry the primary governance role of 99C",
    p1142: "Issuance and circulation parameters Pending",
    p1143: "How 99K Is Created",
    p1144: "Claimable rewards are currently created only by completed node Mock checks.",
    p1145: "Becomes claimable when the task is completed",
    p1146: "Enters the wallet balance after it is claimed",
    p1147: "Does not accrue interest automatically",
    p1148: "Relationship Between 99K and 99N",
    p1149: "99N provides node identity, and node tasks create 99K. They are different asset types.",
    p1150: "Locking an NFT is not staking 99K",
    p1151: "Reward parameters are configurable",
    p1152: "Recorded on the same wallet ledger",
    p1153: "Uses of 99K",
    p1154: "Currently used for node rewards and the 20% governance-weight pool. The link to IDO eligibility is kept, but the threshold is not confirmed.",
    p1155: "Launchpad threshold pending back-office configuration",
    p1156: "May be used in single-asset 99K Demo staking",
    p1157: "Official uses are pending business confirmation",
    p1158: "Claim 99K",
    p1159: "Claim on the 99K rewards page in NFT Nodes. The result is written to the unified history.",
    p1160: "No record is created when there is nothing to claim",
    p1161: "Isolated by wallet",
    p1162: "Kept on the local ledger after refresh",
    p1163: "99K Circulation Rules",
    p1164: "Official issuance, transfer, and trading rules have not been published.",
    p1165: "Balances inside the Demo are not real tokens",
    p1166: "No contract address",
    p1167: "No fictitious market price is shown",
    p1168: "99C / 99K Dual-Token Governance",
    p1169: "99C carries the primary governance rights. 99K provides additional governance weight. 99N does not participate in the token governance pools.",
    p1170: "99C weight pool 80%",
    p1171: "99K weight pool 20%",
    p1172: "Weight is calculated from eligible units in each pool",
    p1173: "How Governance Assets Are Obtained",
    p1174: "Only a Demo opening balance is provided. Real issuance and acquisition rules are Pending.",
    p1175: "99C and 99K are booked separately",
    p1176: "Staking does not change total governance exposure",
    p1177: "No real purchase entry",
    p1178: "Three choices: For, Against, and Abstain. Votes are written to the unified record and the ratios update dynamically.",
    p1179: "Once per wallet per proposal",
    p1180: "Deadline is shown",
    p1181: "History is kept",
    p1182: "Three configurable eligibility types are currently shown: IDO, IPO, and Pre-IPO.",
    p1183: "99K is linked to IDO",
    p1184: "99C is linked to IPO / Pre-IPO",
    p1185: "Official thresholds are pending confirmation",
    p1186: "Builds a Demo view of governance weight and voting history for the current wallet.",
    p1187: "Not an on-chain certificate",
    p1188: "Not shared across wallets",
    p1189: "Valid only within this Demo",
    p1190: "Eligibility thresholds are configured in one place. Specific tier rules are not yet confirmed.",
    p1191: "Tiers are not assigned automatically by inference",
    p1192: "After a change, it can take effect uniformly",
    p1193: "Historical orders are not rewritten",
    p1194: "Voting and Entitlements Pending Confirmation",
    p1195: "Voting is implemented. Commercial entitlements such as rebates are not yet implemented.",
    p1196: "Implemented: For / Against / Abstain",
    p1197: "Not implemented: rebates and real proposal execution",
    p1198: "No record is created for a feature that is not implemented",
    p1199: "IDO / Launchpad Introduction",
    p1200: "The only entry is Trade & Earn → Launchpad. Governance does not show it again.",
    p1201: "Takes the official DAO Maker Launchpad as a reference",
    p1202: "Stays empty when no legitimate structured API is available",
    p1203: "A Mock indication of interest does not debit funds",
    p1204: "Connect a wallet, complete Mock admission, check 99K Demo eligibility, review the source, and submit an indication of interest.",
    p1205: "Eligibility is checked again before submission",
    p1206: "Issuance price and Vesting are shown as Pending until verified",
    p1207: "The indication of interest enters the unified record",
    p1208: "IDO Participation Eligibility",
    p1209: "The link to 99K eligibility is kept, but the quantity threshold is not confirmed and is not set here.",
    p1210: "Parameters can be configured in the back office",
    p1211: "No participation record is created before configuration",
    p1212: "IDO Whitelist",
    p1213: "Currently shown from Mock admission together with 99K eligibility. It is not a real whitelist.",
    p1214: "No on-chain credential is issued",
    p1215: "No allocation is guaranteed",
    p1216: "The official whitelist process is pending integration",
    p1217: "Not yet connected. No fictitious release schedule is shown without official project materials.",
    p1218: "Parameters Pending",
    p1219: "No release record is created",
    p1220: "The unified record interface will be used later",
    p1221: "Not yet connected. It currently stays empty.",
    p1222: "Claimable amount is not shown",
    p1223: "No Claim record is created",
    p1224: "It will be connected after the business action is implemented",
    p1225: "The existing document entry is kept · the full text is pending confirmation",
    p1226: "This phase is the page framework only. Document text will be added in a later phase.",
    p1227: "DOCS & COMPLIANCE",
    p1228: "06 Docs & Compliance",
    p1229: "Whitepaper",
    p1230: "PDF ready",
    p1231: "Institutional Overview",
    p1232: "Exchange Partnerships",
    p1233: "Asset Issuers",
    p1234: "IDO Project Partnerships",
    p1235: "Institutional Checker Partnerships",
    p1236: "API / White Label / SaaS",
    p1237: "Contact / Apply",
    p1238: "INSTITUTIONAL · B-Side Partnerships",
    p1239: "07 Institutions & Partnerships",
    p1240: "Institution / Branch Checker Permitted Operating Scale (Discussion Draft)",
    p1241: "Separate from the 99-tier sale ladder and the S/A/B/C custody tiers. Indicative amounts do not cover the dynamic execution price, and real payment is not open.",
    p1242: "Standard Checker",
    p1243: "9 99N",
    p1244: "Self-operated or custodial, with a basic task panel",
    p1245: "Flagship Node",
    p1246: "99 99N",
    p1247: "Batch management, custody negotiation, and technical support for enterprise nodes",
    p1248: "City Data Center",
    p1249: "999 99N or more",
    p1250: "Multi-instance monitoring, institutional task requests, and operations support",
    p1251: "Commercial Parameters (Discussion Draft)",
    p1252: "Indicative Minimum Amount",
    p1253: "Submit Partnership Interest",
    p1254: "Permission limits:",
    p1255: "99N represents only eligibility for technical services or node participation. It does not automatically confer a securities-selling qualification, broker account-opening authority, a Pre-IPO distribution permission, eligibility to place unlisted equity, an investment-adviser qualification, or any other regulated-business qualification. Any real securities-agency arrangement must be separately reviewed and authorized by a party that holds the relevant qualification.",
    p1256: "STRATEGIC POSITIONING",
    p1257: "Exchange Partnership Model Comparison",
    p1258: "Exchange Model",
    p1259: "Compliant Issuance Model",
    p1260: "99 Labs Model",
    p1261: "Core Capability",
    p1262: "Traffic and Trading",
    p1263: "Compliance and Issuance",
    p1264: "Assets and Structure",
    p1265: "Core Value",
    p1266: "User Growth",
    p1267: "Compliance Admission",
    p1268: "Supply of Quality Assets",
    p1269: "Revenue Source",
    p1270: "Trading Fees",
    p1271: "Issuance Service Fees",
    p1272: "Asset partnership + trading revenue share",
    p1273: "Typical Characteristics",
    p1274: "Strong narrative, strong trading experience",
    p1275: "Strong compliance, strong disclosure",
    p1276: "Real SPV + flexible structure",
    p1277: "99 Labs positioning:",
    p1278: "We are not the project issuer, nor merely a compliance platform. We are",
    p1279: "Asset supplier + SPV structuring party + exchange interface provider",
    p1280: "Persuasion Layer · Strategic Motivation",
    p1281: "01 / Real Institutional Assets",
    p1282: "Primary supply of quality Pre-IPO / RWA assets is secured at source. Unbacked tokens are rejected outright, supporting partner platforms' reputation for compliant assets.",
    p1283: "02 / New User & Capital Inflow",
    p1284: "Brings in high-net-worth qualified partners from outside the traditional circle, together with substantial new liquidity, so exchanges can in turn attract new high-net-worth capital.",
    p1285: "03 / Sustainable Asset Pipeline",
    p1286: "Continues to supply quality Pre-IPO and RWA assets, helping exchanges build a long-term, stable, and repeatable Launchpad asset source.",
    p1287: "Delivery Layer · Integration Blueprint",
    p1288: "Flexible Implementation Frameworks",
    p1289: "A. API Integration",
    p1290: "The exchange front end does not redirect. It calls our asset-pool liquidity interface directly, and the user places and settles orders on the platform.",
    p1291: "B. White Label",
    p1292: "The exchange uses its own brand and UI. 99 Labs provides asset supply, SPV structuring, and the compliance middle office in the back end.",
    p1293: "C. Launchpad Partnership",
    p1294: "A channel for quality Pre-IPO / RWA projects to enter an exchange ecosystem quickly. The exchange provides traffic and the trading venue. We provide the assets and the structure.",
    p1295: "Introduction for Asset Issuers",
    p1296: "Asset Listing Process",
    p1297: "Asset Compliance Review",
    p1298: "Project Screening",
    p1299: "Launchpad Process",
    p1301: "White-Label Solution",
    p1302: "SaaS Service",
    p1303: "Distribution Partnership",
    p1304: "Institutional Financing",
    p1305: "Request Partnership Call · Book a Business Demo",
    p1306: "Submit your partnership interest. Our BD team will contact you within 24 hours.",
    p1307: "Your business application has been accepted!",
    p1308: "Your institutional profile has been recorded. A dedicated representative will promptly open a focused strategic discussion with your platform by Telegram, WeChat, or encrypted email.",
    p1309: "🔒 All information is encrypted and kept strictly confidential.",
    p1310: "Back to Edit",
    p1311: "Exchange / Institution *",
    p1312: "e.g., OKX Global",
    p1313: "Contact Person *",
    p1314: "e.g., Manager Zhang",
    p1315: "Title / Position",
    p1316: "Head of BD",
    p1317: "Corporate Email *",
    p1318: "partner@institution.com",
    p1319: "Mobile / Telegram / WeChat *",
    p1320: "@telegram_id / WeChat_acc",
    p1321: "Company Website",
    p1322: "Partnership Focus *",
    p1323: "Deep API Integration",
    p1324: "Custom White-Label Zone",
    p1325: "Brief Message",
    p1326: "Briefly describe your platform's user scale, preferred partnership model, or compliance questions...",
    p1327: "Processing Lead Request...",
    p1328: "Submit Institutional Request",
    p1330: "Internal Demo · Authorized Access",
    p1333: "Enter Demo",
    p1334: "End authorized session",
    p1335: "Signing out…",
    p1338: "Simulated Fill",
    p1339: "Mock subscription application recorded",
    p1340: "Mock subscription recorded",
    p1341: "Mock filled and 99N allocated",
    p1342: "Mock Redemption",
    p1343: "Mock LP removed",
    p1344: "Demo test claim · official sale price Pending",
    p1346: "Mock device bound and started",
    p1350: "Mock custody unlocked at maturity",
    p1351: "Mock Reward Claim",
    dlStarted: "Download started. Check your downloads folder.",
    dlEmpty: "Nothing to export on the current filter."
  },
  zh: {
    brand: "99 LABS",
    adminEntry: "管理后台",
    lockSite: "锁定",
    connect: "连接",
    connecting: "连接中…",
    tokenizedUS: "代币化美国股票",
    tokenizedHK: "代币化香港股票",
    tokenizedUSSub: "底层证券参考价格与模拟代币报价。",
    tokenizedSecurityDemo: "证券化代币 DEMO",
    underlyingPrice: "底层参考价格",
    simulatedQuote: "模拟代币报价",
    buy: "买入",
    sell: "卖出",
    english: "English",
    chinese: "简体中文",
    lockExit: "锁定 / 退出演示",
    accessPassword: "访问密码",
    enterPassword: "请输入访问密码",
    incorrectPassword: "密码错误，请重试。",
    checkingAccess: "正在检查访问权限…",
    search: "搜索资产 / 项目 / 文档…",
    notifications: "通知",
    walletConnect: "连接钱包",
    selectWallet: "选择钱包类型以继续",
    demoMode: "演示模式 · 不涉及真实资产",
    disconnect: "断开连接",
    myAccount: "我的账户",
    certified: "已认证",
    pendingCert: "待认证",
    home: "首页",
    markets: "市场",
    tradeEarn: "交易与收益",
    nftNodes: "NFT 节点",
    governance: "治理",
    docs: "文档与合规",
    institutional: "机构",
    refresh: "刷新",
    loading: "加载中…",
    noData: "暂无数据",
    confirm: "确认",
    cancel: "取消",
    close: "关闭",
    success: "成功",
    error: "错误",
    mock: "模拟",
    demo: "演示",
    searchPlaceholder: "搜索资产 / 项目 / 文档…",
    notifyCenter: "通知中心",
    personalProfile: "个人资料",
    complianceStatus: "合规状态",
    myWallet: "我的钱包",
    myAssets: "我的资产",
    myRights: "我的权益",
    applications: "申请与订单",
    history: "历史记录",
    security: "安全与支持",
    enterMyAccount: "进入我的账户 →",
    walletConnected: "钱包已连接",
    demoNetwork: "演示网络",
    certifiedMock: "已认证（模拟）",
    f001: "日",
    f002: "一",
    f003: "二",
    f004: "三",
    f005: "四",
    f006: "五",
    f007: "六",
    f008: "年",
    f009: "月",
    f010: "港股",
    f011: "美股",
    f012: "代码",
    f013: "合计",
    f014: "底层",
    f015: "组",
    f016: "条",
    f017: "关闭",
    f018: "买入",
    f019: "卖出",
    f020: "可用",
    f021: "说明",
    f022: "通过",
    f023: "文件不匹配",
    f024: "离线",
    f025: "过期",
    f026: "合法更新",
    f027: "已更新",
    f028: "已确定",
    f029: "待确认",
    f030: "Demo 暂定",
    f031: "未接通",
    f032: "Demo 已接通",
    f033: "Demo 规则",
    f034: "Demo 参数",
    f035: "Demo 定义",
    f036: "部分实现",
    f037: "证券化代币 DEMO",
    f038: "· 证券化代币 DEMO",
    f039: "买入",
    f040: "卖出",
    f041: "广生堂药业",
    f042: "方盛制药",
    f043: "飞天诚信",
    f044: "神州高铁",
    f045: "欧普康视",
    f046: "绝味食品",
    f047: "爱德新能源",
    f048: "灵心巧手",
    f049: "大疆创新",
    f050: "小红书",
    f051: "先通医药-B",
    f052: "先通医药-B · 模拟申购",
    f053: "未启用",
    f054: "运行中",
    f055: "错误",
    f056: "已核实",
    f057: "已记载",
    f058: "可认购",
    f059: "额度已满",
    f060: "模拟",
    f061: "待定",
    f062: "演示",
    p0001: "上市申请已递交",
    p0002: "预计发行 / 定价待定",
    p0003: "公开发售中",
    p0004: "即将上市",
    p0005: "已推迟或已撤回",
    p0006: "申报文件",
    p0007: "申购开始",
    p0008: "申购截止",
    p0009: "已推迟 / 已撤回",
    p0010: "申请已递交",
    p0011: "待上市（暗盘）",
    p0012: "尚无成功更新",
    p0013: "刚刚更新",
    p0014: "45 分钟缓存",
    p0015: "最近成功缓存",
    p0017: "统一公开 IPO 数据服务",
    p0018: "最近成功更新：",
    p0019: "（显示时间）· 请求驱动的服务端缓存：45 分钟",
    p0021: "发行价格区间",
    p0022: "预计上市日期",
    p0023: "申报日期",
    p0024: "美国东部时间（ET）",
    p0025: "香港时间（HKT）",
    p0026: "· 更新",
    p0027: "月视图",
    p0028: "列表视图",
    p0031: "HK = 香港时间（HKT）· US = 美国东部时间（ET）",
    p0041: "对应项目",
    p0042: "该日期暂无已核实事件",
    p0043: "未经确认的预计日期不会写入日历。",
    p0044: "当前筛选暂无已核实日历事件",
    p0045: "数据缺失时保留空状态，不生成预计日期。",
    p0046: "已由原始资料确认",
    p0047: "预计日期（未确认）",
    p0048: "· 查看原始资料 ↗",
    p0049: "搜索公司 / 代码 / 资讯…",
    p0050: "最新优先 ↓",
    p0051: "最早优先 ↑",
    p0052: "关联项目：",
    p0053: "· 原文 ↗",
    p0054: "当前筛选暂无已核实资讯",
    p0055: "仅生成官方文件的摘要索引，不复制第三方新闻全文。",
    p0056: "当前钱包暂无 IPO 模拟Subscription Records",
    p0057: "模拟申购后将自动同步至此处及My Account。",
    p0059: "港股 IPO",
    p0060: "美股 IPO",
    p0061: "IPO 日历",
    p0062: "申购记录",
    p0063: "IPO 资讯",
    p0064: "云端 IPO HTTP",
    p0065: "云端暂无成功数据",
    p0066: "暂时无法更新，显示最近成功数据",
    p0067: "IPO 数据服务暂不可用：",
    p0068: "未知错误",
    p0069: "模拟申购",
    p0070: "当前筛选暂无已核实项目",
    p0071: "不补充未经官方文件确认的发行日期或状态。",
    p0072: "范围：最近 30 天文件与未来 30 天已确认事件。S-1 / F-1 仅表示Filing Documents已提交，不能据此认定为公开申购；未披露价格和日期统一显示“Pending”。",
    p0073: "正在获取 SEC EDGAR 公开文件…",
    p0074: "首次请求可能需要几秒。",
    p0075: "当前状态暂无成功获取且可核实的美股项目",
    p0076: "公开源在此筛选下没有可确认记录，不生成模拟真实项目。",
    p0077: "关闭申购对话框",
    p0079: "Mock 流程 · 不提交券商订单",
    p0080: "申购手数（每手 50 股）",
    p0081: "模拟预留金额",
    p0082: "确认模拟申购",
    p0083: "实时参考",
    p0084: "延时参考",
    p0085: "缓存参考",
    p0086: "模拟数据",
    p0087: "数据不可用",
    p0088: "以太坊",
    p0089: "封装以太币",
    p0090: "泰达币",
    p0091: "USD Coin",
    p0092: "封装比特币",
    p0093: "Bitcoin（原生资产）",
    p0094: "UNISWAP_API_KEY 未配置或实时报价不可用；价格仅用于演示，不对应当前市场。",
    p0095: "官方产品映射已核验；合约完整地址与可用路由由服务端动态解析，当前未配置时不执行真实交易。",
    p0096: "官方资产名称已核验；99 Labs dTOKEN 仅为 Mock 账本资产。",
    p0097: "NFT 身份凭证",
    p0098: "节点身份、等级与准入凭证",
    p0099: "生态奖励币",
    p0100: "IDO 资格、节点任务奖励与生态激励",
    p0101: "治理权益币",
    p0102: "IPO / Pre-IPO 资格与主要治理权重",
    p0103: "腾讯控股",
    p0104: "阿里巴巴-W",
    p0105: "美团-W",
    p0106: "小米集团-W",
    p0107: "比亚迪股份",
    p0108: "香港交易及结算所",
    p0109: "友邦保险",
    p0110: "网易-S",
    p0111: "微软",
    p0112: "苹果",
    p0113: "Alphabet",
    p0114: "亚马逊",
    p0115: "Meta",
    p0116: "特斯拉",
    p0117: "博通",
    p0119: "以美国上市股票为参考资产的证券化代币 Demo；发行网络、合约与法律权利均待确认。",
    p0121: "以香港上市股票为参考资产的证券化代币 Demo；底层价格与代币报价为独立字段。",
    p0122: "IPO 中心",
    p0123: "展示公开发行文件信息并提供模拟申购；不连接券商账户，不提交真实申购。",
    p0124: "Pre-IPO 私募股权",
    p0125: "上市前股权经济权益的代币化概念与模拟认购；会员资格为独立 Mock 状态，正式规则待确认。",
    p0126: "border-slate-700 bg-slate-900 text-slate-400",
    p0127: "border-purple-800 bg-purple-950/50 text-purple-300",
    p0128: "border-emerald-800 bg-emerald-950/50 text-emerald-300",
    p0129: "border-amber-800 bg-amber-950/50 text-amber-300",
    p0130: "border-blue-800 bg-blue-950/50 text-blue-300",
    p0131: "Demo 走势",
    p0133: "发行待确认",
    p0134: "自选收藏",
    p0135: "底层证券参考价格",
    p0136: "Demo 快照 · 非实时行情",
    p0137: "代币模拟报价",
    p0138: "独立报价字段",
    p0139: "官方映射已核验",
    p0141: "→ Ondo",
    p0142: "→ 99 Labs",
    p0143: "合约 / 路由：UNAVAILABLE · 未取得服务端动态结果时不执行真实交易",
    p0144: "Ondo 官方资料 ↗",
    p0145: "Ondo 映射：UNAVAILABLE · 未发现可核验官方港股映射，不自行添加 “on” 后缀。",
    p0146: "% · 演示",
    p0147: "资产详情 →",
    p0151: "底层证券仅作为参考标的；代币报价为独立的 Mock 字段，不代表已按汇率完成兑换或存在真实储备。",
    p0152: "网络、智能合约地址、发行主体、托管安排与证券法律权利：",
    p0154: "数据口径：产品演示快照，2026-11-18；不得作为投资或交易依据。",
    p0155: "SpaceX",
    p0156: "极高",
    p0157: "OpenAI",
    p0158: "xAI",
    p0159: "非常高",
    p0160: "Anthropic",
    p0161: "字节跳动",
    p0162: "市场 · WEB3 证券",
    p0163: "02 证券市场",
    p0164: "真实底层证券参考 × 模拟证券化代币。所有买卖均为本地 Mock 订单。",
    p0166: "Pre-IPO 会员权限 · 独立 Mock 状态",
    p0167: "具体资格规则尚未确认；这里仅演示权限开关，不推断任何真实门槛。",
    p0168: "✓ Demo 会员已启用",
    p0169: "启用 Demo 会员状态",
    p0170: "Pre-IPO 顶级 RWA 证券化超市",
    p0171: "原版五项资产与独立模拟认购流程完整保留。",
    p0172: "估值：",
    p0173: "最低：",
    p0174: "10 USDT",
    p0175: "热度：",
    p0176: "自选：",
    p0177: "情绪：",
    p0178: "模拟演示交易",
    p0179: "需启用 Demo 会员",
    p0180: "对比维度",
    p0181: "传统 Pre-IPO",
    p0182: "99 Labs 目标机制",
    p0183: "起投门槛",
    p0184: "$100,000+ 常见",
    p0185: "10 USDT（原始 Demo 设定，待验证）",
    p0186: "流动性窗口",
    p0187: "通常长期锁定",
    p0188: "二级流通目标，待合规与技术验证",
    p0189: "交易时间",
    p0190: "工作日人工流程",
    p0191: "24/7 目标机制",
    p0192: "结算效率",
    p0193: "15–30 个工作日常见",
    p0194: "T+0 目标机制",
    p0195: "穿透与风控",
    p0196: "离线 KYC 为主",
    p0197: "KYC/KYT 与链上地址关联目标",
    p0198: "搜索名称 / 代码 / 代币…",
    p0199: "当前钱包 · 统一业务记录",
    p0200: "当前业务暂无模拟记录",
    p0201: "请输入大于 0、最多 4 位小数的数量",
    p0202: "模拟余额不足",
    p0203: "模拟持仓不足",
    p0204: "证券化代币 Mock 订单",
    p0206: "代币 Demo 报价",
    p0207: "模拟余额",
    p0208: "当前模拟持仓",
    p0209: "交易数量（最多 4 位小数）",
    p0210: "预计成交额",
    p0211: "手续费（Demo 费率 0.25%）",
    p0212: "预计支付",
    p0213: "预计到账",
    p0214: "确认模拟",
    p0217: "A. 个人资料",
    p0218: "B. 合规状态",
    p0219: "C. 钱包",
    p0220: "D. 我的资产",
    p0221: "E. DeFi / NFT",
    p0222: "F. 我的权益",
    p0223: "G. 申请与订单",
    p0224: "H. 历史记录",
    p0225: "I. 安全与支持",
    p0226: "1. KYC 身份认证",
    p0227: "Mock 身份验证，不采集真实证件",
    p0228: "2. 司法辖区及适当性",
    p0229: "Mock 问卷与限制地区检查",
    p0230: "3. 钱包绑定",
    p0231: "Mock 签名绑定，不请求私钥或助记词",
    p0232: "4. KYT 钱包风险检测",
    p0233: "Mock 链上风险检查",
    p0234: "我的账户 · 准入 / 资产 / 订单",
    p0238: "用户资料",
    p0239: "国家 / 地区",
    p0240: "投资者类型",
    p0241: "Mock 档案 · 不保存真实身份资料",
    p0242: "游客 → Connect Wallet → KYC → 适当性 → Wallet Binding → KYT → 准入完成。以下全部为 Mock 演示，不构成实际合规审批。",
    p0243: "✓ Mock 已完成",
    p0244: "请先连接钱包",
    p0245: "请先完成上一步",
    p0246: "开始 Mock 检查",
    p0247: "✓ 账户准入完成（Mock）",
    p0248: "状态",
    p0249: "已连接",
    p0250: "未连接",
    p0251: "钱包类型",
    p0252: "地址",
    p0253: "USDT 模拟余额",
    p0254: "HKD 模拟余额",
    p0255: "USDT 可用模拟余额",
    p0256: "HKD 可用模拟余额",
    p0257: "暂无模拟持仓",
    p0258: "Pre-IPO 会员权限（Mock）",
    p0259: "独立状态；正式资格规则未确认。",
    p0260: "治理凭证",
    p0261: "配额等级",
    p0262: "治理权力",
    p0263: "IDO 资格",
    p0265: "暂无模拟申请或订单",
    p0266: "暂无模拟交易历史",
    p0267: "99N 身份凭证",
    p0269: "· 自主绑定",
    p0270: "· 托管锁定",
    p0271: "可用 / 质押",
    p0272: "治理权重：",
    p0273: "LP 持仓：",
    p0275: "Checker报告：",
    p0277: "资格：IDO 待配置 · IPO",
    p0278: "· Pre-IPO",
    p0279: "重置当前钱包 Demo 数据",
    p0280: "安全设置",
    p0281: "二次验证",
    p0282: "设备管理",
    p0283: "通知设置",
    p0284: "客服 / 工单",
    p0285: "帮助中心",
    p0286: "原版保留",
    p0287: "· 费",
    p0288: "NFT 购买",
    p0289: "NFT 质押",
    p0290: "IDO 参与",
    p0291: "收益领取",
    p0292: "预留业务记录接口",
    p0293: "统一模型已支持以下类型，但业务尚未实现，因此不生成任何用户记录。",
    p0294: "暂无记录 · 未接通",
    p0295: "独立 Mock 状态；资格规则待业务确认",
    p0296: "数量格式不合法",
    p0297: "模拟成交，统一账本已更新",
    p0298: "申购手数必须为正整数",
    p0299: "HKD 模拟余额不足",
    p0301: "IPO 模拟申购已写入统一账本",
    p0302: "Pre-IPO 模拟认购金额须不少于 10 USDT",
    p0303: "USDT 模拟余额不足",
    p0304: "Pre-IPO 模拟认购已写入统一账本",
    p0305: "订单钱包与当前钱包不一致",
    p0306: "Sepolia 铸造不能作为 Mock 扣款订单",
    p0307: "该 99N 订单已入账，不能重复铸造或扣款",
    p0308: "99N 创世节点发售",
    p0309: "99N 已进入 NFT 持仓并同步统一记录",
    p0310: "原生 BTC 与 WBTC 不可混同；当前 Demo 不支持 BTC 跨链兑换",
    p0311: "请输入有效兑换数量",
    p0312: "Mock 执行 · 参考数据",
    p0313: "已完成 Mock 兑换，收到",
    p0314: "可用模拟余额不足",
    p0315: "单币质押",
    p0316: "Mock 质押 · Demo 奖励参数",
    p0317: "Mock 质押已记录",
    p0318: "可赎回模拟持仓不足",
    p0319: "单币赎回",
    p0320: "Mock 赎回已记录",
    p0321: "双币模拟余额不足",
    p0322: "流动性",
    p0323: "Mock LP · 池参考",
    p0324: "Mock 流动性已添加",
    p0325: "暂无该模拟 LP 持仓",
    p0326: "Mock 流动性已移除",
    p0327: "C 级 Demo Node NFT",
    p0328: "已领取 1 个测试 NFT，不涉及真实购买",
    p0329: "可用 NFT 不足",
    p0330: "RWA Checker 自主节点",
    p0331: "自主 Checker 已绑定（Mock）",
    p0332: "Mock 调度任务",
    p0333: "SHA-256 与Mock登记版本比对",
    p0334: "授权Mock数据服务响应检查",
    p0335: "Mock报告发布时间与有效期限检查",
    p0336: "Mock签名、授权更新与版本记录检查",
    p0337: "节点未运行",
    p0338: "托管记录不存在",
    p0339: "RWA Checker 自主校验",
    p0340: "RWA Checker 托管校验",
    p0341: "· 已生成监测报告",
    p0342: "Mock 校验完成，日志、报告和待领取奖励已更新",
    p0343: "级需",
    p0344: "个可用 NFT；绑定或已托管 NFT 不可重复使用",
    p0345: "级委托托管",
    p0346: "Mock 托管",
    p0347: "天 · 奖励参数",
    p0348: "%（非 APY）",
    p0349: "托管已开始，NFT 已锁定",
    p0350: "尚未到期，NFT 仍处于锁定状态",
    p0351: "托管已到期，NFT 已解锁",
    p0352: "暂无可领取奖励",
    p0353: "节点任务奖励",
    p0354: "Mock 节点奖励已领取",
    p0355: "当前钱包已经对该提案投票",
    p0356: "当前钱包没有可用治理权重",
    p0357: "Mock 治理投票 ·",
    p0358: "Mock 治理投票已写入统一记录",
    p0359: "请先连接 Demo 钱包",
    p0360: "购买数量必须为正整数",
    p0361: "99N Genesis Sale 已售罄",
    p0362: "Tier 1 仅限 Mock 白名单钱包",
    p0363: "当前钱包已达到 Tier",
    p0364: "限购",
    p0365: "个",
    p0366: "数量超过 Tier",
    p0367: "单钱包限购",
    p0368: "个，不能借跨层规避限购",
    p0369: "剩余总库存不足，禁止超售",
    p0370: "99N Mock 购买成功",
    p0371: "售罄",
    p0372: "进行中",
    p0373: "已结束",
    p0374: "未开始",
    p0375: "99 LABS 自营 · 创世发售",
    p0376: "99N 创世发售",
    p0377: "99阶价格阶梯｜98,901 个 99N NFT｜Mock 模拟发售",
    p0379: "Mock 销售",
    p0380: "Sepolia 测试",
    p0381: "为什么购买99N？",
    p0382: "NFT节点身份",
    p0383: "作为RWA Checker任务参与凭证",
    p0384: "资产证明校验",
    p0385: "监测文件完整性、可用性与时效性",
    p0386: "自主运营",
    p0387: "绑定设备并接收授权Mock任务",
    p0388: "委托托管",
    p0389: "按S/A/B/C档位交由运营商执行",
    p0390: "有效服务贡献",
    p0391: "形成日志、异常告警与监测报告",
    p0392: "99K资格",
    p0393: "未来按真实服务与正式规则计算；当前仅Mock",
    p0394: "99N是技术参与凭证，不是证券经营牌照；未来奖励不得由后续NFT购买款直接支付。",
    p0395: "当前 Tier",
    p0396: "当前价格",
    p0397: "下一 Tier",
    p0398: "当前层剩余",
    p0399: "总发行",
    p0400: "已模拟分配",
    p0401: "阶段",
    p0402: "理论募资",
    p0403: "99阶预设价格曲线",
    p0404: "严格等比，每层约增长",
    p0405: "不是二级市场估值或回报承诺",
    p0406: "T42 解限",
    p0407: "Tier 1—33",
    p0408: "Tier 34—66",
    p0409: "Tier 67—99",
    p0410: "Tier",
    p0411: "价格",
    p0412: "已分配 / 剩余",
    p0413: "单层理论募资",
    p0414: "累计理论募资",
    p0415: "钱包限购",
    p0416: "解除分档限购",
    p0417: "认购区",
    p0418: "Mock 白名单",
    p0419: "非白名单",
    p0420: "撤销 Mock 白名单",
    p0421: "授予当前钱包 Mock 白名单",
    p0422: "模拟 USDT 余额：",
    p0423: "钱包限购：",
    p0424: "解除分档限购（仍受库存/余额约束）",
    p0425: "模拟已成交金额：",
    p0426: "99N购买数量",
    p0427: "订单预览",
    p0428: "总计：",
    p0429: "确认 Mock 购买",
    p0430: "销售 Tier 1—99 只代表价格、库存和限购；节点 S/A/B/C 是购买后的运营/托管条件，两套等级不得混用。",
    p0431: "未检测到 MetaMask",
    p0433: "连接被取消或失败",
    p0434: "已切换 Ethereum Sepolia（11155111）",
    p0435: "Sepolia 切换失败；请在钱包中确认",
    p0436: "99 Labs Sepolia 99N 测试授权",
    p0437: "测试授权签名完成",
    p0438: "签名被取消或失败",
    p0439: "Ethereum Sepolia 测试入口",
    p0440: "合约未部署",
    p0441: "Chain ID 11155111。测试网只用于铸造、授权和锁定验证，不收取 $500—$7,000 的真实资金。",
    p0442: "连接 MetaMask",
    p0443: "切换 Sepolia",
    p0444: "测试签名",
    p0445: "尚无钱包地址",
    p0446: "· 已签名",
    p0447: "测试铸造：等待合约部署",
    p0448: "实现状态",
    p0449: "✓ MetaMask 连接、签名和网络切换入口",
    p0450: "✓ ERC-1155 合约及托管锁定合约源码",
    p0451: "✓ 总量、订单防重放和批量余额设计",
    p0452: "— 合约地址 / 铸造交易：尚未部署",
    p0453: "阻碍：没有经用户批准的部署账户、Sepolia RPC 与测试 ETH。",
    p0454: "Sepolia Etherscan ↗",
    p0455: "99 LABS 共振计划",
    p0456: "99 Labs 生态共振",
    p0457: "机构及生态伙伴白名单 → 99阶 99N 发售 → 节点自主运营或委托托管 → 99K 奖励与后续 IDO 资格。",
    p0458: "99N → 99K 路径",
    p0459: "99N 提供节点身份；完成授权的 Mock 校验任务后形成待领取 99K。第一轮购买不要求预先持有 99K。",
    p0460: "99N → 99C 资格路径",
    p0461: "99N 生态身份经过独立资格锁定与审核后，可衔接 99C 相关一级资产与治理资格；具体配额仍由后台配置。",
    p0462: "30 天生态资格锁定与 S/A/B/C 节点托管锁仓是不同机制。当前不自动占用同一 NFT，也不重复计算资格；正式资格锁定动作尚未接通。",
    p0463: "99N NFT｜99阶节点发售机制",
    p0464: "参考 Aethir 节点许可证的分层价格与低层限购思路，构建 99 Labs 自营 99N Demo：99 层、每层 999 个、理论总量 98,901 个。销售 Tier 与节点 S/A/B/C 运营等级完全分离。",
    p0465: "起始价",
    p0466: "末层价",
    p0467: "层级涨幅",
    p0468: "程序精算",
    p0469: "唯一 Demo 计算口径",
    p0470: "P(t) = 500 × (7000 / 500)^((t−1)/98)，页面成交价四舍五入到美分。严格公式得到 Tier 42",
    p0471: "、Tier 50",
    p0472: "、总额",
    p0473: "；与本轮提供的参考图",
    p0474: "相差",
    p0475: "。参考图采用另一组逐层舍入口径；为防同一订单出现双价，Demo成交统一使用严格公式。下图是按该公式重新生成的99 Labs参考表，不复制旧品牌图。",
    p0476: "99N发售方案程序生成参考图，点击放大",
    p0477: "99N 发售方案程序生成参考图 · 点击放大",
    p0478: "数量",
    p0479: "累计",
    p0480: "第42层起解除分档限购",
    p0481: "参与流程",
    p0482: "连接钱包 → 检查资格 → 选择数量 → 跨层订单预览 → Mock 确认或 Sepolia 测试铸造 → 99N 进入 NFT 持仓。",
    p0483: "用途与风险",
    p0484: "99N 可进入自主Checker、委托托管与生态资格路径。它不是证券经营牌照；理论融资、阶梯价格和未来权益不代表真实成交、投资回报或监管批准。",
    p0485: "每周一 09:00（香港时间）核验；支持Refresh",
    p0486: "请求失败；保留No Data Available，不生成项目。",
    p0487: "官方来源",
    p0488: "官方披露募资",
    p0489: "份额 / Vesting",
    p0490: "核验",
    p0491: "· 打开官方项目页 ↗",
    p0492: "DAO Maker 官方项目窗口",
    p0493: "正在读取Last Successful Cache",
    p0494: "刷新中…",
    p0495: "手动核验",
    p0496: "状态：",
    p0497: "加载中",
    p0498: "· 最近尝试：",
    p0499: "最近成功：",
    p0500: "暂无成功缓存",
    p0501: "来源：",
    p0502: "DAO Maker 官方 Launchpad ↗",
    p0503: "近三个月与未来三个月",
    p0504: "只展示具有官方来源且日期可核验的项目",
    p0505: "当前窗口没有可核实的官方项目。未确认日期、价格、份额和 Vesting 均不推测。",
    p0506: "DAO Maker 官方历史案例",
    p0507: "仅作为来源可追溯的历史参考，不混入当前项目窗口",
    p0508: "六个月滚动项目日历",
    p0509: "窗口：",
    p0510: "至",
    p0511: "读取中",
    p0512: "。只有官方确认日期才会生成事件，历史案例不占用当前日历。",
    p0513: "当前窗口暂无已核实日历事件",
    p0514: "不会把宣传预告或不确定日期写成确定事件。",
    p0515: "99N 首发不要求持有 99K。外部 IDO 的 99K 门槛尚未配置，因此不会生成虚假参与记录。",
    p0516: "暂无 99N 发售、IDO 或 Claim 记录",
    p0517: "A. 创世发售",
    p0518: "B. 共振",
    p0519: "C. 项目广场",
    p0520: "D. 六月日历",
    p0521: "E. 我的记录",
    p0522: "规则与 99 阶表",
    p0523: "99N Genesis Sale 是当前唯一可执行的 Launchpad 购买流程；DAO Maker 区域只展示官方来源和准确空状态。Sepolia 合约尚未部署，页面不会把测试网准备状态标记为已上线。",
    p0524: "交易与收益 · 模拟执行",
    p0525: "02 交易与收益",
    p0526: "A. 交易",
    p0527: "B. DeFi",
    p0528: "C. Launchpad",
    p0529: "余额",
    p0530: "预计收到",
    p0531: "最低预计收到（0.5% Demo 滑点）：",
    p0532: "确认 Mock 兑换",
    p0533: "报价摘要",
    p0534: "等待报价",
    p0535: "网络：Ethereum · 执行费：0.30%（Demo）",
    p0536: "Gas 估算：",
    p0537: "暂不可用",
    p0538: "更新时间：",
    p0539: "展开技术信息",
    p0540: "路由：",
    p0541: "卖出合约：",
    p0542: "无 EVM 合约地址",
    p0543: "买入合约：",
    p0544: "报价有效至：",
    p0545: "Gas 只展示真实报价返回的美元估算；本地 Mock 不生成、不扣除虚构 Gas。BTC 与 WBTC 始终视为不同资产。",
    p0546: "稳定币",
    p0547: "主流资产",
    p0548: "预言机",
    p0549: "治理资产",
    p0550: "稳定币篮子",
    p0551: "USDT / USDC",
    p0552: "99K 生态质押",
    p0553: "99C 治理质押",
    p0554: "ETH 单资产",
    p0555: "BTC 单资产",
    p0556: "ETH / USDT LP",
    p0557: "双币 LP",
    p0558: "WBTC / USDT LP",
    p0559: "USDC / USDT LP",
    p0560: "流动性管理器",
    p0561: "多池再平衡",
    p0562: "自动复投策略",
    p0563: "Demo 复投",
    p0564: "借贷",
    p0565: "收益聚合",
    p0567: "收益记录",
    p0568: "99K / 99C 单币 Mock 质押",
    p0569: "奖励参数均为可配置 Demo 值，不是 APY 承诺。",
    p0570: "当前参数：",
    p0571: "质押",
    p0572: "赎回",
    p0573: "当前单币持仓",
    p0574: "· Demo 参数",
    p0575: "协议：",
    p0576: "不可用",
    p0577: "TVL：",
    p0578: "24h 交易量：",
    p0579: "APY：",
    p0580: "添加 Mock LP",
    p0581: "全部移除",
    p0582: "10 个借贷池（Aave 式信息结构）",
    p0583: "· 存款",
    p0584: "· 借款",
    p0585: "Demo 流动性",
    p0586: "10 个收益策略",
    p0587: "Demo 目标参数",
    p0588: "· 模拟 LP",
    p0589: "暂无 LP 持仓",
    p0590: "尚无已实现的 DeFi 收益领取；不生成虚假记录。",
    p0591: "全部为 MOCK",
    p0592: "仅作产品结构演示；未接入真实协议、未验证链上参数、不会产生真实持仓或收益。",
    p0593: "哈希一致性",
    p0594: "比较Mock公示文件SHA-256与登记版本",
    p0595: "网络可用性",
    p0596: "检查授权Mock数据服务或文件能否访问",
    p0597: "时效性检查",
    p0598: "检查NAV报告或资产证明是否超期",
    p0599: "签名与版本",
    p0600: "验证签名、授权更新及旧版本留痕",
    p0601: "text-red-300 border-red-900",
    p0602: "text-amber-300 border-amber-900",
    p0603: "text-emerald-300 border-emerald-900",
    p0604: "Checker 设备状态",
    p0606: "在线",
    p0607: "未绑定",
    p0608: "任务地址由Mock调度系统下发；用户不填写地址，不扫描私人文件，也不探测未经授权服务器。",
    p0609: "设备：",
    p0610: "有效Mock任务：",
    p0611: "99N锁定：",
    p0612: "绑定1个99N并启动",
    p0613: "四类Mock校验任务",
    p0614: "模拟：",
    p0615: "接收调度并执行",
    p0616: "任务日志与监测报告",
    p0617: "最近",
    p0618: "条 · 按钱包隔离",
    p0619: "· 报告",
    p0620: "暂无报告；运行任一授权Mock任务后自动生成。",
    p0621: "以下全部是演示参数，不代表实际SPV客户、服务费、现金流、收益或分配。NFT销售收入与监测服务费收入分开显示且不合并。",
    p0622: "活跃SPV项目",
    p0623: "12 模拟",
    p0624: "监测文件",
    p0625: "48 模拟",
    p0626: "今日任务",
    p0627: "有效任务",
    p0628: "节点在线率",
    p0629: "96.4% 模拟",
    p0630: "监测服务费",
    p0631: "$18,000 模拟",
    p0632: "任务奖励池",
    p0633: "36,000 99K 模拟",
    p0634: "待领取分配",
    p0635: "99N NFT · RWA CHECKER 网络 · 模拟",
    p0636: "03 NFT 节点",
    p0637: "99N是技术参与凭证，不是证券经营牌照；节点监测文件完整性、可用性与时效性，不独立证明底层股权真实或估值正确。",
    p0638: "A. 节点中心",
    p0639: "B. 我的99N",
    p0640: "C. 99K奖励",
    p0641: "Checker价值",
    p0642: "NFT获取",
    p0643: "谁付费",
    p0644: "拟定由SPV管理人、Pre-IPO项目管理人和资产发行服务方购买持续监测服务。",
    p0645: "节点做什么",
    p0646: "执行四类授权Mock检查，形成异常告警、日志和可用性报告。",
    p0647: "奖励从哪来",
    p0648: "生产环境应由真实监测业务收入、有效任务贡献及正式规则支撑；当前只有Mock奖励。",
    p0649: "测试领取入口（保留）",
    p0650: "Genesis Sale已在Trade & Earn → Launchpad接通；此处保留免费的本地流程测试，不占用99阶库存。",
    p0651: "领取1个Demo 99N",
    p0652: "99N用途边界",
    p0653: "可用于自主Checker、委托托管和未来有效服务贡献资格；不自动赋予证券销售、开户、分销、配售或投资顾问资质。",
    p0654: "S/A/B/C是托管锁定档位，与99层销售阶梯、机构运营规模完全独立。",
    p0655: "级托管",
    p0656: "天",
    p0657: "Mock任务参数",
    p0658: "（非APY）",
    p0659: "授权并委托",
    p0660: "级 · 锁定",
    p0661: "运营商在线 · MOCK",
    p0662: "到期",
    p0663: "· 已执行",
    p0664: "个Mock任务",
    p0665: "运营商执行校验",
    p0666: "已在Demo中模拟到期",
    p0667: "模拟到期",
    p0668: "解锁",
    p0669: "可用99N",
    p0670: "自主绑定",
    p0671: "托管锁定",
    p0672: "总持有",
    p0673: "待领取任务奖励 · MOCK",
    p0674: "领取Mock奖励",
    p0675: "累计已领取 · MOCK",
    p0676: "当前没有真实监测收入。生产奖励须由真实服务收入、有效任务和正式规则支撑，不由后续NFT购买款直接支付。",
    p0677: "节点奖励参数季度复核",
    p0678: "建议由治理池按季度复核 99K 节点任务奖励参数。",
    p0679: "Pre-IPO 风险披露模板升级",
    p0680: "统一资格检查与风险揭示的展示顺序。",
    p0681: "治理 · 演示加权池",
    p0682: "05 治理与权益｜Governance & Rights",
    p0683: "A. 双币治理",
    p0684: "B. 治理权益",
    p0685: "C. 治理凭证",
    p0686: "持有 + 质押：",
    p0687: "治理池权重：",
    p0688: "80% / 20% 是两个治理权重池的占比：钱包在各自合资格供给中的份额，再乘对应权重；不是每枚代币固定拥有 80% 或 20%。全部参数均可配置且仅用于 Demo。当前治理权重：",
    p0689: "截止",
    p0690: "支持",
    p0691: "反对",
    p0692: "弃权",
    p0693: "IDO 资格（99K）",
    p0694: "门槛待后台配置",
    p0695: "IPO 资格（99C）",
    p0696: "Pre-IPO 资格（99C）",
    p0697: "待配置",
    p0698: "Demo 合资格",
    p0699: "未达到 Demo 条件",
    p0700: "当前配置：",
    p0701: "；正式规则待业务确认。",
    p0702: "99 LABS 治理凭证",
    p0703: "Demo 治理凭证",
    p0704: "钱包：",
    p0705: "有效范围：当前 Demo 钱包与统一记录",
    p0706: "治理历史",
    p0707: "· 权重",
    p0708: "暂无治理投票记录",
    p0712: "智能卡安全",
    p0714: "轨道交通",
    p0716: "医疗科技",
    p0719: "清洁能源",
    p0720: "莫德纳",
    p0721: "Frequency Therapeutics",
    p0722: "尚乘数科",
    p0723: "数字金融",
    p0724: "牛津纳米孔",
    p0725: "基因测序",
    p0727: "AI / 机器人",
    p0728: "全球顶级具身智能机器人手部精准控制技术，拟锁定目标份额。",
    p0730: "航空科技",
    p0731: "全球无人机绝对头，极其稀缺的一级市场自营老股现货渠道。",
    p0733: "社交 / AI",
    p0734: "生活方式社群与 AI 精准推荐龙头，二级市场挂牌前最后窗口预留。",
    p0735: "bg-emerald-950/60 text-emerald-400 border-emerald-900/60",
    p0736: "bg-amber-950/60 text-amber-400 border-amber-900/60",
    p0737: "bg-blue-950/60 text-blue-400 border-blue-900/60",
    p0738: "bg-slate-800/60 text-slate-400 border-slate-700/60",
    p0739: "钱包已连接。请按顺序完成 Mock 准入流程。",
    p0740: "请先连接钱包，再完成统一准入流程。",
    p0741: "此操作需要完成 KYC、适当性、Wallet Binding 与 KYT 的 Mock 流程。",
    p0742: "确认重置当前钱包的全部 Demo 余额、持仓与记录？此操作不影响其他钱包。",
    p0743: "当前钱包 Demo 数据已重置。",
    p0744: "请先连接 Demo 钱包，再设置独立会员 Mock 状态。",
    p0745: "交易单已失效",
    p0746: "提交时准入复核未通过",
    p0747: "请先启用独立的 Pre-IPO Demo 会员状态。",
    p0748: "DEMO：SEC 框架",
    p0749: "DEMO：Pre-IPO 准入",
    p0750: "DEMO：机构托管",
    p0751: "DEMO：机构合规",
    p0752: "DEMO：用户意见书",
    p0753: "DEMO 文件",
    p0760: "⚠️ 概念演示 | 面向经纪合作伙伴的机构沙盒 – 不执行任何真实证券交易。",
    p0761: "Pre-IPO × Web3 证券",
    p0762: "● 主要",
    p0765: "示例：SpaceX、Pre-IPO、Governance Token、SPV",
    p0767: "【Demo 暂定】Pre-IPO 新资产上架",
    p0768: "2 分钟前",
    p0769: "【待确认】IDO 项目参与规则更新中",
    p0770: "1 小时前",
    p0771: "钱包已连接 ·",
    p0772: "已认证（Mock）",
    p0773: "· Demo 网络",
    p0774: "USDT 余额",
    p0775: "HKD 余额",
    p0776: "Pre-IPO 权限",
    p0777: "Demo 会员",
    p0779: "独立 Mock",
    p0788: "进入My Account →",
    p0789: "MetaMask",
    p0790: "OKX Wallet",
    p0791: "SOL / EVM",
    p0792: "Phantom",
    p0793: "Demo 交易 ·",
    p0794: "· 当前价格 $",
    p0795: "Demo 交易成功（模拟）",
    p0796: "不涉及真实资产与真实配售",
    p0797: "投资金额 (USDT)",
    p0798: "最低认购",
    p0799: "预计份数",
    p0800: "确认 Demo 认购",
    p0801: "风险免责限制 / REGULATORY COMPLIANCE BOUNDARY:",
    p0802: "本平台代币凭证界定为",
    p0803: "Economic Exposure Token (经济权益代币)",
    p0804: "，不属于企业法理上的直接股权，无直接表决权。",
    p0805: "坚决禁止美国、加拿大、中国大陆",
    p0806: "等受限制司法管辖区居民进行实质访问与操作。",
    p0807: "网站地图",
    p0808: "首页主终端",
    p0809: "资产市场",
    p0810: "业绩台账",
    p0811: "为何合作",
    p0812: "价值主张",
    p0813: "集成模式",
    p0814: "监管",
    p0815: "● SPV 结构",
    p0816: "● 合规框架",
    p0817: "● 风险披露",
    p0818: "平台说明",
    p0819: "99 Labs 为机构产品探索提供 Pre-IPO 与 Web3 证券概念演示工作台。",
    p0820: "© 2026 99 Labs. 保留所有权利。· 仅限概念演示",
    p0821: "新一代机构基础设施",
    p0822: "链上代币化 Pre-IPO 股票",
    p0823: "1:1 SPV 支持的 RWA 基础设施",
    p0824: "由多家传统金融机构联合推出，",
    p0825: "99 Labs Pre-IPO RWA 平台",
    p0826: "聚焦 Pre-IPO 股权与真实世界资产（RWA）代币化，为证券代币化、数字资产发行、链上交易与结算提供机构级基础设施。",
    p0827: "资产市场 ↗",
    p0828: "面向合作伙伴 →",
    p0829: "🛡 RWA 代币化",
    p0830: "真实世界资产基础设施",
    p0831: "🛡 Pre-IPO 准入",
    p0832: "私募股权代币化",
    p0833: "🛡 机构托管",
    p0834: "资产保障框架",
    p0835: "🛡 机构合规",
    p0836: "KYC / AML / KYT 框架",
    p0837: "⚡ 运营能力：KYC/AML 自动化规程",
    p0838: "⚡ SPV 1:1 真实持仓实时审计",
    p0839: "⚡ 经济权益代币合规边界",
    p0840: "⚡ 受限地区访问执行规程",
    p0841: "RWA × WEB3 业务矩阵",
    p0842: "双轨业务入口",
    p0843: "证券业务与 Web3 原生服务彼此区分，并通过统一的模拟准入框架衔接。",
    p0844: "A. 证券与 RWA 市场",
    p0845: "Pre-IPO 私募股权（仅限会员）",
    p0846: "B. Web3 原生服务",
    p0847: "IDO 发行平台",
    p0848: "探索 →",
    p0849: "第 01 层 · 已验证信任层",
    p0850: "第 01 层：历史退出业绩",
    p0851: "查看完整业绩记录 →",
    p0852: "第 02 层 · 当前资产管道",
    p0853: "第 02 层：当前资产管道",
    p0854: "目标资产管道评估中，以分配及尽职调查为准。",
    p0855: "第 03 层 · 价值主张",
    p0856: "领先交易所为何与我们合作",
    p0857: "真实机构资产",
    p0858: "真实 Pre-IPO 股权与 RWA 核心资产，覆盖高科技、AI与生物医药赛道，彻底拒绝空气币，拉满平台商誉。",
    p0859: "新用户与资金流入",
    p0860: "利用 SpaceX/OpenAI 等顶级资产作为超级锚点，帮助交易所反向吸引传统金融的高净值客户群体，实现破圈引流。",
    p0861: "可持续资产管道",
    p0862: "持续提供优质 Pre-IPO 与 RWA 资产供给，帮助交易所建立长期、稳定且可复制的 Launchpad 资产来源，而非依赖单次项目发行。",
    p0863: "第 04 层 · 商业模式",
    p0864: "三种合作模式",
    p0865: "API 集成",
    p0866: "交易所直接呼叫我们的资产超市流动性接口，前端无缝嵌入自身系统，用户在您的平台上直接完成下单交割。",
    p0867: "白标",
    p0868: "由我们提供一整套独立的主题皮肤、结算中台及合规安全垫，全面更换为交易所自身的品牌标识，一键上线运作。",
    p0869: "Launchpad 合作",
    p0870: "为优质 Pre-IPO / RWA 项目提供快速进入交易所生态的合作通道。交易所提供流量与交易场景，我们提供资产与结构支持，共同推动项目 market曝光、用户增长与流动性建设。",
    p0871: "第 05 层 · 合规流程",
    p0872: "运作方式 · 四步运营框架",
    p0873: "01 / SPV持股",
    p0874: "通过在特拉华/开曼设立的专属 SPV 结构，为用户提供目标 Pre-IPO 公司股份的经济权益暴露。用户在链上获得 1:1 数字化凭证，对应其享有的经济权益。底层股份由 SPV 持有，并通过用户意见书确认权益对应关系，实现资产隔离与权益穿透。",
    p0875: "02 / Token发行",
    p0876: "智能合约将股权权益进行 1:1 链上代币化映射，资产发行全面关联真实 SPV 持仓，且全面接受第三方合规审计。强调真实持股与可追溯路径。",
    p0877: "03 / 7x24交易",
    p0878: "集成至合作交易所，满足传统合规投资人与 Web3 用户 7×24 小时极速对冲撮合，支撑用户意见书资产路径实时追溯与结算。",
    p0879: "04 / IPO退出",
    p0880: "当标的公司完成主板 IPO 或发生回购等流动性事件时，优先支持以股票化代币形式向用户结算对应权益。其次也可选择以 USD 或 USDC 等法币形式完成清算。结算过程依托 SPV 结构与用户意见书确认机制，确保权益对应关系的合规穿透。",
    p0881: "查看完整 How It Works →",
    p0882: "探索 Pre-IPO 代币化机遇？",
    p0883: "探索资产市场 →",
    p0884: "01 平台概览",
    p0885: "平台概览",
    p0886: "运作方式",
    p0887: "02 Pre-IPO / RWA",
    p0888: "Pre-IPO 介绍",
    p0889: "SPV 结构",
    p0890: "资产确权与映射",
    p0891: "认购流程",
    p0892: "IPO / 流动性退出机制",
    p0893: "03 NFT",
    p0894: "NFT 介绍",
    p0895: "NFT 的作用",
    p0896: "NFT 如何获得",
    p0897: "NFT 持有与转让",
    p0898: "NFT 与节点的关系",
    p0899: "04 节点体系",
    p0900: "RWA Checker商业模式",
    p0901: "付费甲方与服务收入",
    p0902: "四类校验任务",
    p0903: "自主与托管节点",
    p0904: "机构运营许可规模",
    p0905: "服务分配与风险边界",
    p0906: "节点介绍",
    p0907: "节点的作用",
    p0908: "节点等级",
    p0909: "节点权益",
    p0910: "节点购买",
    p0911: "节点奖励",
    p0912: "05 矿币体系",
    p0913: "矿币介绍",
    p0914: "矿币如何产生",
    p0915: "矿币与 NFT 质押关系",
    p0916: "矿币用途",
    p0917: "矿币领取",
    p0918: "矿币流通规则",
    p0919: "06 治理",
    p0920: "治理代币介绍",
    p0921: "治理代币如何获得",
    p0922: "治理权益",
    p0923: "投票 / 返佣等待确认权益",
    p0924: "07 IDO / 数字资产发行",
    p0925: "IDO 介绍",
    p0926: "项目参与流程",
    p0927: "参与资格",
    p0928: "治理白名单",
    p0929: "释放 / Vesting",
    p0930: "Claim / 领取",
    p0931: "08 交易与收益",
    p0932: "币币兑换",
    p0933: "NFT 二级市场",
    p0934: "IDO 代币流通",
    p0935: "第三方交易所",
    p0936: "收益说明",
    p0937: "未来 DeFi",
    p0938: "09 合规与风险",
    p0939: "投资者适当性",
    p0940: "司法辖区限制",
    p0941: "合规框架",
    p0942: "风险披露",
    p0943: "用户条款",
    p0944: "隐私政策",
    p0945: "10 公司与背景",
    p0946: "历史战绩",
    p0947: "机构合作",
    p0948: "机构背景",
    p0949: "合作模式",
    p0950: "11 帮助中心",
    p0951: "常见操作",
    p0952: "客服",
    p0953: "工单 / 支持",
    p0954: "白皮书",
    p0955: "演示资料仅供在线查阅，不构成发行文件、要约或投资建议。",
    p0956: "主业务",
    p0957: "GPU算力租赁",
    p0958: "Pre-IPO SPV代币化及资产监测",
    p0959: "客户",
    p0960: "AI算力客户",
    p0961: "拟定：SPV管理人、Pre-IPO项目管理人",
    p0962: "核心风险",
    p0963: "算力任务是否真实执行",
    p0964: "资产证明是否篡改、撤销、过期或离线",
    p0965: "Checker角色",
    p0966: "校验GPU任务结果",
    p0967: "校验资产证明完整性、可用性及时效性",
    p0968: "校验对象",
    p0969: "GPU任务结果",
    p0970: "NAV、持股证明、资产公示文件和快照",
    p0971: "数据来源",
    p0972: "GPU任务系统",
    p0973: "SPV管理人或托管系统授权发布的数据",
    p0974: "用户参与",
    p0975: "Checker NFT、自运行或托管",
    p0976: "99N NFT、自运行或托管",
    p0977: "服务收入",
    p0978: "算力服务相关收费机制",
    p0979: "拟定的RWA持续监测服务费",
    p0980: "奖励依据",
    p0981: "依照协议的有效服务贡献",
    p0982: "拟定的有效监测任务及服务贡献",
    p0983: "RWA Checker商业模式：对标Aethir Checker",
    p0984: "机制研究参考，不将未经核验的分润比例写成事实。Aethir官方资料：",
    p0985: "Checker 常见问题 ↗",
    p0986: "维度",
    p0987: "Aethir对标机制",
    p0988: "99 Labs RWA Checker",
    p0989: "对SPV",
    p0990: "持续在线监测、完整性检查、NAV时效、合法版本更新、异常告警与审计留痕。",
    p0991: "对投资人/交易所",
    p0992: "展示证明状态与监测结果，提高信息可用性和透明度。",
    p0993: "能力边界",
    p0994: "哈希一致只能证明文件与登记版本一致，不能独立证明股权真实、估值正确或法律权属有效。",
    p0995: "历史退出战绩与官方审计日志",
    p0996: "代码 / Ticker",
    p0997: "项目名称",
    p0998: "行业板块",
    p0999: "倍数",
    p1001: "Our Heritage · 品牌传承与千亿股本基因",
    p1002: "2007 - 2015 / 早期私募股权发展阶段",
    p1003: "在中国另类投资市场的成形阶段，积累了私募股权筛选、尽职调查与退出执行方面的专业经验。",
    p1004: "2015 - 2025 / 全球资本市场拓展",
    p1005: "与传统金融机构合作，建立机构级多链托管与结算基础设施。",
    p1006: "2026 至今 / 99 Labs Pre-IPO RWA Portal",
    p1007: "融合 20 年传统股权投资经验与 Web3 数字化创新，面向全球顶级交易平台与券商，正式推出 1:1 股权映射代币化基础设施。",
    p1008: "监管凭证矩阵",
    p1009: "99 Labs 机构级展业合规核验凭证",
    p1010: "RWA 代币化框架",
    p1011: "框架定位",
    p1012: "拟参照美国投资顾问法案（Investment Advisers Act）核心指导路径设计联邦信息披露文件，旨在推动底层SPV及资产信托单元的数据透明化与穿透式合规核查。",
    p1013: "FINRA 经纪交易商路径",
    p1014: "执行路径",
    p1015: "拟通过引入符合 FINRA 执业条例的独立第三方持牌券商（Broker-Dealer）提供大宗交割支持，所有关键清算管线对接反洗钱（AML）监控与长线可追溯审查。",
    p1016: "SIPC 资产保障",
    p1017: "托管模式",
    p1018: "底层证券结算专户拟参照 SIPC 会员级别账户 standard 隔离保护。构建完全独立的单一资产特殊目的实体（Segregated SPV），确立核心股权权益资产在物理层面与母体严格分离。",
    p1019: "区域监管对接",
    p1020: "区域协同",
    p1021: "面向未来在适用的区域监管框架下与专业受托人及托管人协作，以支持机构级结算。",
    p1022: "下载合规说明 →",
    p1023: "How It Works · 商业与交易合规闭环",
    p1024: "从真实资产确权到链上交易，再到 IPO 退出，我们为合作伙伴提供一套完整、可落地的 Pre-IPO RWA 资产供给与交易闭环方案。",
    p1025: "SPV 持股",
    p1026: "核心差异：",
    p1027: "目标采用真实SPV持股 + 用户意见书权益穿透结构，而非单纯 synthetic mirror note。",
    p1028: "查看《用户意见书》示例模板 →",
    p1029: "对合作伙伴：提供真实资产确权与破产隔离保护",
    p1030: "Token 发行",
    p1031: "智能合约将股权权益进行 1:1 链上代币化映射，资产发行全面关联真实 SPV 持仓，且全面接受第三方合规审计。",
    p1032: "链上映射凭证对应底层SPV权益，强调资产来源、结构、user意见书持仓路径可追溯。",
    p1033: "对合作伙伴：合规结构 + 可审计的链上凭证",
    p1034: "7×24 交易",
    p1035: "提供核心 API 或 white-label 交付，依托用户意见书确认结算账册，使用户在主流合作交易所内直接开展高频交易。",
    p1036: "实时交易环境",
    p1037: "结算账册",
    p1038: "✓ 已关联用户意见书",
    p1039: "交易时间",
    p1040: "结算",
    p1041: "T+0 即时",
    p1042: "KYC / AML 状态",
    p1043: "已核验且实时",
    p1044: "对合作伙伴：快速接入 + 24/7 交易场景支持",
    p1045: "IPO 退出",
    p1046: "对合作伙伴：完整闭环 + 自动结算机制",
    p1047: "● 破产远离法律隔离模式",
    p1048: "每一个代币化产品底层均对应设立相互独立的单一资产特殊目的实体（Single-Asset Segregated Portfolio Structure），确保持仓股票在法律和物理层面上与咨询公司母体彻底隔离破产风险。",
    p1049: "✓ 设计上全面对齐全球适用的 SEC 证券代币化标准。",
    p1050: "✓ 一级托管对齐模型，无缝映射直接资金划转结算账册。",
    p1051: "运行任何模拟之前，请通读本监管认证通知。",
    p1052: "代币化私募市场资产具有极高波动性与市场流动性风险。过往母体实体的退出速度并不会呈现相同的轨迹曲线。",
    p1053: "99 Labs 平台概览",
    p1054: "连接 Pre-IPO / RWA 资产与 Web3 原生业务的 Demo 门户；证券资产、NFT 身份、生态奖励与治理权益保持清晰边界。",
    p1055: "Markets：港美股代币、IPO 与 Pre-IPO 入口",
    p1056: "Trade & Earn：Swap、DeFi 与唯一 Launchpad 入口",
    p1057: "99N / 99K / 99C：身份、奖励、治理三套独立角色",
    p1058: "统一钱包账本：余额、持仓、申请、质押与治理记录按钱包隔离",
    p1059: "99N NFT 介绍",
    p1060: "99N 是 RWA Checker 节点任务参与凭证，不是 99K / 99C 的余额替代品，也不是证券经营牌照。",
    p1061: "连接自主Checker或委托运营商",
    p1062: "记录持有、绑定、锁定和有效Mock任务",
    p1063: "不自动赋予证券销售、开户、分销、配售或投顾资质",
    p1064: "99N 的作用",
    p1065: "合资格持有人可运行或委托RWA Checker，监测授权资产证明的完整性、可用性和时效性。",
    p1066: "形成任务日志与监测报告",
    p1067: "有效服务贡献可关联未来99K规则",
    p1068: "当前没有真实服务收入，奖励仅为Mock",
    p1069: "99N 如何获得",
    p1070: "Launchpad已接通99阶Mock发售；NFT Nodes另保留免费测试领取。",
    p1071: "Genesis Sale：99层×999个",
    p1072: "免费测试领取不占99阶库存",
    p1073: "Sepolia合约尚未部署",
    p1074: "99N 持有与转让",
    p1075: "可用、绑定、托管三种状态在钱包账本中分别记录。",
    p1076: "已绑定或托管 NFT 不可重复使用",
    p1077: "正式转让功能尚未接通",
    p1078: "未接通前不生成转让记录",
    p1079: "99N 与节点的关系",
    p1080: "节点身份由 99N 表示；完成 Mock 校验后产生待领取 99K。",
    p1081: "自主节点锁定 1 个 NFT",
    p1082: "托管等级按 S / A / B / C 配置",
    p1083: "任务与奖励均进入统一记录",
    p1084: "拟定主要付费客户为SPV管理人、Pre-IPO项目管理人和资产发行服务方；交易所、投资机构、项目方及Web3平台只是潜在合作或受益主体，不默认已签约。",
    p1085: "拟定链路：服务合同→平台收费→Checker执行→质量核验→按正式规则奖励",
    p1086: "服务费收入与NFT销售收入分开核算",
    p1087: "页面中的项目数、服务费、奖励池和99K分配全部标记为Mock",
    p1088: "四类RWA Checker校验任务",
    p1089: "任务地址由Mock调度系统下发；不扫描用户私人文件，也不探测未经授权服务器。",
    p1090: "哈希一致性：通过 / 文件不匹配",
    p1091: "网络可用性：通过 / 离线",
    p1092: "时效性：通过 / 过期",
    p1093: "签名与版本：通过 / 合法更新；旧版本留痕",
    p1094: "自主节点与托管节点",
    p1095: "自主节点锁定99N并由设备接收授权任务；托管节点由运营商代为执行并展示任务、报告和Mock奖励。",
    p1096: "自主：绑定设备、查看在线状态与报告",
    p1097: "托管：S/A/B/C分别锁定999/99/9/1张及365/180/90/30天",
    p1098: "两种模式均不接触真实SPV材料",
    p1099: "机构/营业部Checker运营许可规模",
    p1100: "讨论版技术服务合作规模：标准Checker 9张、旗舰节点99张、城市机房999张及以上。",
    p1101: "参考最低金额$4,500 / $45,000 / $450,000，仅为讨论参数",
    p1102: "不覆盖99层动态成交价，也不是S/A/B/C托管档位",
    p1103: "技术参与凭证不等于证券经营、分销、配售或投顾许可",
    p1104: "服务费分配及风险边界",
    p1105: "未来奖励应由真实监测业务收入、有效任务贡献和正式分配规则支撑，不能由后续NFT购买者付款直接支付。",
    p1106: "当前无真实监测收入，所有服务费和奖励均为Mock",
    p1107: "哈希一致不能证明底层股权真实存在、估值正确或法律权属有效",
    p1108: "资产真实性仍需托管方、登记方、审计方等可信来源",
    p1109: "节点体系介绍",
    p1110: "RWA Checker演示99N绑定、自主/托管任务、日志报告与99K Mock奖励闭环。",
    p1111: "自主运行",
    p1112: "授权任务与报告",
    p1113: "执行哈希一致性、网络可用性、时效性、签名与版本四类Mock校验。",
    p1114: "不扫描私人文件或未授权服务器",
    p1115: "每次任务保留统一记录和监测报告",
    p1116: "不替代法律尽调、审计或资产真实性证明",
    p1117: "S / A / B / C 四级参数保留可配置能力。",
    p1118: "NFT 数量与托管天数是 Demo 参数",
    p1119: "奖励参数不是 APY",
    p1120: "正式等级权益待确认",
    p1121: "身份凭证、任务资格与 99K 奖励是当前实现范围。",
    p1122: "不自动获得 IPO / Pre-IPO 资格",
    p1123: "不承诺收益",
    p1124: "扩展权益待治理确认",
    p1125: "99N Genesis Sale 已在 Trade & Earn → Launchpad 接通 Mock 库存、跨阶计价与统一记录。",
    p1126: "99阶，每阶999个",
    p1127: "Mock 成交同步NFT持仓和My Account",
    p1128: "Sepolia合约源码已准备但尚未部署",
    p1129: "NFT 锁定与托管",
    p1130: "NFT 进入节点或托管后转为锁定状态，到期后方可解锁。",
    p1131: "避免同一 NFT 重复使用",
    p1132: "Demo 支持模拟到期",
    p1133: "正式时间与退出规则待确认",
    p1134: "节点任务奖励币统一为99K；当前只模拟有效任务贡献，不代表真实收入或收益。",
    p1135: "待领取与累计领取分开记录",
    p1136: "领取后更新99K余额和统一历史",
    p1137: "生产奖励须由真实服务收入和正式规则支撑",
    p1138: "99K 生态奖励币",
    p1139: "99K 用于节点奖励、IDO Demo 资格与生态激励。",
    p1140: "不等同于 99N NFT",
    p1141: "不承担 99C 的主要治理角色",
    p1142: "发行与流通参数Pending",
    p1143: "99K 如何产生",
    p1144: "当前只由已完成的节点 Mock 校验任务生成待领取奖励。",
    p1145: "任务完成后进入待领取",
    p1146: "领取后进入钱包余额",
    p1147: "不自动计息",
    p1148: "99K 与 99N 的关系",
    p1149: "99N 提供节点身份，节点任务产生 99K；二者资产类型不同。",
    p1150: "锁定 NFT 不等于质押 99K",
    p1151: "奖励参数可配置",
    p1152: "记录在同一钱包账本",
    p1153: "99K 用途",
    p1154: "当前用于节点奖励和 20% 治理权重池；IDO 资格关联保留，但门槛未确认。",
    p1155: "Launchpad 门槛待后台配置",
    p1156: "可参与 99K 单币 Demo 质押",
    p1157: "正式用途待业务确认",
    p1158: "99K 领取",
    p1159: "在 NFT Nodes的 99K 奖励页领取，领取结果写入统一历史。",
    p1160: "无待领取奖励时不会生成记录",
    p1161: "按钱包隔离",
    p1162: "刷新后由本地账本保留",
    p1163: "99K 流通规则",
    p1164: "正式发行、转让与交易规则尚未公布。",
    p1165: "Demo 内部余额不可视为真实代币",
    p1166: "没有合约地址",
    p1167: "不显示虚构市场价格",
    p1168: "99C / 99K 双币治理",
    p1169: "99C 承载主要治理权益，99K 提供补充治理权重；99N 不参与代币治理池。",
    p1170: "99C 权重池 80%",
    p1171: "99K 权重池 20%",
    p1172: "权重按各池合资格份额计算",
    p1173: "治理资产如何获得",
    p1174: "当前仅提供 Demo 初始余额；真实发行与获取规则Pending。",
    p1175: "99C 与 99K 分开记账",
    p1176: "质押不改变总治理暴露",
    p1177: "无真实购买入口",
    p1178: "支持、反对、弃权三种选择，投票写入统一记录并动态更新比例。",
    p1179: "每钱包每提案一次",
    p1180: "显示截止时间",
    p1181: "保留历史记录",
    p1182: "当前展示 IDO、IPO 与 Pre-IPO 三类可配置资格。",
    p1183: "99K 关联 IDO",
    p1184: "99C 关联 IPO / Pre-IPO",
    p1185: "正式门槛待确认",
    p1186: "按当前钱包生成 Demo 治理权重与投票历史视图。",
    p1187: "不是链上证书",
    p1188: "不跨钱包混用",
    p1189: "有效范围仅限本 Demo",
    p1190: "资格门槛集中配置，具体等级规则尚未确认。",
    p1191: "不根据推测自动分级",
    p1192: "变更后可统一生效",
    p1193: "不会改写历史订单",
    p1194: "投票与待确认权益",
    p1195: "投票已实现；返佣等商业权益尚未实现。",
    p1196: "已实现：支持 / 反对 / 弃权",
    p1197: "未实现：返佣、真实提案执行",
    p1198: "不生成未实现功能记录",
    p1199: "IDO / Launchpad 介绍",
    p1200: "唯一入口位于 Trade & Earn → Launchpad，Governance 不再重复展示。",
    p1201: "参考 DAO Maker 官方 Launchpad",
    p1202: "无合法结构化 API 时保持空状态",
    p1203: "Mock 意向不扣款",
    p1204: "连接钱包、完成 Mock 准入、检查 99K Demo 资格、查看来源并提交意向。",
    p1205: "提交前复核资格",
    p1206: "发行价格与 Vesting 未核实时显示Pending",
    p1207: "意向进入统一记录",
    p1208: "IDO 参与资格",
    p1209: "99K 资格关联已保留，但数量门槛尚未确认，当前不自行设定。",
    p1210: "参数可由后台配置",
    p1211: "未配置前不生成参与记录",
    p1212: "IDO 白名单",
    p1213: "当前由 Mock 准入与 99K 资格共同展示，不代表真实白名单。",
    p1214: "不签发链上凭证",
    p1215: "不保证配售",
    p1216: "正式白名单流程待接入",
    p1217: "尚未接通；未获官方项目资料时不展示虚构释放计划。",
    p1218: "参数Pending",
    p1219: "不生成释放记录",
    p1220: "未来使用统一记录接口",
    p1221: "尚未接通，当前保持空状态。",
    p1222: "不显示可领取额度",
    p1223: "不生成 Claim 记录",
    p1224: "待业务动作实现后接入",
    p1225: "原有文档入口已保留 · 详细正文待确认",
    p1226: "本阶段只做页面框架，文档正文将在后续阶段补充。",
    p1227: "文档与合规",
    p1228: "06 文档与合规",
    p1229: "白皮书",
    p1230: "可下载 PDF",
    p1231: "机构总览",
    p1232: "交易所合作",
    p1233: "资产发行方",
    p1234: "IDO 项目合作",
    p1235: "机构Checker合作",
    p1236: "API / 白标 / SaaS",
    p1237: "联系 / 申请",
    p1238: "机构 · B 端合作",
    p1239: "07 机构与合作",
    p1240: "机构/营业部 Checker 运营许可规模（讨论版）",
    p1241: "独立于99层销售阶梯及S/A/B/C托管档位。参考金额不覆盖动态成交价，不开放真实付款。",
    p1242: "标准Checker",
    p1243: "9张99N",
    p1244: "自运行或托管、基础任务面板",
    p1245: "旗舰节点",
    p1246: "99张99N",
    p1247: "批量管理、托管协商、企业节点技术支持",
    p1248: "城市机房",
    p1249: "999张99N及以上",
    p1250: "多实例监测、机构任务申请、运维支持",
    p1251: "讨论版商业参数",
    p1252: "参考最低金额",
    p1253: "提交合作意向",
    p1254: "权限限制：",
    p1255: "99N只代表技术服务或节点参与资格，不自动赋予证券销售资格、券商开户权限、Pre-IPO分销许可、未上市股权配售资格、投资顾问或其他受监管业务资质。真实证券代理合作须由具备相应资格的主体另行审核授权。",
    p1256: "战略定位",
    p1257: "交易所合作模型对比",
    p1258: "交易所模式",
    p1259: "合规发行模式",
    p1260: "99 Labs 模式",
    p1261: "核心能力",
    p1262: "流量与交易",
    p1263: "合规与发行",
    p1264: "资产与结构",
    p1265: "核心价值",
    p1266: "用户增长",
    p1267: "合规准入",
    p1268: "优质资产供给",
    p1269: "盈利来源",
    p1270: "交易手续费",
    p1271: "发行服务费",
    p1272: "资产合作 + 交易分成",
    p1273: "典型特征",
    p1274: "强叙事、强交易感",
    p1275: "强合规、强披露",
    p1276: "真实 SPV + 灵活结构",
    p1277: "99 Labs 定位：",
    p1278: "我们不是项目方，也不是单纯的合规平台，而是",
    p1279: "资产供给方 + SPV结构方 + 交易所接口方",
    p1280: "说服层 · 战略动机",
    p1281: "01 / 真实机构资产",
    p1282: "真实 Pre-IPO / RWA 优质标的一手货源锁定，彻底拒绝空气币，为合作平台拉满品牌合规资产声誉。",
    p1283: "02 / 新用户与资金流入",
    p1284: "引入传统圈外高净值合格合伙人与巨额新增流动性资金，助交易所反向吸引高净值新资金。",
    p1285: "03 / 可持续资产管线",
    p1286: "持续提供优质 Pre-IPO 与 RWA 资产供给，帮助交易所建立长期、稳定且可复制的 Launchpad 资产来源。",
    p1287: "交付层 · 集成蓝图",
    p1288: "灵活实施框架",
    p1289: "A. API 集成",
    p1290: "交易所前端不跳转，直接调用我们的资产池流动性接口，用户在平台内完成下单交割。",
    p1291: "B. 白标",
    p1292: "交易所使用自身品牌与 UI，99 Labs 在后台提供资产供给、SPV 结构与合规中台。",
    p1293: "C. Launchpad 合作",
    p1294: "为优质 Pre-IPO / RWA 项目提供快速进入交易所生态的合作通道。交易所提供流量与交易场景，我们提供资产与结构支持。",
    p1295: "资产发行方介绍",
    p1296: "资产上架流程",
    p1297: "资产合规审查",
    p1298: "项目筛选",
    p1299: "Launchpad 流程",
    p1301: "白标方案",
    p1302: "SaaS 服务",
    p1303: "分销合作",
    p1304: "机构融资",
    p1305: "预约合作洽谈 · 预约商务演示",
    p1306: "提交您的合作意向，我们的 BD 团队将在 24 小时内与您联系。",
    p1307: "商务申请已成功受理！",
    p1308: "系统已成功录入您的机构画像。专属客户代表将即刻通过 Telegram / 微信或加密邮箱与您的平台展开专项战略对接。",
    p1309: "🔒 所有信息均已加密并严格保密。",
    p1310: "返回修改",
    p1311: "交易所 / 机构 *",
    p1312: "例如：OKX Global",
    p1313: "联系人 *",
    p1314: "例如：张经理",
    p1315: "职务 / 职位",
    p1316: "BD 负责人",
    p1317: "企业邮箱 *",
    p1318: "partner@institution.com",
    p1319: "手机 / Telegram / 微信 *",
    p1320: "@telegram_id / WeChat_acc",
    p1321: "公司网站",
    p1322: "合作方向 *",
    p1323: "API 深度集成",
    p1324: "白标客制化专区",
    p1325: "简要留言",
    p1326: "请简要描述您的平台用户规模、首选合作模式或需要解答的合规诉求...",
    p1327: "正在处理合作线索...",
    p1328: "提交合作申请",
    p1330: "内部演示 · 授权访问",
    p1333: "进入演示",
    p1334: "结束授权会话",
    p1335: "正在退出…",
    p1338: "模拟成交",
    p1339: "Mock 申购已记录",
    p1340: "Mock 认购已记录",
    p1341: "Mock 已成交并分配 99N",
    p1342: "Mock 赎回",
    p1343: "Mock LP 已移除",
    p1344: "Demo 测试领取 · 正式售价Pending",
    p1346: "Mock 设备绑定并启动",
    p1350: "Mock 托管到期解锁",
    p1351: "Mock 奖励领取",
    dlStarted: "已开始下载，请到浏览器的下载列表里查看。",
    dlEmpty: "当前筛选下没有可导出的内容。"
  }
};
const LangContext = createContext({
  lang: "en",
  setLang: () => {},
  t: k => k,
  contentRev: 0
});
function useLang() {
  return useContext(LangContext);
}
const PHRASE_TO_KEY = {
  "99 LABS": "brand",
  "连接": "connect",
  "Connect": "connect",
  "连接中…": "connecting",
  "Connecting…": "connecting",
  "代币化美国股票": "tokenizedUS",
  "Tokenized US Equities": "tokenizedUS",
  "代币化香港股票": "tokenizedHK",
  "Tokenized HK Equities": "tokenizedHK",
  "底层证券参考价格与模拟代币报价。": "tokenizedUSSub",
  "Underlying security reference prices and simulated token quotes.": "tokenizedUSSub",
  "证券化代币 DEMO": "tokenizedSecurityDemo",
  "Tokenized Security Demo": "tokenizedSecurityDemo",
  "底层参考价格": "underlyingPrice",
  "Underlying Reference Price": "underlyingPrice",
  "模拟代币报价": "simulatedQuote",
  "Simulated Token Quote": "simulatedQuote",
  "买入": "f018",
  "Buy": "buy",
  "卖出": "f019",
  "Sell": "sell",
  "English": "english",
  "简体中文": "chinese",
  "锁定 / 退出演示": "lockExit",
  "Lock / Exit Demo": "lockExit",
  "访问密码": "accessPassword",
  "Access Password": "accessPassword",
  "请输入访问密码": "enterPassword",
  "Enter your access password": "enterPassword",
  "密码错误，请重试。": "incorrectPassword",
  "Incorrect password. Please try again.": "incorrectPassword",
  "正在检查访问权限…": "checkingAccess",
  "Checking access permissions…": "checkingAccess",
  "搜索资产 / 项目 / 文档…": "search",
  "Search assets / projects / docs…": "search",
  "通知": "notifications",
  "Notifications": "notifications",
  "连接钱包": "walletConnect",
  "Connect Wallet": "walletConnect",
  "选择钱包类型以继续": "selectWallet",
  "Select a wallet to continue": "selectWallet",
  "演示模式 · 不涉及真实资产": "demoMode",
  "Demo mode · No real assets involved": "demoMode",
  "断开连接": "disconnect",
  "Disconnect": "disconnect",
  "我的账户": "myAccount",
  "My Account": "myAccount",
  "已认证": "certified",
  "Certified": "certified",
  "待认证": "pendingCert",
  "Pending Certification": "pendingCert",
  "首页": "home",
  "Home": "home",
  "市场": "markets",
  "Markets": "markets",
  "交易与收益": "tradeEarn",
  "Trade & Earn": "tradeEarn",
  "NFT 节点": "nftNodes",
  "NFT Nodes": "nftNodes",
  "治理": "governance",
  "Governance": "governance",
  "文档与合规": "docs",
  "Docs & Compliance": "docs",
  "机构": "institutional",
  "Institutional": "institutional",
  "刷新": "refresh",
  "Refresh": "refresh",
  "加载中…": "loading",
  "Loading…": "loading",
  "暂无数据": "noData",
  "No Data Available": "noData",
  "确认": "confirm",
  "Confirm": "confirm",
  "取消": "cancel",
  "Cancel": "cancel",
  "关闭": "f017",
  "Close": "close",
  "成功": "success",
  "Success": "success",
  "错误": "error",
  "Error": "error",
  "模拟": "mock",
  "Mock": "f060",
  "演示": "demo",
  "Demo": "f062",
  "通知中心": "notifyCenter",
  "Notification Center": "notifyCenter",
  "个人资料": "personalProfile",
  "Personal Profile": "personalProfile",
  "合规状态": "complianceStatus",
  "Compliance Status": "complianceStatus",
  "我的钱包": "myWallet",
  "My Wallet": "myWallet",
  "我的资产": "myAssets",
  "My Assets": "myAssets",
  "我的权益": "myRights",
  "My Rights": "myRights",
  "申请与订单": "applications",
  "Applications & Orders": "applications",
  "历史记录": "history",
  "History": "history",
  "安全与支持": "security",
  "Security & Support": "security",
  "进入我的账户 →": "enterMyAccount",
  "Enter My Account →": "enterMyAccount",
  "钱包已连接": "walletConnected",
  "Wallet Connected": "walletConnected",
  "演示网络": "demoNetwork",
  "Demo Network": "demoNetwork",
  "已认证（模拟）": "certifiedMock",
  "Certified (Mock)": "certifiedMock",
  "日": "f001",
  "Sun": "f001",
  "一": "f002",
  "Mon": "f002",
  "二": "f003",
  "Tue": "f003",
  "三": "f004",
  "Wed": "f004",
  "四": "f005",
  "Thu": "f005",
  "五": "f006",
  "Fri": "f006",
  "六": "f007",
  "Sat": "f007",
  "年": "f008",
  "-": "f008",
  "月": "f009",
  "港股": "f010",
  "HK": "f010",
  "美股": "f011",
  "US": "f011",
  "代码": "f012",
  "Code": "f012",
  "合计": "f013",
  "Total": "f013",
  "底层": "f014",
  "Underlying": "f014",
  "组": "f015",
  "sets": "f015",
  "条": "f016",
  "items": "f016",
  "可用": "f020",
  "Available": "f058",
  "说明": "f021",
  "Details": "f021",
  "通过": "f022",
  "Pass": "f022",
  "文件不匹配": "f023",
  "File mismatch": "f023",
  "离线": "f024",
  "Offline": "f024",
  "过期": "f025",
  "Expired": "f025",
  "合法更新": "f026",
  "Valid update": "f026",
  "已更新": "f027",
  "Updated": "f027",
  "已确定": "f028",
  "Confirmed": "f028",
  "待确认": "f029",
  "Pending confirmation": "f029",
  "Demo 暂定": "f030",
  "Provisional demo": "f030",
  "未接通": "f031",
  "Not connected": "f031",
  "Demo 已接通": "f032",
  "Demo connected": "f032",
  "Demo 规则": "f033",
  "Demo rules": "f033",
  "Demo 参数": "f034",
  "Demo parameter": "f034",
  "Demo 定义": "f035",
  "Demo definition": "f035",
  "部分实现": "f036",
  "Partially implemented": "f036",
  "证券化代币 Demo": "f037",
  "· 证券化代币 DEMO": "f038",
  "· Tokenized Security Demo": "f038",
  "Buy 买入": "f039",
  "Sell 卖出": "f040",
  "广生堂药业": "f041",
  "Cosunter Pharmaceutical": "f041",
  "方盛制药": "f042",
  "Fangsheng Pharmaceutical": "f042",
  "飞天诚信": "f043",
  "Feitian Technologies": "f043",
  "神州高铁": "f044",
  "China High-Speed Railway": "f044",
  "欧普康视": "f045",
  "Euclid Vision": "f045",
  "绝味食品": "f046",
  "Juewei Food": "f046",
  "爱德新能源": "f047",
  "Aide New Energy": "f047",
  "灵心巧手": "f048",
  "Lingxin Qiaoshou": "f048",
  "大疆创新": "f049",
  "DJI": "f049",
  "小红书": "f050",
  "Xiaohongshu": "f050",
  "先通医药-B": "f051",
  "Sinotau Pharma-B": "f051",
  "先通医药-B · 模拟申购": "f052",
  "Sinotau Pharma-B · Simulated subscription": "f052",
  "未启用": "f053",
  "Inactive": "f053",
  "inactive": "f053",
  "运行中": "f054",
  "Running": "f054",
  "running": "f054",
  "ERROR": "f055",
  "已核实": "f056",
  "Verified": "f056",
  "已记载": "f057",
  "Documented": "f057",
  "可认购": "f058",
  "额度已满": "f059",
  "Allocation Full": "f059",
  "待定": "f061",
  "Pending": "f061",
  "上市申请已递交": "p0001",
  "Listing Application Filed": "p0001",
  "预计发行 / 定价待定": "p0002",
  "Expected Offering / Pricing Pending": "p0002",
  "公开发售中": "p0003",
  "Offering Open": "p0003",
  "即将上市": "p0004",
  "Upcoming Listing": "p0004",
  "已推迟或已撤回": "p0005",
  "Postponed or Withdrawn": "p0005",
  "申报文件": "p0006",
  "Filing Documents": "p0006",
  "申购开始": "p0007",
  "Subscription Opens": "p0007",
  "申购截止": "p0008",
  "Subscription Closes": "p0008",
  "已推迟 / 已撤回": "p0009",
  "Postponed / Withdrawn": "p0009",
  "申请已递交": "p0010",
  "Application Filed": "p0010",
  "待上市（暗盘）": "p0011",
  "Pending Listing (Grey Market)": "p0011",
  "尚无成功更新": "p0012",
  "No successful update yet": "p0012",
  "刚刚更新": "p0013",
  "Just Updated": "p0013",
  "45 分钟缓存": "p0014",
  "45-Minute Cache": "p0014",
  "最近成功缓存": "p0015",
  "Last Successful Cache": "p0015",
  "统一公开 IPO 数据服务": "p0017",
  "Unified Public IPO Data Service": "p0017",
  "最近成功更新：": "p0018",
  "Last successful update:": "p0018",
  "（显示时间）· 请求驱动的服务端缓存：45 分钟": "p0019",
  "(display time) · Request-driven server cache: 45 minutes": "p0019",
  "发行价格区间": "p0021",
  "Offering Price Range": "p0021",
  "预计上市日期": "p0022",
  "Expected Listing Date": "p0022",
  "申报日期": "p0023",
  "Filing Date": "p0023",
  "美国东部时间（ET）": "p0024",
  "US Eastern Time (ET)": "p0024",
  "香港时间（HKT）": "p0025",
  "Hong Kong Time (HKT)": "p0025",
  "· 更新": "p0026",
  "· Updated": "p0026",
  "月视图": "p0027",
  "Month View": "p0027",
  "列表视图": "p0028",
  "List View": "p0028",
  "HK = 香港时间（HKT）· US = 美国东部时间（ET）": "p0031",
  "HK = Hong Kong Time (HKT) · US = US Eastern Time (ET)": "p0031",
  "对应项目": "p0041",
  "Corresponding offerings": "p0041",
  "该日期暂无已核实事件": "p0042",
  "No verified events on this date": "p0042",
  "未经确认的预计日期不会写入日历。": "p0043",
  "Unconfirmed expected dates are not written to the calendar.": "p0043",
  "当前筛选暂无已核实日历事件": "p0044",
  "No verified calendar events under the current filter": "p0044",
  "数据缺失时保留空状态，不生成预计日期。": "p0045",
  "When data is missing, the empty state is kept and no expected dates are generated.": "p0045",
  "已由原始资料确认": "p0046",
  "Confirmed by source materials": "p0046",
  "预计日期（未确认）": "p0047",
  "Expected date (unconfirmed)": "p0047",
  "· 查看原始资料 ↗": "p0048",
  "· View source materials ↗": "p0048",
  "搜索公司 / 代码 / 资讯…": "p0049",
  "Search company / code / news…": "p0049",
  "最新优先 ↓": "p0050",
  "Newest first ↓": "p0050",
  "最早优先 ↑": "p0051",
  "Earliest first ↑": "p0051",
  "关联项目：": "p0052",
  "Related offerings:": "p0052",
  "· 原文 ↗": "p0053",
  "· Original text ↗": "p0053",
  "当前筛选暂无已核实资讯": "p0054",
  "No verified news under the current filter": "p0054",
  "仅生成官方文件的摘要索引，不复制第三方新闻全文。": "p0055",
  "Only summary indexes of official documents are generated; third-party news is not copied in full.": "p0055",
  "当前钱包暂无 IPO 模拟Subscription Records": "p0056",
  "No simulated IPO subscription records for the current wallet": "p0056",
  "模拟申购后将自动同步至此处及My Account。": "p0057",
  "After a simulated subscription, records sync here and to My Account automatically.": "p0057",
  "港股 IPO": "p0059",
  "Hong Kong IPOs": "p0059",
  "美股 IPO": "p0060",
  "US IPOs": "p0060",
  "IPO 日历": "p0061",
  "IPO Calendar": "p0061",
  "申购记录": "p0062",
  "Subscription Records": "p0062",
  "IPO 资讯": "p0063",
  "IPO News": "p0063",
  "云端 IPO HTTP": "p0064",
  "Cloud IPO HTTP": "p0064",
  "云端暂无成功数据": "p0065",
  "No successful cloud data": "p0065",
  "暂时无法更新，显示最近成功数据": "p0066",
  "Unable to update for now; showing the latest successful data": "p0066",
  "IPO 数据服务暂不可用：": "p0067",
  "IPO data service temporarily unavailable:": "p0067",
  "未知错误": "p0068",
  "Unknown error": "p0068",
  "模拟申购": "p0069",
  "Simulated Subscription": "p0069",
  "当前筛选暂无已核实项目": "p0070",
  "No verified offerings under the current filter": "p0070",
  "不补充未经官方文件确认的发行日期或状态。": "p0071",
  "Offering dates or statuses not confirmed by official documents are not filled in.": "p0071",
  "范围：最近 30 天文件与未来 30 天已确认事件。S-1 / F-1 仅表示Filing Documents已提交，不能据此认定为公开申购；未披露价格和日期统一显示“Pending”。": "p0072",
  "Scope: documents from the last 30 days and confirmed events in the next 30 days. An S-1 / F-1 only means filing documents have been submitted and cannot by itself be treated as a public subscription; undisclosed prices and dates are shown uniformly as “Pending”.": "p0072",
  "正在获取 SEC EDGAR 公开文件…": "p0073",
  "Fetching SEC EDGAR public filings…": "p0073",
  "首次请求可能需要几秒。": "p0074",
  "The first request may take a few seconds.": "p0074",
  "当前状态暂无成功获取且可核实的美股项目": "p0075",
  "No successfully retrieved and verifiable US offerings for the current status": "p0075",
  "公开源在此筛选下没有可确认记录，不生成模拟真实项目。": "p0076",
  "Public sources have no confirmable records under this filter; simulated stand-ins for real offerings are not generated.": "p0076",
  "关闭申购对话框": "p0077",
  "Close Subscription Dialog": "p0077",
  "Mock 流程 · 不提交券商订单": "p0079",
  "Mock flow · No broker order is submitted": "p0079",
  "申购手数（每手 50 股）": "p0080",
  "Subscription lots (50 shares per lot)": "p0080",
  "模拟预留金额": "p0081",
  "Simulated Reserved Amount": "p0081",
  "确认模拟申购": "p0082",
  "Confirm Simulated Subscription": "p0082",
  "实时参考": "p0083",
  "Live Reference": "p0083",
  "延时参考": "p0084",
  "Delayed Reference": "p0084",
  "缓存参考": "p0085",
  "Cached Reference": "p0085",
  "模拟数据": "p0086",
  "Simulated Data": "p0086",
  "数据不可用": "p0087",
  "Data Unavailable": "p0087",
  "以太坊": "p0088",
  "Ethereum": "p0088",
  "封装以太币": "p0089",
  "Wrapped Ether": "p0089",
  "泰达币": "p0090",
  "Tether USD": "p0090",
  "USD Coin": "p0091",
  "封装比特币": "p0092",
  "Wrapped Bitcoin": "p0092",
  "Bitcoin（原生资产）": "p0093",
  "Bitcoin (native asset)": "p0093",
  "UNISWAP_API_KEY 未配置或实时报价不可用；价格仅用于演示，不对应当前市场。": "p0094",
  "UNISWAP_API_KEY is not configured or a live quote is unavailable; prices are for Demo only and do not reflect the current market.": "p0094",
  "官方产品映射已核验；合约完整地址与可用路由由服务端动态解析，当前未配置时不执行真实交易。": "p0095",
  "Official product mapping verified. Full contract addresses and available routes are resolved dynamically by the server. Real trades are not executed when they are not currently configured.": "p0095",
  "官方资产名称已核验；99 Labs dTOKEN 仅为 Mock 账本资产。": "p0096",
  "Official asset names verified; 99 Labs dTOKEN is a Mock ledger asset only.": "p0096",
  "NFT 身份凭证": "p0097",
  "NFT identity credential": "p0097",
  "节点身份、等级与准入凭证": "p0098",
  "Node identity, tier, and admission credential": "p0098",
  "生态奖励币": "p0099",
  "Ecosystem reward token": "p0099",
  "IDO 资格、节点任务奖励与生态激励": "p0100",
  "IDO eligibility, node-task rewards, and ecosystem incentives": "p0100",
  "治理权益币": "p0101",
  "Governance rights token": "p0101",
  "IPO / Pre-IPO 资格与主要治理权重": "p0102",
  "IPO / Pre-IPO eligibility and primary governance weight": "p0102",
  "腾讯控股": "p0103",
  "Tencent Holdings": "p0103",
  "阿里巴巴-W": "p0104",
  "Alibaba Group-W": "p0104",
  "美团-W": "p0105",
  "Meituan-W": "p0105",
  "小米集团-W": "p0106",
  "Xiaomi Corporation-W": "p0106",
  "比亚迪股份": "p0107",
  "BYD Company": "p0107",
  "香港交易及结算所": "p0108",
  "Hong Kong Exchanges and Clearing": "p0108",
  "友邦保险": "p0109",
  "AIA Group": "p0109",
  "网易-S": "p0110",
  "NetEase-S": "p0110",
  "微软": "p0111",
  "Microsoft": "p0111",
  "苹果": "p0112",
  "Apple": "p0112",
  "Alphabet": "p0113",
  "亚马逊": "p0114",
  "Amazon": "p0114",
  "Meta": "p0115",
  "特斯拉": "p0116",
  "Tesla": "p0116",
  "博通": "p0117",
  "Broadcom": "p0117",
  "以美国上市股票为参考资产的证券化代币 Demo；发行网络、合约与法律权利均待确认。": "p0119",
  "Tokenized security Demo referencing US-listed equities; issuance network, contracts, and legal rights are all pending confirmation.": "p0119",
  "以香港上市股票为参考资产的证券化代币 Demo；底层价格与代币报价为独立字段。": "p0121",
  "Tokenized security Demo referencing Hong Kong-listed equities; the underlying price and the token quote are separate fields.": "p0121",
  "IPO 中心": "p0122",
  "IPO Center": "p0122",
  "展示公开发行文件信息并提供模拟申购；不连接券商账户，不提交真实申购。": "p0123",
  "Displays public offering information and provides simulated subscriptions. It does not connect a broker account and does not submit a real subscription.": "p0123",
  "Pre-IPO 私募股权": "p0124",
  "Pre-IPO Private Equity": "p0124",
  "上市前股权经济权益的代币化概念与模拟认购；会员资格为独立 Mock 状态，正式规则待确认。": "p0125",
  "A tokenization concept and simulated subscription for economic interests in pre-listing equity. Membership is an independent Mock status, and formal rules are pending confirmation.": "p0125",
  "border-slate-700 bg-slate-900 text-slate-400": "p0126",
  "border-purple-800 bg-purple-950/50 text-purple-300": "p0127",
  "border-emerald-800 bg-emerald-950/50 text-emerald-300": "p0128",
  "border-amber-800 bg-amber-950/50 text-amber-300": "p0129",
  "border-blue-800 bg-blue-950/50 text-blue-300": "p0130",
  "Demo 走势": "p0131",
  "Demo trend": "p0131",
  "发行待确认": "p0133",
  "Issuance pending confirmation": "p0133",
  "自选收藏": "p0134",
  "Watchlist": "p0134",
  "底层证券参考价格": "p0135",
  "Underlying security reference price": "p0135",
  "Demo 快照 · 非实时行情": "p0136",
  "Demo snapshot · Not a live quote": "p0136",
  "代币模拟报价": "p0137",
  "Simulated token quote": "p0137",
  "独立报价字段": "p0138",
  "Independent quote field": "p0138",
  "官方映射已核验": "p0139",
  "Official mapping verified": "p0139",
  "→ Ondo": "p0141",
  "→ 99 Labs": "p0142",
  "合约 / 路由：UNAVAILABLE · 未取得服务端动态结果时不执行真实交易": "p0143",
  "Contract / route: UNAVAILABLE · Real trades are not executed when a dynamic server result has not been obtained": "p0143",
  "Ondo 官方资料 ↗": "p0144",
  "Ondo official materials ↗": "p0144",
  "Ondo 映射：UNAVAILABLE · 未发现可核验官方港股映射，不自行添加 “on” 后缀。": "p0145",
  "Ondo mapping: UNAVAILABLE · No verifiable official HK equity mapping was found; an “on” suffix is not added on our own.": "p0145",
  "% · 演示": "p0146",
  "% · Demo": "p0146",
  "资产详情 →": "p0147",
  "Asset details →": "p0147",
  "底层证券仅作为参考标的；代币报价为独立的 Mock 字段，不代表已按汇率完成兑换或存在真实储备。": "p0151",
  "The underlying security is a reference underlier only. The token quote is an independent Mock field and does not mean an FX conversion has been completed or that real reserves exist.": "p0151",
  "网络、智能合约地址、发行主体、托管安排与证券法律权利：": "p0152",
  "Network, smart contract address, issuer, custody arrangement, and securities legal rights:": "p0152",
  "数据口径：产品演示快照，2026-11-18；不得作为投资或交易依据。": "p0154",
  "Data basis: product Demo snapshot, 2026-11-18; not a basis for investment or trading.": "p0154",
  "SpaceX": "p0155",
  "极高": "p0156",
  "Extremely High": "p0156",
  "OpenAI": "p0157",
  "xAI": "p0158",
  "非常高": "p0159",
  "Very High": "p0159",
  "Anthropic": "p0160",
  "字节跳动": "p0161",
  "ByteDance": "p0161",
  "市场 · WEB3 证券": "p0162",
  "MARKETS · WEB3 SECURITIES": "p0162",
  "02 证券市场": "p0163",
  "02 Securities Markets": "p0163",
  "真实底层证券参考 × 模拟证券化代币。所有买卖均为本地 Mock 订单。": "p0164",
  "Real underlying security references × simulated tokenized securities. All buys and sells are local Mock orders.": "p0164",
  "Pre-IPO 会员权限 · 独立 Mock 状态": "p0166",
  "Pre-IPO membership access · Independent Mock status": "p0166",
  "具体资格规则尚未确认；这里仅演示权限开关，不推断任何真实门槛。": "p0167",
  "Specific eligibility rules are not yet confirmed. This only demonstrates the access toggle and does not infer any real threshold.": "p0167",
  "✓ Demo 会员已启用": "p0168",
  "✓ Demo membership enabled": "p0168",
  "启用 Demo 会员状态": "p0169",
  "Enable Demo membership status": "p0169",
  "Pre-IPO 顶级 RWA 证券化超市": "p0170",
  "Pre-IPO premier RWA tokenization marketplace": "p0170",
  "原版五项资产与独立模拟认购流程完整保留。": "p0171",
  "The original five assets and the independent simulated subscription flow are fully retained.": "p0171",
  "估值：": "p0172",
  "Valuation:": "p0172",
  "最低：": "p0173",
  "Minimum:": "p0173",
  "10 USDT": "p0174",
  "热度：": "p0175",
  "Heat:": "p0175",
  "自选：": "p0176",
  "Watchlist:": "p0176",
  "情绪：": "p0177",
  "Sentiment:": "p0177",
  "模拟演示交易": "p0178",
  "Simulate Demo Trade": "p0178",
  "需启用 Demo 会员": "p0179",
  "Demo membership required": "p0179",
  "对比维度": "p0180",
  "Dimension": "p0180",
  "传统 Pre-IPO": "p0181",
  "Traditional Pre-IPO": "p0181",
  "99 Labs 目标机制": "p0182",
  "99 Labs target mechanism": "p0182",
  "起投门槛": "p0183",
  "Minimum investment": "p0183",
  "$100,000+ 常见": "p0184",
  "$100,000+ is typical": "p0184",
  "10 USDT（原始 Demo 设定，待验证）": "p0185",
  "10 USDT (original Demo setting, pending verification)": "p0185",
  "流动性窗口": "p0186",
  "Liquidity window": "p0186",
  "通常长期锁定": "p0187",
  "Usually locked for a long period": "p0187",
  "二级流通目标，待合规与技术验证": "p0188",
  "Secondary trading is the target, pending compliance and technical verification": "p0188",
  "交易时间": "p0189",
  "Trading hours": "p0189",
  "工作日人工流程": "p0190",
  "Manual process on business days": "p0190",
  "24/7 目标机制": "p0191",
  "24/7 target mechanism": "p0191",
  "结算效率": "p0192",
  "Settlement efficiency": "p0192",
  "15–30 个工作日常见": "p0193",
  "15–30 business days is typical": "p0193",
  "T+0 目标机制": "p0194",
  "T+0 target mechanism": "p0194",
  "穿透与风控": "p0195",
  "Look-through and risk control": "p0195",
  "离线 KYC 为主": "p0196",
  "Primarily offline KYC": "p0196",
  "KYC/KYT 与链上地址关联目标": "p0197",
  "Target: associate KYC/KYT with on-chain addresses": "p0197",
  "搜索名称 / 代码 / 代币…": "p0198",
  "Search name / code / token…": "p0198",
  "当前钱包 · 统一业务记录": "p0199",
  "Current wallet · Unified activity records": "p0199",
  "当前业务暂无模拟记录": "p0200",
  "No simulated records for this activity": "p0200",
  "请输入大于 0、最多 4 位小数的数量": "p0201",
  "Enter a quantity greater than 0 with at most 4 decimal places": "p0201",
  "模拟余额不足": "p0202",
  "Insufficient simulated balance": "p0202",
  "模拟持仓不足": "p0203",
  "Insufficient simulated holdings": "p0203",
  "证券化代币 Mock 订单": "p0204",
  "Tokenized security Mock order": "p0204",
  "代币 Demo 报价": "p0206",
  "Token Demo quote": "p0206",
  "模拟余额": "p0207",
  "Simulated balance": "p0207",
  "当前模拟持仓": "p0208",
  "Current simulated holdings": "p0208",
  "交易数量（最多 4 位小数）": "p0209",
  "Quantity (up to 4 decimal places)": "p0209",
  "预计成交额": "p0210",
  "Estimated amount": "p0210",
  "手续费（Demo 费率 0.25%）": "p0211",
  "Fee (Demo rate 0.25%)": "p0211",
  "预计支付": "p0212",
  "Estimated payment": "p0212",
  "预计到账": "p0213",
  "Estimated proceeds": "p0213",
  "确认模拟": "p0214",
  "Confirm simulation": "p0214",
  "A. 个人资料": "p0217",
  "A. Profile": "p0217",
  "B. 合规状态": "p0218",
  "B. Compliance status": "p0218",
  "C. 钱包": "p0219",
  "C. Wallet": "p0219",
  "D. 我的资产": "p0220",
  "D. My assets": "p0220",
  "E. DeFi / NFT": "p0221",
  "F. 我的权益": "p0222",
  "F. My entitlements": "p0222",
  "G. 申请与订单": "p0223",
  "G. Applications and orders": "p0223",
  "H. 历史记录": "p0224",
  "H. History": "p0224",
  "I. 安全与支持": "p0225",
  "I. Security and support": "p0225",
  "1. KYC 身份认证": "p0226",
  "1. KYC identity verification": "p0226",
  "Mock 身份验证，不采集真实证件": "p0227",
  "Mock identity verification; real identity documents are not collected": "p0227",
  "2. 司法辖区及适当性": "p0228",
  "2. Jurisdiction and suitability": "p0228",
  "Mock 问卷与限制地区检查": "p0229",
  "Mock questionnaire and restricted-jurisdiction check": "p0229",
  "3. 钱包绑定": "p0230",
  "3. Wallet Binding": "p0230",
  "Mock 签名绑定，不请求私钥或助记词": "p0231",
  "Mock signature binding; private keys or seed phrases are not requested": "p0231",
  "4. KYT 钱包风险检测": "p0232",
  "4. KYT wallet risk screening": "p0232",
  "Mock 链上风险检查": "p0233",
  "Mock on-chain risk check": "p0233",
  "我的账户 · 准入 / 资产 / 订单": "p0234",
  "MY ACCOUNT · ADMISSION / ASSETS / ORDERS": "p0234",
  "用户资料": "p0238",
  "User profile": "p0238",
  "国家 / 地区": "p0239",
  "Country / region": "p0239",
  "投资者类型": "p0240",
  "Investor type": "p0240",
  "Mock 档案 · 不保存真实身份资料": "p0241",
  "Mock profile · Real identity data is not stored": "p0241",
  "游客 → Connect Wallet → KYC → 适当性 → Wallet Binding → KYT → 准入完成。以下全部为 Mock 演示，不构成实际合规审批。": "p0242",
  "Guest → Connect Wallet → KYC → Suitability → Wallet Binding → KYT → Admission complete. Everything below is a Mock demo and does not constitute an actual compliance approval.": "p0242",
  "✓ Mock 已完成": "p0243",
  "✓ Mock completed": "p0243",
  "请先连接钱包": "p0244",
  "Please connect a wallet first": "p0244",
  "请先完成上一步": "p0245",
  "Please complete the previous step first": "p0245",
  "开始 Mock 检查": "p0246",
  "Start Mock check": "p0246",
  "✓ 账户准入完成（Mock）": "p0247",
  "✓ Account admission complete (Mock)": "p0247",
  "状态": "p0248",
  "Status": "p0248",
  "已连接": "p0249",
  "Connected": "p0249",
  "未连接": "p0250",
  "钱包类型": "p0251",
  "Wallet type": "p0251",
  "地址": "p0252",
  "Address": "p0252",
  "USDT 模拟余额": "p0253",
  "USDT simulated balance": "p0253",
  "HKD 模拟余额": "p0254",
  "HKD simulated balance": "p0254",
  "USDT 可用模拟余额": "p0255",
  "USDT available simulated balance": "p0255",
  "HKD 可用模拟余额": "p0256",
  "HKD available simulated balance": "p0256",
  "暂无模拟持仓": "p0257",
  "No simulated holdings": "p0257",
  "Pre-IPO 会员权限（Mock）": "p0258",
  "Pre-IPO membership access (Mock)": "p0258",
  "独立状态；正式资格规则未确认。": "p0259",
  "Independent status; formal eligibility rules are not confirmed.": "p0259",
  "治理凭证": "p0260",
  "Governance credential": "p0260",
  "配额等级": "p0261",
  "Quota tier": "p0261",
  "治理权力": "p0262",
  "Governance power": "p0262",
  "IDO 资格": "p0263",
  "IDO eligibility": "p0263",
  "暂无模拟申请或订单": "p0265",
  "No simulated applications or orders": "p0265",
  "暂无模拟交易历史": "p0266",
  "No simulated trade history": "p0266",
  "99N 身份凭证": "p0267",
  "99N identity credential": "p0267",
  "· 自主绑定": "p0269",
  "· Self-operated binding": "p0269",
  "· 托管锁定": "p0270",
  "· Custodial lock": "p0270",
  "可用 / 质押": "p0271",
  "Available / staked": "p0271",
  "治理权重：": "p0272",
  "Governance weight:": "p0272",
  "LP 持仓：": "p0273",
  "LP position:": "p0273",
  "Checker报告：": "p0275",
  "Checker report:": "p0275",
  "资格：IDO 待配置 · IPO": "p0277",
  "Eligibility: IDO pending configuration · IPO": "p0277",
  "· Pre-IPO": "p0278",
  "重置当前钱包 Demo 数据": "p0279",
  "Reset Demo data for the current wallet": "p0279",
  "安全设置": "p0280",
  "Security settings": "p0280",
  "二次验证": "p0281",
  "Two-factor authentication": "p0281",
  "设备管理": "p0282",
  "Device management": "p0282",
  "通知设置": "p0283",
  "Notification settings": "p0283",
  "客服 / 工单": "p0284",
  "Support / tickets": "p0284",
  "帮助中心": "p0285",
  "Help Center": "p0285",
  "原版保留": "p0286",
  "Original retained": "p0286",
  "· 费": "p0287",
  "· Fee": "p0287",
  "NFT 购买": "p0288",
  "NFT purchase": "p0288",
  "NFT 质押": "p0289",
  "NFT staking": "p0289",
  "IDO 参与": "p0290",
  "IDO participation": "p0290",
  "收益领取": "p0291",
  "Claim rewards": "p0291",
  "预留业务记录接口": "p0292",
  "Reserved activity-record interface": "p0292",
  "统一模型已支持以下类型，但业务尚未实现，因此不生成任何用户记录。": "p0293",
  "The unified model already supports the following types, but the business logic is not implemented, so no user records are generated.": "p0293",
  "暂无记录 · 未接通": "p0294",
  "No records · Not connected": "p0294",
  "独立 Mock 状态；资格规则待业务确认": "p0295",
  "Independent Mock status; eligibility rules pending business confirmation": "p0295",
  "数量格式不合法": "p0296",
  "Invalid quantity format": "p0296",
  "模拟成交，统一账本已更新": "p0297",
  "Simulated fill; the unified ledger has been updated": "p0297",
  "申购手数必须为正整数": "p0298",
  "Subscription lots must be a positive integer": "p0298",
  "HKD 模拟余额不足": "p0299",
  "Insufficient HKD simulated balance": "p0299",
  "IPO 模拟申购已写入统一账本": "p0301",
  "Simulated IPO subscription has been written to the unified ledger": "p0301",
  "Pre-IPO 模拟认购金额须不少于 10 USDT": "p0302",
  "Simulated Pre-IPO subscription amount must be at least 10 USDT": "p0302",
  "USDT 模拟余额不足": "p0303",
  "Insufficient USDT simulated balance": "p0303",
  "Pre-IPO 模拟认购已写入统一账本": "p0304",
  "Simulated Pre-IPO subscription has been written to the unified ledger": "p0304",
  "订单钱包与当前钱包不一致": "p0305",
  "The order wallet does not match the current wallet": "p0305",
  "Sepolia 铸造不能作为 Mock 扣款订单": "p0306",
  "A Sepolia mint cannot be used as a Mock debit order": "p0306",
  "该 99N 订单已入账，不能重复铸造或扣款": "p0307",
  "This 99N order has already been posted and cannot be minted or debited again": "p0307",
  "99N 创世节点发售": "p0308",
  "99N Genesis Node Sale": "p0308",
  "99N 已进入 NFT 持仓并同步统一记录": "p0309",
  "99N has been added to NFT holdings and synced to the unified records": "p0309",
  "原生 BTC 与 WBTC 不可混同；当前 Demo 不支持 BTC 跨链兑换": "p0310",
  "Native BTC and WBTC must not be treated as the same asset; this Demo does not support BTC cross-chain conversion": "p0310",
  "请输入有效兑换数量": "p0311",
  "Enter a valid swap amount": "p0311",
  "Mock 执行 · 参考数据": "p0312",
  "Mock execution · Reference data": "p0312",
  "已完成 Mock 兑换，收到": "p0313",
  "Mock swap completed, received": "p0313",
  "可用模拟余额不足": "p0314",
  "Insufficient available simulated balance": "p0314",
  "单币质押": "p0315",
  "Single-token staking": "p0315",
  "Mock 质押 · Demo 奖励参数": "p0316",
  "Mock staking · Demo reward parameters": "p0316",
  "Mock 质押已记录": "p0317",
  "Mock stake recorded": "p0317",
  "可赎回模拟持仓不足": "p0318",
  "Insufficient simulated holdings available to redeem": "p0318",
  "单币赎回": "p0319",
  "Single-token redemption": "p0319",
  "Mock 赎回已记录": "p0320",
  "Mock redemption recorded": "p0320",
  "双币模拟余额不足": "p0321",
  "Insufficient simulated balance for both tokens": "p0321",
  "流动性": "p0322",
  "Liquidity": "p0322",
  "Mock LP · 池参考": "p0323",
  "Mock LP · Pool reference": "p0323",
  "Mock 流动性已添加": "p0324",
  "Mock liquidity added": "p0324",
  "暂无该模拟 LP 持仓": "p0325",
  "No simulated LP position for this pool": "p0325",
  "Mock 流动性已移除": "p0326",
  "Mock liquidity removed": "p0326",
  "C 级 Demo Node NFT": "p0327",
  "Class C Demo Node NFT": "p0327",
  "已领取 1 个测试 NFT，不涉及真实购买": "p0328",
  "Claimed 1 test NFT; no real purchase is involved": "p0328",
  "可用 NFT 不足": "p0329",
  "Not enough available NFTs": "p0329",
  "RWA Checker 自主节点": "p0330",
  "RWA Checker self-operated node": "p0330",
  "自主 Checker 已绑定（Mock）": "p0331",
  "Self-operated Checker bound (Mock)": "p0331",
  "Mock 调度任务": "p0332",
  "Mock scheduled task": "p0332",
  "SHA-256 与Mock登记版本比对": "p0333",
  "SHA-256 compared with the Mock registered version": "p0333",
  "授权Mock数据服务响应检查": "p0334",
  "Authorized Mock data-service response check": "p0334",
  "Mock报告发布时间与有效期限检查": "p0335",
  "Mock report publish time and validity period check": "p0335",
  "Mock签名、授权更新与版本记录检查": "p0336",
  "Mock signature, authorization update, and version-record check": "p0336",
  "节点未运行": "p0337",
  "Node is not running": "p0337",
  "托管记录不存在": "p0338",
  "Custody record does not exist": "p0338",
  "RWA Checker 自主校验": "p0339",
  "RWA Checker self-operated check": "p0339",
  "RWA Checker 托管校验": "p0340",
  "RWA Checker custody check": "p0340",
  "· 已生成监测报告": "p0341",
  "· Monitoring report generated": "p0341",
  "Mock 校验完成，日志、报告和待领取奖励已更新": "p0342",
  "Mock check complete; logs, reports, and claimable rewards have been updated": "p0342",
  "级需": "p0343",
  "level requires": "p0343",
  "个可用 NFT；绑定或已托管 NFT 不可重复使用": "p0344",
  "available NFTs; bound or already custodied NFTs cannot be reused": "p0344",
  "级委托托管": "p0345",
  "level delegated custody": "p0345",
  "Mock 托管": "p0346",
  "Mock custody": "p0346",
  "天 · 奖励参数": "p0347",
  "days · reward parameters": "p0347",
  "%（非 APY）": "p0348",
  "% (not APY)": "p0348",
  "托管已开始，NFT 已锁定": "p0349",
  "Custody has started; the NFT is locked": "p0349",
  "尚未到期，NFT 仍处于锁定状态": "p0350",
  "Not yet due; the NFT remains locked": "p0350",
  "托管已到期，NFT 已解锁": "p0351",
  "Custody has matured; the NFT is unlocked": "p0351",
  "暂无可领取奖励": "p0352",
  "No rewards available to claim": "p0352",
  "节点任务奖励": "p0353",
  "Node task rewards": "p0353",
  "Mock 节点奖励已领取": "p0354",
  "Mock node rewards claimed": "p0354",
  "当前钱包已经对该提案投票": "p0355",
  "This wallet has already voted on this proposal": "p0355",
  "当前钱包没有可用治理权重": "p0356",
  "This wallet has no governance weight available": "p0356",
  "Mock 治理投票 ·": "p0357",
  "Mock governance vote ·": "p0357",
  "Mock 治理投票已写入统一记录": "p0358",
  "Mock governance vote written to the unified record": "p0358",
  "请先连接 Demo 钱包": "p0359",
  "Please connect a Demo wallet first": "p0359",
  "购买数量必须为正整数": "p0360",
  "Purchase quantity must be a positive integer": "p0360",
  "99N Genesis Sale 已售罄": "p0361",
  "99N Genesis Sale is sold out": "p0361",
  "Tier 1 仅限 Mock 白名单钱包": "p0362",
  "Tier 1 is limited to Mock whitelist wallets": "p0362",
  "当前钱包已达到 Tier": "p0363",
  "This wallet has reached Tier": "p0363",
  "限购": "p0364",
  "purchase limit": "p0364",
  "个": "p0365",
  "units": "p0365",
  "数量超过 Tier": "p0366",
  "Quantity exceeds Tier": "p0366",
  "单钱包限购": "p0367",
  "per-wallet purchase limit": "p0367",
  "个，不能借跨层规避限购": "p0368",
  "units; cross-tier purchases cannot be used to bypass the limit": "p0368",
  "剩余总库存不足，禁止超售": "p0369",
  "Remaining total inventory is insufficient; overselling is prohibited": "p0369",
  "99N Mock 购买成功": "p0370",
  "99N Mock purchase successful": "p0370",
  "售罄": "p0371",
  "Sold out": "p0371",
  "进行中": "p0372",
  "In progress": "p0372",
  "已结束": "p0373",
  "Ended": "p0373",
  "未开始": "p0374",
  "Not started": "p0374",
  "99 LABS 自营 · 创世发售": "p0375",
  "99 LABS SELF-OPERATED · GENESIS SALE": "p0375",
  "99N 创世发售": "p0376",
  "99N Genesis Sale": "p0376",
  "99阶价格阶梯｜98,901 个 99N NFT｜Mock 模拟发售": "p0377",
  "99-tier price ladder | 98,901 99N NFTs | Mock simulated sale": "p0377",
  "Mock 销售": "p0379",
  "Mock sale": "p0379",
  "Sepolia 测试": "p0380",
  "Sepolia test": "p0380",
  "为什么购买99N？": "p0381",
  "Why buy 99N?": "p0381",
  "NFT节点身份": "p0382",
  "NFT node identity": "p0382",
  "作为RWA Checker任务参与凭证": "p0383",
  "Participation credential for RWA Checker tasks": "p0383",
  "资产证明校验": "p0384",
  "Asset-proof verification": "p0384",
  "监测文件完整性、可用性与时效性": "p0385",
  "Monitors file integrity, availability, and timeliness": "p0385",
  "自主运营": "p0386",
  "Self-operated": "p0386",
  "绑定设备并接收授权Mock任务": "p0387",
  "Bind a device and receive authorized Mock tasks": "p0387",
  "委托托管": "p0388",
  "Delegated custody": "p0388",
  "按S/A/B/C档位交由运营商执行": "p0389",
  "Assigned to an operator by S/A/B/C grade": "p0389",
  "有效服务贡献": "p0390",
  "Valid service contribution": "p0390",
  "形成日志、异常告警与监测报告": "p0391",
  "Produces logs, exception alerts, and monitoring reports": "p0391",
  "99K资格": "p0392",
  "99K eligibility": "p0392",
  "未来按真实服务与正式规则计算；当前仅Mock": "p0393",
  "Calculated in the future from real service and formal rules; currently Mock only": "p0393",
  "99N是技术参与凭证，不是证券经营牌照；未来奖励不得由后续NFT购买款直接支付。": "p0394",
  "99N is a technical participation credential, not a securities business license; future rewards must not be paid directly from proceeds of subsequent NFT purchases.": "p0394",
  "当前 Tier": "p0395",
  "Current Tier": "p0395",
  "当前价格": "p0396",
  "Current price": "p0396",
  "下一 Tier": "p0397",
  "Next Tier": "p0397",
  "当前层剩余": "p0398",
  "Remaining in current tier": "p0398",
  "总发行": "p0399",
  "Total issuance": "p0399",
  "已模拟分配": "p0400",
  "Simulated allocation": "p0400",
  "阶段": "p0401",
  "Stage": "p0401",
  "理论募资": "p0402",
  "Theoretical raise": "p0402",
  "99阶预设价格曲线": "p0403",
  "Preset 99-tier price curve": "p0403",
  "严格等比，每层约增长": "p0404",
  "Strict geometric progression; each tier increases by about": "p0404",
  "不是二级市场估值或回报承诺": "p0405",
  "Not a secondary-market valuation or a promise of returns": "p0405",
  "T42 解限": "p0406",
  "T42 cap lifted": "p0406",
  "Tier 1—33": "p0407",
  "Tier 34—66": "p0408",
  "Tier 67—99": "p0409",
  "Tier": "p0410",
  "价格": "p0411",
  "Price": "p0411",
  "已分配 / 剩余": "p0412",
  "Allocated / remaining": "p0412",
  "单层理论募资": "p0413",
  "Theoretical raise per tier": "p0413",
  "累计理论募资": "p0414",
  "Cumulative theoretical raise": "p0414",
  "钱包限购": "p0415",
  "Wallet purchase limit": "p0415",
  "解除分档限购": "p0416",
  "Tiered purchase limits lifted": "p0416",
  "认购区": "p0417",
  "Subscription": "p0417",
  "Mock 白名单": "p0418",
  "Mock whitelist": "p0418",
  "非白名单": "p0419",
  "Not whitelisted": "p0419",
  "撤销 Mock 白名单": "p0420",
  "Revoke Mock whitelist": "p0420",
  "授予当前钱包 Mock 白名单": "p0421",
  "Grant Mock whitelist to the current wallet": "p0421",
  "模拟 USDT 余额：": "p0422",
  "Simulated USDT balance:": "p0422",
  "钱包限购：": "p0423",
  "Wallet purchase limit:": "p0423",
  "解除分档限购（仍受库存/余额约束）": "p0424",
  "Tiered purchase limits lifted (still subject to inventory and balance)": "p0424",
  "模拟已成交金额：": "p0425",
  "Simulated filled amount:": "p0425",
  "99N购买数量": "p0426",
  "99N purchase quantity": "p0426",
  "订单预览": "p0427",
  "Order preview": "p0427",
  "总计：": "p0428",
  "Total:": "p0428",
  "确认 Mock 购买": "p0429",
  "Confirm Mock purchase": "p0429",
  "销售 Tier 1—99 只代表价格、库存和限购；节点 S/A/B/C 是购买后的运营/托管条件，两套等级不得混用。": "p0430",
  "Sale Tiers 1–99 represent only price, inventory, and purchase limits; node grades S/A/B/C are post-purchase operating and custody conditions. The two grading systems must not be mixed.": "p0430",
  "未检测到 MetaMask": "p0431",
  "MetaMask not detected": "p0431",
  "连接被取消或失败": "p0433",
  "Connection cancelled or failed": "p0433",
  "已切换 Ethereum Sepolia（11155111）": "p0434",
  "Switched to Ethereum Sepolia (11155111)": "p0434",
  "Sepolia 切换失败；请在钱包中确认": "p0435",
  "Sepolia switch failed; please confirm in the wallet": "p0435",
  "99 Labs Sepolia 99N 测试授权": "p0436",
  "99 Labs Sepolia 99N test authorization": "p0436",
  "测试授权签名完成": "p0437",
  "Test authorization signature completed": "p0437",
  "签名被取消或失败": "p0438",
  "Signature cancelled or failed": "p0438",
  "Ethereum Sepolia 测试入口": "p0439",
  "Ethereum Sepolia test entry": "p0439",
  "合约未部署": "p0440",
  "CONTRACT NOT DEPLOYED": "p0440",
  "Chain ID 11155111。测试网只用于铸造、授权和锁定验证，不收取 $500—$7,000 的真实资金。": "p0441",
  "Chain ID 11155111. The testnet is used only for minting, authorization, and lock verification, and does not collect real funds of $500—$7,000.": "p0441",
  "连接 MetaMask": "p0442",
  "Connect MetaMask": "p0442",
  "切换 Sepolia": "p0443",
  "Switch to Sepolia": "p0443",
  "测试签名": "p0444",
  "Test signature": "p0444",
  "尚无钱包地址": "p0445",
  "No wallet address yet": "p0445",
  "· 已签名": "p0446",
  "· Signed": "p0446",
  "测试铸造：等待合约部署": "p0447",
  "Test mint: awaiting contract deployment": "p0447",
  "实现状态": "p0448",
  "Implementation status": "p0448",
  "✓ MetaMask 连接、签名和网络切换入口": "p0449",
  "✓ MetaMask connection, signing, and network-switch entry points": "p0449",
  "✓ ERC-1155 合约及托管锁定合约源码": "p0450",
  "✓ Source code for the ERC-1155 contract and the custody-lock contract": "p0450",
  "✓ 总量、订单防重放和批量余额设计": "p0451",
  "✓ Design for total supply, order replay protection, and batch balances": "p0451",
  "— 合约地址 / 铸造交易：尚未部署": "p0452",
  "— Contract address / mint transaction: not yet deployed": "p0452",
  "阻碍：没有经用户批准的部署账户、Sepolia RPC 与测试 ETH。": "p0453",
  "Blocker: no user-approved deployment account, Sepolia RPC, or test ETH.": "p0453",
  "Sepolia Etherscan ↗": "p0454",
  "99 LABS 共振计划": "p0455",
  "99 LABS RESONANCE PROGRAM": "p0455",
  "99 Labs 生态共振": "p0456",
  "99 Labs ecosystem resonance": "p0456",
  "机构及生态伙伴白名单 → 99阶 99N 发售 → 节点自主运营或委托托管 → 99K 奖励与后续 IDO 资格。": "p0457",
  "Institutional and ecosystem-partner whitelist → 99-tier 99N sale → self-operated nodes or delegated custody → 99K rewards and subsequent IDO eligibility.": "p0457",
  "99N → 99K 路径": "p0458",
  "99N → 99K path": "p0458",
  "99N 提供节点身份；完成授权的 Mock 校验任务后形成待领取 99K。第一轮购买不要求预先持有 99K。": "p0459",
  "99N provides node identity; completing authorized Mock verification tasks creates claimable 99K. The first purchase round does not require holding 99K in advance.": "p0459",
  "99N → 99C 资格路径": "p0460",
  "99N → 99C eligibility path": "p0460",
  "99N 生态身份经过独立资格锁定与审核后，可衔接 99C 相关一级资产与治理资格；具体配额仍由后台配置。": "p0461",
  "After an independent eligibility lock and review, 99N ecosystem identity can connect to 99C-related primary assets and governance eligibility; specific quotas remain configured in the back office.": "p0461",
  "30 天生态资格锁定与 S/A/B/C 节点托管锁仓是不同机制。当前不自动占用同一 NFT，也不重复计算资格；正式资格锁定动作尚未接通。": "p0462",
  "The 30-day ecosystem eligibility lock and S/A/B/C node custody lockups are different mechanisms. They do not currently occupy the same NFT automatically or double-count eligibility; the formal eligibility-lock action is not yet connected.": "p0462",
  "99N NFT｜99阶节点发售机制": "p0463",
  "99N NFT | 99-tier node sale mechanism": "p0463",
  "参考 Aethir 节点许可证的分层价格与低层限购思路，构建 99 Labs 自营 99N Demo：99 层、每层 999 个、理论总量 98,901 个。销售 Tier 与节点 S/A/B/C 运营等级完全分离。": "p0464",
  "Using the tiered pricing and lower-tier purchase limits of Aethir node licenses as a reference, 99 Labs builds a self-operated 99N Demo: 99 tiers, 999 units per tier, and a theoretical total of 98,901. Sale Tiers are fully separate from node operating grades S/A/B/C.": "p0464",
  "起始价": "p0465",
  "Starting price": "p0465",
  "末层价": "p0466",
  "Final-tier price": "p0466",
  "层级涨幅": "p0467",
  "Per-tier increase": "p0467",
  "程序精算": "p0468",
  "Program-calculated": "p0468",
  "唯一 Demo 计算口径": "p0469",
  "Sole Demo calculation basis": "p0469",
  "P(t) = 500 × (7000 / 500)^((t−1)/98)，页面成交价四舍五入到美分。严格公式得到 Tier 42": "p0470",
  "P(t) = 500 × (7000 / 500)^((t−1)/98). On-page fill prices are rounded to the cent. The strict formula gives Tier 42": "p0470",
  "、Tier 50": "p0471",
  ", Tier 50": "p0471",
  "、总额": "p0472",
  ", total": "p0472",
  "；与本轮提供的参考图": "p0473",
  "; versus the reference chart provided this round": "p0473",
  "相差": "p0474",
  "differs by": "p0474",
  "。参考图采用另一组逐层舍入口径；为防同一订单出现双价，Demo成交统一使用严格公式。下图是按该公式重新生成的99 Labs参考表，不复制旧品牌图。": "p0475",
  ". The reference chart uses another per-tier rounding basis. To prevent two prices on the same order, Demo fills use the strict formula throughout. The chart below is a 99 Labs reference table regenerated from that formula and does not copy the prior brand graphic.": "p0475",
  "99N发售方案程序生成参考图，点击放大": "p0476",
  "Program-generated reference chart for the 99N sale plan; click to enlarge": "p0476",
  "99N 发售方案程序生成参考图 · 点击放大": "p0477",
  "Program-generated reference chart for the 99N sale plan · click to enlarge": "p0477",
  "数量": "p0478",
  "Quantity": "p0478",
  "累计": "p0479",
  "Cumulative": "p0479",
  "第42层起解除分档限购": "p0480",
  "Tiered purchase limits are lifted from tier 42": "p0480",
  "参与流程": "p0481",
  "Participation flow": "p0481",
  "连接钱包 → 检查资格 → 选择数量 → 跨层订单预览 → Mock 确认或 Sepolia 测试铸造 → 99N 进入 NFT 持仓。": "p0482",
  "Connect wallet → check eligibility → select quantity → cross-tier order preview → Mock confirmation or Sepolia test mint → 99N is added to NFT holdings.": "p0482",
  "用途与风险": "p0483",
  "Use and risk": "p0483",
  "99N 可进入自主Checker、委托托管与生态资格路径。它不是证券经营牌照；理论融资、阶梯价格和未来权益不代表真实成交、投资回报或监管批准。": "p0484",
  "99N can enter the self-operated Checker, delegated custody, and ecosystem eligibility paths. It is not a securities business license; theoretical fundraising, ladder prices, and future rights do not represent actual fills, investment returns, or regulatory approval.": "p0484",
  "每周一 09:00（香港时间）核验；支持Refresh": "p0485",
  "Verified every Monday at 09:00 (Hong Kong time); Refresh supported": "p0485",
  "请求失败；保留No Data Available，不生成项目。": "p0486",
  "Request failed; retain No Data Available and do not generate projects.": "p0486",
  "官方来源": "p0487",
  "Official source": "p0487",
  "官方披露募资": "p0488",
  "Officially disclosed raise": "p0488",
  "份额 / Vesting": "p0489",
  "Allocation / Vesting": "p0489",
  "核验": "p0490",
  "Verification": "p0490",
  "· 打开官方项目页 ↗": "p0491",
  "· Open official project page ↗": "p0491",
  "DAO Maker 官方项目窗口": "p0492",
  "DAO Maker official project window": "p0492",
  "正在读取Last Successful Cache": "p0493",
  "Reading Last Successful Cache": "p0493",
  "刷新中…": "p0494",
  "Refreshing…": "p0494",
  "手动核验": "p0495",
  "Manual verification": "p0495",
  "状态：": "p0496",
  "Status:": "p0496",
  "加载中": "p0497",
  "Loading": "p0497",
  "· 最近尝试：": "p0498",
  "· Last attempt:": "p0498",
  "最近成功：": "p0499",
  "Last success:": "p0499",
  "暂无成功缓存": "p0500",
  "No successful cache yet": "p0500",
  "来源：": "p0501",
  "Source:": "p0501",
  "DAO Maker 官方 Launchpad ↗": "p0502",
  "DAO Maker official Launchpad ↗": "p0502",
  "近三个月与未来三个月": "p0503",
  "The past three months and the next three months": "p0503",
  "只展示具有官方来源且日期可核验的项目": "p0504",
  "Only projects with an official source and a verifiable date are shown": "p0504",
  "当前窗口没有可核实的官方项目。未确认日期、价格、份额和 Vesting 均不推测。": "p0505",
  "There are no verifiable official projects in the current window. Unconfirmed dates, prices, allocations, and vesting are not estimated.": "p0505",
  "DAO Maker 官方历史案例": "p0506",
  "DAO Maker official historical cases": "p0506",
  "仅作为来源可追溯的历史参考，不混入当前项目窗口": "p0507",
  "Historical reference only, with a traceable source; not mixed into the current project window": "p0507",
  "六个月滚动项目日历": "p0508",
  "Six-month rolling project calendar": "p0508",
  "窗口：": "p0509",
  "Window:": "p0509",
  "至": "p0510",
  "to": "p0510",
  "读取中": "p0511",
  "Reading": "p0511",
  "。只有官方确认日期才会生成事件，历史案例不占用当前日历。": "p0512",
  ". Events are created only for officially confirmed dates; historical cases do not occupy the current calendar.": "p0512",
  "当前窗口暂无已核实日历事件": "p0513",
  "No verified calendar events in the current window": "p0513",
  "不会把宣传预告或不确定日期写成确定事件。": "p0514",
  "Promotional previews and unconfirmed dates are not written as confirmed events.": "p0514",
  "99N 首发不要求持有 99K。外部 IDO 的 99K 门槛尚未配置，因此不会生成虚假参与记录。": "p0515",
  "The 99N initial sale does not require holding 99K. The 99K threshold for external IDOs is not yet configured, so no false participation records are generated.": "p0515",
  "暂无 99N 发售、IDO 或 Claim 记录": "p0516",
  "No 99N sale, IDO, or claim records yet": "p0516",
  "A. 创世发售": "p0517",
  "A. Genesis Sale": "p0517",
  "B. 共振": "p0518",
  "B. Resonance": "p0518",
  "C. 项目广场": "p0519",
  "C. Project plaza": "p0519",
  "D. 六月日历": "p0520",
  "D. June calendar": "p0520",
  "E. 我的记录": "p0521",
  "E. My records": "p0521",
  "规则与 99 阶表": "p0522",
  "Rules and the 99-tier table": "p0522",
  "99N Genesis Sale 是当前唯一可执行的 Launchpad 购买流程；DAO Maker 区域只展示官方来源和准确空状态。Sepolia 合约尚未部署，页面不会把测试网准备状态标记为已上线。": "p0523",
  "99N Genesis Sale is currently the only executable Launchpad purchase flow. The DAO Maker section shows only official sources and an accurate empty state. The Sepolia contract is not yet deployed, and the page will not mark testnet readiness as live.": "p0523",
  "交易与收益 · 模拟执行": "p0524",
  "TRADE & EARN · MOCK EXECUTION": "p0524",
  "02 交易与收益": "p0525",
  "02 Trade & Earn": "p0525",
  "A. 交易": "p0526",
  "A. Trade": "p0526",
  "B. DeFi": "p0527",
  "C. Launchpad": "p0528",
  "余额": "p0529",
  "Balance": "p0529",
  "预计收到": "p0530",
  "Estimated receive": "p0530",
  "最低预计收到（0.5% Demo 滑点）：": "p0531",
  "Minimum estimated receive (0.5% Demo slippage):": "p0531",
  "确认 Mock 兑换": "p0532",
  "Confirm Mock swap": "p0532",
  "报价摘要": "p0533",
  "Quote summary": "p0533",
  "等待报价": "p0534",
  "Awaiting quote": "p0534",
  "网络：Ethereum · 执行费：0.30%（Demo）": "p0535",
  "Network: Ethereum · Execution fee: 0.30% (Demo)": "p0535",
  "Gas 估算：": "p0536",
  "Gas estimate:": "p0536",
  "暂不可用": "p0537",
  "Temporarily unavailable": "p0537",
  "更新时间：": "p0538",
  "Updated:": "p0538",
  "展开技术信息": "p0539",
  "Show technical details": "p0539",
  "路由：": "p0540",
  "Route:": "p0540",
  "卖出合约：": "p0541",
  "Sell contract:": "p0541",
  "无 EVM 合约地址": "p0542",
  "No EVM contract address": "p0542",
  "买入合约：": "p0543",
  "Buy contract:": "p0543",
  "报价有效至：": "p0544",
  "Quote valid until:": "p0544",
  "Gas 只展示真实报价返回的美元估算；本地 Mock 不生成、不扣除虚构 Gas。BTC 与 WBTC 始终视为不同资产。": "p0545",
  "Gas shows only the USD estimate returned by a real quote. Local Mock does not generate or deduct fictitious gas. BTC and WBTC are always treated as different assets.": "p0545",
  "稳定币": "p0546",
  "Stablecoins": "p0546",
  "主流资产": "p0547",
  "Major assets": "p0547",
  "预言机": "p0548",
  "Oracle": "p0548",
  "治理资产": "p0549",
  "Governance assets": "p0549",
  "稳定币篮子": "p0550",
  "Stablecoin basket": "p0550",
  "USDT / USDC": "p0551",
  "99K 生态质押": "p0552",
  "99K ecosystem staking": "p0552",
  "99C 治理质押": "p0553",
  "99C governance staking": "p0553",
  "ETH 单资产": "p0554",
  "ETH single asset": "p0554",
  "BTC 单资产": "p0555",
  "BTC single asset": "p0555",
  "ETH / USDT LP": "p0556",
  "双币 LP": "p0557",
  "Dual-asset LP": "p0557",
  "WBTC / USDT LP": "p0558",
  "USDC / USDT LP": "p0559",
  "流动性管理器": "p0560",
  "Liquidity manager": "p0560",
  "多池再平衡": "p0561",
  "Multi-pool rebalancing": "p0561",
  "自动复投策略": "p0562",
  "Auto-compound strategy": "p0562",
  "Demo 复投": "p0563",
  "Demo compound": "p0563",
  "借贷": "p0564",
  "Lending": "p0564",
  "收益聚合": "p0565",
  "Yield aggregation": "p0565",
  "收益记录": "p0567",
  "Yield records": "p0567",
  "99K / 99C 单币 Mock 质押": "p0568",
  "99K / 99C single-asset Mock staking": "p0568",
  "奖励参数均为可配置 Demo 值，不是 APY 承诺。": "p0569",
  "Reward parameters are configurable Demo values, not an APY commitment.": "p0569",
  "当前参数：": "p0570",
  "Current parameters:": "p0570",
  "质押": "p0571",
  "Stake": "p0571",
  "赎回": "p0572",
  "Redeem": "p0572",
  "当前单币持仓": "p0573",
  "Current single-asset position": "p0573",
  "· Demo 参数": "p0574",
  "· Demo parameters": "p0574",
  "协议：": "p0575",
  "Protocol:": "p0575",
  "不可用": "p0576",
  "Unavailable": "p0576",
  "TVL：": "p0577",
  "TVL:": "p0577",
  "24h 交易量：": "p0578",
  "24h volume:": "p0578",
  "APY：": "p0579",
  "APY:": "p0579",
  "添加 Mock LP": "p0580",
  "Add Mock LP": "p0580",
  "全部移除": "p0581",
  "Remove all": "p0581",
  "10 个借贷池（Aave 式信息结构）": "p0582",
  "10 lending pools (Aave-style information structure)": "p0582",
  "· 存款": "p0583",
  "· Deposit": "p0583",
  "· 借款": "p0584",
  "· Borrow": "p0584",
  "Demo 流动性": "p0585",
  "Demo liquidity": "p0585",
  "10 个收益策略": "p0586",
  "10 yield strategies": "p0586",
  "Demo 目标参数": "p0587",
  "Demo target parameters": "p0587",
  "· 模拟 LP": "p0588",
  "· Mock LP": "p0588",
  "暂无 LP 持仓": "p0589",
  "No LP position": "p0589",
  "尚无已实现的 DeFi 收益领取；不生成虚假记录。": "p0590",
  "No realized DeFi yield has been claimed; no false records are generated.": "p0590",
  "全部为 MOCK": "p0591",
  "All MOCK": "p0591",
  "仅作产品结构演示；未接入真实协议、未验证链上参数、不会产生真实持仓或收益。": "p0592",
  "For product-structure demonstration only; not connected to a live protocol, on-chain parameters are not verified, and no real positions or yield are created.": "p0592",
  "哈希一致性": "p0593",
  "Hash consistency": "p0593",
  "比较Mock公示文件SHA-256与登记版本": "p0594",
  "Compare the SHA-256 of the Mock disclosed file with the registered version": "p0594",
  "网络可用性": "p0595",
  "Network availability": "p0595",
  "检查授权Mock数据服务或文件能否访问": "p0596",
  "Check whether the authorized Mock data service or file is reachable": "p0596",
  "时效性检查": "p0597",
  "Timeliness check": "p0597",
  "检查NAV报告或资产证明是否超期": "p0598",
  "Check whether the NAV report or asset proof is overdue": "p0598",
  "签名与版本": "p0599",
  "Signature and version": "p0599",
  "验证签名、授权更新及旧版本留痕": "p0600",
  "Verify the signature, authorized updates, and retention of prior versions": "p0600",
  "text-red-300 border-red-900": "p0601",
  "text-amber-300 border-amber-900": "p0602",
  "text-emerald-300 border-emerald-900": "p0603",
  "Checker 设备状态": "p0604",
  "Checker device status": "p0604",
  "在线": "p0606",
  "Online": "p0606",
  "未绑定": "p0607",
  "Not bound": "p0607",
  "任务地址由Mock调度系统下发；用户不填写地址，不扫描私人文件，也不探测未经授权服务器。": "p0608",
  "Task addresses are issued by the Mock scheduler. Users do not enter addresses, scan private files, or probe unauthorized servers.": "p0608",
  "设备：": "p0609",
  "Device:": "p0609",
  "有效Mock任务：": "p0610",
  "Valid Mock tasks:": "p0610",
  "99N锁定：": "p0611",
  "99N locked:": "p0611",
  "绑定1个99N并启动": "p0612",
  "Bind 1 99N and start": "p0612",
  "四类Mock校验任务": "p0613",
  "Four Mock verification tasks": "p0613",
  "模拟：": "p0614",
  "Simulated:": "p0614",
  "接收调度并执行": "p0615",
  "Receive the assignment and execute": "p0615",
  "任务日志与监测报告": "p0616",
  "Task logs and monitoring reports": "p0616",
  "最近": "p0617",
  "Latest": "p0617",
  "条 · 按钱包隔离": "p0618",
  "entries · isolated by wallet": "p0618",
  "· 报告": "p0619",
  "· Report": "p0619",
  "暂无报告；运行任一授权Mock任务后自动生成。": "p0620",
  "No report yet; one is generated automatically after any authorized Mock task runs.": "p0620",
  "以下全部是演示参数，不代表实际SPV客户、服务费、现金流、收益或分配。NFT销售收入与监测服务费收入分开显示且不合并。": "p0621",
  "All figures below are Demo parameters and do not represent actual SPV clients, service fees, cash flows, returns, or distributions. NFT sale proceeds and monitoring service-fee income are shown separately and are not combined.": "p0621",
  "活跃SPV项目": "p0622",
  "Active SPV projects": "p0622",
  "12 模拟": "p0623",
  "12 MOCK": "p0623",
  "监测文件": "p0624",
  "Monitored files": "p0624",
  "48 模拟": "p0625",
  "48 MOCK": "p0625",
  "今日任务": "p0626",
  "Tasks today": "p0626",
  "有效任务": "p0627",
  "Valid tasks": "p0627",
  "节点在线率": "p0628",
  "Node online rate": "p0628",
  "96.4% 模拟": "p0629",
  "96.4% MOCK": "p0629",
  "监测服务费": "p0630",
  "Monitoring service fees": "p0630",
  "$18,000 模拟": "p0631",
  "$18,000 MOCK": "p0631",
  "任务奖励池": "p0632",
  "Task reward pool": "p0632",
  "36,000 99K 模拟": "p0633",
  "36,000 99K MOCK": "p0633",
  "待领取分配": "p0634",
  "Allocation pending claim": "p0634",
  "99N NFT · RWA CHECKER 网络 · 模拟": "p0635",
  "99N NFT · RWA CHECKER NETWORK · MOCK": "p0635",
  "03 NFT 节点": "p0636",
  "03 NFT Nodes": "p0636",
  "99N是技术参与凭证，不是证券经营牌照；节点监测文件完整性、可用性与时效性，不独立证明底层股权真实或估值正确。": "p0637",
  "99N is a technical participation credential, not a securities business license. Nodes monitor file integrity, availability, and timeliness, and do not independently prove that the underlying equity is authentic or that the valuation is correct.": "p0637",
  "A. 节点中心": "p0638",
  "A. Node center": "p0638",
  "B. 我的99N": "p0639",
  "B. My 99N": "p0639",
  "C. 99K奖励": "p0640",
  "C. 99K rewards": "p0640",
  "Checker价值": "p0641",
  "Checker value": "p0641",
  "NFT获取": "p0642",
  "NFT acquisition": "p0642",
  "谁付费": "p0643",
  "Who pays": "p0643",
  "拟定由SPV管理人、Pre-IPO项目管理人和资产发行服务方购买持续监测服务。": "p0644",
  "Proposed to be purchased, as ongoing monitoring services, by SPV managers, Pre-IPO project managers, and asset-issuance service providers.": "p0644",
  "节点做什么": "p0645",
  "What nodes do": "p0645",
  "执行四类授权Mock检查，形成异常告警、日志和可用性报告。": "p0646",
  "Run four authorized Mock checks and produce exception alerts, logs, and availability reports.": "p0646",
  "奖励从哪来": "p0647",
  "Where rewards come from": "p0647",
  "生产环境应由真实监测业务收入、有效任务贡献及正式规则支撑；当前只有Mock奖励。": "p0648",
  "In production, rewards should be supported by real monitoring revenue, valid task contribution, and formal rules; currently there are only Mock rewards.": "p0648",
  "测试领取入口（保留）": "p0649",
  "Test claim entry (retained)": "p0649",
  "Genesis Sale已在Trade & Earn → Launchpad接通；此处保留免费的本地流程测试，不占用99阶库存。": "p0650",
  "Genesis Sale is already connected under Trade & Earn → Launchpad. This entry keeps a free local flow test and does not consume 99-tier inventory.": "p0650",
  "领取1个Demo 99N": "p0651",
  "Claim 1 Demo 99N": "p0651",
  "99N用途边界": "p0652",
  "99N scope of use": "p0652",
  "可用于自主Checker、委托托管和未来有效服务贡献资格；不自动赋予证券销售、开户、分销、配售或投资顾问资质。": "p0653",
  "May be used for a self-operated Checker, delegated custody, and future eligibility based on valid service contribution. It does not automatically confer a qualification to sell securities, open accounts, distribute, place, or provide investment advice.": "p0653",
  "S/A/B/C是托管锁定档位，与99层销售阶梯、机构运营规模完全独立。": "p0654",
  "S/A/B/C are custody-lock grades, fully independent of the 99-tier sale ladder and of institutional operating scale.": "p0654",
  "级托管": "p0655",
  "level custody": "p0655",
  "天": "p0656",
  "days": "p0656",
  "Mock任务参数": "p0657",
  "Mock task parameters": "p0657",
  "（非APY）": "p0658",
  "(not APY)": "p0658",
  "授权并委托": "p0659",
  "Authorize and delegate": "p0659",
  "级 · 锁定": "p0660",
  "level · locked": "p0660",
  "运营商在线 · MOCK": "p0661",
  "Operator online · MOCK": "p0661",
  "到期": "p0662",
  "Expiry": "p0662",
  "· 已执行": "p0663",
  "· Executed": "p0663",
  "个Mock任务": "p0664",
  "Mock tasks": "p0664",
  "运营商执行校验": "p0665",
  "Operator-executed verification": "p0665",
  "已在Demo中模拟到期": "p0666",
  "Expiry has been simulated in the Demo": "p0666",
  "模拟到期": "p0667",
  "Simulate expiry": "p0667",
  "解锁": "p0668",
  "Unlock": "p0668",
  "可用99N": "p0669",
  "Available 99N": "p0669",
  "自主绑定": "p0670",
  "Self-bind": "p0670",
  "托管锁定": "p0671",
  "Custody lock": "p0671",
  "总持有": "p0672",
  "Total held": "p0672",
  "待领取任务奖励 · MOCK": "p0673",
  "Task rewards pending claim · MOCK": "p0673",
  "领取Mock奖励": "p0674",
  "Claim Mock rewards": "p0674",
  "累计已领取 · MOCK": "p0675",
  "Cumulative claimed · MOCK": "p0675",
  "当前没有真实监测收入。生产奖励须由真实服务收入、有效任务和正式规则支撑，不由后续NFT购买款直接支付。": "p0676",
  "There is currently no real monitoring revenue. Production rewards must be supported by real service revenue, valid tasks, and formal rules, and must not be paid directly from later NFT purchase proceeds.": "p0676",
  "节点奖励参数季度复核": "p0677",
  "Quarterly review of node reward parameters": "p0677",
  "建议由治理池按季度复核 99K 节点任务奖励参数。": "p0678",
  "The governance pool should review 99K node task reward parameters each quarter.": "p0678",
  "Pre-IPO 风险披露模板升级": "p0679",
  "Pre-IPO risk-disclosure template upgrade": "p0679",
  "统一资格检查与风险揭示的展示顺序。": "p0680",
  "Standardize the display order of eligibility checks and risk disclosures.": "p0680",
  "治理 · 演示加权池": "p0681",
  "GOVERNANCE · DEMO WEIGHTED POOL": "p0681",
  "05 治理与权益｜Governance & Rights": "p0682",
  "05 Governance & Rights": "p0682",
  "A. 双币治理": "p0683",
  "A. Dual-token governance": "p0683",
  "B. 治理权益": "p0684",
  "B. Governance rights": "p0684",
  "C. 治理凭证": "p0685",
  "C. Governance Credential": "p0685",
  "持有 + 质押：": "p0686",
  "Holdings + Staking:": "p0686",
  "治理池权重：": "p0687",
  "Governance Pool Weight:": "p0687",
  "80% / 20% 是两个治理权重池的占比：钱包在各自合资格供给中的份额，再乘对应权重；不是每枚代币固定拥有 80% 或 20%。全部参数均可配置且仅用于 Demo。当前治理权重：": "p0688",
  "80% / 20% is the split between the two governance weight pools: a wallet's share of each eligible supply, multiplied by the corresponding weight. It does not mean each token is fixed at 80% or 20%. All parameters are configurable and for Demo use only. Current governance weights:": "p0688",
  "截止": "p0689",
  "Deadline": "p0689",
  "支持": "p0690",
  "For": "p0690",
  "反对": "p0691",
  "Against": "p0691",
  "弃权": "p0692",
  "Abstain": "p0692",
  "IDO 资格（99K）": "p0693",
  "IDO Eligibility (99K)": "p0693",
  "门槛待后台配置": "p0694",
  "Threshold pending back-office configuration": "p0694",
  "IPO 资格（99C）": "p0695",
  "IPO Eligibility (99C)": "p0695",
  "Pre-IPO 资格（99C）": "p0696",
  "Pre-IPO Eligibility (99C)": "p0696",
  "待配置": "p0697",
  "Pending configuration": "p0697",
  "Demo 合资格": "p0698",
  "Demo Eligible": "p0698",
  "未达到 Demo 条件": "p0699",
  "Demo criteria not met": "p0699",
  "当前配置：": "p0700",
  "Current configuration:": "p0700",
  "；正式规则待业务确认。": "p0701",
  "; official rules are pending business confirmation.": "p0701",
  "99 LABS 治理凭证": "p0702",
  "99 LABS GOVERNANCE CREDENTIAL": "p0702",
  "Demo 治理凭证": "p0703",
  "Demo Governance Credential": "p0703",
  "钱包：": "p0704",
  "Wallet:": "p0704",
  "有效范围：当前 Demo 钱包与统一记录": "p0705",
  "Effective scope: the current Demo wallet and unified records": "p0705",
  "治理历史": "p0706",
  "Governance History": "p0706",
  "· 权重": "p0707",
  "· Weight": "p0707",
  "暂无治理投票记录": "p0708",
  "No governance voting records yet": "p0708",
  "智能卡安全": "p0712",
  "Smart Card Security": "p0712",
  "轨道交通": "p0714",
  "Rail Transit": "p0714",
  "医疗科技": "p0716",
  "Medical Tech": "p0716",
  "清洁能源": "p0719",
  "Clean Energy": "p0719",
  "莫德纳": "p0720",
  "Moderna": "p0720",
  "Frequency Therapeutics": "p0721",
  "尚乘数科": "p0722",
  "AMTD Digital": "p0722",
  "数字金融": "p0723",
  "Digital Financials": "p0723",
  "牛津纳米孔": "p0724",
  "Oxford Nanopore": "p0724",
  "基因测序": "p0725",
  "Gene Sequencing": "p0725",
  "AI / 机器人": "p0727",
  "AI / Robotics": "p0727",
  "全球顶级具身智能机器人手部精准控制技术，拟锁定目标份额。": "p0728",
  "World-leading precision hand-control technology for embodied-intelligence robots, with a proposed target allocation to be locked in.": "p0728",
  "全球頂級具身智能機器人手部精準控制技術，擬鎖定目標份額。": "p0728",
  "航空科技": "p0730",
  "Aero Tech": "p0730",
  "全球无人机绝对头，极其稀缺的一级市场自营老股现货渠道。": "p0731",
  "The undisputed global leader in drones, with an extremely scarce primary-market spot channel for proprietary legacy shares.": "p0731",
  "全球無人機絕對頭，極其稀缺的一級市場自營老股現貨渠道。": "p0731",
  "社交 / AI": "p0733",
  "Social / AI": "p0733",
  "生活方式社群与 AI 精准推荐龙头，二级市场挂牌前最后窗口预留。": "p0734",
  "A leading lifestyle community and AI precision-recommendation platform, with the final window reserved before a secondary-market listing.": "p0734",
  "生活方式社群與 AI 精準推薦龍頭，二級市場掛牌前最後窗口預留。": "p0734",
  "bg-emerald-950/60 text-emerald-400 border-emerald-900/60": "p0735",
  "bg-amber-950/60 text-amber-400 border-amber-900/60": "p0736",
  "bg-blue-950/60 text-blue-400 border-blue-900/60": "p0737",
  "bg-slate-800/60 text-slate-400 border-slate-700/60": "p0738",
  "钱包已连接。请按顺序完成 Mock 准入流程。": "p0739",
  "Wallet connected. Please complete the Mock onboarding process in order.": "p0739",
  "请先连接钱包，再完成统一准入流程。": "p0740",
  "Please connect your wallet before completing the unified onboarding process.": "p0740",
  "此操作需要完成 KYC、适当性、Wallet Binding 与 KYT 的 Mock 流程。": "p0741",
  "This action requires completion of the Mock process for KYC, suitability, Wallet Binding, and KYT.": "p0741",
  "确认重置当前钱包的全部 Demo 余额、持仓与记录？此操作不影响其他钱包。": "p0742",
  "Confirm reset of all Demo balances, positions, and records for the current wallet? This does not affect other wallets.": "p0742",
  "当前钱包 Demo 数据已重置。": "p0743",
  "Demo data for the current wallet has been reset.": "p0743",
  "请先连接 Demo 钱包，再设置独立会员 Mock 状态。": "p0744",
  "Please connect a Demo wallet before setting an independent member Mock status.": "p0744",
  "交易单已失效": "p0745",
  "Trade order no longer valid": "p0745",
  "提交时准入复核未通过": "p0746",
  "Onboarding re-check failed at submission": "p0746",
  "请先启用独立的 Pre-IPO Demo 会员状态。": "p0747",
  "Please enable the independent Pre-IPO Demo membership status first.": "p0747",
  "DEMO：SEC 框架": "p0748",
  "DEMO：SEC Framework": "p0748",
  "DEMO：Pre-IPO 准入": "p0749",
  "DEMO：Pre-IPO Access": "p0749",
  "DEMO：机构托管": "p0750",
  "DEMO：Institutional Custody": "p0750",
  "DEMO：机构合规": "p0751",
  "DEMO：Institutional Compliance": "p0751",
  "DEMO：用户意见书": "p0752",
  "DEMO: User Opinion Letter": "p0752",
  "DEMO 文件": "p0753",
  "DEMO Documents": "p0753",
  "⚠️ 概念演示 | 面向经纪合作伙伴的机构沙盒 – 不执行任何真实证券交易。": "p0760",
  "⚠️ CONCEPT DEMO | INSTITUTIONAL SANDBOX FOR BROKERAGE PARTNERS – NO REAL SECURITIES TRANSACTIONS ARE EXECUTED.": "p0760",
  "Pre-IPO × Web3 证券": "p0761",
  "Pre-IPO × Web3 Securities": "p0761",
  "● 主要": "p0762",
  "● MAIN": "p0762",
  "示例：SpaceX、Pre-IPO、Governance Token、SPV": "p0765",
  "Examples: SpaceX, Pre-IPO, Governance Token, SPV": "p0765",
  "【Demo 暂定】Pre-IPO 新资产上架": "p0767",
  "【Demo Tentative】New Pre-IPO asset listed": "p0767",
  "2 分钟前": "p0768",
  "2 min ago": "p0768",
  "【待确认】IDO 项目参与规则更新中": "p0769",
  "【Pending confirmation】IDO project participation rules are being updated": "p0769",
  "1 小时前": "p0770",
  "1 hour ago": "p0770",
  "钱包已连接 ·": "p0771",
  "Wallet Connected ·": "p0771",
  "已认证（Mock）": "p0772",
  "Verified (Mock)": "p0772",
  "· Demo 网络": "p0773",
  "· Demo Network": "p0773",
  "USDT 余额": "p0774",
  "USDT Balance": "p0774",
  "HKD 余额": "p0775",
  "HKD Balance": "p0775",
  "Pre-IPO 权限": "p0776",
  "Pre-IPO Access": "p0776",
  "Demo 会员": "p0777",
  "Demo Member": "p0777",
  "独立 Mock": "p0779",
  "Independent Mock": "p0779",
  "进入My Account →": "p0788",
  "Go to My Account →": "p0788",
  "MetaMask": "p0789",
  "OKX Wallet": "p0790",
  "SOL / EVM": "p0791",
  "Phantom": "p0792",
  "Demo 交易 ·": "p0793",
  "Demo Trade ·": "p0793",
  "· 当前价格 $": "p0794",
  "· Current price $": "p0794",
  "Demo 交易成功（模拟）": "p0795",
  "Demo trade successful (simulated)": "p0795",
  "不涉及真实资产与真实配售": "p0796",
  "Does not involve real assets or a real allocation": "p0796",
  "投资金额 (USDT)": "p0797",
  "Investment Amount (USDT)": "p0797",
  "最低认购": "p0798",
  "Minimum Subscription": "p0798",
  "预计份数": "p0799",
  "Estimated Units": "p0799",
  "确认 Demo 认购": "p0800",
  "Confirm Demo Subscription": "p0800",
  "风险免责限制 / REGULATORY COMPLIANCE BOUNDARY:": "p0801",
  "Risk disclaimer limits / REGULATORY COMPLIANCE BOUNDARY:": "p0801",
  "本平台代币凭证界定为": "p0802",
  "Token certificates on this platform are defined as": "p0802",
  "Economic Exposure Token (经济权益代币)": "p0803",
  "Economic Exposure Token (economic interest token)": "p0803",
  "，不属于企业法理上的直接股权，无直接表决权。": "p0804",
  ", and do not constitute direct equity under corporate law and carry no direct voting rights.": "p0804",
  "坚决禁止美国、加拿大、中国大陆": "p0805",
  "Strictly prohibits residents of the United States, Canada, and Mainland China": "p0805",
  "等受限制司法管辖区居民进行实质访问与操作。": "p0806",
  "and other restricted jurisdictions from substantive access and operations.": "p0806",
  "网站地图": "p0807",
  "Sitemap": "p0807",
  "首页主终端": "p0808",
  "Home Main Terminal": "p0808",
  "资产市场": "p0809",
  "Asset Marketplace": "p0809",
  "业绩台账": "p0810",
  "Track Record Ledger": "p0810",
  "为何合作": "p0811",
  "Why Partner": "p0811",
  "价值主张": "p0812",
  "Value Proposition": "p0812",
  "集成模式": "p0813",
  "Integration Models": "p0813",
  "监管": "p0814",
  "Regulatory": "p0814",
  "● SPV 结构": "p0815",
  "● SPV Structure": "p0815",
  "● 合规框架": "p0816",
  "● Compliance Framework": "p0816",
  "● 风险披露": "p0817",
  "● Risk Disclosure": "p0817",
  "平台说明": "p0818",
  "Platform Context": "p0818",
  "99 Labs 为机构产品探索提供 Pre-IPO 与 Web3 证券概念演示工作台。": "p0819",
  "99 Labs provides a Pre-IPO and Web3 securities concept-demo workspace for institutional product exploration.": "p0819",
  "© 2026 99 Labs. 保留所有权利。· 仅限概念演示": "p0820",
  "© 2026 99 Labs. All rights reserved. · Concept Demo Only": "p0820",
  "新一代机构基础设施": "p0821",
  "Next-Gen Institutional Infrastructure": "p0821",
  "链上代币化 Pre-IPO 股票": "p0822",
  "Tokenized Pre-IPO Stocks on Chain": "p0822",
  "1:1 SPV 支持的 RWA 基础设施": "p0823",
  "1:1 SPV-Backed RWA Infrastructure": "p0823",
  "由多家传统金融机构联合推出，": "p0824",
  "Jointly launched by multiple traditional financial institutions,": "p0824",
  "99 Labs Pre-IPO RWA 平台": "p0825",
  "99 Labs Pre-IPO RWA Platform": "p0825",
  "聚焦 Pre-IPO 股权与真实世界资产（RWA）代币化，为证券代币化、数字资产发行、链上交易与结算提供机构级基础设施。": "p0826",
  "focuses on Pre-IPO equity and real-world asset (RWA) tokenization, providing institutional-grade infrastructure for tokenized securities, digital asset issuance, on-chain trading and settlement.": "p0826",
  "资产市场 ↗": "p0827",
  "ASSET MARKETPLACE ↗": "p0827",
  "面向合作伙伴 →": "p0828",
  "FOR PARTNERS →": "p0828",
  "🛡 RWA 代币化": "p0829",
  "🛡 RWA Tokenization": "p0829",
  "真实世界资产基础设施": "p0830",
  "Real-World Asset Infrastructure": "p0830",
  "🛡 Pre-IPO 准入": "p0831",
  "🛡 Pre-IPO Access": "p0831",
  "私募股权代币化": "p0832",
  "Private Equity Tokenization": "p0832",
  "🛡 机构托管": "p0833",
  "🛡 Institutional Custody": "p0833",
  "资产保障框架": "p0834",
  "Asset Safeguarding Framework": "p0834",
  "🛡 机构合规": "p0835",
  "🛡 Institutional Compliance": "p0835",
  "KYC / AML / KYT 框架": "p0836",
  "KYC / AML / KYT Framework": "p0836",
  "⚡ 运营能力：KYC/AML 自动化规程": "p0837",
  "⚡ OPERATIONAL CAPACITY: KYC/AML AUTOMATED PROTOCOLS": "p0837",
  "⚡ SPV 1:1 真实持仓实时审计": "p0838",
  "⚡ SPV 1:1 TRUE HOLDINGS REAL-TIME AUDITED": "p0838",
  "⚡ 经济权益代币合规边界": "p0839",
  "⚡ ECONOMIC EXPOSURE TOKEN COMPLIANCE BOUNDARIES": "p0839",
  "⚡ 受限地区访问执行规程": "p0840",
  "⚡ RESTRICTED REGIONS ACCESSIBILITY ENFORCEMENT PROTOCOLS": "p0840",
  "RWA × WEB3 业务矩阵": "p0841",
  "RWA × WEB3 BUSINESS MATRIX": "p0841",
  "双轨业务入口": "p0842",
  "Dual-Track Business Gateway": "p0842",
  "证券业务与 Web3 原生服务彼此区分，并通过统一的模拟准入框架衔接。": "p0843",
  "Distinct securities and Web3-native services connected through a unified simulated onboarding framework.": "p0843",
  "A. 证券与 RWA 市场": "p0844",
  "A. Securities & RWA Markets": "p0844",
  "Pre-IPO 私募股权（仅限会员）": "p0845",
  "Pre-IPO Private Equity (Members Only)": "p0845",
  "B. Web3 原生服务": "p0846",
  "B. Web3-Native Services": "p0846",
  "IDO 发行平台": "p0847",
  "IDO Launchpad": "p0847",
  "探索 →": "p0848",
  "Explore →": "p0848",
  "第 01 层 · 已验证信任层": "p0849",
  "LAYER 01 · PROVEN TRUST LAYER": "p0849",
  "第 01 层：历史退出业绩": "p0850",
  "Layer 01: Historical Exit Track Record": "p0850",
  "查看完整业绩记录 →": "p0851",
  "View Full Track Record →": "p0851",
  "第 02 层 · 当前资产管道": "p0852",
  "LAYER 02 · CURRENT ASSET PIPELINE": "p0852",
  "第 02 层：当前资产管道": "p0853",
  "Layer 02：Current Asset Pipeline": "p0853",
  "目标资产管道评估中，以分配及尽职调查为准。": "p0854",
  "Target Asset Pipeline Under Evaluation, Subject to allocation and due diligence.": "p0854",
  "Target Asset Pipeline Under Evaluation，Subject to allocation and due diligence。": "p0854",
  "第 03 层 · 价值主张": "p0855",
  "LAYER 03 · VALUE PROPOSITION": "p0855",
  "领先交易所为何与我们合作": "p0856",
  "Why Leading Exchanges Partner With Us": "p0856",
  "真实机构资产": "p0857",
  "Real Institutional Assets": "p0857",
  "真实 Pre-IPO 股权与 RWA 核心资产，覆盖高科技、AI与生物医药赛道，彻底拒绝空气币，拉满平台商誉。": "p0858",
  "Authentic Pre-IPO equity and core RWA assets across high technology, AI, and biopharma. Unbacked tokens are excluded, protecting the platform reputation.": "p0858",
  "真實 Pre-IPO 股權與 RWA 核心資產，覆蓋高科技、AI與生物醫藥賽道，彻底拒绝空气币，拉滿平台商譽。": "p0858",
  "新用户与资金流入": "p0859",
  "New User & Capital Inflow": "p0859",
  "利用 SpaceX/OpenAI 等顶级资产作为超级锚点，帮助交易所反向吸引传统金融的高净值客户群体，实现破圈引流。": "p0860",
  "Flagship assets such as SpaceX and OpenAI are used as anchor names to help exchanges attract high-net-worth clients from traditional finance and reach a broader audience.": "p0860",
  "利用 SpaceX/OpenAI 等頂級資產作為超級錨點，幫助交易所反向吸引傳統金融的高淨值客戶群體，实现破圈引流。": "p0860",
  "可持续资产管道": "p0861",
  "Sustainable Asset Pipeline": "p0861",
  "持续提供优质 Pre-IPO 与 RWA 资产供给，帮助交易所建立长期、稳定且可复制的 Launchpad 资产来源，而非依赖单次项目发行。": "p0862",
  "A continuous supply of quality Pre-IPO and RWA assets, helping exchanges build a long-term, stable, and repeatable Launchpad pipeline rather than relying on one-off issuances.": "p0862",
  "第 04 层 · 商业模式": "p0863",
  "LAYER 04 · BUSINESS MODELS": "p0863",
  "三种合作模式": "p0864",
  "Three Partnership Models": "p0864",
  "API 集成": "p0865",
  "API Integration": "p0865",
  "交易所直接呼叫我们的资产超市流动性接口，前端无缝嵌入自身系统，用户在您的平台上直接完成下单交割。": "p0866",
  "Exchanges call our asset-marketplace liquidity API directly, with the front end seamlessly embedded in their own systems so users place and settle orders on your platform.": "p0866",
  "交易所直接呼叫我們的資產超市流動性接口，前端無縫嵌入自身系統，用戶在您的平台上直接完成下單交割。": "p0866",
  "白标": "p0867",
  "White Label": "p0867",
  "由我们提供一整套独立的主题皮肤、结算中台及合规安全垫，全面更换为交易所自身的品牌标识，一键上线运作。": "p0868",
  "We provide a full set of independent theme skins, a settlement middle office, and a compliance safety layer, fully rebranded to the exchange and ready for one-click go-live.": "p0868",
  "由我們提供一整套獨立的主題皮膚、結算中台及合规安全墊，全面更換為交易所自身的品牌標識，一鍵上線運作。": "p0868",
  "Launchpad 合作": "p0869",
  "Launchpad Partnership": "p0869",
  "为优质 Pre-IPO / RWA 项目提供快速进入交易所生态的合作通道。交易所提供流量与交易场景，我们提供资产与结构支持，共同推动项目 market曝光、用户增长与流动性建设。": "p0870",
  "A cooperation channel for quality Pre-IPO / RWA projects to enter an exchange ecosystem quickly. The exchange provides traffic and trading scenarios; we provide assets and structuring support, jointly driving market exposure, user growth, and liquidity.": "p0870",
  "第 05 层 · 合规流程": "p0871",
  "LAYER 05 · COMPLIANCE FLOW": "p0871",
  "运作方式 · 四步运营框架": "p0872",
  "How It Works · Four-Step Operating Framework": "p0872",
  "01 / SPV持股": "p0873",
  "01 / SPV Shareholding": "p0873",
  "通过在特拉华/开曼设立的专属 SPV 结构，为用户提供目标 Pre-IPO 公司股份的经济权益暴露。用户在链上获得 1:1 数字化凭证，对应其享有的经济权益。底层股份由 SPV 持有，并通过用户意见书确认权益对应关系，实现资产隔离与权益穿透。": "p0874",
  "Through a dedicated SPV established in Delaware or the Cayman Islands, users receive economic exposure to shares of the target Pre-IPO company. Users obtain a 1:1 on-chain digital certificate corresponding to that economic interest. The underlying shares are held by the SPV, and a user opinion letter confirms the mapping of interests, achieving asset segregation and look-through of entitlements.": "p0874",
  "02 / Token发行": "p0875",
  "02 / Token Issuance": "p0875",
  "智能合约将股权权益进行 1:1 链上代币化映射，资产发行全面关联真实 SPV 持仓，且全面接受第三方合规审计。强调真实持股与可追溯路径。": "p0876",
  "Smart contracts map equity interests 1:1 into on-chain tokens. Issuance is fully linked to actual SPV holdings and is subject to third-party compliance audit, with emphasis on real shareholding and a traceable path.": "p0876",
  "03 / 7x24交易": "p0877",
  "03 / 7x24 Trading": "p0877",
  "集成至合作交易所，满足传统合规投资人与 Web3 用户 7×24 小时极速对冲撮合，支撑用户意见书资产路径实时追溯与结算。": "p0878",
  "Integrated with partner exchanges to support 7×24 high-speed matching for traditional compliant investors and Web3 users, with real-time tracing and settlement of the asset path under the user opinion letter.": "p0878",
  "04 / IPO退出": "p0879",
  "04 / IPO Exit": "p0879",
  "当标的公司完成主板 IPO 或发生回购等流动性事件时，优先支持以股票化代币形式向用户结算对应权益。其次也可选择以 USD 或 USDC 等法币形式完成清算。结算过程依托 SPV 结构与用户意见书确认机制，确保权益对应关系的合规穿透。": "p0880",
  "When the target company completes a main-board IPO or a liquidity event such as a buyback, corresponding interests are settled to users preferably in tokenized-share form. Alternatively, liquidation may be completed in USD, USDC, or similar fiat form. Settlement relies on the SPV structure and the user opinion letter confirmation mechanism to ensure compliant look-through of the interest mapping.": "p0880",
  "查看完整 How It Works →": "p0881",
  "View full How It Works →": "p0881",
  "探索 Pre-IPO 代币化机遇？": "p0882",
  "Explore the Pre-IPO Tokenization Opportunity？": "p0882",
  "探索资产市场 →": "p0883",
  "Explore Asset Marketplace →": "p0883",
  "01 平台概览": "p0884",
  "01 Platform Overview": "p0884",
  "平台概览": "p0885",
  "Platform Overview": "p0885",
  "运作方式": "p0886",
  "How It Works": "p0886",
  "02 Pre-IPO / RWA": "p0887",
  "Pre-IPO 介绍": "p0888",
  "Pre-IPO Introduction": "p0888",
  "SPV 结构": "p0889",
  "SPV Structure": "p0889",
  "资产确权与映射": "p0890",
  "Asset Entitlement Confirmation and Mapping": "p0890",
  "认购流程": "p0891",
  "Subscription Process": "p0891",
  "IPO / 流动性退出机制": "p0892",
  "IPO / Liquidity Exit Mechanism": "p0892",
  "03 NFT": "p0893",
  "NFT 介绍": "p0894",
  "NFT Introduction": "p0894",
  "NFT 的作用": "p0895",
  "Role of NFTs": "p0895",
  "NFT 如何获得": "p0896",
  "How to Obtain an NFT": "p0896",
  "NFT 持有与转让": "p0897",
  "NFT Holding and Transfer": "p0897",
  "NFT 与节点的关系": "p0898",
  "Relationship Between NFTs and Nodes": "p0898",
  "04 节点体系": "p0899",
  "04 Node System": "p0899",
  "RWA Checker商业模式": "p0900",
  "RWA Checker Business Model": "p0900",
  "付费甲方与服务收入": "p0901",
  "Paying Clients and Service Revenue": "p0901",
  "四类校验任务": "p0902",
  "Four Types of Verification Tasks": "p0902",
  "自主与托管节点": "p0903",
  "Self-Operated and Custodial Nodes": "p0903",
  "机构运营许可规模": "p0904",
  "Permitted Scale of Institutional Operations": "p0904",
  "服务分配与风险边界": "p0905",
  "Service Allocation and Risk Boundaries": "p0905",
  "节点介绍": "p0906",
  "Node Introduction": "p0906",
  "节点的作用": "p0907",
  "Role of Nodes": "p0907",
  "节点等级": "p0908",
  "Node Tiers": "p0908",
  "节点权益": "p0909",
  "Node Entitlements": "p0909",
  "节点购买": "p0910",
  "Node Purchase": "p0910",
  "节点奖励": "p0911",
  "Node Rewards": "p0911",
  "05 矿币体系": "p0912",
  "05 Mining Token System": "p0912",
  "矿币介绍": "p0913",
  "Mining Token Introduction": "p0913",
  "矿币如何产生": "p0914",
  "How Mining Tokens Are Generated": "p0914",
  "矿币与 NFT 质押关系": "p0915",
  "Relationship Between Mining Tokens and NFT Staking": "p0915",
  "矿币用途": "p0916",
  "Uses of Mining Tokens": "p0916",
  "矿币领取": "p0917",
  "Mining Token Claim": "p0917",
  "矿币流通规则": "p0918",
  "Mining Token Circulation Rules": "p0918",
  "06 治理": "p0919",
  "06 Governance": "p0919",
  "治理代币介绍": "p0920",
  "Governance Token Introduction": "p0920",
  "治理代币如何获得": "p0921",
  "How to Obtain Governance Tokens": "p0921",
  "治理权益": "p0922",
  "Governance Entitlements": "p0922",
  "投票 / 返佣等待确认权益": "p0923",
  "Voting / Rebate Entitlements Pending Confirmation": "p0923",
  "07 IDO / 数字资产发行": "p0924",
  "07 IDO / Digital Asset Issuance": "p0924",
  "IDO 介绍": "p0925",
  "IDO Introduction": "p0925",
  "项目参与流程": "p0926",
  "Project Participation Process": "p0926",
  "参与资格": "p0927",
  "Participation Eligibility": "p0927",
  "治理白名单": "p0928",
  "Governance Whitelist": "p0928",
  "释放 / Vesting": "p0929",
  "Release / Vesting": "p0929",
  "Claim / 领取": "p0930",
  "Claim": "p0930",
  "08 交易与收益": "p0931",
  "08 Trade & Earn": "p0931",
  "币币兑换": "p0932",
  "Token-to-Token Swap": "p0932",
  "NFT 二级市场": "p0933",
  "NFT Secondary Market": "p0933",
  "IDO 代币流通": "p0934",
  "IDO Token Circulation": "p0934",
  "第三方交易所": "p0935",
  "Third-Party Exchanges": "p0935",
  "收益说明": "p0936",
  "Returns Explanation": "p0936",
  "未来 DeFi": "p0937",
  "Future DeFi": "p0937",
  "09 合规与风险": "p0938",
  "09 Compliance & Risk": "p0938",
  "投资者适当性": "p0939",
  "Investor Suitability": "p0939",
  "司法辖区限制": "p0940",
  "Jurisdictional Restrictions": "p0940",
  "合规框架": "p0941",
  "Compliance Framework": "p0941",
  "风险披露": "p0942",
  "Risk Disclosure": "p0942",
  "用户条款": "p0943",
  "User Terms": "p0943",
  "隐私政策": "p0944",
  "Privacy Policy": "p0944",
  "10 公司与背景": "p0945",
  "10 Company and Background": "p0945",
  "历史战绩": "p0946",
  "Historical Track Record": "p0946",
  "机构合作": "p0947",
  "Institutional Partnerships": "p0947",
  "机构背景": "p0948",
  "Institutional Background": "p0948",
  "合作模式": "p0949",
  "Partnership Models": "p0949",
  "11 帮助中心": "p0950",
  "11 Help Center": "p0950",
  "常见操作": "p0951",
  "Common Operations": "p0951",
  "客服": "p0952",
  "Customer Support": "p0952",
  "工单 / 支持": "p0953",
  "Tickets / Support": "p0953",
  "白皮书 Whitepaper｜筹备中": "p0954",
  "Whitepaper | In Preparation": "p0954",
  "尚未发布正式白皮书或 PDF；本 Demo 不提供虚构下载文件。": "p0955",
  "No official whitepaper or PDF has been published; this Demo does not provide fictitious download files.": "p0955",
  "主业务": "p0956",
  "Core Business": "p0956",
  "GPU算力租赁": "p0957",
  "GPU Compute Leasing": "p0957",
  "Pre-IPO SPV代币化及资产监测": "p0958",
  "Pre-IPO SPV Tokenization and Asset Monitoring": "p0958",
  "客户": "p0959",
  "Clients": "p0959",
  "AI算力客户": "p0960",
  "AI Compute Clients": "p0960",
  "拟定：SPV管理人、Pre-IPO项目管理人": "p0961",
  "Proposed: SPV administrators and Pre-IPO project administrators": "p0961",
  "核心风险": "p0962",
  "Core Risks": "p0962",
  "算力任务是否真实执行": "p0963",
  "Whether compute tasks are actually executed": "p0963",
  "资产证明是否篡改、撤销、过期或离线": "p0964",
  "Whether asset proofs have been tampered with, revoked, expired, or are offline": "p0964",
  "Checker角色": "p0965",
  "Checker Role": "p0965",
  "校验GPU任务结果": "p0966",
  "Verify GPU task results": "p0966",
  "校验资产证明完整性、可用性及时效性": "p0967",
  "Verify the integrity, availability, and timeliness of asset proofs": "p0967",
  "校验对象": "p0968",
  "Objects of Verification": "p0968",
  "GPU任务结果": "p0969",
  "GPU Task Results": "p0969",
  "NAV、持股证明、资产公示文件和快照": "p0970",
  "NAV, shareholding proofs, asset disclosure documents, and snapshots": "p0970",
  "数据来源": "p0971",
  "Data Source": "p0971",
  "GPU任务系统": "p0972",
  "GPU Task System": "p0972",
  "SPV管理人或托管系统授权发布的数据": "p0973",
  "Data authorized and published by the SPV administrator or the custody system": "p0973",
  "用户参与": "p0974",
  "User Participation": "p0974",
  "Checker NFT、自运行或托管": "p0975",
  "Checker NFT, self-run or custodial": "p0975",
  "99N NFT、自运行或托管": "p0976",
  "99N NFT, self-run or custodial": "p0976",
  "服务收入": "p0977",
  "Service Revenue": "p0977",
  "算力服务相关收费机制": "p0978",
  "Fee mechanism related to compute services": "p0978",
  "拟定的RWA持续监测服务费": "p0979",
  "Proposed ongoing RWA monitoring service fee": "p0979",
  "奖励依据": "p0980",
  "Reward Basis": "p0980",
  "依照协议的有效服务贡献": "p0981",
  "Effective service contribution under the agreement": "p0981",
  "拟定的有效监测任务及服务贡献": "p0982",
  "Proposed valid monitoring tasks and service contribution": "p0982",
  "RWA Checker商业模式：对标Aethir Checker": "p0983",
  "RWA Checker Business Model: Benchmarked Against Aethir Checker": "p0983",
  "机制研究参考，不将未经核验的分润比例写成事实。Aethir官方资料：": "p0984",
  "For mechanism research reference only. Unverified profit-sharing ratios are not stated as fact. Official Aethir materials:": "p0984",
  "Checker 常见问题 ↗": "p0985",
  "Checker FAQ ↗": "p0985",
  "维度": "p0986",
  "Aethir对标机制": "p0987",
  "Aethir Benchmark Mechanism": "p0987",
  "99 Labs RWA Checker": "p0988",
  "对SPV": "p0989",
  "For the SPV": "p0989",
  "持续在线监测、完整性检查、NAV时效、合法版本更新、异常告警与审计留痕。": "p0990",
  "Continuous online monitoring, integrity checks, NAV timeliness, lawful version updates, anomaly alerts, and audit trails.": "p0990",
  "对投资人/交易所": "p0991",
  "For Investors / Exchanges": "p0991",
  "展示证明状态与监测结果，提高信息可用性和透明度。": "p0992",
  "Display proof status and monitoring results to improve information availability and transparency.": "p0992",
  "能力边界": "p0993",
  "Capability Boundaries": "p0993",
  "哈希一致只能证明文件与登记版本一致，不能独立证明股权真实、估值正确或法律权属有效。": "p0994",
  "A matching hash only proves that a file is identical to the registered version. It cannot independently prove that the equity is genuine, the valuation is correct, or legal title is valid.": "p0994",
  "历史退出战绩与官方审计日志": "p0995",
  "Historical Exit Track Record and Official Audit Log": "p0995",
  "歷史退出戰績與官方審計日誌": "p0995",
  "代码 / Ticker": "p0996",
  "Ticker / Code": "p0996",
  "项目名称": "p0997",
  "Project Name": "p0997",
  "行业板块": "p0998",
  "Industry Sector": "p0998",
  "倍数": "p0999",
  "Multiplier": "p0999",
  "Our Heritage · 品牌传承与千亿股本基因": "p1001",
  "Our Heritage · Brand Legacy and Hundred-Billion Equity-Capital DNA": "p1001",
  "Our Heritage · 品牌傳承與千億股本基因": "p1001",
  "2007 - 2015 / 早期私募股权发展阶段": "p1002",
  "2007 - 2015 / Early Private Equity Development Phase": "p1002",
  "在中国另类投资市场的成形阶段，积累了私募股权筛选、尽职调查与退出执行方面的专业经验。": "p1003",
  "Built expertise in private equity screening, due diligence and exit execution during the formative years of China's alternative investment market.": "p1003",
  "2015 - 2025 / 全球资本市场拓展": "p1004",
  "2015 - 2025 / Global Capital Markets Expansion": "p1004",
  "与传统金融机构合作，建立机构级多链托管与结算基础设施。": "p1005",
  "Established institutional multi-chain custody and settlement infrastructure in partnership with traditional financial institutions.": "p1005",
  "2026 至今 / 99 Labs Pre-IPO RWA Portal": "p1006",
  "2026 to Present / 99 Labs Pre-IPO RWA Portal": "p1006",
  "融合 20 年传统股权投资经验与 Web3 数字化创新，面向全球顶级交易平台与券商，正式推出 1:1 股权映射代币化基础设施。": "p1007",
  "Combining 20 years of traditional equity investment experience with Web3 digital innovation, and officially launching 1:1 equity-mapping tokenization infrastructure for leading global trading venues and broker-dealers.": "p1007",
  "融合 20 年傳統股權投資經驗與 Web3 數字化创新，面向全球頂級交易平台與券商，正式推出 1:1 股權映射代幣化基礎设施。": "p1007",
  "监管凭证矩阵": "p1008",
  "REGULATORY CREDENTIALS MATRIX": "p1008",
  "99 Labs 机构级展业合规核验凭证": "p1009",
  "99 Labs Institutional-Grade Compliance Verification Credentials for Business Conduct": "p1009",
  "RWA 代币化框架": "p1010",
  "RWA Tokenization Framework": "p1010",
  "框架定位": "p1011",
  "Framework Orientation": "p1011",
  "拟参照美国投资顾问法案（Investment Advisers Act）核心指导路径设计联邦信息披露文件，旨在推动底层SPV及资产信托单元的数据透明化与穿透式合规核查。": "p1012",
  "Federal disclosure documents are proposed to be designed by reference to the core guidance of the U.S. Investment Advisers Act, in order to promote data transparency and look-through compliance review of the underlying SPV and asset trust units.": "p1012",
  "FINRA 经纪交易商路径": "p1013",
  "FINRA Broker-Dealer Pathway": "p1013",
  "执行路径": "p1014",
  "Execution Route": "p1014",
  "拟通过引入符合 FINRA 执业条例的独立第三方持牌券商（Broker-Dealer）提供大宗交割支持，所有关键清算管线对接反洗钱（AML）监控与长线可追溯审查。": "p1015",
  "It is proposed to introduce an independent third-party licensed broker-dealer that meets FINRA practice rules to support block settlement. All critical clearing pipelines would be connected to anti-money laundering (AML) monitoring and long-term traceable review.": "p1015",
  "SIPC 资产保障": "p1016",
  "SIPC Asset Safeguard": "p1016",
  "托管模式": "p1017",
  "Custody Model": "p1017",
  "底层证券结算专户拟参照 SIPC 会员级别账户 standard 隔离保护。构建完全独立的单一资产特殊目的实体（Segregated SPV），确立核心股权权益资产在物理层面与母体严格分离。": "p1018",
  "Underlying securities settlement accounts are proposed to reference SIPC member-level standards for account segregation. A fully independent single-asset special purpose vehicle (Segregated SPV) is used so that core equity interests are strictly separated from the parent entity.": "p1018",
  "区域监管对接": "p1019",
  "Regional Regulatory Alignment": "p1019",
  "区域协同": "p1020",
  "Regional Synergy": "p1020",
  "面向未来在适用的区域监管框架下与专业受托人及托管人协作，以支持机构级结算。": "p1021",
  "Designed for future collaboration with professional trustees and custodians under applicable regional regulatory frameworks to support institutional-grade settlement.": "p1021",
  "查看合规文件 →": "p1022",
  "View Compliance Documents →": "p1022",
  "How It Works · 商业与交易合规闭环": "p1023",
  "How It Works · Commercial and Trading Compliance Closed Loop": "p1023",
  "从真实资产确权到链上交易，再到 IPO 退出，我们为合作伙伴提供一套完整、可落地的 Pre-IPO RWA 资产供给与交易闭环方案。": "p1024",
  "From real-asset entitlement confirmation to on-chain trading and through to IPO exit, we provide partners with a complete, implementable closed loop for Pre-IPO RWA asset supply and trading.": "p1024",
  "SPV 持股": "p1025",
  "SPV Shareholding": "p1025",
  "核心差异：": "p1026",
  "Core Differences:": "p1026",
  "核心差異：": "p1026",
  "目标采用真实SPV持股 + 用户意见书权益穿透结构，而非单纯 synthetic mirror note。": "p1027",
  "The target structure uses real SPV shareholding plus a pass-through of rights under the User Opinion Letter, rather than a purely synthetic mirror note.": "p1027",
  "目標採用真實SPV持股 + 用户意见书权益穿透结构，而非單純 synthetic mirror note。": "p1027",
  "查看《用户意见书》示例模板 →": "p1028",
  "View the sample User Opinion Letter template →": "p1028",
  "对合作伙伴：提供真实资产确权与破产隔离保护": "p1029",
  "For partners: real-asset title confirmation and bankruptcy-remote protection": "p1029",
  "Token 发行": "p1030",
  "Token Issuance": "p1030",
  "智能合约将股权权益进行 1:1 链上代币化映射，资产发行全面关联真实 SPV 持仓，且全面接受第三方合规审计。": "p1031",
  "Smart contracts map equity interests 1:1 into on-chain tokens. Issuance is fully linked to real SPV holdings and is open to third-party compliance audit.": "p1031",
  "链上映射凭证对应底层SPV权益，强调资产来源、结构、user意见书持仓路径可追溯。": "p1032",
  "On-chain mapping certificates correspond to the underlying SPV interest, with a traceable asset source, structure, and User Opinion Letter holding path.": "p1032",
  "鏈上映射憑證對應底層SPV權益，強調資產來源、结构、user意见书持仓路径可追溯。": "p1032",
  "对合作伙伴：合规结构 + 可审计的链上凭证": "p1033",
  "For partners: a compliant structure plus auditable on-chain certificates": "p1033",
  "7×24 交易": "p1034",
  "24/7 Trading": "p1034",
  "提供核心 API 或 white-label 交付，依托用户意见书确认结算账册，使用户在主流合作交易所内直接开展高频交易。": "p1035",
  "Core API or white-label delivery. Settlement ledgers are confirmed against the User Opinion Letter, so users can trade at high frequency directly on major partner exchanges.": "p1035",
  "提供核心 API 或 white-label 交付，依托用户意见书确认结算账册，使用戶在主流合作交易所內直接開展高頻交易。": "p1035",
  "实时交易环境": "p1036",
  "LIVE TRADING ENVIRONMENT": "p1036",
  "结算账册": "p1037",
  "Settlement Ledger": "p1037",
  "✓ 已关联用户意见书": "p1038",
  "✓ User Opinion Linked": "p1038",
  "Trading Hours": "p1039",
  "结算": "p1040",
  "Settlement": "p1040",
  "T+0 即时": "p1041",
  "T+0 Instant": "p1041",
  "KYC / AML 状态": "p1042",
  "KYC / AML Status": "p1042",
  "已核验且实时": "p1043",
  "Verified & Real-time": "p1043",
  "对合作伙伴：快速接入 + 24/7 交易场景支持": "p1044",
  "For partners: fast integration plus support for 24/7 trading scenarios": "p1044",
  "IPO 退出": "p1045",
  "IPO Exit": "p1045",
  "对合作伙伴：完整闭环 + 自动结算机制": "p1046",
  "For partners: a full closed loop plus automated settlement": "p1046",
  "● 破产远离法律隔离模式": "p1047",
  "● Bankruptcy Remote Legal Insulation Mode": "p1047",
  "每一个代币化产品底层均对应设立相互独立的单一资产特殊目的实体（Single-Asset Segregated Portfolio Structure），确保持仓股票在法律和物理层面上与咨询公司母体彻底隔离破产风险。": "p1048",
  "Each tokenized product is paired with its own single-asset special purpose vehicle (Single-Asset Segregated Portfolio Structure), so the shares held are fully insulated, legally and physically, from bankruptcy risk at the advisory firm's parent.": "p1048",
  "✓ 设计上全面对齐全球适用的 SEC 证券代币化标准。": "p1049",
  "✓ Designed to fully align with global SEC applicable securities tokenized standards.": "p1049",
  "✓ 一级托管对齐模型，无缝映射直接资金划转结算账册。": "p1050",
  "✓ Tier-1 escrow alignment models mapping direct financial transfer settlement ledgers seamlessly.": "p1050",
  "运行任何模拟之前，请通读本监管认证通知。": "p1051",
  "PLEASE READ THIS REGULATORY ACCREDITATION NOTICE THOROUGHLY BEFORE RUNNING ANY SIMULATION.": "p1051",
  "代币化私募市场资产具有极高波动性与市场流动性风险。过往母体实体的退出速度并不会呈现相同的轨迹曲线。": "p1052",
  "Tokenized private market assets entail extreme volatility and market liquidity risks. Prior parent entities exit velocity does not manifest identical trajectory curves.": "p1052",
  "99 Labs 平台概览": "p1053",
  "99 Labs Platform Overview": "p1053",
  "连接 Pre-IPO / RWA 资产与 Web3 原生业务的 Demo 门户；证券资产、NFT 身份、生态奖励与治理权益保持清晰边界。": "p1054",
  "A Demo portal connecting Pre-IPO / RWA assets with Web3-native business. Securities assets, NFT identity, ecosystem rewards, and governance rights stay clearly separated.": "p1054",
  "Markets：港美股代币、IPO 与 Pre-IPO 入口": "p1055",
  "Markets: HK & US equity tokens, plus IPO and Pre-IPO entry": "p1055",
  "Trade & Earn：Swap、DeFi 与唯一 Launchpad 入口": "p1056",
  "Trade & Earn: Swap, DeFi, and the only Launchpad entry": "p1056",
  "99N / 99K / 99C：身份、奖励、治理三套独立角色": "p1057",
  "99N / 99K / 99C: three separate roles for identity, rewards, and governance": "p1057",
  "统一钱包账本：余额、持仓、申请、质押与治理记录按钱包隔离": "p1058",
  "Unified wallet ledger: balances, positions, applications, staking, and governance records are isolated by wallet": "p1058",
  "99N NFT 介绍": "p1059",
  "99N NFT Introduction": "p1059",
  "99N 是 RWA Checker 节点任务参与凭证，不是 99K / 99C 的余额替代品，也不是证券经营牌照。": "p1060",
  "99N is the participation credential for RWA Checker node tasks. It is not a substitute for 99K / 99C balances, and it is not a securities business license.": "p1060",
  "连接自主Checker或委托运营商": "p1061",
  "Connect a self-operated Checker or entrust an operator": "p1061",
  "记录持有、绑定、锁定和有效Mock任务": "p1062",
  "Records holdings, binding, locking, and valid Mock tasks": "p1062",
  "不自动赋予证券销售、开户、分销、配售或投顾资质": "p1063",
  "Does not automatically confer qualifications for securities sales, account opening, distribution, placement, or investment advice": "p1063",
  "99N 的作用": "p1064",
  "Role of 99N": "p1064",
  "合资格持有人可运行或委托RWA Checker，监测授权资产证明的完整性、可用性和时效性。": "p1065",
  "Eligible holders may run or delegate an RWA Checker to monitor the integrity, availability, and timeliness of authorized asset proofs.": "p1065",
  "形成任务日志与监测报告": "p1066",
  "Produces task logs and monitoring reports": "p1066",
  "有效服务贡献可关联未来99K规则": "p1067",
  "Valid service contributions may be linked to future 99K rules": "p1067",
  "当前没有真实服务收入，奖励仅为Mock": "p1068",
  "There is no real service revenue at present. Rewards are Mock only": "p1068",
  "99N 如何获得": "p1069",
  "How to Obtain 99N": "p1069",
  "Launchpad已接通99阶Mock发售；NFT Nodes另保留免费测试领取。": "p1070",
  "Launchpad is connected to the 99-tier Mock sale. NFT Nodes also keep a free test claim.": "p1070",
  "Genesis Sale：99层×999个": "p1071",
  "Genesis Sale: 99 tiers × 999 units": "p1071",
  "免费测试领取不占99阶库存": "p1072",
  "Free test claims do not use 99-tier inventory": "p1072",
  "Sepolia合约尚未部署": "p1073",
  "The Sepolia contract has not been deployed": "p1073",
  "99N 持有与转让": "p1074",
  "Holding and Transfer of 99N": "p1074",
  "可用、绑定、托管三种状态在钱包账本中分别记录。": "p1075",
  "Available, bound, and in-custody states are recorded separately on the wallet ledger.": "p1075",
  "已绑定或托管 NFT 不可重复使用": "p1076",
  "An NFT that is bound or in custody cannot be reused": "p1076",
  "正式转让功能尚未接通": "p1077",
  "The official transfer function is not yet connected": "p1077",
  "未接通前不生成转让记录": "p1078",
  "No transfer record is created before it is connected": "p1078",
  "99N 与节点的关系": "p1079",
  "How 99N Relates to Nodes": "p1079",
  "节点身份由 99N 表示；完成 Mock 校验后产生待领取 99K。": "p1080",
  "Node identity is represented by 99N. A completed Mock check creates claimable 99K.": "p1080",
  "自主节点锁定 1 个 NFT": "p1081",
  "A self-operated node locks 1 NFT": "p1081",
  "托管等级按 S / A / B / C 配置": "p1082",
  "Custody tiers are configured as S / A / B / C": "p1082",
  "任务与奖励均进入统一记录": "p1083",
  "Tasks and rewards both go into the unified record": "p1083",
  "拟定主要付费客户为SPV管理人、Pre-IPO项目管理人和资产发行服务方；交易所、投资机构、项目方及Web3平台只是潜在合作或受益主体，不默认已签约。": "p1084",
  "The intended primary paying clients are SPV managers, Pre-IPO project managers, and asset-issuance service providers. Exchanges, investment institutions, project sponsors, and Web3 platforms are potential partners or beneficiaries only, and are not treated as already contracted.": "p1084",
  "拟定链路：服务合同→平台收费→Checker执行→质量核验→按正式规则奖励": "p1085",
  "Proposed flow: service contract → platform fee → Checker execution → quality verification → rewards under official rules": "p1085",
  "服务费收入与NFT销售收入分开核算": "p1086",
  "Service-fee revenue and NFT sale proceeds are accounted for separately": "p1086",
  "页面中的项目数、服务费、奖励池和99K分配全部标记为Mock": "p1087",
  "Project counts, service fees, the reward pool, and 99K allocations on the page are all marked Mock": "p1087",
  "四类RWA Checker校验任务": "p1088",
  "Four RWA Checker Verification Tasks": "p1088",
  "任务地址由Mock调度系统下发；不扫描用户私人文件，也不探测未经授权服务器。": "p1089",
  "Task addresses are issued by the Mock scheduler. It does not scan a user's private files or probe unauthorized servers.": "p1089",
  "哈希一致性：通过 / 文件不匹配": "p1090",
  "Hash consistency: Pass / File mismatch": "p1090",
  "网络可用性：通过 / 离线": "p1091",
  "Network availability: Pass / Offline": "p1091",
  "时效性：通过 / 过期": "p1092",
  "Timeliness: Pass / Expired": "p1092",
  "签名与版本：通过 / 合法更新；旧版本留痕": "p1093",
  "Signature and version: Pass / Legitimate update; prior versions stay on record": "p1093",
  "自主节点与托管节点": "p1094",
  "Self-Operated Nodes and Custodial Nodes": "p1094",
  "自主节点锁定99N并由设备接收授权任务；托管节点由运营商代为执行并展示任务、报告和Mock奖励。": "p1095",
  "A self-operated node locks 99N and the device receives authorized tasks. A custodial node is run by an operator, which shows tasks, reports, and Mock rewards.": "p1095",
  "自主：绑定设备、查看在线状态与报告": "p1096",
  "Self-operated: bind a device and view online status and reports": "p1096",
  "托管：S/A/B/C分别锁定999/99/9/1张及365/180/90/30天": "p1097",
  "Custody: S/A/B/C lock 999/99/9/1 NFTs for 365/180/90/30 days respectively": "p1097",
  "两种模式均不接触真实SPV材料": "p1098",
  "Neither mode accesses real SPV materials": "p1098",
  "机构/营业部Checker运营许可规模": "p1099",
  "Institution / Branch Checker Permitted Operating Scale": "p1099",
  "讨论版技术服务合作规模：标准Checker 9张、旗舰节点99张、城市机房999张及以上。": "p1100",
  "Discussion draft of the technical-service cooperation scale: Standard Checker 9 units, Flagship Node 99 units, and City Data Center 999 units or more.": "p1100",
  "参考最低金额$4,500 / $45,000 / $450,000，仅为讨论参数": "p1101",
  "Indicative minimum amounts of $4,500 / $45,000 / $450,000 are discussion parameters only": "p1101",
  "不覆盖99层动态成交价，也不是S/A/B/C托管档位": "p1102",
  "Does not cover the dynamic execution price across the 99 tiers, and is not an S/A/B/C custody tier": "p1102",
  "技术参与凭证不等于证券经营、分销、配售或投顾许可": "p1103",
  "A technical participation credential is not a permission to operate a securities business, distribute, place, or give investment advice": "p1103",
  "服务费分配及风险边界": "p1104",
  "Service-Fee Allocation and Risk Boundaries": "p1104",
  "未来奖励应由真实监测业务收入、有效任务贡献和正式分配规则支撑，不能由后续NFT购买者付款直接支付。": "p1105",
  "Future rewards must be supported by real monitoring revenue, valid task contribution, and official allocation rules. They cannot be paid directly by later NFT purchasers.": "p1105",
  "当前无真实监测收入，所有服务费和奖励均为Mock": "p1106",
  "There is no real monitoring revenue at present. All service fees and rewards are Mock": "p1106",
  "哈希一致不能证明底层股权真实存在、估值正确或法律权属有效": "p1107",
  "A matching hash does not prove that the underlying equity exists, is correctly valued, or has valid legal title": "p1107",
  "资产真实性仍需托管方、登记方、审计方等可信来源": "p1108",
  "Asset authenticity still depends on trusted sources such as the custodian, the registrar, and the auditor": "p1108",
  "节点体系介绍": "p1109",
  "Node System Introduction": "p1109",
  "RWA Checker演示99N绑定、自主/托管任务、日志报告与99K Mock奖励闭环。": "p1110",
  "The RWA Checker Demo covers the closed loop of 99N binding, self-operated and custodial tasks, logs and reports, and 99K Mock rewards.": "p1110",
  "自主运行": "p1111",
  "Self-Operated": "p1111",
  "授权任务与报告": "p1112",
  "Authorized Tasks and Reports": "p1112",
  "执行哈希一致性、网络可用性、时效性、签名与版本四类Mock校验。": "p1113",
  "Runs four Mock checks: hash consistency, network availability, timeliness, and signature and version.": "p1113",
  "不扫描私人文件或未授权服务器": "p1114",
  "Does not scan private files or unauthorized servers": "p1114",
  "每次任务保留统一记录和监测报告": "p1115",
  "Each task keeps a unified record and a monitoring report": "p1115",
  "不替代法律尽调、审计或资产真实性证明": "p1116",
  "Does not replace legal due diligence, an audit, or proof of asset authenticity": "p1116",
  "S / A / B / C 四级参数保留可配置能力。": "p1117",
  "Parameters for the four S / A / B / C tiers remain configurable.": "p1117",
  "NFT 数量与托管天数是 Demo 参数": "p1118",
  "NFT quantity and custody days are Demo parameters": "p1118",
  "奖励参数不是 APY": "p1119",
  "Reward parameters are not an APY": "p1119",
  "正式等级权益待确认": "p1120",
  "Official tier entitlements are pending confirmation": "p1120",
  "身份凭证、任务资格与 99K 奖励是当前实现范围。": "p1121",
  "Identity credentials, task eligibility, and 99K rewards are the current scope.": "p1121",
  "不自动获得 IPO / Pre-IPO 资格": "p1122",
  "Does not automatically grant IPO / Pre-IPO eligibility": "p1122",
  "不承诺收益": "p1123",
  "No return is promised": "p1123",
  "扩展权益待治理确认": "p1124",
  "Extended entitlements are pending governance confirmation": "p1124",
  "99N Genesis Sale 已在 Trade & Earn → Launchpad 接通 Mock 库存、跨阶计价与统一记录。": "p1125",
  "The 99N Genesis Sale is connected at Trade & Earn → Launchpad, with Mock inventory, cross-tier pricing, and unified records.": "p1125",
  "99阶，每阶999个": "p1126",
  "99 tiers, 999 units per tier": "p1126",
  "Mock 成交同步NFT持仓和My Account": "p1127",
  "A Mock fill syncs NFT positions and My Account": "p1127",
  "Sepolia合约源码已准备但尚未部署": "p1128",
  "Sepolia contract source is prepared but not yet deployed": "p1128",
  "NFT 锁定与托管": "p1129",
  "NFT Lock and Custody": "p1129",
  "NFT 进入节点或托管后转为锁定状态，到期后方可解锁。": "p1130",
  "Once an NFT enters a node or custody, it is locked and can be unlocked only at maturity.": "p1130",
  "避免同一 NFT 重复使用": "p1131",
  "Prevents the same NFT from being reused": "p1131",
  "Demo 支持模拟到期": "p1132",
  "The Demo supports simulated maturity": "p1132",
  "正式时间与退出规则待确认": "p1133",
  "Official timing and exit rules are pending confirmation": "p1133",
  "节点任务奖励币统一为99K；当前只模拟有效任务贡献，不代表真实收入或收益。": "p1134",
  "Node-task rewards are denominated only in 99K. Only valid task contributions are simulated. This is not real revenue or a return.": "p1134",
  "待领取与累计领取分开记录": "p1135",
  "Claimable amounts and cumulative amounts claimed are recorded separately": "p1135",
  "领取后更新99K余额和统一历史": "p1136",
  "After a claim, the 99K balance and the unified history are updated": "p1136",
  "生产奖励须由真实服务收入和正式规则支撑": "p1137",
  "Production rewards must be supported by real service revenue and official rules": "p1137",
  "99K 生态奖励币": "p1138",
  "99K Ecosystem Reward Token": "p1138",
  "99K 用于节点奖励、IDO Demo 资格与生态激励。": "p1139",
  "99K is used for node rewards, IDO Demo eligibility, and ecosystem incentives.": "p1139",
  "不等同于 99N NFT": "p1140",
  "Not the same as a 99N NFT": "p1140",
  "不承担 99C 的主要治理角色": "p1141",
  "Does not carry the primary governance role of 99C": "p1141",
  "发行与流通参数Pending": "p1142",
  "Issuance and circulation parameters Pending": "p1142",
  "99K 如何产生": "p1143",
  "How 99K Is Created": "p1143",
  "当前只由已完成的节点 Mock 校验任务生成待领取奖励。": "p1144",
  "Claimable rewards are currently created only by completed node Mock checks.": "p1144",
  "任务完成后进入待领取": "p1145",
  "Becomes claimable when the task is completed": "p1145",
  "领取后进入钱包余额": "p1146",
  "Enters the wallet balance after it is claimed": "p1146",
  "不自动计息": "p1147",
  "Does not accrue interest automatically": "p1147",
  "99K 与 99N 的关系": "p1148",
  "Relationship Between 99K and 99N": "p1148",
  "99N 提供节点身份，节点任务产生 99K；二者资产类型不同。": "p1149",
  "99N provides node identity, and node tasks create 99K. They are different asset types.": "p1149",
  "锁定 NFT 不等于质押 99K": "p1150",
  "Locking an NFT is not staking 99K": "p1150",
  "奖励参数可配置": "p1151",
  "Reward parameters are configurable": "p1151",
  "记录在同一钱包账本": "p1152",
  "Recorded on the same wallet ledger": "p1152",
  "99K 用途": "p1153",
  "Uses of 99K": "p1153",
  "当前用于节点奖励和 20% 治理权重池；IDO 资格关联保留，但门槛未确认。": "p1154",
  "Currently used for node rewards and the 20% governance-weight pool. The link to IDO eligibility is kept, but the threshold is not confirmed.": "p1154",
  "Launchpad 门槛待后台配置": "p1155",
  "Launchpad threshold pending back-office configuration": "p1155",
  "可参与 99K 单币 Demo 质押": "p1156",
  "May be used in single-asset 99K Demo staking": "p1156",
  "正式用途待业务确认": "p1157",
  "Official uses are pending business confirmation": "p1157",
  "99K 领取": "p1158",
  "Claim 99K": "p1158",
  "在 NFT Nodes的 99K 奖励页领取，领取结果写入统一历史。": "p1159",
  "Claim on the 99K rewards page in NFT Nodes. The result is written to the unified history.": "p1159",
  "无待领取奖励时不会生成记录": "p1160",
  "No record is created when there is nothing to claim": "p1160",
  "按钱包隔离": "p1161",
  "Isolated by wallet": "p1161",
  "刷新后由本地账本保留": "p1162",
  "Kept on the local ledger after refresh": "p1162",
  "99K 流通规则": "p1163",
  "99K Circulation Rules": "p1163",
  "正式发行、转让与交易规则尚未公布。": "p1164",
  "Official issuance, transfer, and trading rules have not been published.": "p1164",
  "Demo 内部余额不可视为真实代币": "p1165",
  "Balances inside the Demo are not real tokens": "p1165",
  "没有合约地址": "p1166",
  "No contract address": "p1166",
  "不显示虚构市场价格": "p1167",
  "No fictitious market price is shown": "p1167",
  "99C / 99K 双币治理": "p1168",
  "99C / 99K Dual-Token Governance": "p1168",
  "99C 承载主要治理权益，99K 提供补充治理权重；99N 不参与代币治理池。": "p1169",
  "99C carries the primary governance rights. 99K provides additional governance weight. 99N does not participate in the token governance pools.": "p1169",
  "99C 权重池 80%": "p1170",
  "99C weight pool 80%": "p1170",
  "99K 权重池 20%": "p1171",
  "99K weight pool 20%": "p1171",
  "权重按各池合资格份额计算": "p1172",
  "Weight is calculated from eligible units in each pool": "p1172",
  "治理资产如何获得": "p1173",
  "How Governance Assets Are Obtained": "p1173",
  "当前仅提供 Demo 初始余额；真实发行与获取规则Pending。": "p1174",
  "Only a Demo opening balance is provided. Real issuance and acquisition rules are Pending.": "p1174",
  "99C 与 99K 分开记账": "p1175",
  "99C and 99K are booked separately": "p1175",
  "质押不改变总治理暴露": "p1176",
  "Staking does not change total governance exposure": "p1176",
  "无真实购买入口": "p1177",
  "No real purchase entry": "p1177",
  "支持、反对、弃权三种选择，投票写入统一记录并动态更新比例。": "p1178",
  "Three choices: For, Against, and Abstain. Votes are written to the unified record and the ratios update dynamically.": "p1178",
  "每钱包每提案一次": "p1179",
  "Once per wallet per proposal": "p1179",
  "显示截止时间": "p1180",
  "Deadline is shown": "p1180",
  "保留历史记录": "p1181",
  "History is kept": "p1181",
  "当前展示 IDO、IPO 与 Pre-IPO 三类可配置资格。": "p1182",
  "Three configurable eligibility types are currently shown: IDO, IPO, and Pre-IPO.": "p1182",
  "99K 关联 IDO": "p1183",
  "99K is linked to IDO": "p1183",
  "99C 关联 IPO / Pre-IPO": "p1184",
  "99C is linked to IPO / Pre-IPO": "p1184",
  "正式门槛待确认": "p1185",
  "Official thresholds are pending confirmation": "p1185",
  "按当前钱包生成 Demo 治理权重与投票历史视图。": "p1186",
  "Builds a Demo view of governance weight and voting history for the current wallet.": "p1186",
  "不是链上证书": "p1187",
  "Not an on-chain certificate": "p1187",
  "不跨钱包混用": "p1188",
  "Not shared across wallets": "p1188",
  "有效范围仅限本 Demo": "p1189",
  "Valid only within this Demo": "p1189",
  "资格门槛集中配置，具体等级规则尚未确认。": "p1190",
  "Eligibility thresholds are configured in one place. Specific tier rules are not yet confirmed.": "p1190",
  "不根据推测自动分级": "p1191",
  "Tiers are not assigned automatically by inference": "p1191",
  "变更后可统一生效": "p1192",
  "After a change, it can take effect uniformly": "p1192",
  "不会改写历史订单": "p1193",
  "Historical orders are not rewritten": "p1193",
  "投票与待确认权益": "p1194",
  "Voting and Entitlements Pending Confirmation": "p1194",
  "投票已实现；返佣等商业权益尚未实现。": "p1195",
  "Voting is implemented. Commercial entitlements such as rebates are not yet implemented.": "p1195",
  "已实现：支持 / 反对 / 弃权": "p1196",
  "Implemented: For / Against / Abstain": "p1196",
  "未实现：返佣、真实提案执行": "p1197",
  "Not implemented: rebates and real proposal execution": "p1197",
  "不生成未实现功能记录": "p1198",
  "No record is created for a feature that is not implemented": "p1198",
  "IDO / Launchpad 介绍": "p1199",
  "IDO / Launchpad Introduction": "p1199",
  "唯一入口位于 Trade & Earn → Launchpad，Governance 不再重复展示。": "p1200",
  "The only entry is Trade & Earn → Launchpad. Governance does not show it again.": "p1200",
  "参考 DAO Maker 官方 Launchpad": "p1201",
  "Takes the official DAO Maker Launchpad as a reference": "p1201",
  "无合法结构化 API 时保持空状态": "p1202",
  "Stays empty when no legitimate structured API is available": "p1202",
  "Mock 意向不扣款": "p1203",
  "A Mock indication of interest does not debit funds": "p1203",
  "连接钱包、完成 Mock 准入、检查 99K Demo 资格、查看来源并提交意向。": "p1204",
  "Connect a wallet, complete Mock admission, check 99K Demo eligibility, review the source, and submit an indication of interest.": "p1204",
  "提交前复核资格": "p1205",
  "Eligibility is checked again before submission": "p1205",
  "发行价格与 Vesting 未核实时显示Pending": "p1206",
  "Issuance price and Vesting are shown as Pending until verified": "p1206",
  "意向进入统一记录": "p1207",
  "The indication of interest enters the unified record": "p1207",
  "IDO 参与资格": "p1208",
  "IDO Participation Eligibility": "p1208",
  "99K 资格关联已保留，但数量门槛尚未确认，当前不自行设定。": "p1209",
  "The link to 99K eligibility is kept, but the quantity threshold is not confirmed and is not set here.": "p1209",
  "参数可由后台配置": "p1210",
  "Parameters can be configured in the back office": "p1210",
  "未配置前不生成参与记录": "p1211",
  "No participation record is created before configuration": "p1211",
  "IDO 白名单": "p1212",
  "IDO Whitelist": "p1212",
  "当前由 Mock 准入与 99K 资格共同展示，不代表真实白名单。": "p1213",
  "Currently shown from Mock admission together with 99K eligibility. It is not a real whitelist.": "p1213",
  "不签发链上凭证": "p1214",
  "No on-chain credential is issued": "p1214",
  "不保证配售": "p1215",
  "No allocation is guaranteed": "p1215",
  "正式白名单流程待接入": "p1216",
  "The official whitelist process is pending integration": "p1216",
  "尚未接通；未获官方项目资料时不展示虚构释放计划。": "p1217",
  "Not yet connected. No fictitious release schedule is shown without official project materials.": "p1217",
  "参数Pending": "p1218",
  "Parameters Pending": "p1218",
  "不生成释放记录": "p1219",
  "No release record is created": "p1219",
  "未来使用统一记录接口": "p1220",
  "The unified record interface will be used later": "p1220",
  "尚未接通，当前保持空状态。": "p1221",
  "Not yet connected. It currently stays empty.": "p1221",
  "不显示可领取额度": "p1222",
  "Claimable amount is not shown": "p1222",
  "不生成 Claim 记录": "p1223",
  "No Claim record is created": "p1223",
  "待业务动作实现后接入": "p1224",
  "It will be connected after the business action is implemented": "p1224",
  "原有文档入口已保留 · 详细正文待确认": "p1225",
  "The existing document entry is kept · the full text is pending confirmation": "p1225",
  "本阶段只做页面框架，文档正文将在后续阶段补充。": "p1226",
  "This phase is the page framework only. Document text will be added in a later phase.": "p1226",
  "DOCS & COMPLIANCE": "p1227",
  "06 文档与合规": "p1228",
  "06 Docs & Compliance": "p1228",
  "白皮书": "p1229",
  "Whitepaper": "p1229",
  "白皮书 Whitepaper": "p1229",
  "筹备中 · 暂无 PDF": "p1230",
  "In preparation · no PDF yet": "p1230",
  "机构总览": "p1231",
  "Institutional Overview": "p1231",
  "交易所合作": "p1232",
  "Exchange Partnerships": "p1232",
  "资产发行方": "p1233",
  "Asset Issuers": "p1233",
  "IDO 项目合作": "p1234",
  "IDO Project Partnerships": "p1234",
  "机构Checker合作": "p1235",
  "Institutional Checker Partnerships": "p1235",
  "API / 白标 / SaaS": "p1236",
  "API / White Label / SaaS": "p1236",
  "联系 / 申请": "p1237",
  "Contact / Apply": "p1237",
  "机构 · B 端合作": "p1238",
  "INSTITUTIONAL · B-Side Partnerships": "p1238",
  "INSTITUTIONAL · B 端合作": "p1238",
  "07 机构与合作": "p1239",
  "07 Institutions & Partnerships": "p1239",
  "机构/营业部 Checker 运营许可规模（讨论版）": "p1240",
  "Institution / Branch Checker Permitted Operating Scale (Discussion Draft)": "p1240",
  "独立于99层销售阶梯及S/A/B/C托管档位。参考金额不覆盖动态成交价，不开放真实付款。": "p1241",
  "Separate from the 99-tier sale ladder and the S/A/B/C custody tiers. Indicative amounts do not cover the dynamic execution price, and real payment is not open.": "p1241",
  "标准Checker": "p1242",
  "Standard Checker": "p1242",
  "9张99N": "p1243",
  "9 99N": "p1243",
  "自运行或托管、基础任务面板": "p1244",
  "Self-operated or custodial, with a basic task panel": "p1244",
  "旗舰节点": "p1245",
  "Flagship Node": "p1245",
  "99张99N": "p1246",
  "99 99N": "p1246",
  "批量管理、托管协商、企业节点技术支持": "p1247",
  "Batch management, custody negotiation, and technical support for enterprise nodes": "p1247",
  "城市机房": "p1248",
  "City Data Center": "p1248",
  "999张99N及以上": "p1249",
  "999 99N or more": "p1249",
  "多实例监测、机构任务申请、运维支持": "p1250",
  "Multi-instance monitoring, institutional task requests, and operations support": "p1250",
  "讨论版商业参数": "p1251",
  "Commercial Parameters (Discussion Draft)": "p1251",
  "参考最低金额": "p1252",
  "Indicative Minimum Amount": "p1252",
  "提交合作意向": "p1253",
  "Submit Partnership Interest": "p1253",
  "权限限制：": "p1254",
  "Permission limits:": "p1254",
  "99N只代表技术服务或节点参与资格，不自动赋予证券销售资格、券商开户权限、Pre-IPO分销许可、未上市股权配售资格、投资顾问或其他受监管业务资质。真实证券代理合作须由具备相应资格的主体另行审核授权。": "p1255",
  "99N represents only eligibility for technical services or node participation. It does not automatically confer a securities-selling qualification, broker account-opening authority, a Pre-IPO distribution permission, eligibility to place unlisted equity, an investment-adviser qualification, or any other regulated-business qualification. Any real securities-agency arrangement must be separately reviewed and authorized by a party that holds the relevant qualification.": "p1255",
  "战略定位": "p1256",
  "STRATEGIC POSITIONING": "p1256",
  "交易所合作模型对比": "p1257",
  "Exchange Partnership Model Comparison": "p1257",
  "交易所模式": "p1258",
  "Exchange Model": "p1258",
  "合规发行模式": "p1259",
  "Compliant Issuance Model": "p1259",
  "99 Labs 模式": "p1260",
  "99 Labs Model": "p1260",
  "核心能力": "p1261",
  "Core Capability": "p1261",
  "流量与交易": "p1262",
  "Traffic and Trading": "p1262",
  "合规与发行": "p1263",
  "Compliance and Issuance": "p1263",
  "资产与结构": "p1264",
  "Assets and Structure": "p1264",
  "核心价值": "p1265",
  "Core Value": "p1265",
  "用户增长": "p1266",
  "User Growth": "p1266",
  "合规准入": "p1267",
  "Compliance Admission": "p1267",
  "优质资产供给": "p1268",
  "Supply of Quality Assets": "p1268",
  "盈利来源": "p1269",
  "Revenue Source": "p1269",
  "交易手续费": "p1270",
  "Trading Fees": "p1270",
  "发行服务费": "p1271",
  "Issuance Service Fees": "p1271",
  "资产合作 + 交易分成": "p1272",
  "Asset partnership + trading revenue share": "p1272",
  "典型特征": "p1273",
  "Typical Characteristics": "p1273",
  "强叙事、强交易感": "p1274",
  "Strong narrative, strong trading experience": "p1274",
  "强合规、强披露": "p1275",
  "Strong compliance, strong disclosure": "p1275",
  "真实 SPV + 灵活结构": "p1276",
  "Real SPV + flexible structure": "p1276",
  "99 Labs 定位：": "p1277",
  "99 Labs positioning:": "p1277",
  "我们不是项目方，也不是单纯的合规平台，而是": "p1278",
  "We are not the project issuer, nor merely a compliance platform. We are": "p1278",
  "资产供给方 + SPV结构方 + 交易所接口方": "p1279",
  "Asset supplier + SPV structuring party + exchange interface provider": "p1279",
  "说服层 · 战略动机": "p1280",
  "Persuasion Layer · Strategic Motivation": "p1280",
  "说服层 · Strategic Motivation": "p1280",
  "01 / 真实机构资产": "p1281",
  "01 / Real Institutional Assets": "p1281",
  "真实 Pre-IPO / RWA 优质标的一手货源锁定，彻底拒绝空气币，为合作平台拉满品牌合规资产声誉。": "p1282",
  "Primary supply of quality Pre-IPO / RWA assets is secured at source. Unbacked tokens are rejected outright, supporting partner platforms' reputation for compliant assets.": "p1282",
  "02 / 新用户与资金流入": "p1283",
  "02 / New User & Capital Inflow": "p1283",
  "引入传统圈外高净值合格合伙人与巨额新增流动性资金，助交易所反向吸引高净值新资金。": "p1284",
  "Brings in high-net-worth qualified partners from outside the traditional circle, together with substantial new liquidity, so exchanges can in turn attract new high-net-worth capital.": "p1284",
  "03 / 可持续资产管线": "p1285",
  "03 / Sustainable Asset Pipeline": "p1285",
  "持续提供优质 Pre-IPO 与 RWA 资产供给，帮助交易所建立长期、稳定且可复制的 Launchpad 资产来源。": "p1286",
  "Continues to supply quality Pre-IPO and RWA assets, helping exchanges build a long-term, stable, and repeatable Launchpad asset source.": "p1286",
  "交付层 · 集成蓝图": "p1287",
  "Delivery Layer · Integration Blueprint": "p1287",
  "交付层 · Integration Blueprint": "p1287",
  "灵活实施框架": "p1288",
  "Flexible Implementation Frameworks": "p1288",
  "A. API 集成": "p1289",
  "A. API Integration": "p1289",
  "交易所前端不跳转，直接调用我们的资产池流动性接口，用户在平台内完成下单交割。": "p1290",
  "The exchange front end does not redirect. It calls our asset-pool liquidity interface directly, and the user places and settles orders on the platform.": "p1290",
  "B. 白标": "p1291",
  "B. White Label": "p1291",
  "交易所使用自身品牌与 UI，99 Labs 在后台提供资产供给、SPV 结构与合规中台。": "p1292",
  "The exchange uses its own brand and UI. 99 Labs provides asset supply, SPV structuring, and the compliance middle office in the back end.": "p1292",
  "C. Launchpad 合作": "p1293",
  "C. Launchpad Partnership": "p1293",
  "为优质 Pre-IPO / RWA 项目提供快速进入交易所生态的合作通道。交易所提供流量与交易场景，我们提供资产与结构支持。": "p1294",
  "A channel for quality Pre-IPO / RWA projects to enter an exchange ecosystem quickly. The exchange provides traffic and the trading venue. We provide the assets and the structure.": "p1294",
  "资产发行方介绍": "p1295",
  "Introduction for Asset Issuers": "p1295",
  "资产上架流程": "p1296",
  "Asset Listing Process": "p1296",
  "资产合规审查": "p1297",
  "Asset Compliance Review": "p1297",
  "项目筛选": "p1298",
  "Project Screening": "p1298",
  "Launchpad 流程": "p1299",
  "Launchpad Process": "p1299",
  "白标方案": "p1301",
  "White-Label Solution": "p1301",
  "SaaS 服务": "p1302",
  "SaaS Service": "p1302",
  "分销合作": "p1303",
  "Distribution Partnership": "p1303",
  "机构融资": "p1304",
  "Institutional Financing": "p1304",
  "预约合作洽谈 · 预约商务演示": "p1305",
  "Request Partnership Call · Book a Business Demo": "p1305",
  "Request Partnership Call · 預約商務演示": "p1305",
  "提交您的合作意向，我们的 BD 团队将在 24 小时内与您联系。": "p1306",
  "Submit your partnership interest. Our BD team will contact you within 24 hours.": "p1306",
  "提交您的合作意向，我們的 BD 團隊將在 24 小時內與您聯繫。": "p1306",
  "商务申请已成功受理！": "p1307",
  "Your business application has been accepted!": "p1307",
  "系统已成功录入您的机构画像。专属客户代表将即刻通过 Telegram / 微信或加密邮箱与您的平台展开专项战略对接。": "p1308",
  "Your institutional profile has been recorded. A dedicated representative will promptly open a focused strategic discussion with your platform by Telegram, WeChat, or encrypted email.": "p1308",
  "🔒 所有信息均已加密并严格保密。": "p1309",
  "🔒 All information is encrypted and kept strictly confidential.": "p1309",
  "返回修改": "p1310",
  "Back to Edit": "p1310",
  "交易所 / 机构 *": "p1311",
  "Exchange / Institution *": "p1311",
  "例如：OKX Global": "p1312",
  "e.g., OKX Global": "p1312",
  "联系人 *": "p1313",
  "Contact Person *": "p1313",
  "例如：张经理": "p1314",
  "e.g., Manager Zhang": "p1314",
  "e.g., 张经理": "p1314",
  "职务 / 职位": "p1315",
  "Title / Position": "p1315",
  "BD 负责人": "p1316",
  "Head of BD": "p1316",
  "企业邮箱 *": "p1317",
  "Corporate Email *": "p1317",
  "partner@institution.com": "p1318",
  "手机 / Telegram / 微信 *": "p1319",
  "Mobile / Telegram / WeChat *": "p1319",
  "@telegram_id / WeChat_acc": "p1320",
  "公司网站": "p1321",
  "Company Website": "p1321",
  "合作方向 *": "p1322",
  "Partnership Focus *": "p1322",
  "API 深度集成": "p1323",
  "Deep API Integration": "p1323",
  "白标客制化专区": "p1324",
  "Custom White-Label Zone": "p1324",
  "简要留言": "p1325",
  "Brief Message": "p1325",
  "请简要描述您的平台用户规模、首选合作模式或需要解答的合规诉求...": "p1326",
  "Briefly describe your platform's user scale, preferred partnership model, or compliance questions...": "p1326",
  "正在处理合作线索...": "p1327",
  "Processing Lead Request...": "p1327",
  "提交合作申请": "p1328",
  "Submit Institutional Request": "p1328",
  "Submit Institutional Request // 提交合作申请": "p1328",
  "内部演示 · 授权访问": "p1330",
  "Internal Demo · Authorized Access": "p1330",
  "进入演示": "p1333",
  "Enter Demo": "p1333",
  "结束授权会话": "p1334",
  "End authorized session": "p1334",
  "正在退出…": "p1335",
  "Signing out…": "p1335",
  "模拟成交": "p1338",
  "Simulated Fill": "p1338",
  "Mock 申购已记录": "p1339",
  "Mock subscription application recorded": "p1339",
  "Mock 认购已记录": "p1340",
  "Mock subscription recorded": "p1340",
  "Mock 已成交并分配 99N": "p1341",
  "Mock filled and 99N allocated": "p1341",
  "Mock 赎回": "p1342",
  "Mock Redemption": "p1342",
  "Mock LP 已移除": "p1343",
  "Mock LP removed": "p1343",
  "Demo 测试领取 · 正式售价Pending": "p1344",
  "Demo test claim · official sale price Pending": "p1344",
  "Mock 设备绑定并启动": "p1346",
  "Mock device bound and started": "p1346",
  "Mock 托管到期解锁": "p1350",
  "Mock custody unlocked at maturity": "p1350",
  "Mock 奖励领取": "p1351",
  "Mock Reward Claim": "p1351"
};
let currentLang = "en";
const contentOverrides = { en: Object.create(null), zh: Object.create(null), version: 0 };
const contentListeners = new Set();
function subscribeContent(fn) {
  contentListeners.add(fn);
  return () => contentListeners.delete(fn);
}
function contentVersion() {
  return contentOverrides.version;
}
function applyContentOverrides(map, version) {
  const en = Object.create(null);
  const zh = Object.create(null);
  if (map && typeof map === "object") {
    for (const key of Object.keys(map)) {
      const row = map[key];
      if (!row || typeof row !== "object") continue;
      if (typeof row.en === "string") en[key] = row.en;
      if (typeof row.zh === "string") zh[key] = row.zh;
    }
  }
  contentOverrides.en = en;
  contentOverrides.zh = zh;
  if (typeof version === "number") contentOverrides.version = version;
  contentListeners.forEach(fn => fn());
}
function overrideText(lang, key) {
  const bag = lang === "zh" ? contentOverrides.zh : contentOverrides.en;
  const value = bag[key];
  return typeof value === "string" && value.length ? value : "";
}
function translate(lang, input) {
  if (typeof input !== "string") return input;
  const table = DICT[lang] || DICT.en;
  if (Object.prototype.hasOwnProperty.call(DICT.en, input)) return overrideText(lang, input) || table[input] || DICT.en[input] || input;
  const key = PHRASE_TO_KEY[input];
  if (key) return overrideText(lang, key) || table[key] || DICT.en[key] || input;
  return input;
}
function t(input) {
  return translate(currentLang, input);
}
function tKey(lang, key) {
  return DICT[lang]?.[key] ?? DICT.en[key] ?? key;
}

// portable-work/app/page.tsx
import { useState as useState8, useEffect as useEffect5 } from "react";

// portable-work/app/platform-upgrade.tsx
import { useState as useState2 } from "react";

// portable-work/app/ipo-center.tsx
import { useEffect, useMemo, useState } from "react";

// portable-work/app/ipo-data.ts
function getIPO_STATUS_LABELS() {
  return {
    filed: t("p0001"),
    expected: t("p0002"),
    offering: t("p0003"),
    upcoming: t("p0004"),
    listed: "Listed",
    withdrawn: t("p0005")
  };
}
function getIPO_EVENT_LABELS() {
  return {
    filing: t("p0006"),
    "subscription-start": t("p0007"),
    "subscription-end": t("p0008"),
    pricing: "Pricing",
    listing: "Listing",
    withdrawn: t("p0009")
  };
} // portable-work/app/ipo-center.tsx
var EMPTY_DATA = {
  projects: [],
  events: [],
  news: [],
  lastUpdated: null,
  cacheStatus: "empty",
  updateMode: "request-driven-45m",
  error: null,
  sources: []
};
function getUS_STATUS_TABS() {
  return [["filed", t("p0001")], ["expected", t("p0002")], ["upcoming", t("p0004")], ["listed", "Listed"], ["withdrawn", t("p0005")]];
}
function getHK_STATUS_TABS() {
  return [["filed", t("p0010")], ["offering", t("p0003")], ["upcoming", t("p0011")], ["listed", "Listed"]];
}
var EVENT_COLORS = {
  filing: "bg-blue-500",
  "subscription-start": "bg-emerald-500",
  "subscription-end": "bg-amber-500",
  pricing: "bg-purple-500",
  listing: "bg-fuchsia-500",
  withdrawn: "bg-rose-500"
};
function SourceStatus({
  data,
  loading,
  onRefresh
}) {
  const {
    t
  } = useLang();
  const updated = data.lastUpdated ? new Date(data.lastUpdated).toLocaleString("en-US", {
    timeZone: "Asia/Shanghai",
    hour12: false
  }) : t("p0012");
  const state = data.cacheStatus === "fresh" ? t("p0013") : data.cacheStatus === "cached" ? t("p0014") : data.cacheStatus === "stale" ? t("p0015") : t("noData");
  return <div className="mb-5 p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div><div className="flex flex-wrap items-center gap-2"><span className="text-[11px] font-bold text-slate-200">{t("p0017")}</span><span className="px-2 py-0.5 rounded border border-purple-900 bg-purple-950/40 text-[9px] text-purple-300">{state}</span></div><p className="text-[10px] text-slate-500 mt-1">{t("p0018")} {updated} {t("p0019")}</p></div>
      <button onClick={onRefresh} disabled={loading} className="px-4 py-2 rounded-lg border border-purple-800 bg-purple-950/30 text-[10px] font-bold text-purple-300 disabled:text-slate-600">{loading ? "Loading…" : "Refresh"}</button>
    </div>
    {data.error && <div className="mt-3 p-2 rounded bg-amber-950/20 border border-amber-900/40 text-[10px] text-amber-300">{data.error}</div>}
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">{data.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="text-[9px] text-slate-500 hover:text-purple-300">{t(source.name)} ↗</a>)}</div>
  </div>;
}
function EmptyState({
  title,
  detail
}) {
  const {
    t
  } = useLang();
  return <div className="p-10 bg-slate-900/20 border border-dashed border-slate-800 rounded-xl text-center"><p className="text-sm text-slate-300">{t(title)}</p><p className="text-[10px] text-slate-600 mt-2">{t(detail)}</p></div>;
}
function ProjectCard({
  project
}) {
  const {
    t,
    lang
  } = useLang();
  const fields = [[t("f012"), project.symbol ?? "Pending"], ["Exchange", project.exchange ?? "Pending"], [t("p0021"), project.priceRange ?? "Pending"], [t("p0022"), project.listingDate ?? "Pending"], [t("p0006"), project.filingForm ?? "Pending"], [t("p0023"), project.filingDate ?? "Pending"]];
  return <article className="p-5 bg-slate-900/35 border border-slate-800 rounded-xl">
    <div className="flex flex-col md:flex-row md:justify-between gap-3"><div><div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-bold text-white">{project.company}</h3><span className="text-[10px] font-mono text-slate-500">{project.symbol ?? "Ticker Pending"}</span><span className="px-2 py-0.5 rounded border border-purple-900 bg-purple-950/40 text-[9px] text-purple-300">{getIPO_STATUS_LABELS()[project.status]}</span></div><p className="text-[10px] text-slate-500 mt-2">{project.timezone === "America/New_York" ? t("p0024") : t("p0025")} {t("p0026")} {new Date(project.updatedAt).toLocaleString("en-US", {
            hour12: false
          })}</p></div><div className="flex items-center gap-2 shrink-0"><a href={project.source.url} target="_blank" rel="noreferrer" className="text-[10px] text-purple-300 hover:text-purple-200">{t(project.source.name)} ↗</a></div></div>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">{fields.map(([key, value]) => <div key={key} className="p-3 bg-slate-950/60 border border-slate-800 rounded-lg"><div className="text-[9px] text-slate-500">{key}</div><div className="text-[10px] text-slate-200 font-mono mt-1">{value}</div></div>)}</div>
    <p className="mt-3 text-[10px] leading-relaxed text-amber-300/80">{t(project.note)}</p>
  </article>;
}
function CalendarView({
  data
}) {
  const {
    t,
    lang
  } = useLang();
  const [view, setView] = useState("month");
  const [market, setMarket] = useState("ALL");
  const [cursor, setCursor] = useState(() => /* @__PURE__ */new Date());
  const [selectedDate, setSelectedDate] = useState(() => (/* @__PURE__ */new Date()).toISOString().slice(0, 10));
  const projects = useMemo(() => new Map(data.projects.map(project => [project.id, project])), [data.projects]);
  const events = useMemo(() => data.events.filter(event => market === "ALL" || event.market === market).sort((a, b) => a.date.localeCompare(b.date)), [data.events, market]);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const dayCount = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({
    length: firstDay + dayCount
  }, (_, index) => index < firstDay ? null : index - firstDay + 1);
  const dateFor = day => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const selectedEvents = events.filter(event => event.date === selectedDate);
  const monthEvents = events.filter(event => event.date.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`));

  return <div>
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4"><div className="flex flex-wrap gap-2">{["month", "list"].map(id2 => <button key={id2} onClick={() => setView(id2)} className={`px-3 py-1.5 rounded-lg text-[10px] border ${view === id2 ? "bg-purple-600 border-purple-600 text-white" : "border-slate-800 text-slate-500"}`}>{id2 === "month" ? t("p0027") : t("p0028")}</button>)}</div><div className="flex gap-2">{["ALL", "HK", "US"].map(id2 => <button key={id2} onClick={() => setMarket(id2)} className={`px-3 py-1.5 rounded-lg text-[10px] border ${market === id2 ? "border-purple-500 text-purple-300" : "border-slate-800 text-slate-500"}`}>{id2 === "ALL" ? "All" : id2 === "HK" ? t("f010") : t("f011")}</button>)}</div></div>
    <div className="mb-4 flex flex-wrap gap-3 text-[9px] text-slate-500">{Object.entries(getIPO_EVENT_LABELS()).map(([type, label]) => <span key={type} className="inline-flex items-center gap-1"><i className={`w-1.5 h-1.5 rounded-full ${EVENT_COLORS[type]}`} />{t(label)}</span>)}<span className="ml-auto">{t("p0031")}</span></div>
    {view === "month" ? <>
      <div className="border border-slate-800 rounded-xl overflow-hidden"><div className="p-3 bg-slate-900/70 flex items-center justify-between"><button onClick={() => setCursor(new Date(year, month - 1, 1))} className="text-slate-500 hover:text-white">‹</button><b className="text-xs">{year} {t("f008")} {month + 1} {t("f009")}</b><button onClick={() => setCursor(new Date(year, month + 1, 1))} className="text-slate-500 hover:text-white">›</button></div><div className="grid grid-cols-7 bg-slate-950 text-center text-[9px] text-slate-600">{[t("f001"), t("f002"), t("f003"), t("f004"), t("f005"), t("f006"), t("f007")].map(day => <div key={day} className="p-2 border-b border-slate-800">{day}</div>)}</div><div className="grid grid-cols-7">{cells.map((day, index) => day === null ? <div key={`blank-${index}`} className="min-h-20 border-b border-r border-slate-900 bg-slate-950/30" /> : (() => {
            const date = dateFor(day);
            const dayEvents = monthEvents.filter(event => event.date === date);
            return <button key={date} onClick={() => setSelectedDate(date)} className={`min-h-20 p-2 text-left border-b border-r border-slate-900 hover:bg-slate-900/50 ${selectedDate === date ? "bg-purple-950/25" : ""}`}><span className="text-[10px] text-slate-400">{day}</span><div className="mt-2 space-y-1">{dayEvents.slice(0, 3).map(event => <span key={event.id} className="flex items-center gap-1 text-[8px] text-slate-300 truncate"><i className={`w-1.5 h-1.5 rounded-full shrink-0 ${EVENT_COLORS[event.type]}`} />{projects.get(event.projectId)?.company}</span>)}</div></button>;
          })())}</div></div>
      <div className="mt-4"><h4 className="text-xs font-bold mb-2">{selectedDate} {t("p0041")}</h4>{selectedEvents.length ? <EventList events={selectedEvents} projects={projects} /> : <EmptyState title={t("p0042")} detail={t("p0043")} />}</div>
    </> : events.length ? <EventList events={events} projects={projects} /> : <EmptyState title={t("p0044")} detail={t("p0045")} />}
  </div>;
}
function EventList({
  events,
  projects
}) {
  const {
    t
  } = useLang();
  return <div className="space-y-2">{events.map(event => {
      const project = projects.get(event.projectId);
      if (!project) return null;
      return <a key={event.id} href={project.source.url} target="_blank" rel="noreferrer" className="block p-4 bg-slate-900/35 border border-slate-800 rounded-xl hover:border-purple-800"><div className="flex flex-col md:flex-row md:items-center justify-between gap-2"><div className="flex items-center gap-2"><i className={`w-2 h-2 rounded-full ${EVENT_COLORS[event.type]}`} /><b className="text-xs">{project.company}</b><span className="text-[9px] text-slate-500">{project.symbol ?? "Ticker Pending"}</span></div><div className="text-[10px] font-mono text-slate-400">{event.date} · {event.market === "HK" ? "HKT" : "ET"}</div></div><p className="text-[9px] text-slate-500 mt-2">{t(event.label)} · {event.confirmed ? t("p0046") : t("p0047")} {t("p0048")}</p></a>;
    })}</div>;
}
function NewsView({
  data
}) {
  const {
    t
  } = useLang();
  const [market, setMarket] = useState("ALL");
  const [query, setQuery] = useState("");
  const [descending, setDescending] = useState(true);
  const projects = useMemo(() => new Map(data.projects.map(project => [project.id, project])), [data.projects]);
  const items = useMemo(() => data.news.filter(item => market === "ALL" || item.market === market).filter(item => `${item.title}${item.summary}${projects.get(item.projectId)?.symbol ?? ""}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => descending ? b.publishedAt.localeCompare(a.publishedAt) : a.publishedAt.localeCompare(b.publishedAt)), [data.news, descending, market, projects, query]);
  return <div><div className="flex flex-col md:flex-row gap-3 mb-5"><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t("p0049")} className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs outline-none focus:border-purple-700" /><div className="flex gap-2">{["ALL", "HK", "US"].map(id2 => <button key={id2} onClick={() => setMarket(id2)} className={`px-3 py-2 rounded-lg text-[10px] border ${market === id2 ? "border-purple-500 text-purple-300" : "border-slate-800 text-slate-500"}`}>{id2 === "ALL" ? "All" : id2 === "HK" ? t("f010") : t("f011")}</button>)}<button onClick={() => setDescending(value => !value)} className="px-3 py-2 rounded-lg text-[10px] border border-slate-800 text-slate-400">{descending ? t("p0050") : t("p0051")}</button></div></div>{items.length ? <div className="space-y-3">{items.map(item => <article key={item.id} className="p-5 bg-slate-900/35 border border-slate-800 rounded-xl"><div className="flex flex-col md:flex-row md:items-start justify-between gap-3"><div><div className="flex items-center gap-2"><span className="px-2 py-0.5 border border-slate-700 rounded text-[9px] text-slate-400">{item.market}</span><h3 className="text-sm font-bold text-white">{t(item.title)}</h3></div><p className="text-[11px] text-slate-400 mt-3 leading-relaxed">{t(item.summary)}</p><p className="text-[9px] text-slate-600 mt-3">{t("p0052")}{projects.get(item.projectId)?.company ?? item.projectId} · {new Date(item.publishedAt).toLocaleString("en-US", {
                hour12: false
              })}</p></div><a href={item.source.url} target="_blank" rel="noreferrer" className="text-[10px] text-purple-300 whitespace-nowrap">{t(item.source.name)} {t("p0053")}</a></div></article>)}</div> : <EmptyState title={t("p0054")} detail={t("p0055")} />}</div>;
}
function RecordList({
  orders
}) {
  const {
    t
  } = useLang();
  const items = orders.filter(order => order.kind === "IPO");
  if (!items.length) return <EmptyState title={t("p0056")} detail={t("p0057")} />;
  return <div className="space-y-3">{items.map(order => <div key={order.id} className="p-4 bg-slate-900/30 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3"><div><b className="text-sm">{t(order.name)}</b><span className="text-[10px] text-slate-500 font-mono ml-2">{order.symbol}</span><p className="text-[10px] text-slate-600 mt-2">{order.createdAt} · {order.id}</p></div><div className="text-right text-[11px] font-mono"><div>{order.quantity.toFixed(4)} × {order.price.toFixed(2)} {order.currency}</div><div className="text-purple-300 mt-1">{t("f013")} {order.total.toFixed(2)}</div><div className="text-emerald-400 mt-1">{t(order.status)}</div></div></div>)}</div>;
}
function IpoCenter({
  onApply,
  orders
}) {
  const {
    t
  } = useLang();
  const [section, setSection] = useState("hk");
  const [hkStatus, setHkStatus] = useState("offering");
  const [usStatus, setUsStatus] = useState("filed");
  const [showApply, setShowApply] = useState(false);
  const [lots, setLots] = useState("1");
  const [data, setData] = useState(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const nav = [["hk", t("p0059")], ["us", t("p0060")], ["calendar", t("p0061")], ["records", t("p0062")], ["news", t("p0063")]];
  const load = async (force = false) => {
    setLoading(true);
    try {
      const params = force ? "?refresh=1&t=" + Date.now() : "";
      let snapshot;
      try {
        // The WebContainer cannot reliably access SEC or Vercel from its Node sandbox.
        // Fetch the cloud's public-source-only IPO cache directly in the browser.
        const response = await fetch("https://ninetynine-labs-editable-demo.celestialflint.chatgpt.site/public/ipo-data" + params, {
          cache: "no-store",
          mode: "cors",
          credentials: "omit",
          signal: AbortSignal.timeout(18000)
        });
        if (!response.ok) throw new Error(t("p0064") + response.status);
        snapshot = await response.json();
        if (!Array.isArray(snapshot.projects) || !Array.isArray(snapshot.events) || !Array.isArray(snapshot.news) || !snapshot.lastUpdated) throw new Error(snapshot.error || t("p0065"));
      } catch (relayError) {
        const response = await fetch("/api/ipo-data" + params, {
          cache: "no-store"
        });
        if (!response.ok) throw new Error("HTTP " + response.status);
        snapshot = await response.json();
      }
      if (snapshot.lastUpdated) setData(snapshot);else setData(current => current.lastUpdated ? {
        ...current,
        cacheStatus: "stale",
        error: snapshot.error || t("p0066")
      } : snapshot);
    } catch (error) {
      setData(current => ({
        ...current,
        cacheStatus: current.lastUpdated ? "stale" : "empty",
        error: `${t("p0067")}${error instanceof Error ? error.message : t("p0068")}`
      }));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    void load();
    const timer = setInterval(() => void load(), 45 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);
  const usProjects = data.projects.filter(project => project.market === "US" && project.status === usStatus);
  const hkProject = data.projects.find(project => project.id === "HK-09941");
  return <div>
    <div className="flex overflow-x-auto gap-1 border-b border-slate-800 pb-3 mb-4">{nav.map(([id2, label]) => <button key={id2} onClick={() => setSection(id2)} className={`px-3 py-2 text-[11px] font-bold rounded-lg whitespace-nowrap ${section === id2 ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-200"}`}>{t(label)}</button>)}</div>
    {section !== "records" && <SourceStatus data={data} loading={loading} onRefresh={() => void load(true)} />}
    {section === "hk" && <><div className="flex flex-wrap gap-2 mb-5">{getHK_STATUS_TABS().map(([id2, label]) => <button key={id2} onClick={() => setHkStatus(id2)} className={`px-3 py-1.5 rounded-full text-[10px] border ${hkStatus === id2 ? "border-purple-500 bg-purple-950/50 text-purple-300" : "border-slate-800 text-slate-500"}`}>{t(label)}</button>)}</div>{hkStatus === "offering" && hkProject ? <div><ProjectCard project={hkProject} /><button onClick={() => setShowApply(true)} className="mt-4 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg">{t("p0069")}</button></div> : <EmptyState title={t("p0070")} detail={t("p0071")} />}</>}
    {section === "us" && <><div className="flex flex-wrap gap-2 mb-5">{getUS_STATUS_TABS().map(([id2, label]) => <button key={id2} onClick={() => setUsStatus(id2)} className={`px-3 py-1.5 rounded-full text-[10px] border ${usStatus === id2 ? "border-purple-500 bg-purple-950/50 text-purple-300" : "border-slate-800 text-slate-500"}`}>{t(label)}<span className="ml-1 text-slate-600">{data.projects.filter(project => project.market === "US" && project.status === id2).length}</span></button>)}</div><div className="mb-4 p-3 bg-blue-950/20 border border-blue-900/40 rounded-lg text-[10px] text-blue-300">{t("p0072")}</div>{loading && !data.lastUpdated ? <EmptyState title={t("p0073")} detail={t("p0074")} /> : usProjects.length ? <div className="space-y-3">{usProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div> : <EmptyState title={t("p0075")} detail={data.error ?? t("p0076")} />}</>}
    {section === "calendar" && <CalendarView data={data} />}
    {section === "news" && <NewsView data={data} />}
    {section === "records" && <RecordList orders={orders} />}
    {showApply && <div role="button" tabIndex={0} aria-label={t("p0077")} className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4" onClick={event => {
      if (event.target === event.currentTarget) setShowApply(false);
    }} onKeyDown={event => {
      if (event.key === "Escape") setShowApply(false);
    }}><div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6"><div className="flex justify-between"><div><h3 className="text-sm font-bold text-white">{t("f052")}</h3><p className="text-[10px] text-amber-300 mt-1">{t("p0079")}</p></div><button onClick={() => setShowApply(false)} className="text-slate-500">✕</button></div><label htmlFor="ipo-lots" className="block text-[10px] text-slate-500 mt-5 mb-1">{t("p0080")}</label><input id="ipo-lots" value={lots} onChange={event => setLots(event.target.value)} inputMode="numeric" className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono" /><div className="mt-3 p-3 bg-slate-950/60 rounded-lg text-[11px] font-mono flex justify-between"><span className="text-slate-500">{t("p0081")}</span><span className="text-purple-300">HK$ {(Math.max(0, Number(lots) || 0) * 3434.29).toFixed(2)}</span></div><button onClick={() => {
          const count = Number(lots);
          if (Number.isInteger(count) && count > 0) {
            onApply(count);
            setShowApply(false);
          }
        }} className="w-full mt-4 py-2.5 bg-purple-600 text-white text-xs font-bold rounded-lg">{t("p0082")}</button></div></div>}
  </div>;
}

// portable-work/app/market-data.ts
function getDATA_STATUS_LABEL() {
  return {
    LIVE_REFERENCE: t("p0083"),
    DELAYED_REFERENCE: t("p0084"),
    CACHED_REFERENCE: t("p0085"),
    MOCK: t("p0086"),
    UNAVAILABLE: t("p0087")
  };
}
function getTOKENS() {
  return {
    ETH: {
      symbol: "ETH",
      name: t("p0088"),
      chainId: 1,
      address: "0x0000000000000000000000000000000000000000",
      kind: "native"
    },
    WETH: {
      symbol: "WETH",
      name: t("p0089"),
      chainId: 1,
      address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
      kind: "erc20"
    },
    USDT: {
      symbol: "USDT",
      name: t("p0090"),
      chainId: 1,
      address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      kind: "erc20"
    },
    USDC: {
      symbol: "USDC",
      name: t("p0091"),
      chainId: 1,
      address: "0xA0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
      kind: "erc20"
    },
    WBTC: {
      symbol: "WBTC",
      name: t("p0092"),
      chainId: 1,
      address: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
      kind: "erc20"
    },
    BTC: {
      symbol: "BTC",
      name: t("p0093"),
      chainId: null,
      address: null,
      kind: "native-bitcoin"
    }
  };
}
var MOCK_USDT_PRICE = {
  USDT: 1,
  USDC: 1,
  ETH: 3200,
  WETH: 3200,
  WBTC: 92e3,
  BTC: 92e3
};
function mockQuote(sell, buy, amount) {
  const now = /* @__PURE__ */new Date();
  const rate = MOCK_USDT_PRICE[sell] / MOCK_USDT_PRICE[buy];
  return {
    provider: "99 Labs DemoQuoteProvider",
    assetId: `${sell}-${buy}`,
    chainId: sell === "BTC" || buy === "BTC" ? null : 1,
    tokenAddress: getTOKENS()[buy].address,
    timestamp: now.toISOString(),
    dataStatus: "MOCK",
    quoteExpiresAt: new Date(now.getTime() + 3e4).toISOString(),
    data: {
      sell,
      buy,
      inputAmount: amount,
      outputAmount: amount * rate * 0.997,
      rate,
      routing: "DemoExecutionEngine",
      gasFeeUsd: null,
      priceImpact: null,
      protocols: []
    },
    error: t("p0094")
  };
}
function getONDO_MAPPINGS() {
  return {
    NVDA: {
      underlying: "NVDA",
      external: "NVDAon",
      labs: "dNVDA",
      sourceUrl: "https://app.ondo.finance/assets/nvdaon",
      note: t("p0095")
    },
    TSLA: {
      underlying: "TSLA",
      external: "TSLAon",
      labs: "dTSLA",
      sourceUrl: "https://ondo.finance/ondo-stocks",
      note: t("p0096")
    },
    AAPL: {
      underlying: "AAPL",
      external: "AAPLon",
      labs: "dAAPL",
      sourceUrl: "https://ondo.finance/ondo-stocks",
      note: t("p0096")
    }
  };
} // portable-work/app/token-system.ts
function getTOKEN_SYSTEM() {
  return {
    "99N": {
      name: t("p0097"),
      role: t("p0098"),
      transferable: false
    },
    "99K": {
      name: t("p0099"),
      role: t("p0100"),
      transferable: true
    },
    "99C": {
      name: t("p0101"),
      role: t("p0102"),
      transferable: true
    }
  };
}
var DEMO_TOKEN_CONFIG = {
  governanceWeights: {
    "99C": 0.8,
    "99K": 0.2
  },
  eligibleSupply: {
    "99C": 1e4,
    "99K": 2e4
  },
  stakingRewardRate: {
    "99C": 3.2,
    "99K": 4.5
  },
  eligibility: {
    ido99K: null,
    ipo99C: 100,
    preIpo99C: 250
  }
};
function tokenExposure(ledger, token) {
  return (ledger.balances[token] || 0) + (ledger.staking[token]?.amount || 0);
}
function governancePower(ledger) {
  const cPool = Math.min(tokenExposure(ledger, "99C") / DEMO_TOKEN_CONFIG.eligibleSupply["99C"], 1) * 80;
  const kPool = Math.min(tokenExposure(ledger, "99K") / DEMO_TOKEN_CONFIG.eligibleSupply["99K"], 1) * 20;
  return Number((cPool + kPool).toFixed(4));
}
function eligibilitySnapshot(ledger) {
  const c = tokenExposure(ledger, "99C");
  return {
    ido: null,
    ipo: c >= DEMO_TOKEN_CONFIG.eligibility.ipo99C,
    preIpo: c >= DEMO_TOKEN_CONFIG.eligibility.preIpo99C
  };
}

// portable-work/app/platform-upgrade.tsx
function getHK_ASSETS() {
  return [{
    market: "HK",
    symbol: "0700.HK",
    name: t("p0103"),
    tokenSymbol: "d0700",
    referencePrice: 612.5,
    referenceCurrency: "HKD",
    tokenPrice: 79.18,
    quoteCurrency: "USDT",
    change: 1.42,
    sparkline: [44, 47, 45, 49, 51, 50, 54]
  }, {
    market: "HK",
    symbol: "9988.HK",
    name: t("p0104"),
    tokenSymbol: "d9988",
    referencePrice: 162.4,
    referenceCurrency: "HKD",
    tokenPrice: 20.99,
    quoteCurrency: "USDT",
    change: -0.63,
    sparkline: [57, 55, 56, 52, 50, 51, 49]
  }, {
    market: "HK",
    symbol: "3690.HK",
    name: t("p0105"),
    tokenSymbol: "d3690",
    referencePrice: 108.8,
    referenceCurrency: "HKD",
    tokenPrice: 14.07,
    quoteCurrency: "USDT",
    change: 2.18,
    sparkline: [38, 40, 43, 42, 47, 49, 52]
  }, {
    market: "HK",
    symbol: "1810.HK",
    name: t("p0106"),
    tokenSymbol: "d1810",
    referencePrice: 35.78,
    referenceCurrency: "HKD",
    tokenPrice: 4.63,
    quoteCurrency: "USDT",
    change: 0.34,
    sparkline: [47, 48, 47, 49, 48, 50, 51]
  }, {
    market: "HK",
    symbol: "1211.HK",
    name: t("p0107"),
    tokenSymbol: "d1211",
    referencePrice: 103.7,
    referenceCurrency: "HKD",
    tokenPrice: 13.41,
    quoteCurrency: "USDT",
    change: -1.06,
    sparkline: [55, 54, 51, 52, 50, 48, 47]
  }, {
    market: "HK",
    symbol: "0388.HK",
    name: t("p0108"),
    tokenSymbol: "d0388",
    referencePrice: 452.2,
    referenceCurrency: "HKD",
    tokenPrice: 58.49,
    quoteCurrency: "USDT",
    change: 1.09,
    sparkline: [41, 42, 44, 43, 46, 48, 50]
  }, {
    market: "HK",
    symbol: "1299.HK",
    name: t("p0109"),
    tokenSymbol: "d1299",
    referencePrice: 83.9,
    referenceCurrency: "HKD",
    tokenPrice: 10.85,
    quoteCurrency: "USDT",
    change: -0.25,
    sparkline: [51, 52, 50, 49, 50, 48, 49]
  }, {
    market: "HK",
    symbol: "9999.HK",
    name: t("p0110"),
    tokenSymbol: "d9999",
    referencePrice: 236.8,
    referenceCurrency: "HKD",
    tokenPrice: 30.62,
    quoteCurrency: "USDT",
    change: 0.87,
    sparkline: [43, 44, 46, 45, 47, 49, 51]
  }];
}
function getUS_ASSETS() {
  return [{
    market: "US",
    symbol: "NVDA",
    name: "NVIDIA",
    tokenSymbol: "dNVDA",
    referencePrice: 193.42,
    referenceCurrency: "USD",
    tokenPrice: 193.71,
    quoteCurrency: "USDT",
    change: 2.64,
    sparkline: [39, 43, 42, 48, 51, 54, 58]
  }, {
    market: "US",
    symbol: "MSFT",
    name: t("p0111"),
    tokenSymbol: "dMSFT",
    referencePrice: 587.12,
    referenceCurrency: "USD",
    tokenPrice: 587.98,
    quoteCurrency: "USDT",
    change: 0.73,
    sparkline: [45, 46, 48, 47, 50, 51, 53]
  }, {
    market: "US",
    symbol: "AAPL",
    name: t("p0112"),
    tokenSymbol: "dAAPL",
    referencePrice: 271.66,
    referenceCurrency: "USD",
    tokenPrice: 272.08,
    quoteCurrency: "USDT",
    change: -0.31,
    sparkline: [53, 52, 51, 52, 50, 49, 48]
  }, {
    market: "US",
    symbol: "GOOGL",
    name: t("p0113"),
    tokenSymbol: "dGOOGL",
    referencePrice: 328.45,
    referenceCurrency: "USD",
    tokenPrice: 328.94,
    quoteCurrency: "USDT",
    change: 1.16,
    sparkline: [42, 44, 43, 47, 49, 48, 52]
  }, {
    market: "US",
    symbol: "AMZN",
    name: t("p0114"),
    tokenSymbol: "dAMZN",
    referencePrice: 248.21,
    referenceCurrency: "USD",
    tokenPrice: 248.58,
    quoteCurrency: "USDT",
    change: 0.92,
    sparkline: [44, 45, 48, 47, 49, 51, 53]
  }, {
    market: "US",
    symbol: "META",
    name: t("p0115"),
    tokenSymbol: "dMETA",
    referencePrice: 706.82,
    referenceCurrency: "USD",
    tokenPrice: 707.88,
    quoteCurrency: "USDT",
    change: -1.22,
    sparkline: [57, 55, 54, 52, 53, 50, 48]
  }, {
    market: "US",
    symbol: "TSLA",
    name: t("p0116"),
    tokenSymbol: "dTSLA",
    referencePrice: 418.36,
    referenceCurrency: "USD",
    tokenPrice: 419.05,
    quoteCurrency: "USDT",
    change: 3.18,
    sparkline: [36, 40, 38, 45, 49, 53, 58]
  }, {
    market: "US",
    symbol: "AVGO",
    name: t("p0117"),
    tokenSymbol: "dAVGO",
    referencePrice: 372.14,
    referenceCurrency: "USD",
    tokenPrice: 372.7,
    quoteCurrency: "USDT",
    change: 1.48,
    sparkline: [41, 43, 45, 44, 48, 51, 54]
  }];
}
function getMARKET_TABS() {
  return [{
    id: "us-token",
    label: t("tokenizedUS"),
    info: t("p0119")
  }, {
    id: "hk-token",
    label: t("tokenizedHK"),
    info: t("p0121")
  }, {
    id: "ipo",
    label: t("p0122"),
    info: t("p0123")
  }, {
    id: "pre-ipo",
    label: t("p0124"),
    info: t("p0125")
  }];
}
function Badge({
  children,
  tone = "slate"
}) {
  const {
    t
  } = useLang();
  const cls = {
    slate: t("p0126"),
    purple: t("p0127"),
    green: t("p0128"),
    amber: t("p0129"),
    blue: t("p0130")
  }[tone];
  return <span className={`inline-flex px-2 py-0.5 rounded border text-[9px] font-mono font-bold ${cls}`}>{children}</span>;
}
function Sparkline({
  values,
  positive
}) {
  const {
    t
  } = useLang();
  return <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none" aria-label={t("p0131")}><path d={`M ${values.map((v, i) => `${i / (values.length - 1) * 100} ${30 - v / 70 * 30}`).join(" L ")}`} fill="none" stroke={positive ? "#34d399" : "#fb7185"} strokeWidth="1.6" /></svg>;
}
function AssetCards({
  assets,
  favorites,
  onFavorite,
  onTrade
}) {
  const {
    t
  } = useLang();
  const [detail, setDetail] = useState2(null);
  return <>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {assets.map(asset => <article key={asset.symbol} className="p-5 bg-slate-900/35 border border-slate-800 rounded-xl hover:border-purple-800/70 transition-all">
        <div className="flex justify-between gap-3">
          <div><div className="flex items-center gap-2"><h4 className="text-sm font-black text-white">{t(asset.name)}</h4><span className="text-[10px] text-slate-500 font-mono">{asset.symbol}</span></div><div className="mt-1 flex gap-2"><Badge tone="purple">{asset.tokenSymbol} {t("f038")}</Badge><Badge tone="amber">{t("p0133")}</Badge></div></div>
          <button onClick={() => onFavorite(asset.symbol)} className={`text-lg ${favorites.includes(asset.symbol) ? "text-amber-400" : "text-slate-600 hover:text-amber-400"}`} aria-label={t("p0134")}>★</button>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4 text-[11px] font-mono">
          <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg"><div className="text-slate-500">{t("p0135")}</div><div className="text-slate-200 font-bold mt-1">{asset.referenceCurrency} {asset.referencePrice.toFixed(2)}</div><div className="text-[9px] text-slate-600 mt-1">{t("p0136")}</div></div>
          <div className="p-3 bg-purple-950/20 border border-purple-900/50 rounded-lg"><div className="text-purple-400">{t("p0137")}</div><div className="text-white font-bold mt-1">{asset.tokenPrice.toFixed(2)} {asset.quoteCurrency}</div><div className="text-[9px] text-slate-600 mt-1">{t("p0138")}</div></div>
        </div>
        {asset.market === "US" && getONDO_MAPPINGS()[asset.symbol] && <div className="mt-3 p-3 bg-blue-950/20 border border-blue-900/40 rounded-lg text-[10px]"><div className="flex flex-wrap gap-2 items-center"><Badge tone="blue">{t("p0139")}</Badge><span className="text-slate-300">{t("f014")} {getONDO_MAPPINGS()[asset.symbol].underlying} {t("p0141")} {getONDO_MAPPINGS()[asset.symbol].external} {t("p0142")} {getONDO_MAPPINGS()[asset.symbol].labs}</span></div><p className="text-slate-500 mt-2">{t("p0143")}</p><a className="text-blue-300 mt-1 inline-block" href={getONDO_MAPPINGS()[asset.symbol].sourceUrl} target="_blank" rel="noreferrer">{t("p0144")}</a></div>}
        {asset.market === "HK" && <div className="mt-3 p-3 border border-slate-800 rounded-lg text-[10px] text-slate-500">{t("p0145")}</div>}
        <div className="h-14 mt-3 p-1 bg-slate-950/60 rounded-lg"><Sparkline values={asset.sparkline} positive={asset.change >= 0} /></div>
        <div className="flex justify-between items-center mt-2"><span className={`text-xs font-mono font-bold ${asset.change >= 0 ? "text-emerald-400" : "text-rose-400"}`}>{asset.change >= 0 ? "+" : ""}{asset.change.toFixed(2)}{t("p0146")}</span><button onClick={() => setDetail(asset)} className="text-[10px] text-slate-400 hover:text-purple-300">{t("p0147")}</button></div>
        <div className="grid grid-cols-2 gap-2 mt-4"><button onClick={() => onTrade(asset, "BUY")} className="py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg">{t("f039")}</button><button onClick={() => onTrade(asset, "SELL")} className="py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg">{t("f040")}</button></div>
      </article>)}
    </div>
    {detail && <div className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setDetail(null)}><div className="max-w-lg w-full p-6 bg-slate-900 border border-slate-700 rounded-2xl" onClick={e => e.stopPropagation()}><div className="flex justify-between"><div><h3 className="text-base font-bold text-white">{t(detail.name)} · {detail.symbol}</h3><p className="text-[11px] text-slate-500 mt-1">{detail.tokenSymbol} {t("f037")}</p></div><button onClick={() => setDetail(null)} className="text-slate-500">✕</button></div><div className="mt-5 space-y-3 text-xs text-slate-300"><p>{t("p0151")}</p><p>{t("p0152")}<strong className="text-amber-300">{t("f029")}</strong>.</p><p className="text-slate-500">{t("p0154")}</p></div></div></div>}
  </>;
}
function EnhancedMarketsPage({
  currentSub,
  setSub,
  watchlistCounters,
  onPreIpo,
  onTrade,
  onIpoApply,
  membership,
  onToggleMembership,
  orders
}) {
  const {
    t
  } = useLang();
  const active = currentSub || "us-token";
  const [info, setInfo] = useState2(null);
  const [query, setQuery] = useState2("");
  const [favorites, setFavorites] = useState2([]);
  const assets = active === "hk-token" ? getHK_ASSETS() : getUS_ASSETS();
  const visibleAssets = assets.filter(a => `${a.name}${a.symbol}${a.tokenSymbol}`.toLowerCase().includes(query.toLowerCase()));
  const preIpo = [{
    id: "rSpaceX",
    name: t("p0155"),
    price: 1185.82,
    change: "+71.78%",
    valuation: "$160B",
    heat: t("p0156"),
    sentiment: "Bullish",
    sparkline: [40, 45, 42, 50, 48, 58, 65]
  }, {
    id: "rOpenAI",
    name: t("p0157"),
    price: 733.54,
    change: "+0.54%",
    valuation: "$86B",
    heat: "High",
    sentiment: "Stable",
    sparkline: [30, 35, 45, 40, 55, 62, 70]
  }, {
    id: "rxAI",
    name: t("p0158"),
    price: 89.15,
    change: "+18.20%",
    valuation: "$45B",
    heat: t("p0159"),
    sentiment: "Bullish",
    sparkline: [50, 48, 52, 51, 58, 56, 62]
  }, {
    id: "rAnthropic",
    name: t("p0160"),
    price: 342.1,
    change: "+24.60%",
    valuation: "$45B",
    heat: t("p0159"),
    sentiment: "Bullish",
    sparkline: [65, 63, 64, 60, 62, 59, 58]
  }, {
    id: "rByteDance",
    name: t("p0161"),
    price: 162.4,
    change: "-2.15%",
    valuation: "$225B",
    heat: "Active",
    sentiment: "Neutral",
    sparkline: [55, 58, 54, 50, 52, 49, 48]
  }];
  return <div className="max-w-6xl mx-auto px-6 py-10 animate-fadeIn">
    <div className="border-b border-slate-900 pb-6 mb-8"><span className="text-purple-500 font-mono text-[10px] font-black">{t("p0162")}</span><h2 className="text-xl font-bold text-white mt-1">{t("p0163")}</h2><p className="text-xs text-slate-500 mt-2">{t("p0164")}</p></div>
    <div className="flex flex-wrap gap-2 mb-3">{getMARKET_TABS().map(tabItem => <div key={tabItem.id} className={`flex items-center border rounded-lg overflow-hidden ${active === tabItem.id ? "border-purple-500 bg-purple-600" : "border-slate-800 bg-slate-900"}`}><button onClick={() => {
          setInfo(null);
          setSub(tabItem.id);
        }} className={`px-3 py-2 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap ${active === tabItem.id ? "text-white" : "text-slate-400"}`}>{tabItem.id === "pre-ipo" && <span aria-hidden="true" className="text-amber-300 text-sm leading-none [filter:drop-shadow(0_0_5px_rgba(168,85,247,0.95))]">♛</span>}{t(tabItem.label)}</button><button onClick={e => {
          e.stopPropagation();
          setInfo(info === tabItem.id ? null : tabItem.id);
        }} className={`px-2 py-2 border-l ${active === tabItem.id ? "border-purple-400 text-white" : "border-slate-800 text-slate-500 hover:text-purple-300"}`} aria-label={`${tabItem.label}${t("f021")}`}>ⓘ</button></div>)}</div>
    {info && <div className="mb-6 p-3 bg-purple-950/20 border border-purple-900/50 rounded-lg text-[11px] text-purple-200">{getMARKET_TABS().find(tabItem => tabItem.id === info)?.info}</div>}
    {active === "pre-ipo" && <div><div className="mb-5 p-4 bg-purple-950/20 border border-purple-900/50 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3"><div><div className="text-xs font-bold text-purple-200">{t("p0166")}</div><p className="text-[10px] text-slate-500 mt-1">{t("p0167")}</p></div><button onClick={onToggleMembership} className="px-4 py-2 bg-slate-900 border border-purple-800 text-purple-300 text-[11px] font-bold rounded-lg">{membership.status === "demo-member" ? t("p0168") : t("p0169")}</button></div><div className="mb-6"><h3 className="text-lg font-bold text-white">{t("p0170")}</h3><p className="text-slate-400 text-xs mt-1">{t("p0171")}</p></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">{preIpo.map(asset => <article key={asset.id} className="p-5 bg-slate-900/30 border border-slate-800 rounded-xl"><div className="flex justify-between"><div><h3 className="text-base font-mono font-black">{asset.id} <span className="text-xs text-slate-400">({t(asset.name)})</span></h3><div className="text-[10px] text-purple-400 mt-1">{t("p0172")} {asset.valuation}</div></div><div className="text-right"><div className="text-base font-mono font-bold text-emerald-400">${asset.price.toLocaleString()}</div><div className="text-[10px] text-emerald-500">{asset.change} (30D)</div></div></div><div className="h-12 mt-4"><Sparkline values={asset.sparkline} positive={!asset.change.startsWith("-")} /></div><div className="grid grid-cols-2 gap-2 p-3 mt-3 bg-slate-950/50 rounded-lg text-[10px] font-mono"><div>{t("p0173")} <b className="text-purple-300">{t("p0174")}</b></div><div>{t("p0175")} <b>{t(asset.heat)}</b></div><div>{t("p0176")} <b className="text-amber-300">+{watchlistCounters[asset.id]}</b></div><div>{t("p0177")} <b className="text-emerald-300">{t(asset.sentiment)}</b></div></div><button disabled={membership.status !== "demo-member"} onClick={() => onPreIpo(asset)} className="w-full mt-4 py-2 bg-purple-600 disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-bold rounded-lg">{membership.status === "demo-member" ? t("p0178") : t("p0179")}</button></article>)}</div><div className="overflow-x-auto border border-slate-800 rounded-xl"><table className="w-full min-w-[700px] text-xs font-mono"><thead className="bg-slate-950 text-slate-500"><tr><th className="p-4 text-left">{t("p0180")}</th><th className="p-4 text-left">{t("p0181")}</th><th className="p-4 text-left text-purple-300">{t("p0182")}</th></tr></thead><tbody className="divide-y divide-slate-800">{[[t("p0183"), t("p0184"), t("p0185")], [t("p0186"), t("p0187"), t("p0188")], [t("p0189"), t("p0190"), t("p0191")], [t("p0192"), t("p0193"), t("p0194")], [t("p0195"), t("p0196"), t("p0197")]].map(r => <tr key={r[0]}><td className="p-4 font-bold text-slate-300">{r[0]}</td><td className="p-4 text-slate-500">{r[1]}</td><td className="p-4 text-purple-300">{r[2]}</td></tr>)}</tbody></table></div></div>}
    {active === "ipo" && <IpoCenter onApply={onIpoApply} orders={orders} />}
    {(active === "hk-token" || active === "us-token") && <div><div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5"><div><h3 className="text-lg font-bold text-white">{active === "hk-token" ? t("tokenizedHK") : t("tokenizedUS")}</h3><p className="text-[11px] text-slate-500 mt-1">{t("tokenizedUSSub")}</p></div><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("p0198")} className="w-full md:w-72 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs outline-none focus:border-purple-700" /></div><AssetCards assets={visibleAssets} favorites={favorites} onFavorite={symbol => setFavorites(v => v.includes(symbol) ? v.filter(x => x !== symbol) : [...v, symbol])} onTrade={onTrade} /></div>}
    <section className="mt-8 border-t border-slate-900 pt-6"><h3 className="text-sm font-bold text-slate-200 mb-3">{t("p0199")}</h3><OrderList orders={orders.filter(order => active === "ipo" ? order.kind === "IPO" : active === "pre-ipo" ? order.kind === "PRE-IPO" : order.kind === "TOKEN")} empty={t("p0200")} /></section>
  </div>;
}
function TradeModal({
  trade,
  balance,
  holding,
  onClose,
  onExecute
}) {
  const {
    t
  } = useLang();
  const [quantity, setQuantity] = useState2("");
  const [result, setResult] = useState2(null);
  const validFormat = /^\d+(\.\d{1,4})?$/.test(quantity);
  const qty = validFormat ? Number(quantity) : 0;
  const gross = qty * trade.asset.tokenPrice;
  const fee = gross * 25e-4;
  const total = trade.side === "BUY" ? gross + fee : gross - fee;
  const error = !validFormat || qty <= 0 ? t("p0201") : trade.side === "BUY" && total > balance ? t("p0202") : trade.side === "SELL" && qty > holding ? t("p0203") : "";
  return <div className="fixed inset-0 z-[80] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}><div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6" onClick={e => e.stopPropagation()}><div className="flex justify-between"><div><Badge tone={trade.side === "BUY" ? "green" : "amber"}>{trade.side}</Badge><h3 className="text-base font-bold text-white mt-2">{trade.asset.tokenSymbol} · {trade.asset.symbol}</h3><p className="text-[10px] text-slate-500 mt-1">{t("p0204")}</p></div><button onClick={onClose} className="text-slate-500">✕</button></div>{result ? <div className={`mt-6 p-5 rounded-xl text-center border ${result.ok ? "bg-emerald-950/30 border-emerald-800 text-emerald-300" : "bg-rose-950/30 border-rose-800 text-rose-300"}`}><div className="text-2xl">{result.ok ? "✓" : "!"}</div><p className="text-sm font-bold mt-2">{t(result.message)}</p><button onClick={onClose} className="mt-4 px-4 py-2 bg-slate-800 text-white text-xs rounded-lg">{t("f017")}</button></div> : <><div className="grid grid-cols-2 gap-3 mt-5 text-[11px] font-mono"><div className="p-3 bg-slate-950/60 rounded-lg"><div className="text-slate-500">{t("p0206")}</div><div className="text-purple-300 mt-1">{trade.asset.tokenPrice.toFixed(2)} USDT</div></div><div className="p-3 bg-slate-950/60 rounded-lg"><div className="text-slate-500">{t("p0207")}</div><div className="text-slate-200 mt-1">{balance.toFixed(2)} USDT</div></div><div className="p-3 bg-slate-950/60 rounded-lg col-span-2"><div className="text-slate-500">{t("p0208")}</div><div className="text-slate-200 mt-1">{holding.toFixed(4)} {trade.asset.tokenSymbol}</div></div></div><label className="block mt-4 text-[10px] text-slate-500">{t("p0209")}</label><input value={quantity} onChange={e => {
          setQuantity(e.target.value);
          setResult(null);
        }} inputMode="decimal" placeholder="0.0000" className="w-full mt-1 bg-slate-950 border border-slate-700 focus:border-purple-600 rounded-lg px-3 py-2.5 text-sm font-mono outline-none" /><div className="mt-3 p-3 bg-slate-950/60 rounded-lg text-[11px] font-mono space-y-2"><div className="flex justify-between"><span className="text-slate-500">{t("p0210")}</span><span>{gross.toFixed(2)} USDT</span></div><div className="flex justify-between"><span className="text-slate-500">{t("p0211")}</span><span>{fee.toFixed(2)} USDT</span></div><div className="flex justify-between border-t border-slate-800 pt-2"><span className="text-slate-300">{trade.side === "BUY" ? t("p0212") : t("p0213")}</span><span className="font-bold text-purple-300">{total.toFixed(2)} USDT</span></div></div>{error && quantity && <p className="text-[10px] text-rose-400 mt-2">{t(error)}</p>}<button disabled={!!error || !quantity} onClick={() => setResult(onExecute(qty))} className="w-full mt-4 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-bold rounded-lg">{t("p0214")}{trade.side === "BUY" ? t("f018") : t("f019")}</button></>}</div></div>;
}
function EnhancedAccountPage({
  currentSub,
  setSub,
  walletState,
  walletAddress,
  walletType,
  admission,
  onAdvanceAdmission,
  balances,
  positions,
  orders,
  membership,
  onToggleMembership,
  ledger,
  onReset
}) {
  const {
    t
  } = useLang();
  const tabs = [["profile", t("p0217")], ["compliance", t("p0218")], ["wallet", t("p0219")], ["assets", t("p0220")], ["defi-nft", t("p0221")], ["rights", t("p0222")], ["orders", t("p0223")], ["history", t("p0224")], ["security", t("p0225")]];
  const active = currentSub || "profile";
  const steps = [{
    key: "kyc",
    title: t("p0226"),
    note: t("p0227")
  }, {
    key: "suitability",
    title: t("p0228"),
    note: t("p0229")
  }, {
    key: "binding",
    title: t("p0230"),
    note: t("p0231")
  }, {
    key: "kyt",
    title: t("p0232"),
    note: t("p0233")
  }];
  const complete = Object.values(admission).every(Boolean);
  return <div className="max-w-6xl mx-auto px-6 py-10"><div className="border-b border-slate-900 pb-6 mb-8"><span className="text-purple-500 font-mono text-[10px] font-black">{t("p0234")}</span><div className="flex items-center gap-3"><h2 className="text-xl font-bold text-white mt-1">{t("myAccount")}</h2><Badge tone={complete ? "green" : "amber"}>{complete ? t("certified") : t("pendingCert")}</Badge></div></div><div className="flex flex-wrap gap-2 mb-6">{tabs.map(([id2, label]) => <button key={id2} onClick={() => setSub(id2)} className={`px-3 py-2 rounded-lg text-[11px] font-bold border ${active === id2 ? "bg-purple-600 border-purple-600 text-white" : "bg-slate-900 border-slate-800 text-slate-400"}`}>{t(label)}</button>)}</div>
    {active === "profile" && <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{[t("p0238"), t("p0239"), t("p0240")].map(x => <div key={x} className="p-5 bg-slate-900/30 border border-slate-800 rounded-xl"><h3 className="text-sm font-bold">{x}</h3><p className="text-[10px] text-slate-500 mt-2">{t("p0241")}</p></div>)}</div>}
    {active === "compliance" && <div><div className="p-4 bg-blue-950/20 border border-blue-900/40 rounded-xl text-[11px] text-blue-300 mb-5">{t("p0242")}</div><div className="space-y-3">{steps.map((s, i) => {
          const priorDone = i === 0 || admission[steps[i - 1].key];
          const done = admission[s.key];
          return <div key={s.key} className={`p-4 border rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 ${done ? "bg-emerald-950/20 border-emerald-900/50" : "bg-slate-900/30 border-slate-800"}`}><div><h3 className="text-sm font-bold text-slate-200">{t(s.title)}</h3><p className="text-[10px] text-slate-500 mt-1">{t(s.note)}</p></div><button disabled={done || !priorDone || walletState !== "connected"} onClick={() => onAdvanceAdmission(s.key)} className="px-4 py-2 bg-purple-600 disabled:bg-slate-800 disabled:text-slate-600 text-white text-[11px] font-bold rounded-lg">{done ? t("p0243") : walletState !== "connected" ? t("p0244") : !priorDone ? t("p0245") : t("p0246")}</button></div>;
        })}</div>{complete && <div className="mt-4 p-4 bg-emerald-950/25 border border-emerald-800 rounded-xl text-sm text-emerald-300 font-bold">{t("p0247")}</div>}</div>}
    {active === "wallet" && <div className="p-5 bg-slate-900/30 border border-slate-800 rounded-xl grid grid-cols-2 md:grid-cols-5 gap-4 text-xs font-mono">{[[t("p0248"), walletState === "connected" ? t("p0249") : t("p0250")], [t("p0251"), walletType ? walletType.toUpperCase() : "—"], [t("p0252"), walletAddress || "—"], [t("p0253"), balances.USDT.toFixed(2)], [t("p0254"), balances.HKD.toFixed(2)]].map(([k, v]) => <div key={k}><div className="text-[10px] text-slate-500">{k}</div><div className="mt-1 text-slate-200 break-all">{v}</div></div>)}</div>}
    {active === "assets" && <div><div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4"><div className="p-4 bg-purple-950/20 border border-purple-900/40 rounded-xl"><div className="text-[10px] text-slate-500">{t("p0255")}</div><div data-testid="usdt-balance" className="text-xl font-mono font-bold text-purple-300 mt-1">{balances.USDT.toFixed(2)} USDT</div></div><div className="p-4 bg-blue-950/20 border border-blue-900/40 rounded-xl"><div className="text-[10px] text-slate-500">{t("p0256")}</div><div data-testid="hkd-balance" className="text-xl font-mono font-bold text-blue-300 mt-1">{balances.HKD.toFixed(2)} HKD</div></div></div>{Object.keys(positions).length ? <div className="space-y-2">{Object.values(positions).map(p => <div key={p.symbol} data-testid={`position-${p.symbol}`} className="p-4 bg-slate-900/30 border border-slate-800 rounded-xl flex justify-between text-xs"><div><b>{t(p.name)}</b><span className="text-slate-500 font-mono ml-2">{p.symbol}</span></div><div className="font-mono text-purple-300">{p.quantity.toFixed(4)} · ≈ {(p.quantity * p.price).toFixed(2)} USDT</div></div>)}</div> : <div className="p-10 border border-dashed border-slate-800 rounded-xl text-center text-slate-500 text-xs">{t("p0257")}</div>}</div>}
    {active === "rights" && <div><div className="p-5 mb-4 bg-purple-950/20 border border-purple-900/50 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3"><div><b className="text-sm">{t("p0258")}</b><p className="text-[10px] text-slate-500 mt-1">{t("p0259")}</p></div><button onClick={onToggleMembership} className="px-4 py-2 bg-slate-900 border border-purple-800 text-purple-300 text-[11px] font-bold rounded-lg">{membership.status === "demo-member" ? t("p0168") : t("p0169")}</button></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{[t("p0260"), t("p0261"), t("p0262"), t("p0263")].map(x => <div key={x} className="p-5 bg-slate-900/30 border border-slate-800 rounded-xl flex justify-between"><b className="text-sm">{x}</b><Badge tone="blue">{t("f030")}</Badge></div>)}</div></div>}
    {active === "orders" && <OrderList orders={orders} empty={t("p0265")} />}
    {active === "history" && <div className="space-y-6"><OrderList orders={orders} empty={t("p0266")} />{!orders.length && <ReservedRecordEmptyStates />}</div>}
    {active === "defi-nft" && ledger && <div className="space-y-5"><div className="grid md:grid-cols-3 gap-3"><div className="p-4 border border-purple-800/60 rounded-xl"><div className="text-[10px] text-slate-500">{t("p0267")}</div><div className="mt-2 text-purple-300">{ledger.nft.available + ledger.nft.bound + ledger.nft.hosted} NFT</div><p className="text-[9px] text-slate-600 mt-1">{t("f020")} {ledger.nft.available} {t("p0269")} {ledger.nft.bound} {t("p0270")} {ledger.nft.hosted}</p></div>{["99K", "99C"].map(symbol => <div key={symbol} className="p-4 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{symbol} {t("p0271")}</div><div className="mt-2 font-mono text-purple-300">{ledger.balances[symbol].toFixed(2)} / {(ledger.staking[symbol]?.amount || 0).toFixed(2)}</div></div>)}</div><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{Object.entries(ledger.balances).filter(([s]) => !["99K", "99C"].includes(s)).map(([symbol, amount]) => <div key={symbol} className="p-4 bg-slate-900/30 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{symbol} {t("f020")}</div><div className="mt-1 font-mono text-purple-300">{amount.toFixed(6)}</div></div>)}</div><div className="grid md:grid-cols-4 gap-3"><div className="p-4 border border-slate-800 rounded-xl text-xs">{t("p0272")}{governancePower(ledger)}%</div><div className="p-4 border border-slate-800 rounded-xl text-xs">{t("p0273")}{Object.keys(ledger.lpPositions).length} {t("f015")}</div><div className="p-4 border border-slate-800 rounded-xl text-xs">{t("p0275")}{ledger.nft.reports.length} {t("f016")}</div><div className="p-4 border border-slate-800 rounded-xl text-xs">{t("p0277")} {eligibilitySnapshot(ledger).ipo ? "✓" : "—"} {t("p0278")} {eligibilitySnapshot(ledger).preIpo ? "✓" : "—"}</div></div><button onClick={onReset} className="px-4 py-2 border border-rose-900 text-rose-300 rounded-lg text-xs">{t("p0279")}</button></div>}
    {active === "security" && <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{[t("p0280"), t("p0281"), t("p0282"), t("p0283"), t("p0284"), t("p0285")].map(x => <div key={x} className="p-5 bg-slate-900/30 border border-slate-800 rounded-xl"><h3 className="text-sm font-bold">{x}</h3><div className="mt-3"><Badge tone="green">{t("p0286")}</Badge></div></div>)}</div>}
  </div>;
}
function OrderList({
  orders,
  empty
}) {
  const {
    t
  } = useLang();
  if (!orders.length) return <div className="p-10 border border-dashed border-slate-800 rounded-xl text-center text-slate-500 text-xs">{t(empty)}</div>;
  return <div className="space-y-3">{orders.map(o => <div key={o.id} className="p-4 bg-slate-900/30 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3"><div><div className="flex items-center gap-2"><Badge tone={o.side === "SELL" ? "amber" : "green"}>{o.kind} · {o.side}</Badge><b className="text-sm">{t(o.name)}</b><span className="text-[10px] text-slate-500 font-mono">{o.symbol}</span></div><p className="text-[10px] text-slate-600 mt-2">{o.createdAt} · {o.id}</p></div><div className="text-right text-[11px] font-mono"><div>{o.quantity.toFixed(4)} × {o.price.toFixed(2)} {o.currency}</div><div className="text-purple-300 mt-1">{t("f013")} {o.total.toFixed(2)} {t("p0287")} {o.fee.toFixed(2)}</div><div className="text-emerald-400 mt-1">{t(o.status)}</div></div></div>)}</div>;
}
function ReservedRecordEmptyStates() {
  const {
    t
  } = useLang();
  const pending = [["NFT_PURCHASE", t("p0288")], ["NFT_STAKE", t("p0289")], ["IDO", t("p0290")], ["CLAIM", "Claim"], ["REWARD", t("p0291")]];
  return <section><div className="mb-3"><h3 className="text-sm font-bold text-slate-200">{t("p0292")}</h3><p className="text-[10px] text-slate-500 mt-1">{t("p0293")}</p></div><div className="grid grid-cols-1 md:grid-cols-2 gap-3">{pending.map(([kind, label]) => <div key={kind} className="p-4 border border-dashed border-slate-800 rounded-xl flex items-center justify-between"><div><b className="text-xs text-slate-300">{t(label)}</b><div className="text-[9px] text-slate-600 font-mono mt-1">{kind}</div></div><Badge tone="slate">{t("p0294")}</Badge></div>)}</div></section>;
}

// portable-work/app/record-system.ts
var DEMO_STORAGE_KEY = "99-labs-demo-ledgers-v5";
var LEGACY_STORAGE_KEY = "99-labs-demo-ledgers-v4";
var LEGACY_STORAGE_KEY_V3 = "99-labs-demo-ledgers-v3";
var LEGACY_STORAGE_KEY_V2 = "99-labs-demo-ledgers-v2";
var initialBalances = {
  USDT: 1e5,
  USDC: 25e3,
  ETH: 20,
  WETH: 5,
  WBTC: 1,
  BTC: 0,
  HKD: 1e5,
  "99K": 1e3,
  "99C": 500
};
function createEmptyLedger() {
  return {
    schemaVersion: 5,
    admission: {
      kyc: false,
      suitability: false,
      binding: false,
      kyt: false
    },
    membership: {
      status: "inactive",
      note: t("p0295")
    },
    genesisWhitelist: false,
    balances: {
      ...initialBalances
    },
    lockedBalances: {},
    positions: {},
    staking: {},
    lpPositions: {},
    nft: {
      available: 0,
      bound: 0,
      hosted: 0,
      nodes: [],
      hosting: [],
      reports: [],
      pendingRewards: 0,
      claimedRewards: 0
    },
    records: []
  };
}
function migrateLedger(value) {
  const base = createEmptyLedger();
  if (!value || typeof value !== "object") return base;
  const old = value;
  const legacy99M = old.balances?.["99M"] || 0;
  return {
    ...base,
    ...old,
    schemaVersion: 5,
    genesisWhitelist: Boolean(old.genesisWhitelist),
    admission: {
      ...base.admission,
      ...(old.admission || {})
    },
    membership: {
      ...base.membership,
      ...(old.membership || {})
    },
    balances: {
      ...base.balances,
      ...(old.balances || {}),
      "99K": old.balances?.["99K"] ?? base.balances["99K"] + legacy99M,
      "99C": old.balances?.["99C"] ?? base.balances["99C"]
    },
    lockedBalances: {
      ...(old.lockedBalances || {})
    },
    positions: {
      ...(old.positions || {})
    },
    staking: {
      ...(old.staking || {})
    },
    lpPositions: {
      ...(old.lpPositions || {})
    },
    nft: {
      ...base.nft,
      ...(old.nft || {}),
      nodes: old.nft?.nodes || [],
      hosting: old.nft?.hosting || [],
      reports: old.nft?.reports || []
    },
    records: old.records || []
  };
}
function migrateLedgers(value) {
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(Object.entries(value).map(([key, ledger]) => [key, migrateLedger(ledger)]));
}
var round = (value, digits = 6) => Number(value.toFixed(digits));
var id = (ledger, now) => `99L-${now.getTime()}-${String(ledger.records.length + 1).padStart(3, "0")}`;
function commit(ledger, record2, patch, message) {
  return {
    ok: true,
    message,
    record: record2,
    ledger: {
      ...ledger,
      ...patch,
      records: [record2, ...ledger.records]
    }
  };
}
function record(ledger, walletAddress, now, partial) {
  return {
    id: id(ledger, now),
    walletAddress,
    createdAt: now.toISOString(),
    ...partial
  };
}
var invalid = (ledger, message) => ({
  ok: false,
  message,
  ledger
});
function applyTokenTrade(ledger, walletAddress, asset, side, quantity, now = /* @__PURE__ */new Date()) {
  if (!Number.isFinite(quantity) || quantity <= 0) return invalid(ledger, t("p0296"));
  const current = ledger.positions[asset.tokenSymbol]?.quantity || 0;
  const gross = round(quantity * asset.tokenPrice);
  const fee = round(gross * 25e-4);
  const total = round(side === "BUY" ? gross + fee : gross - fee);
  if (side === "BUY" && total > ledger.balances.USDT) return invalid(ledger, t("p0202"));
  if (side === "SELL" && quantity > current) return invalid(ledger, t("p0203"));
  const nextQty = round(side === "BUY" ? current + quantity : current - quantity, 4);
  const positions = {
    ...ledger.positions
  };
  if (nextQty <= 1e-4) delete positions[asset.tokenSymbol];else positions[asset.tokenSymbol] = {
    symbol: asset.tokenSymbol,
    name: asset.name,
    quantity: nextQty,
    price: asset.tokenPrice
  };
  const delta = side === "BUY" ? -total : total;
  const rec = record(ledger, walletAddress, now, {
    kind: "TOKEN",
    side,
    symbol: asset.tokenSymbol,
    name: asset.name,
    quantity,
    price: asset.tokenPrice,
    fee,
    total,
    currency: "USDT",
    cashDelta: delta,
    positionDelta: side === "BUY" ? quantity : -quantity,
    status: "模拟成交"
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      USDT: round(ledger.balances.USDT + delta)
    },
    positions
  }, t("p0297"));
}
function applyIpoApplication(ledger, walletAddress, lots, now = /* @__PURE__ */new Date()) {
  if (!Number.isInteger(lots) || lots <= 0) return invalid(ledger, t("p0298"));
  const price = 3434.29,
    total = round(lots * price, 2);
  if (total > ledger.balances.HKD) return invalid(ledger, t("p0299"));
  const rec = record(ledger, walletAddress, now, {
    kind: "IPO",
    side: "APPLY",
    symbol: "09941.HK",
    name: t("f051"),
    quantity: lots,
    price,
    fee: 0,
    total,
    currency: "HKD",
    cashDelta: -total,
    positionDelta: 0,
    status: "Mock 申购已记录"
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      HKD: round(ledger.balances.HKD - total, 2)
    }
  }, t("p0301"));
}
function applyPreIpoSubscription(ledger, walletAddress, asset, amount, now = /* @__PURE__ */new Date()) {
  if (!Number.isFinite(amount) || amount < 10) return invalid(ledger, t("p0302"));
  if (amount > ledger.balances.USDT) return invalid(ledger, t("p0303"));
  const rec = record(ledger, walletAddress, now, {
    kind: "PRE-IPO",
    side: "SUBSCRIBE",
    symbol: asset.id,
    name: asset.name,
    quantity: round(amount / asset.price, 4),
    price: asset.price,
    fee: 0,
    total: amount,
    currency: "USDT",
    cashDelta: -amount,
    positionDelta: 0,
    status: "Mock 认购已记录"
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      USDT: round(ledger.balances.USDT - amount)
    }
  }, t("p0304"));
}
function applyGenesisNftPurchase(ledger, walletAddress, order, now = /* @__PURE__ */new Date()) {
  if (order.walletAddress !== walletAddress) return invalid(ledger, t("p0305"));
  if (order.mode !== "MOCK") return invalid(ledger, t("p0306"));
  if (ledger.records.some(item => item.metadata?.genesisOrderId === order.id)) return invalid(ledger, t("p0307"));
  if (order.total > ledger.balances.USDT) return invalid(ledger, t("p0303"));
  const rec = record(ledger, walletAddress, now, {
    kind: "NFT_PURCHASE",
    side: "PURCHASE",
    symbol: "99N-GENESIS",
    name: t("p0308"),
    quantity: order.quantity,
    price: round(order.total / order.quantity, 2),
    fee: 0,
    total: order.total,
    currency: "USDT",
    cashDelta: -order.total,
    positionDelta: order.quantity,
    status: "Mock 已成交并分配 99N",
    metadata: {
      genesisOrderId: order.id,
      tierSplits: JSON.stringify(order.splits),
      mode: order.mode
    }
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      USDT: round(ledger.balances.USDT - order.total, 2)
    },
    nft: {
      ...ledger.nft,
      available: ledger.nft.available + order.quantity
    }
  }, t("p0309"));
}
function applySwap(ledger, wallet, sell, buy, amount, rate, dataStatus, now = /* @__PURE__ */new Date()) {
  if (sell === "BTC" || buy === "BTC") return invalid(ledger, t("p0310"));
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(rate) || rate <= 0) return invalid(ledger, t("p0311"));
  if (ledger.balances[sell] < amount) return invalid(ledger, `${sell}${t("p0202")}`);
  const fee = round(amount * 3e-3),
    net = round(amount - fee),
    output = round(net * rate);
  const balances = {
    ...ledger.balances,
    [sell]: round(ledger.balances[sell] - amount),
    [buy]: round(ledger.balances[buy] + output)
  };
  const rec = record(ledger, wallet, now, {
    kind: "SWAP",
    side: "SWAP",
    symbol: `${sell}/${buy}`,
    name: `${sell} → ${buy}`,
    quantity: amount,
    price: rate,
    fee,
    total: output,
    currency: buy,
    cashDelta: -amount,
    positionDelta: output,
    status: `${t("p0312")}${dataStatus}`,
    metadata: {
      sell,
      buy,
      dataStatus
    }
  });
  return commit(ledger, rec, {
    balances
  }, `${t("p0313")}${output} ${buy}`);
}
function applyStake(ledger, wallet, asset, amount, now = /* @__PURE__ */new Date()) {
  if (amount <= 0 || ledger.balances[asset] < amount) return invalid(ledger, t("p0314"));
  const current = ledger.staking[asset]?.amount || 0,
    demoApy = asset === "99K" ? 4.5 : 3.2;
  const staking = {
    ...ledger.staking,
    [asset]: {
      asset,
      amount: round(current + amount),
      demoApy
    }
  };
  const rec = record(ledger, wallet, now, {
    kind: "DEFI_STAKE",
    side: "STAKE",
    symbol: asset,
    name: `${asset}${t("p0315")}`,
    quantity: amount,
    price: 0,
    fee: 0,
    total: amount,
    currency: asset,
    cashDelta: -amount,
    positionDelta: amount,
    status: `${t("p0316")}${demoApy}%`
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      [asset]: round(ledger.balances[asset] - amount)
    },
    staking
  }, t("p0317"));
}
function applyRedeem(ledger, wallet, asset, amount, now = /* @__PURE__ */new Date()) {
  const current = ledger.staking[asset]?.amount || 0;
  if (amount <= 0 || amount > current) return invalid(ledger, t("p0318"));
  const staking = {
    ...ledger.staking
  };
  const left = round(current - amount);
  if (left) staking[asset] = {
    ...ledger.staking[asset],
    amount: left
  };else delete staking[asset];
  const rec = record(ledger, wallet, now, {
    kind: "DEFI_REDEEM",
    side: "REDEEM",
    symbol: asset,
    name: `${asset}${t("p0319")}`,
    quantity: amount,
    price: 0,
    fee: 0,
    total: amount,
    currency: asset,
    cashDelta: amount,
    positionDelta: -amount,
    status: "Mock 赎回"
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      [asset]: round(ledger.balances[asset] + amount)
    },
    staking
  }, t("p0320"));
}
function applyLp(ledger, wallet, pair, assetA, assetB, amountA, amountB, sourceStatus, now = /* @__PURE__ */new Date()) {
  if (amountA <= 0 || amountB <= 0 || ledger.balances[assetA] < amountA || ledger.balances[assetB] < amountB) return invalid(ledger, t("p0321"));
  const shares = round(Math.sqrt(amountA * amountB));
  const prev = ledger.lpPositions[pair];
  const lpPositions = {
    ...ledger.lpPositions,
    [pair]: {
      pair,
      assetA,
      assetB,
      amountA: round((prev?.amountA || 0) + amountA),
      amountB: round((prev?.amountB || 0) + amountB),
      shares: round((prev?.shares || 0) + shares),
      sourceStatus
    }
  };
  const balances = {
    ...ledger.balances,
    [assetA]: round(ledger.balances[assetA] - amountA),
    [assetB]: round(ledger.balances[assetB] - amountB)
  };
  const rec = record(ledger, wallet, now, {
    kind: "LP_ADD",
    side: "ADD_LIQUIDITY",
    symbol: pair,
    name: `${pair}${t("p0322")}`,
    quantity: shares,
    price: 0,
    fee: 0,
    total: amountA + amountB,
    currency: "MIXED",
    cashDelta: 0,
    positionDelta: shares,
    status: `${t("p0323")}${sourceStatus}`
  });
  return commit(ledger, rec, {
    balances,
    lpPositions
  }, t("p0324"));
}
function removeLp(ledger, wallet, pair, now = /* @__PURE__ */new Date()) {
  const lp = ledger.lpPositions[pair];
  if (!lp) return invalid(ledger, t("p0325"));
  const balances = {
    ...ledger.balances,
    [lp.assetA]: round(ledger.balances[lp.assetA] + lp.amountA),
    [lp.assetB]: round(ledger.balances[lp.assetB] + lp.amountB)
  };
  const lpPositions = {
    ...ledger.lpPositions
  };
  delete lpPositions[pair];
  const rec = record(ledger, wallet, now, {
    kind: "LP_REMOVE",
    side: "REMOVE_LIQUIDITY",
    symbol: pair,
    name: `${pair}${t("p0322")}`,
    quantity: lp.shares,
    price: 0,
    fee: 0,
    total: lp.amountA + lp.amountB,
    currency: "MIXED",
    cashDelta: 0,
    positionDelta: -lp.shares,
    status: "Mock LP 已移除"
  });
  return commit(ledger, rec, {
    balances,
    lpPositions
  }, t("p0326"));
}
function acquireDemoNft(ledger, wallet, now = /* @__PURE__ */new Date()) {
  const rec = record(ledger, wallet, now, {
    kind: "NFT_PURCHASE",
    side: "PURCHASE",
    symbol: "NODE-NFT-C",
    name: t("p0327"),
    quantity: 1,
    price: 0,
    fee: 0,
    total: 0,
    currency: "TBD",
    cashDelta: 0,
    positionDelta: 1,
    status: "Demo 测试领取 · 正式售价Pending"
  });
  return commit(ledger, rec, {
    nft: {
      ...ledger.nft,
      available: ledger.nft.available + 1
    }
  }, t("p0328"));
}
function bindNode(ledger, wallet, now = /* @__PURE__ */new Date()) {
  if (ledger.nft.available < 1) return invalid(ledger, t("p0329"));
  const node = {
    id: `NODE-${now.getTime()}`,
    nftCount: 1,
    status: "running",
    tasks: 0,
    deviceStatus: "online"
  };
  const rec = record(ledger, wallet, now, {
    kind: "NFT_BIND",
    side: "BIND",
    symbol: node.id,
    name: t("p0330"),
    quantity: 1,
    price: 0,
    fee: 0,
    total: 0,
    currency: "NFT",
    cashDelta: 0,
    positionDelta: 0,
    status: "Mock 设备绑定并启动"
  });
  return commit(ledger, rec, {
    nft: {
      ...ledger.nft,
      available: ledger.nft.available - 1,
      bound: ledger.nft.bound + 1,
      nodes: [node, ...ledger.nft.nodes]
    }
  }, t("p0331"));
}
function runNodeTask(ledger, wallet, target, targetId, kind = "HASH", result = "通过", now = /* @__PURE__ */new Date()) {
  let nft = {
    ...ledger.nft
  };
  const severity = result === "文件不匹配" ? "critical" : result === "离线" || result === "过期" ? "warning" : "normal";
  const report = {
    id: `CHECK-${now.getTime()}-${ledger.nft.reports.length + 1}`,
    targetId,
    target,
    kind,
    result,
    severity,
    checkedAt: now.toISOString(),
    sourceLabel: `${t("p0332")}${String(ledger.nft.reports.length + 1).padStart(4, "0")}`,
    evidence: kind === "HASH" ? t("p0333") : kind === "AVAILABILITY" ? t("p0334") : kind === "FRESHNESS" ? t("p0335") : t("p0336")
  };
  if (target === "node") {
    const found = nft.nodes.find(n => n.id === targetId && n.status === "running");
    if (!found) return invalid(ledger, t("p0337"));
    nft = {
      ...nft,
      nodes: nft.nodes.map(n => n.id === targetId ? {
        ...n,
        tasks: n.tasks + 1,
        deviceStatus: result === "离线" ? "offline" : "online"
      } : n),
      reports: [report, ...nft.reports],
      pendingRewards: round(nft.pendingRewards + 1)
    };
  } else {
    const found = nft.hosting.find(h => h.id === targetId);
    if (!found) return invalid(ledger, t("p0338"));
    nft = {
      ...nft,
      hosting: nft.hosting.map(h => h.id === targetId ? {
        ...h,
        tasks: h.tasks + 1
      } : h),
      reports: [report, ...nft.reports],
      pendingRewards: round(nft.pendingRewards + found.rewardParameter)
    };
  }
  const rec = record(ledger, wallet, now, {
    kind: "NODE_TASK",
    side: "RUN_TASK",
    symbol: targetId,
    name: target === "node" ? t("p0339") : t("p0340"),
    quantity: 1,
    price: 0,
    fee: 0,
    total: 0,
    currency: "99K",
    cashDelta: 0,
    positionDelta: 0,
    status: `Mock ${result}${t("p0341")}`,
    metadata: {
      reportId: report.id,
      checkerKind: kind,
      checkerResult: result,
      authorizedMock: true
    }
  });
  return commit(ledger, rec, {
    nft
  }, t("p0342"));
}
var HOSTING_TIERS = {
  S: {
    nftCount: 999,
    days: 365,
    rewardParameter: 20
  },
  A: {
    nftCount: 99,
    days: 180,
    rewardParameter: 10
  },
  B: {
    nftCount: 9,
    days: 90,
    rewardParameter: 5
  },
  C: {
    nftCount: 1,
    days: 30,
    rewardParameter: 1
  }
};
function startHosting(ledger, wallet, tier, now = /* @__PURE__ */new Date()) {
  const spec = HOSTING_TIERS[tier];
  if (ledger.nft.available < spec.nftCount) return invalid(ledger, `${tier}${t("p0343")}${spec.nftCount}${t("p0344")}`);
  const matures = new Date(now.getTime() + spec.days * 864e5);
  const hosting = {
    id: `HOST-${now.getTime()}`,
    tier,
    nftCount: spec.nftCount,
    days: spec.days,
    rewardParameter: spec.rewardParameter,
    startedAt: now.toISOString(),
    maturesAt: matures.toISOString(),
    mature: false,
    tasks: 0
  };
  const rec = record(ledger, wallet, now, {
    kind: "NFT_HOST",
    side: "HOST",
    symbol: tier,
    name: `${tier}${t("p0345")}`,
    quantity: spec.nftCount,
    price: 0,
    fee: 0,
    total: 0,
    currency: "NFT",
    cashDelta: 0,
    positionDelta: 0,
    status: `${t("p0346")}${spec.days}${t("p0347")}${spec.rewardParameter}${t("p0348")}`
  });
  return commit(ledger, rec, {
    nft: {
      ...ledger.nft,
      available: ledger.nft.available - spec.nftCount,
      hosted: ledger.nft.hosted + spec.nftCount,
      hosting: [hosting, ...ledger.nft.hosting]
    }
  }, t("p0349"));
}
function matureHosting(ledger, idValue) {
  return {
    ...ledger,
    nft: {
      ...ledger.nft,
      hosting: ledger.nft.hosting.map(h => h.id === idValue ? {
        ...h,
        mature: true
      } : h)
    }
  };
}
function stopHosting(ledger, wallet, idValue, now = /* @__PURE__ */new Date()) {
  const hosting = ledger.nft.hosting.find(h => h.id === idValue);
  if (!hosting) return invalid(ledger, t("p0338"));
  if (!hosting.mature && new Date(hosting.maturesAt) > now) return invalid(ledger, t("p0350"));
  const rec = record(ledger, wallet, now, {
    kind: "NFT_UNHOST",
    side: "UNHOST",
    symbol: hosting.tier,
    name: `${hosting.tier}${t("p0345")}`,
    quantity: hosting.nftCount,
    price: 0,
    fee: 0,
    total: 0,
    currency: "NFT",
    cashDelta: 0,
    positionDelta: 0,
    status: "Mock 托管到期解锁"
  });
  return commit(ledger, rec, {
    nft: {
      ...ledger.nft,
      available: ledger.nft.available + hosting.nftCount,
      hosted: ledger.nft.hosted - hosting.nftCount,
      hosting: ledger.nft.hosting.filter(h => h.id !== idValue)
    }
  }, t("p0351"));
}
function claimNodeRewards(ledger, wallet, now = /* @__PURE__ */new Date()) {
  if (ledger.nft.pendingRewards <= 0) return invalid(ledger, t("p0352"));
  const amount = ledger.nft.pendingRewards;
  const rec = record(ledger, wallet, now, {
    kind: "CLAIM",
    side: "CLAIM",
    symbol: "99K",
    name: t("p0353"),
    quantity: amount,
    price: 0,
    fee: 0,
    total: amount,
    currency: "99K",
    cashDelta: amount,
    positionDelta: amount,
    status: "Mock 奖励领取"
  });
  return commit(ledger, rec, {
    balances: {
      ...ledger.balances,
      "99K": ledger.balances["99K"] + amount
    },
    nft: {
      ...ledger.nft,
      pendingRewards: 0,
      claimedRewards: ledger.nft.claimedRewards + amount
    }
  }, t("p0354"));
}
function castGovernanceVote(ledger, wallet, proposalId, proposalName, choice, votingPower, now = /* @__PURE__ */new Date()) {
  if (ledger.records.some(item => item.kind === "GOVERNANCE_VOTE" && item.metadata?.proposalId === proposalId)) return invalid(ledger, t("p0355"));
  if (votingPower <= 0) return invalid(ledger, t("p0356"));
  const rec = record(ledger, wallet, now, {
    kind: "GOVERNANCE_VOTE",
    side: "VOTE",
    symbol: proposalId,
    name: proposalName,
    quantity: votingPower,
    price: 0,
    fee: 0,
    total: 0,
    currency: "VOTING_POWER",
    cashDelta: 0,
    positionDelta: 0,
    status: `${t("p0357")}${choice}`,
    metadata: {
      proposalId,
      choice,
      votingPower
    }
  });
  return commit(ledger, rec, {}, t("p0358"));
}

// portable-work/app/trade-earn.tsx
import { useEffect as useEffect4, useState as useState5 } from "react";

// portable-work/app/launchpad.tsx
import { useEffect as useEffect3, useState as useState4 } from "react";

// portable-work/app/genesis-sale-ui.tsx
import { useEffect as useEffect2, useMemo as useMemo2, useState as useState3 } from "react";

// portable-work/app/genesis-sale.ts
var GENESIS_SALE_STORAGE_KEY = "99-labs-genesis-sale-v1";
var GENESIS_TIER_COUNT = 99;
var GENESIS_SUPPLY_PER_TIER = 999;
var GENESIS_TOTAL_SUPPLY = GENESIS_TIER_COUNT * GENESIS_SUPPLY_PER_TIER;
var GENESIS_START_PRICE = 500;
var GENESIS_END_PRICE = 7e3;
var GENESIS_PRICE_RATIO = Math.pow(GENESIS_END_PRICE / GENESIS_START_PRICE, 1 / (GENESIS_TIER_COUNT - 1));
var money = value => Number(value.toFixed(2));
var genesisTierPrice = tier => money(GENESIS_START_PRICE * Math.pow(GENESIS_PRICE_RATIO, tier - 1));
var genesisTierLimit = tier => {
  if (tier === 1) return 5;
  if (tier === 2) return 10;
  if (tier === 3) return 15;
  if (tier === 4) return 30;
  if (tier === 5) return 50;
  if (tier === 6) return 100;
  if (tier <= 10) return 200;
  if (tier <= 41) return 500;
  return null;
};
var GENESIS_TIERS = Array.from({
  length: GENESIS_TIER_COUNT
}, (_, index) => {
  const tier = index + 1;
  const price = genesisTierPrice(tier);
  return {
    tier,
    price,
    supply: GENESIS_SUPPLY_PER_TIER,
    theoreticalRaise: money(price * GENESIS_SUPPLY_PER_TIER),
    phase: tier === 1 ? "Whitelist" : "Public",
    walletLimit: genesisTierLimit(tier)
  };
}).map((item, index, all) => ({
  ...item,
  cumulativeRaise: money(all.slice(0, index + 1).reduce((sum, tier) => sum + tier.theoreticalRaise, 0))
}));
var GENESIS_THEORETICAL_RAISE = money(GENESIS_TIERS.reduce((sum, tier) => sum + tier.theoreticalRaise, 0));
var GENESIS_REFERENCE_RAISE = 245120251;
var GENESIS_REFERENCE_DIFFERENCE = money(GENESIS_THEORETICAL_RAISE - GENESIS_REFERENCE_RAISE);
function createGenesisSaleState() {
  return {
    schemaVersion: 1,
    soldByTier: Array(GENESIS_TIER_COUNT).fill(0),
    orders: []
  };
}
function migrateGenesisSaleState(value) {
  const base = createGenesisSaleState();
  if (!value || typeof value !== "object") return base;
  const old = value;
  return {
    schemaVersion: 1,
    soldByTier: Array.from({
      length: GENESIS_TIER_COUNT
    }, (_, index) => Math.max(0, Math.min(GENESIS_SUPPLY_PER_TIER, Number(old.soldByTier?.[index]) || 0))),
    orders: Array.isArray(old.orders) ? old.orders : []
  };
}
function currentGenesisTier(state) {
  const index = state.soldByTier.findIndex(sold => sold < GENESIS_SUPPLY_PER_TIER);
  return index < 0 ? GENESIS_TIER_COUNT : index + 1;
}
function genesisAllocated(state) {
  return state.soldByTier.reduce((sum, value) => sum + value, 0);
}
function genesisRevenue(state) {
  return money(state.orders.reduce((sum, order) => sum + order.total, 0));
}
function walletTierPurchased(state, walletAddress, tier) {
  return state.orders.filter(order => order.walletAddress === walletAddress && order.mode === "MOCK").flatMap(order => order.splits).filter(split => split.tier === tier).reduce((sum, split) => sum + split.quantity, 0);
}
function previewGenesisPurchase(state, walletAddress, quantity, whitelist) {
  if (!walletAddress) return {
    ok: false,
    message: t("p0359")
  };
  if (!Number.isInteger(quantity) || quantity <= 0) return {
    ok: false,
    message: t("p0360")
  };
  let tier = currentGenesisTier(state);
  if (tier > GENESIS_TIER_COUNT || genesisAllocated(state) >= GENESIS_TOTAL_SUPPLY) return {
    ok: false,
    message: t("p0361")
  };
  if (tier === 1 && !whitelist) return {
    ok: false,
    message: t("p0362")
  };
  let left = quantity;
  const splits = [];
  while (left > 0 && tier <= GENESIS_TIER_COUNT) {
    const inventory = GENESIS_SUPPLY_PER_TIER - state.soldByTier[tier - 1] - splits.filter(split => split.tier === tier).reduce((sum, split) => sum + split.quantity, 0);
    if (inventory <= 0) {
      tier += 1;
      continue;
    }
    const limit = genesisTierLimit(tier);
    const already = walletTierPurchased(state, walletAddress, tier);
    const limitRemaining = limit === null ? Number.POSITIVE_INFINITY : Math.max(0, limit - already);
    if (limitRemaining <= 0) return {
      ok: false,
      message: `${t("p0363")}${tier}${t("p0364")}${limit}${t("p0365")}`
    };
    const take = Math.min(left, inventory, limitRemaining);
    const unitPrice = genesisTierPrice(tier);
    splits.push({
      tier,
      quantity: take,
      unitPrice,
      subtotal: money(unitPrice * take)
    });
    left -= take;
    if (left > 0 && take === limitRemaining && limit !== null && inventory > take) return {
      ok: false,
      message: `${t("p0366")}${tier}${t("p0367")}${limit}${t("p0368")}`
    };
    if (left > 0) tier += 1;
  }
  if (left > 0) return {
    ok: false,
    message: t("p0369")
  };
  return {
    ok: true,
    quantity,
    total: money(splits.reduce((sum, split) => sum + split.subtotal, 0)),
    splits,
    currentTier: currentGenesisTier(state)
  };
}
function commitGenesisPurchase(state, walletAddress, quantity, whitelist, now = /* @__PURE__ */new Date()) {
  const preview = previewGenesisPurchase(state, walletAddress, quantity, whitelist);
  if (!preview.ok) return {
    ok: false,
    message: preview.message,
    state
  };
  const soldByTier = [...state.soldByTier];
  preview.splits.forEach(split => {
    soldByTier[split.tier - 1] += split.quantity;
  });
  const order = {
    id: `99N-${now.getTime()}-${state.orders.length + 1}`,
    walletAddress,
    quantity,
    total: preview.total,
    createdAt: now.toISOString(),
    splits: preview.splits,
    mode: "MOCK",
    status: "Mock 已成交并分配 99N"
  };
  return {
    ok: true,
    message: t("p0370"),
    order,
    state: {
      schemaVersion: 1,
      soldByTier,
      orders: [order, ...state.orders]
    }
  };
}
function tierStatus(state, tier) {
  const current = currentGenesisTier(state);
  if (state.soldByTier[tier - 1] >= GENESIS_SUPPLY_PER_TIER) return t("p0371");
  if (tier === current) return t("p0372");
  if (tier < current) return t("p0373");
  return t("p0374");
}

// portable-work/app/genesis-sale-ui.tsx
var usd = value => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2
}).format(value);
var integer = value => new Intl.NumberFormat("en-US").format(value);
function GenesisSalePanel({
  ledger,
  walletAddress,
  replaceLedger,
  requireAdmission,
  onNavigate
}) {
  const {
    t
  } = useLang();
  const [state, setState] = useState3(createGenesisSaleState()),
    [loaded, setLoaded] = useState3(false),
    [quantity, setQuantity] = useState3("1"),
    [segment, setSegment] = useState3(0),
    [notice, setNotice] = useState3(""),
    [mode, setMode] = useState3("MOCK");
  useEffect2(() => {
    try {
      const raw = localStorage.getItem(GENESIS_SALE_STORAGE_KEY);
      if (raw) setState(migrateGenesisSaleState(JSON.parse(raw)));
    } catch {} finally {
      setLoaded(true);
    }
  }, []);
  useEffect2(() => {
    if (loaded) localStorage.setItem(GENESIS_SALE_STORAGE_KEY, JSON.stringify(state));
  }, [loaded, state]);
  const current = currentGenesisTier(state),
    allocated = genesisAllocated(state),
    currentSpec = GENESIS_TIERS[current - 1],
    preview = useMemo2(() => previewGenesisPurchase(state, walletAddress, Number(quantity), ledger.genesisWhitelist), [state, walletAddress, quantity, ledger.genesisWhitelist]);
  const buy = () => requireAdmission(() => {
    const sale = commitGenesisPurchase(state, walletAddress, Number(quantity), ledger.genesisWhitelist);
    if (!sale.ok) {
      setNotice(sale.message);
      return;
    }
    const posted = applyGenesisNftPurchase(ledger, walletAddress, sale.order);
    if (!posted.ok) {
      setNotice(posted.message);
      return;
    }
    setState(sale.state);
    replaceLedger(posted.ledger);
    setNotice(`${sale.message}；${sale.order.splits.map(split => `Tier ${split.tier} × ${split.quantity}`).join(" + ")}`);
  });
  const visible = GENESIS_TIERS.slice(segment * 33, segment * 33 + 33);
  return <div className="space-y-6"><div className="p-6 border border-purple-700/60 bg-gradient-to-br from-purple-950/30 to-slate-950 rounded-2xl"><div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"><div><span className="text-[10px] text-purple-400 font-mono">{t("p0375")}</span><h3 className="text-2xl font-black mt-2">{t("p0376")}</h3><p className="text-xs text-slate-400 mt-2">{t("p0377")}</p></div><div className="flex flex-wrap gap-2"><button onClick={() => onNavigate("nft-nodes", "market")} className="px-3 py-2 rounded-lg text-xs border border-slate-700">{t("nftNodes")}</button><button onClick={() => onNavigate("account", "assets")} className="px-3 py-2 rounded-lg text-xs border border-slate-700">{t("myAccount")}</button><button onClick={() => setMode("MOCK")} className={`px-4 py-2 rounded-lg text-xs border ${mode === "MOCK" ? "bg-purple-600 border-purple-600" : "border-slate-700"}`}>{t("p0379")}</button><button onClick={() => setMode("SEPOLIA")} className={`px-4 py-2 rounded-lg text-xs border ${mode === "SEPOLIA" ? "bg-purple-600 border-purple-600" : "border-slate-700"}`}>{t("p0380")}</button></div></div></div>
  {mode === "MOCK" ? <><div className="p-5 border border-blue-900/50 bg-blue-950/10 rounded-xl"><b>{t("p0381")}</b><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mt-4">{[[t("p0382"), t("p0383")], [t("p0384"), t("p0385")], [t("p0386"), t("p0387")], [t("p0388"), t("p0389")], [t("p0390"), t("p0391")], [t("p0392"), t("p0393")]].map(([title, text]) => <div key={title} className="p-3 bg-slate-950 rounded-lg"><b className="text-[10px] text-purple-300">{t(title)}</b><p className="mt-2 text-[9px] text-slate-500 leading-relaxed">{t(text)}</p></div>)}</div><p className="mt-4 text-[10px] text-amber-200">{t("p0394")}</p></div><div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">{[[t("p0395"), current], [t("p0396"), usd(currentSpec?.price || GENESIS_END_PRICE)], [t("p0397"), current < 99 ? usd(GENESIS_TIERS[current].price) : "—"], [t("p0398"), integer(GENESIS_SUPPLY_PER_TIER - (state.soldByTier[current - 1] || 0))], [t("p0399"), integer(GENESIS_TOTAL_SUPPLY)], [t("p0400"), integer(allocated)], [t("p0401"), current === 1 ? "Whitelist" : "Public"], [t("p0402"), `$${(GENESIS_THEORETICAL_RAISE / 1e6).toFixed(3)}M`]].map(([label, value]) => <div key={String(label)} className="p-3 border border-slate-800 rounded-xl bg-slate-900/30"><div className="text-[9px] text-slate-500">{t(label)}</div><div className="mt-2 text-xs font-mono text-purple-300">{value}</div></div>)}</div>
  <div className="p-5 border border-slate-800 rounded-xl"><div className="flex justify-between"><div><b>{t("p0403")}</b><p className="text-[10px] text-slate-500 mt-1">{t("p0404")} {((GENESIS_PRICE_RATIO - 1) * 100).toFixed(4)}%</p></div><span className="text-[9px] text-amber-300">{t("p0405")}</span></div><div className="relative h-48 mt-5 flex items-end gap-[2px] border-l border-b border-slate-700 p-2">{GENESIS_TIERS.map(tier => <div key={tier.tier} title={`Tier ${tier.tier}: ${usd(tier.price)}`} className={`flex-1 min-w-[2px] rounded-t ${tier.tier === current ? "bg-amber-300" : "bg-gradient-to-t from-purple-800 to-purple-400"}`} style={{
            height: `${Math.max(2, tier.price / GENESIS_END_PRICE * 100)}%`
          }} />)}<span className="absolute left-2 bottom-2 text-[9px]">T1 $500</span><span className="absolute left-[24%] bottom-[24%] text-[9px] text-slate-300">T26</span><span className="absolute left-[41%] bottom-[34%] text-[9px] text-amber-300">{t("p0406")}</span><span className="absolute left-[49%] bottom-[40%] text-[9px] text-slate-300">T50</span><span className="absolute right-2 top-1 text-[9px]">T99 $7,000</span></div></div>
  <div className="grid lg:grid-cols-[1.3fr_.7fr] gap-5"><div className="border border-slate-800 rounded-xl overflow-hidden"><div className="flex gap-2 p-4 border-b border-slate-800">{[t("p0407"), t("p0408"), t("p0409")].map((label, index) => <button key={label} onClick={() => setSegment(index)} className={`px-3 py-1.5 rounded-lg text-[10px] ${segment === index ? "bg-purple-600" : "bg-slate-900 text-slate-400"}`}>{t(label)}</button>)}</div><div className="overflow-x-auto max-h-[520px]"><table className="w-full min-w-[720px] text-[10px]"><thead className="sticky top-0 bg-slate-950"><tr className="text-slate-500"><th className="p-3 text-left">{t("p0410")}</th><th>{t("p0411")}</th><th>{t("p0412")}</th><th>{t("p0413")}</th><th>{t("p0414")}</th><th>{t("p0401")}</th><th>{t("p0415")}</th><th>{t("p0248")}</th></tr></thead><tbody>{visible.map(tier => <tr key={tier.tier} className={`border-t border-slate-900 text-center ${tier.tier === current ? "bg-purple-950/30" : ""}`}><td className="p-3 text-left font-bold">{tier.tier}</td><td>{usd(tier.price)}</td><td>{state.soldByTier[tier.tier - 1]} / {GENESIS_SUPPLY_PER_TIER - state.soldByTier[tier.tier - 1]}</td><td>{usd(tier.theoreticalRaise)}</td><td>{usd(tier.cumulativeRaise)}</td><td>{t(tier.phase)}</td><td>{tier.walletLimit ?? t("p0416")}</td><td>{tierStatus(state, tier.tier)}</td></tr>)}</tbody></table></div></div>
  <div className="space-y-4"><div className="p-5 border border-purple-800/60 rounded-xl"><div className="flex justify-between"><b>{t("p0417")}</b><span className={ledger.genesisWhitelist ? "text-emerald-300" : "text-slate-500"}>{ledger.genesisWhitelist ? t("p0418") : t("p0419")}</span></div><button onClick={() => walletAddress ? replaceLedger({
              ...ledger,
              genesisWhitelist: !ledger.genesisWhitelist
            }) : setNotice(t("p0359"))} className="mt-3 w-full py-2 border border-slate-700 rounded-lg text-[10px]">{ledger.genesisWhitelist ? t("p0420") : t("p0421")}</button><div className="mt-4 text-[10px] text-slate-500 space-y-1"><p>{t("p0395")} {current} · {usd(currentSpec?.price || 0)}</p><p>{t("p0422")}{usd(ledger.balances.USDT)}</p><p>{t("p0423")}{currentSpec?.walletLimit ?? t("p0424")}</p><p>{t("p0425")}{usd(genesisRevenue(state))}</p></div><input value={quantity} onChange={event => setQuantity(event.target.value)} inputMode="numeric" className="w-full mt-4 bg-slate-950 border border-slate-700 rounded-lg p-3" aria-label={t("p0426")} /><div className="mt-3 p-3 bg-slate-950 rounded-lg text-[10px]"><b>{t("p0427")}</b>{preview.ok ? <><p className="mt-2">{t("p0428")}{usd(preview.total)}</p>{preview.splits.map(split => <p key={split.tier} className="text-slate-400 mt-1">{t("p0410")} {split.tier}: {split.quantity} × {usd(split.unitPrice)} = {usd(split.subtotal)}</p>)}</> : <p className="mt-2 text-amber-300">{t(preview.message)}</p>}</div><button onClick={buy} disabled={!preview.ok} className="w-full mt-3 py-3 bg-purple-600 disabled:bg-slate-800 rounded-xl font-bold">{t("p0429")}</button></div><div className="p-4 border border-amber-900/50 bg-amber-950/10 rounded-xl text-[10px] text-amber-200">{t("p0430")}</div></div></div></> : <SepoliaPanel />}{notice && <p className="text-xs text-purple-300">{t(notice)}</p>}</div>;
}
function SepoliaPanel() {
  const {
    t
  } = useLang();
  const [address, setAddress] = useState3(""),
    [status, setStatus] = useState3(t("p0250")),
    [signed, setSigned] = useState3(false);
  const eth = () => window.ethereum;
  const connect = async () => {
    try {
      const provider = eth();
      if (!provider) {
        setStatus(t("p0431"));
        return;
      }
      const accounts = await provider.request({
        method: "eth_requestAccounts"
      });
      setAddress(accounts[0] || "");
      setStatus(t("walletConnected"));
    } catch {
      setStatus(t("p0433"));
    }
  };
  const switchNetwork = async () => {
    try {
      await eth()?.request({
        method: "wallet_switchEthereumChain",
        params: [{
          chainId: "0xaa36a7"
        }]
      });
      setStatus(t("p0434"));
    } catch {
      setStatus(t("p0435"));
    }
  };
  const sign = async () => {
    try {
      if (!address) return setStatus(t("p0244"));
      await eth()?.request({
        method: "personal_sign",
        params: [t("p0436"), address]
      });
      setSigned(true);
      setStatus(t("p0437"));
    } catch {
      setStatus(t("p0438"));
    }
  };
  return <div className="grid lg:grid-cols-2 gap-5"><div className="p-5 border border-blue-900/60 rounded-xl"><div className="flex justify-between"><b>{t("p0439")}</b><span className="text-[9px] text-amber-300">{t("p0440")}</span></div><p className="mt-3 text-[10px] text-slate-500">{t("p0441")}</p><div className="grid grid-cols-3 gap-2 mt-4"><button onClick={connect} className="py-2 bg-slate-800 rounded-lg text-[10px]">{t("p0442")}</button><button onClick={switchNetwork} className="py-2 bg-slate-800 rounded-lg text-[10px]">{t("p0443")}</button><button onClick={sign} className="py-2 bg-slate-800 rounded-lg text-[10px]">{t("p0444")}</button></div><p className="mt-3 text-[10px] text-blue-300">{t(status)}</p><p className="mt-1 text-[9px] text-slate-600 break-all">{address || t("p0445")} {signed ? t("p0446") : ""}</p><button disabled className="w-full mt-4 py-3 bg-slate-800 text-slate-500 rounded-xl">{t("p0447")}</button></div><div className="p-5 border border-slate-800 rounded-xl text-[10px] text-slate-500 space-y-3"><b className="text-slate-200">{t("p0448")}</b><p>{t("p0449")}</p><p>{t("p0450")}</p><p>{t("p0451")}</p><p>{t("p0452")}</p><p>{t("p0453")}</p><a href="https://sepolia.etherscan.io/" target="_blank" rel="noreferrer" className="text-blue-300">{t("p0454")}</a></div></div>;
}
function ResonancePanel() {
  const {
    t
  } = useLang();
  return <div className="space-y-5"><div className="p-6 border border-purple-800/60 rounded-2xl"><span className="text-[10px] text-purple-400">{t("p0455")}</span><h3 className="text-xl font-bold mt-2">{t("p0456")}</h3><p className="text-xs text-slate-400 mt-3">{t("p0457")}</p></div><div className="grid md:grid-cols-2 gap-4"><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0458")}</b><p className="mt-3 text-[10px] text-slate-500">{t("p0459")}</p></div><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0460")}</b><p className="mt-3 text-[10px] text-slate-500">{t("p0461")}</p></div></div><div className="p-4 border border-amber-900/50 rounded-xl text-[10px] text-amber-200">{t("p0462")}</div></div>;
}
function GenesisSaleDocs() {
  const {
    t
  } = useLang();
  return <div><h2 className="text-xl font-bold">{t("p0463")}</h2><p className="mt-3 text-xs text-slate-400 leading-relaxed">{t("p0464")}</p><div className="grid md:grid-cols-4 gap-3 mt-6">{[[t("p0465"), "$500"], [t("p0466"), "$7,000"], [t("p0467"), `${((GENESIS_PRICE_RATIO - 1) * 100).toFixed(6)}%`], [t("p0468"), usd(GENESIS_THEORETICAL_RAISE)]].map(([label, value]) => <div key={label} className="p-4 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{t(label)}</div><div className="mt-2 text-purple-300 font-mono">{value}</div></div>)}</div><div className="mt-6 p-5 border border-amber-900/50 rounded-xl text-xs"><b>{t("p0469")}</b><p className="mt-2 text-slate-400">{t("p0470")} {usd(GENESIS_TIERS[41].price)}{t("p0471")} {usd(GENESIS_TIERS[49].price)}{t("p0472")} {usd(GENESIS_THEORETICAL_RAISE)}{t("p0473")} {usd(GENESIS_REFERENCE_RAISE)} {t("p0474")} {usd(Math.abs(GENESIS_REFERENCE_DIFFERENCE))}{t("p0475")}</p></div><a href={REFERENCE_IMAGE} onClick={openReferenceImage} target="_blank" rel="noreferrer" className="block mt-6"><img src={REFERENCE_IMAGE} alt={t("p0476")} className="w-full border border-slate-800 rounded-xl" /><span className="block mt-2 text-[10px] text-purple-300">{t("p0477")}</span></a><div className="mt-7 overflow-x-auto max-h-[560px] border border-slate-800 rounded-xl"><table className="w-full min-w-[720px] text-[10px]"><thead className="sticky top-0 bg-slate-950"><tr><th className="p-3 text-left">{t("p0410")}</th><th>{t("p0411")}</th><th>{t("p0478")}</th><th>{t("p0413")}</th><th>{t("p0479")}</th><th>{t("p0401")}</th><th>{t("p0367")}</th></tr></thead><tbody>{GENESIS_TIERS.map(tier => <tr key={tier.tier} className="border-t border-slate-900 text-center"><td className="p-3 text-left">{tier.tier}</td><td>{usd(tier.price)}</td><td>{tier.supply}</td><td>{usd(tier.theoreticalRaise)}</td><td>{usd(tier.cumulativeRaise)}</td><td>{t(tier.phase)}</td><td>{tier.walletLimit ?? t("p0480")}</td></tr>)}</tbody></table></div><div className="grid md:grid-cols-2 gap-4 mt-7"><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0481")}</b><p className="mt-3 text-[10px] text-slate-500">{t("p0482")}</p></div><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0483")}</b><p className="mt-3 text-[10px] text-slate-500">{t("p0484")}</p></div></div></div>;
}
var REFERENCE_IMAGE = "data:image/png;base64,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";

// portable-work/app/launchpad.tsx
var money2 = amount => amount === null ? "Pending" : `$${amount.toLocaleString("en-US")}`;
var emptyFeed = () => ({
  status: "ERROR",
  provider: "DAO Maker",
  sourceUrl: "https://app.daomaker.com/launchpad",
  lastAttempt: (/* @__PURE__ */new Date()).toISOString(),
  lastSuccessfulUpdate: null,
  refreshPlan: t("p0485"),
  window: {
    from: "—",
    to: "—",
    asOf: (/* @__PURE__ */new Date()).toISOString()
  },
  recentProjects: [],
  futureProjects: [],
  historicalProjects: [],
  error: t("p0486")
});
function ProjectCard2({
  project
}) {
  const {
    t
  } = useLang();
  return <a href={project.officialUrl} target="_blank" rel="noreferrer" className="block p-5 border border-slate-800 rounded-xl bg-slate-950/30 hover:border-purple-700 transition-colors">
    <div className="flex items-start justify-between gap-3"><b>{t(project.name)}</b><span className="text-[9px] text-emerald-300 border border-emerald-900 px-2 py-1 rounded-full">{t("p0487")}</span></div>
    <p className="text-[10px] text-slate-400 mt-3 leading-relaxed">{t(project.summary)}</p>
    <div className="grid grid-cols-2 gap-2 mt-4 text-[10px]"><span className="text-slate-500">{t("p0488")}</span><span>{money2(project.raiseAmount)}</span><span className="text-slate-500">{t("p0489")}</span><span>{project.publishedAllocation || project.vesting || "Pending"}</span></div>
    <p className="text-[9px] text-slate-600 mt-4">{t("p0490")} {new Date(project.verifiedAt).toLocaleString("en-US")} {t("p0491")}</p>
  </a>;
}
function SourceState({
  feed,
  loading,
  refresh
}) {
  const {
    t
  } = useLang();
  return <div className="p-4 border border-slate-800 rounded-xl">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><b>{t("p0492")}</b><p className="text-[10px] text-slate-500 mt-1">{feed?.refreshPlan || t("p0493")}</p></div><button onClick={refresh} disabled={loading} className="px-3 py-2 bg-slate-800 disabled:opacity-50 rounded-lg text-[10px]">{loading ? t("p0494") : t("p0495")}</button></div>
    <div className="mt-3 text-[10px] text-slate-500 space-y-1"><p>{t("p0496")}{feed?.status || t("p0497")} {t("p0498")}{feed?.lastAttempt || "—"}</p><p>{t("p0499")}{feed?.lastSuccessfulUpdate || t("p0500")}</p><p>{t("p0501")}<a href={feed?.sourceUrl || "https://app.daomaker.com/launchpad"} target="_blank" rel="noreferrer" className="text-blue-300">{t("p0502")}</a></p>{feed?.error && <p className="text-amber-300">{feed.error}</p>}</div>
  </div>;
}
function Plaza({
  feed,
  loading,
  refresh
}) {
  const {
    t
  } = useLang();
  const live = [...(feed?.recentProjects || []), ...(feed?.futureProjects || [])];
  return <div className="space-y-5"><SourceState feed={feed} loading={loading} refresh={refresh} />
    <div><div className="flex items-end justify-between mb-3"><div><b>{t("p0503")}</b><p className="text-[10px] text-slate-500 mt-1">{t("p0504")}</p></div><span className="text-[9px] text-slate-500">{feed ? `${feed.window.from} → ${feed.window.to}` : "—"}</span></div>{live.length ? <div className="grid md:grid-cols-3 gap-4">{live.map(project => <ProjectCard2 key={project.id} project={project} />)}</div> : <div className="p-8 border border-dashed border-slate-800 rounded-xl text-center text-xs text-slate-500">{t("p0505")}</div>}</div>
    <div><b>{t("p0506")}</b><p className="text-[10px] text-slate-500 mt-1 mb-3">{t("p0507")}</p><div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">{(feed?.historicalProjects || []).map(project => <ProjectCard2 key={project.id} project={project} />)}</div></div>
  </div>;
}
function Calendar({
  feed
}) {
  const {
    t
  } = useLang();
  const projects = [...(feed?.recentProjects || []), ...(feed?.futureProjects || [])];
  return <div className="space-y-4"><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0508")}</b><p className="text-[10px] text-slate-500 mt-2">{t("p0509")}{feed ? `${feed.window.from}${t("p0510")}${feed.window.to}` : t("p0511")}{t("p0512")}</p></div>{projects.length ? <div className="grid md:grid-cols-3 gap-4">{projects.map(project => <ProjectCard2 key={project.id} project={project} />)}</div> : <div className="p-10 border border-dashed border-slate-800 rounded-xl text-center"><b className="text-sm">{t("p0513")}</b><p className="text-[10px] text-slate-500 mt-2">{t("p0514")}</p></div>}</div>;
}
function Records({
  records
}) {
  const {
    t
  } = useLang();
  const related = records.filter(item => item.kind === "NFT_PURCHASE" || item.kind === "LAUNCHPAD" || item.kind === "CLAIM");
  return <div className="space-y-3"><div className="p-4 border border-amber-900/50 bg-amber-950/10 rounded-xl text-[10px] text-amber-200">{t("p0515")}</div>{related.length ? related.map(item => <div key={item.id} className="p-4 border border-slate-800 rounded-xl"><div className="flex justify-between gap-3 text-xs"><b>{t(item.name)}</b><span className="text-purple-300">{t(item.status)}</span></div><p className="text-[10px] text-slate-500 mt-2">{item.quantity} · {item.total} {item.currency} · {new Date(item.createdAt).toLocaleString("en-US")}</p></div>) : <div className="p-10 border border-dashed border-slate-800 rounded-xl text-center text-xs text-slate-500">{t("p0516")}</div>}</div>;
}
function LaunchpadPanel({
  ledger,
  records,
  walletAddress,
  replaceLedger,
  requireAdmission,
  onNavigate
}) {
  const {
    t
  } = useLang();
  const [section, setSection] = useState4("sale");
  const [feed, setFeed] = useState4(null);
  const [loading, setLoading] = useState4(false);
  const load = async (manual = false) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/launchpad-data${manual ? "?refresh=1" : ""}`, {
        cache: manual ? "no-store" : "default"
      });
      if (!response.ok) throw new Error("HTTP error");
      setFeed(await response.json());
    } catch {
      setFeed(previous => previous || emptyFeed());
    } finally {
      setLoading(false);
    }
  };
  useEffect3(() => {
    load();
  }, []);
  const tabs = [["sale", t("p0517")], ["resonance", t("p0518")], ["plaza", t("p0519")], ["calendar", t("p0520")], ["records", t("p0521")], ["docs", t("p0522")]];
  return <div className="space-y-6"><div className="p-4 bg-blue-950/20 border border-blue-900/40 rounded-xl text-[11px] text-blue-200">{t("p0523")}</div><div className="flex flex-wrap gap-2">{tabs.map(([id2, label]) => <button key={id2} onClick={() => setSection(id2)} className={`px-3 py-2 rounded-lg border text-[10px] font-bold ${section === id2 ? "bg-purple-600 border-purple-600" : "bg-slate-900 border-slate-800 text-slate-400"}`}>{t(label)}</button>)}</div>
    {section === "sale" && <GenesisSalePanel ledger={ledger} walletAddress={walletAddress} replaceLedger={replaceLedger} requireAdmission={requireAdmission} onNavigate={onNavigate} />} {section === "resonance" && <ResonancePanel />} {section === "plaza" && <Plaza feed={feed} loading={loading} refresh={() => load(true)} />} {section === "calendar" && <Calendar feed={feed} />} {section === "records" && <Records records={records} />} {section === "docs" && <GenesisSaleDocs />}
  </div>;
}

// portable-work/app/trade-earn.tsx
var badge = status => <span className={`px-2 py-1 rounded-full border text-[9px] font-mono ${status === "LIVE_REFERENCE" ? "text-emerald-300 border-emerald-800" : status === "MOCK" ? "text-amber-300 border-amber-800" : "text-slate-400 border-slate-700"}`}>{getDATA_STATUS_LABEL()[status] || status}</span>;
var compact = n => n == null ? "—" : Intl.NumberFormat("zh-CN", {
  maximumFractionDigits: 6
}).format(n);
function UpgradedTradeEarnPage({
  currentSub,
  setSub,
  ledger,
  walletAddress,
  replaceLedger,
  requireAdmission,
  onNavigate
}) {
  const {
    t
  } = useLang();
  const active = ["trade", "defi", "launchpad"].includes(currentSub) ? currentSub : "trade";
  return <div className="max-w-6xl mx-auto px-6 py-10"><div className="border-b border-slate-900 pb-6 mb-7"><span className="text-purple-500 font-mono text-[10px] font-black">{t("p0524")}</span><h2 className="text-xl font-bold mt-1">{t("p0525")}</h2></div><div className="flex gap-2 mb-6">{[["trade", t("p0526")], ["defi", t("p0527")], ["launchpad", t("p0528")]].map(([id2, label]) => <button key={id2} onClick={() => setSub(id2)} className={`px-4 py-2 rounded-lg border text-xs font-bold ${active === id2 ? "bg-purple-600 border-purple-600" : "bg-slate-900 border-slate-800 text-slate-400"}`}>{t(label)}</button>)}</div>{active === "trade" && <Swap ledger={ledger} wallet={walletAddress} replaceLedger={replaceLedger} requireAdmission={requireAdmission} />} {active === "defi" && <Defi ledger={ledger} wallet={walletAddress} replaceLedger={replaceLedger} requireAdmission={requireAdmission} />} {active === "launchpad" && <LaunchpadPanel ledger={ledger} records={ledger.records} walletAddress={walletAddress} replaceLedger={replaceLedger} requireAdmission={requireAdmission} onNavigate={onNavigate} />}</div>;
}
function Swap({
  ledger,
  wallet,
  replaceLedger,
  requireAdmission
}) {
  const {
    t
  } = useLang();
  const [sell, setSell] = useState5("ETH"),
    [buy, setBuy] = useState5("USDT"),
    [amount, setAmount] = useState5("1"),
    [quote, setQuote] = useState5(null),
    [loading, setLoading] = useState5(false),
    [notice, setNotice] = useState5("");
  useEffect4(() => {
    const n = Number(amount);
    if (!n || sell === buy) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        setQuote(await (await fetch(`/api/market-data?kind=quote&sell=${sell}&buy=${buy}&amount=${n}`)).json());
      } catch {
        setQuote(mockQuote(sell, buy, n));
      } finally {
        setLoading(false);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [sell, buy, amount]);
  const execute = () => requireAdmission(() => {
    if (!quote?.data) return;
    const r = applySwap(ledger, wallet, sell, buy, Number(amount), quote.data.outputAmount / Number(amount), quote.dataStatus);
    if (r.ok) replaceLedger(r.ledger);
    setNotice(r.message);
  });
  const output = quote?.data?.outputAmount;
  return <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-5"><div className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl"><div className="p-4 bg-slate-950 border border-slate-800 rounded-xl"><div className="flex justify-between text-[10px] text-slate-500"><span>{t("f019")}</span><span>{t("p0529")} {compact(ledger.balances[sell])}</span></div><div className="flex gap-3 mt-2"><input value={amount} onChange={e => setAmount(e.target.value)} className="min-w-0 flex-1 bg-transparent text-2xl outline-none" inputMode="decimal" /><select value={sell} onChange={e => setSell(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-lg px-2">{Object.keys(getTOKENS()).map(tabItem => <option key={tabItem}>{tabItem}</option>)}</select></div></div><button onClick={() => {
        setSell(buy);
        setBuy(sell);
      }} className="block mx-auto -my-2 relative z-10 w-9 h-9 rounded-lg bg-slate-800 border border-slate-700">↕</button><div className="p-4 bg-slate-950 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{t("p0530")}</div><div className="flex gap-3 mt-2"><div className="flex-1 text-2xl">{loading ? "…" : compact(output)}</div><select value={buy} onChange={e => setBuy(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-lg px-2">{Object.keys(getTOKENS()).map(tabItem => <option key={tabItem}>{tabItem}</option>)}</select></div><p className="text-[10px] text-slate-500 mt-2">{t("p0531")}{output ? compact(output * 0.995) : "—"} {buy}</p></div><button disabled={!quote?.data || sell === buy} onClick={execute} className="w-full mt-4 py-3 bg-purple-600 disabled:bg-slate-800 rounded-xl font-bold">{t("p0532")}</button>{notice && <p className="mt-3 text-xs text-purple-300">{t(notice)}</p>}</div><div className="space-y-4"><div className="p-4 border border-slate-800 rounded-xl bg-slate-900/30"><div className="flex justify-between items-center"><b className="text-sm">{t("p0533")}</b>{quote && badge(quote.dataStatus)}</div><div className="mt-3 text-[10px] text-slate-500 space-y-2"><p>{t("p0501")}{quote?.provider || t("p0534")}</p><p>{t("p0535")}</p><p>{t("p0536")}{quote?.data?.gasFeeUsd !== void 0 ? `$${compact(quote.data.gasFeeUsd)}` : t("p0537")}</p><p>{t("p0538")}{quote?.timestamp || "—"}</p>{quote?.error && <p className="text-amber-400">{quote.error}</p>}</div><details className="mt-3 text-[10px] text-slate-500"><summary className="cursor-pointer text-slate-300">{t("p0539")}</summary><div className="mt-2 break-all space-y-1"><p>{t("p0540")}{quote?.data?.routing || "—"}</p><p>{t("p0541")}{getTOKENS()[sell].address || t("p0542")}</p><p>{t("p0543")}{getTOKENS()[buy].address || t("p0542")}</p><p>{t("p0544")}{quote?.quoteExpiresAt || "—"}</p></div></details></div><div className="p-4 border border-slate-800 rounded-xl text-[10px] text-slate-500">{t("p0545")}</div></div></div>;
}
function getLENDING() {
  return [["USDT", t("p0546"), "3.2%", "4.6%", "$12.5M"], ["USDC", t("p0546"), "3.0%", "4.4%", "$18.2M"], ["WETH", t("p0547"), "1.8%", "3.1%", "$9.6M"], ["WBTC", t("p0547"), "0.6%", "1.7%", "$6.8M"], ["DAI", t("p0546"), "2.7%", "4.1%", "$5.2M"], ["LINK", t("p0548"), "0.9%", "2.3%", "$2.4M"], ["AAVE", t("p0549"), "0.7%", "2.1%", "$1.7M"], ["UNI", "DEX", "0.8%", "2.4%", "$1.9M"], ["cbETH", "LST", "1.5%", "2.8%", "$3.3M"], ["LUSD", t("p0546"), "2.4%", "3.8%", "$1.2M"]];
}
function getYIELDS() {
  return [[t("p0550"), t("p0551"), "4.2%"], [t("p0552"), "99K", "4.5%"], [t("p0553"), "99C", "3.2%"], [t("p0554"), "WETH", "2.6%"], [t("p0555"), "WBTC", "1.1%"], [t("p0556"), t("p0557"), "6.8%"], [t("p0558"), t("p0557"), "5.4%"], [t("p0559"), t("p0557"), "3.9%"], [t("p0560"), t("p0561"), "7.1%"], [t("p0562"), t("p0563"), "7.6%"]];
}
function Defi({
  ledger,
  wallet,
  replaceLedger,
  requireAdmission
}) {
  const {
    t
  } = useLang();
  const [section, setSection] = useState5("stake"),
    [asset, setAsset] = useState5("99K"),
    [amount, setAmount] = useState5("100"),
    [notice, setNotice] = useState5(""),
    [selected, setSelected] = useState5("");
  const [pools, setPools] = useState5({});
  useEffect4(() => {
    Promise.all(["ETH/USDT", "WBTC/USDT", "USDC/USDT"].map(async pair => [pair, await (await fetch(`/api/market-data?kind=pool&pair=${encodeURIComponent(pair)}`)).json()])).then(x => setPools(Object.fromEntries(x))).catch(() => {});
  }, []);
  const run = fn => requireAdmission(() => {
    const r = fn();
    if (r.ok) replaceLedger(r.ledger);
    setNotice(r.message);
  });
  const sections = [["stake", t("p0315")], ["lp", t("p0557")], ["lending", t("p0564")], ["yield", t("p0565")], ["assets", t("myAssets")], ["rewards", t("p0567")]];
  return <div><div className="flex flex-wrap gap-2 mb-5">{sections.map(([id2, l]) => <button key={id2} onClick={() => setSection(id2)} className={`px-3 py-1.5 rounded-lg text-[10px] border ${section === id2 ? "border-purple-600 text-purple-300" : "border-slate-800 text-slate-500"}`}>{l}</button>)}</div>{section === "stake" && <div className="grid md:grid-cols-2 gap-4"><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0568")}</b><p className="text-[10px] text-amber-400 mt-2">{t("p0569")}</p><div className="flex gap-2 mt-4"><select value={asset} onChange={e => setAsset(e.target.value)} className="bg-slate-950 border border-slate-700 rounded-lg p-2"><option>99K</option><option>99C</option></select><input value={amount} onChange={e => setAmount(e.target.value)} className="flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-lg p-2" /></div><p className="text-[10px] text-slate-500 mt-2">{t("p0570")}{DEMO_TOKEN_CONFIG.stakingRewardRate[asset]}%</p><div className="flex gap-2 mt-3"><button onClick={() => run(() => applyStake(ledger, wallet, asset, Number(amount)))} className="flex-1 py-2 bg-purple-600 rounded-lg">{t("p0571")}</button><button onClick={() => run(() => applyRedeem(ledger, wallet, asset, Number(amount)))} className="flex-1 py-2 bg-slate-800 rounded-lg">{t("p0572")}</button></div></div><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0573")}</b>{["99K", "99C"].map(tabItem => <p key={tabItem} className="mt-3 text-xs">{tabItem}: {ledger.staking[tabItem]?.amount || 0} {t("p0574")} {DEMO_TOKEN_CONFIG.stakingRewardRate[tabItem]}%</p>)}</div></div>}{section === "lp" && <div className="grid md:grid-cols-3 gap-4">{[["ETH/USDT", "ETH", "USDT", 0.1, 320], ["WBTC/USDT", "WBTC", "USDT", 0.01, 920], ["USDC/USDT", "USDC", "USDT", 100, 100]].map(([pair, a, b, x, y]) => {
        const pool = pools[pair];
        return <div key={pair} className="p-5 border border-slate-800 rounded-xl"><div className="flex justify-between"><b>{pair}</b>{pool && badge(pool.dataStatus)}</div><div className="mt-3 text-[10px] text-slate-500 space-y-1"><p>{t("p0575")}{pool?.data?.protocol || t("p0576")}</p><p>{t("p0577")}{pool?.data?.tvlUsd ?? t("p0576")}</p><p>{t("p0578")}{pool?.data?.volume24hUsd ?? t("p0576")}</p><p>{t("p0579")}{pool?.data?.apy ?? t("p0576")}</p></div><button onClick={() => run(() => applyLp(ledger, wallet, pair, a, b, x, y, pool?.dataStatus || "UNAVAILABLE"))} className="w-full mt-4 py-2 bg-purple-600 rounded-lg text-xs">{t("p0580")}</button><button onClick={() => run(() => removeLp(ledger, wallet, pair))} className="w-full mt-2 py-2 bg-slate-800 rounded-lg text-xs">{t("p0581")}</button></div>;
      })}</div>}{section === "lending" && <MockGrid title={t("p0582")} rows={getLENDING().map(x => [x[0], `${x[1]}${t("p0583")}${x[2]}${t("p0584")}${x[3]}`, `${t("p0585")}${x[4]}`])} selected={selected} setSelected={setSelected} />} {section === "yield" && <MockGrid title={t("p0586")} rows={getYIELDS().map(x => [x[0], x[1], `${t("p0587")}${x[2]}`])} selected={selected} setSelected={setSelected} />} {section === "assets" && <div className="space-y-2">{Object.values(ledger.lpPositions).map(p => <div key={p.pair} className="p-4 border border-slate-800 rounded-xl text-xs">{p.pair} · {p.amountA} {p.assetA} + {p.amountB} {p.assetB} {t("p0588")} {p.shares}</div>)}{!Object.keys(ledger.lpPositions).length && <div className="p-8 text-center text-slate-500">{t("p0589")}</div>}</div>}{section === "rewards" && <div className="p-8 border border-dashed border-slate-800 rounded-xl text-center text-xs text-slate-500">{t("p0590")}</div>}{notice && <p className="mt-4 text-xs text-purple-300">{t(notice)}</p>}</div>;
}
function MockGrid({
  title,
  rows,
  selected,
  setSelected
}) {
  const {
    t
  } = useLang();
  return <div><div className="flex justify-between mb-4"><b>{t(title)}</b><span className="text-[9px] px-2 py-1 border border-amber-800 text-amber-300 rounded-full">{t("p0591")}</span></div><div className="grid md:grid-cols-2 gap-3">{rows.map(row => <button key={row[0]} onClick={() => setSelected(row[0])} className="p-4 border border-slate-800 rounded-xl text-left"><div className="flex justify-between"><b>{row[0]}</b><span className="text-[9px] text-amber-300">MOCK</span></div><p className="text-[10px] text-slate-400 mt-2">{row[1]}</p><p className="text-[10px] text-purple-300 mt-1">{row[2]}</p>{selected === row[0] && <div className="mt-3 pt-3 border-t border-slate-800 text-[10px] text-slate-500">{t("p0592")}</div>}</button>)}</div></div>;
}

// portable-work/app/nft-nodes.tsx
import { useState as useState6 } from "react";
function getTASKS() {
  return [{
    kind: "HASH",
    title: t("p0593"),
    description: t("p0594"),
    results: ["通过", "文件不匹配"]
  }, {
    kind: "AVAILABILITY",
    title: t("p0595"),
    description: t("p0596"),
    results: ["通过", "离线"]
  }, {
    kind: "FRESHNESS",
    title: t("p0597"),
    description: t("p0598"),
    results: ["通过", "过期"]
  }, {
    kind: "SIGNATURE",
    title: t("p0599"),
    description: t("p0600"),
    results: ["通过", "合法更新"]
  }];
}
var statusColor = result => result === "文件不匹配" ? t("p0601") : result === "离线" || result === "过期" ? t("p0602") : t("p0603");
function CheckerConsole({
  ledger,
  walletAddress,
  run
}) {
  const {
    t
  } = useLang();
  const [kind, setKind] = useState6("HASH");
  const spec = getTASKS().find(item => item.kind === kind);
  const [result, setResult] = useState6("通过");
  const choose = next => {
    setKind(next);
    setResult(getTASKS().find(item => item.kind === next).results[0]);
  };
  const node = ledger.nft.nodes[0];
  return <div className="space-y-5"><div className="grid lg:grid-cols-[.8fr_1.2fr] gap-4"><div className="p-5 border border-slate-800 rounded-xl"><div className="flex justify-between"><b>{t("p0604")}</b><span className={node?.deviceStatus === "offline" ? "text-amber-300" : "text-emerald-300"}>{node ? node.deviceStatus === "offline" ? t("f024") : t("p0606") : t("p0607")}</span></div><p className="mt-3 text-[10px] text-slate-500">{t("p0608")}</p>{node ? <div className="mt-4 text-[10px] space-y-2"><p>{t("p0609")}{node.id}</p><p>{t("p0610")}{node.tasks}</p><p>{t("p0611")}{node.nftCount}</p></div> : <button onClick={() => run(() => bindNode(ledger, walletAddress))} className="mt-4 px-4 py-2 bg-purple-600 rounded-lg text-xs">{t("p0612")}</button>}</div><div className="p-5 border border-purple-900/60 rounded-xl"><b>{t("p0613")}</b><div className="grid grid-cols-2 gap-2 mt-4">{getTASKS().map(item => <button key={item.kind} onClick={() => choose(item.kind)} className={`p-3 rounded-lg border text-left ${kind === item.kind ? "border-purple-500 bg-purple-950/20" : "border-slate-800"}`}><span className="text-xs font-bold">{t(item.title)}</span><span className="block mt-1 text-[9px] text-slate-500">{t(item.description)}</span></button>)}</div><div className="flex flex-wrap gap-2 mt-4">{spec.results.map(option => <button key={option} onClick={() => setResult(option)} className={`px-3 py-1.5 rounded-lg border text-[10px] ${result === option ? statusColor(option) : "border-slate-800 text-slate-500"}`}>{t("p0614")}{t(option)}</button>)}</div><button disabled={!node} onClick={() => node && run(() => runNodeTask(ledger, walletAddress, "node", node.id, kind, result))} className="w-full mt-4 py-3 bg-purple-600 disabled:bg-slate-800 rounded-lg text-xs font-bold">{t("p0615")} {t(spec.title)}</button></div></div><ReportList ledger={ledger} /></div>;
}
function ReportList({
  ledger
}) {
  const {
    t
  } = useLang();
  return <div className="p-5 border border-slate-800 rounded-xl"><div className="flex justify-between"><b>{t("p0616")}</b><span className="text-[9px] text-slate-500">{t("p0617")} {ledger.nft.reports.length} {t("p0618")}</span></div>{ledger.nft.reports.length ? <div className="mt-4 space-y-2 max-h-80 overflow-y-auto">{ledger.nft.reports.map(report => <div key={report.id} className="p-3 bg-slate-950 rounded-lg text-[10px]"><div className="flex flex-wrap justify-between gap-2"><b>{getTASKS().find(item => item.kind === report.kind)?.title}</b><span className={statusColor(report.result)}>{t(report.result)}</span></div><p className="text-slate-500 mt-2">{t(report.sourceLabel)} · {t(report.evidence)}</p><p className="text-slate-600 mt-1">{report.checkedAt} {t("p0619")} {report.id}</p></div>)}</div> : <p className="mt-4 text-xs text-slate-500">{t("p0620")}</p>}</div>;
}
function MockBusinessMetrics({
  ledger
}) {
  const {
    t
  } = useLang();
  const valid = ledger.nft.reports.filter(r => r.result === "通过" || r.result === "合法更新").length;
  return <div><div className="p-4 border border-amber-900/50 bg-amber-950/10 rounded-xl text-[10px] text-amber-200 mb-4">{t("p0621")}</div><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{[[t("p0622"), t("p0623")], [t("p0624"), t("p0625")], [t("p0626"), `${ledger.nft.reports.length} MOCK`], [t("p0627"), `${valid} MOCK`], [t("p0628"), t("p0629")], [t("p0630"), t("p0631")], [t("p0632"), t("p0633")], [t("p0634"), `${ledger.nft.pendingRewards} 99K MOCK`]].map(([label, value]) => <div key={label} className="p-4 border border-slate-800 rounded-xl"><div className="text-[9px] text-slate-500">{t(label)}</div><div className="mt-2 text-xs text-purple-300 font-mono">{value}</div></div>)}</div></div>;
}
function UpgradedNftNodesPage({
  currentSub,
  setSub,
  ledger,
  walletAddress,
  replaceLedger,
  requireAdmission
}) {
  const {
    t
  } = useLang();
  const active = ["center", "mine", "rewards"].includes(currentSub) ? currentSub : "center";
  const [mode, setMode] = useState6("purpose"),
    [notice, setNotice] = useState6("");
  const run = fn => requireAdmission(() => {
    const r = fn();
    if (r.ok) replaceLedger(r.ledger);
    setNotice(r.message);
  });
  return <div className="max-w-6xl mx-auto px-6 py-10"><div className="border-b border-slate-900 pb-6 mb-7"><span className="text-purple-500 font-mono text-[10px] font-black">{t("p0635")}</span><h2 className="text-xl font-bold mt-1">{t("p0636")}</h2><p className="mt-2 text-[10px] text-slate-500">{t("p0637")}</p></div><div className="flex gap-2 mb-6">{[["center", t("p0638")], ["mine", t("p0639")], ["rewards", t("p0640")]].map(([id2, label]) => <button key={id2} onClick={() => setSub(id2)} className={`px-4 py-2 rounded-lg border text-xs font-bold ${active === id2 ? "bg-purple-600 border-purple-600" : "bg-slate-900 border-slate-800 text-slate-400"}`}>{t(label)}</button>)}</div>
  {active === "center" && <><div className="flex flex-wrap gap-2 mb-5">{[["purpose", t("p0641")], ["purchase", t("p0642")], ["autonomous", t("p0386")], ["hosting", t("p0388")]].map(([id2, label]) => <button key={id2} onClick={() => setMode(id2)} className={`px-3 py-1.5 text-[10px] rounded-lg border ${mode === id2 ? "border-purple-600 text-purple-300" : "border-slate-800 text-slate-500"}`}>{t(label)}</button>)}</div>{mode === "purpose" && <div className="space-y-5"><div className="grid md:grid-cols-3 gap-4">{[[t("p0643"), t("p0644")], [t("p0645"), t("p0646")], [t("p0647"), t("p0648")]].map(([title, text]) => <div key={title} className="p-5 border border-slate-800 rounded-xl"><b>{t(title)}</b><p className="mt-3 text-[10px] text-slate-500 leading-relaxed">{t(text)}</p></div>)}</div><MockBusinessMetrics ledger={ledger} /></div>}{mode === "purchase" && <div className="grid md:grid-cols-2 gap-4"><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0649")}</b><p className="mt-2 text-[10px] text-slate-500">{t("p0650")}</p><button onClick={() => run(() => acquireDemoNft(ledger, walletAddress))} className="mt-4 px-4 py-2 bg-purple-600 rounded-lg text-xs">{t("p0651")}</button></div><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0652")}</b><p className="mt-3 text-[10px] text-slate-500">{t("p0653")}</p></div></div>}{mode === "autonomous" && <CheckerConsole ledger={ledger} walletAddress={walletAddress} run={run} />} {mode === "hosting" && <><div className="p-4 border border-blue-900/50 bg-blue-950/10 rounded-xl text-[10px] text-blue-200 mb-4">{t("p0654")}</div><div className="grid md:grid-cols-4 gap-3">{Object.entries(HOSTING_TIERS).map(([tier, s]) => <div key={tier} className="p-4 border border-slate-800 rounded-xl"><b className="text-purple-300">{tier}{t("p0655")}</b><div className="mt-3 text-[10px] text-slate-500"><p>{s.nftCount} 99N · {s.days}{t("p0656")}</p><p>{t("p0657")} {s.rewardParameter}{t("p0658")}</p></div><button onClick={() => run(() => startHosting(ledger, walletAddress, tier))} className="w-full mt-4 py-2 bg-purple-600 rounded-lg text-xs">{t("p0659")}</button></div>)}</div><div className="mt-5 space-y-3">{ledger.nft.hosting.map(h => <div key={h.id} className="p-4 border border-slate-800 rounded-xl text-xs"><div className="flex justify-between"><b>{h.tier}{t("p0660")}{h.nftCount} 99N</b><span className="text-emerald-300">{t("p0661")}</span></div><p className="text-[10px] text-slate-500 mt-1">{t("p0662")} {h.maturesAt} {t("p0663")} {h.tasks} {t("p0664")}</p><div className="flex flex-wrap gap-2 mt-3"><button onClick={() => run(() => runNodeTask(ledger, walletAddress, "hosting", h.id, "HASH", "通过"))} className="px-3 py-1.5 bg-slate-800 rounded">{t("p0665")}</button><button onClick={() => {
                replaceLedger(matureHosting(ledger, h.id));
                setNotice(t("p0666"));
              }} className="px-3 py-1.5 border border-amber-800 rounded">{t("p0667")}</button><button onClick={() => run(() => stopHosting(ledger, walletAddress, h.id))} className="px-3 py-1.5 bg-purple-600 rounded">{t("p0668")}</button></div></div>)}</div><div className="mt-5"><ReportList ledger={ledger} /></div></>}</>}
  {active === "mine" && <><div className="grid md:grid-cols-4 gap-4">{[[t("p0669"), ledger.nft.available], [t("p0670"), ledger.nft.bound], [t("p0671"), ledger.nft.hosted], [t("p0672"), ledger.nft.available + ledger.nft.bound + ledger.nft.hosted]].map(([k, v]) => <div key={String(k)} className="p-5 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{k}</div><div className="text-2xl font-mono mt-2">{v}</div></div>)}</div><div className="mt-5"><ReportList ledger={ledger} /></div></>}
  {active === "rewards" && <div className="space-y-5"><MockBusinessMetrics ledger={ledger} /><div className="grid md:grid-cols-2 gap-4"><div className="p-5 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{t("p0673")}</div><div className="text-2xl text-purple-300 font-mono mt-2">{ledger.nft.pendingRewards} 99K</div><button onClick={() => run(() => claimNodeRewards(ledger, walletAddress))} className="mt-4 px-4 py-2 bg-purple-600 rounded-lg text-xs">{t("p0674")}</button></div><div className="p-5 border border-slate-800 rounded-xl"><div className="text-[10px] text-slate-500">{t("p0675")}</div><div className="text-2xl font-mono mt-2">{ledger.nft.claimedRewards} 99K</div><p className="text-[10px] text-slate-500 mt-3">{t("p0676")}</p></div></div></div>}{notice && <p className="mt-5 text-xs text-purple-300">{t(notice)}</p>}</div>;
}

// portable-work/app/governance-v2.tsx
import { useMemo as useMemo3, useState as useState7 } from "react";
function getPROPOSALS() {
  return [{
    id: "GIP-008",
    title: t("p0677"),
    summary: t("p0678"),
    end: "2026-12-05T12:00:00Z",
    base: [540, 110, 50]
  }, {
    id: "GIP-007",
    title: t("p0679"),
    summary: t("p0680"),
    end: "2026-11-28T12:00:00Z",
    base: [380, 90, 30]
  }];
}
function GovernanceV2({
  currentSub,
  setSub,
  ledger,
  walletAddress,
  replaceLedger,
  requireAdmission
}) {
  const {
    t
  } = useLang();
  const active = ["dual", "rights", "credential"].includes(currentSub) ? currentSub : "dual";
  const power = governancePower(ledger);
  const qualification = eligibilitySnapshot(ledger);
  const [notice, setNotice] = useState7("");
  const votes = useMemo3(() => ledger.records.filter(item => item.kind === "GOVERNANCE_VOTE"), [ledger.records]);
  const vote = (proposalId, title, choice) => requireAdmission(() => {
    const result = castGovernanceVote(ledger, walletAddress, proposalId, title, choice, power);
    if (result.ok) replaceLedger(result.ledger);
    setNotice(result.message);
  });
  return <div className="max-w-6xl mx-auto px-6 py-10"><div className="border-b border-slate-900 pb-6 mb-7"><span className="text-purple-500 font-mono text-[10px] font-black">{t("p0681")}</span><h2 className="text-xl font-bold mt-1">{t("p0682")}</h2></div><div className="flex flex-wrap gap-2 mb-6">{[["dual", t("p0683")], ["rights", t("p0684")], ["credential", t("p0685")]].map(([id2, label]) => <button key={id2} onClick={() => setSub(id2)} className={`px-4 py-2 rounded-lg border text-xs font-bold ${active === id2 ? "bg-purple-600 border-purple-600" : "bg-slate-900 border-slate-800 text-slate-400"}`}>{t(label)}</button>)}</div>
  {active === "dual" && <div className="space-y-5"><div className="grid md:grid-cols-2 gap-4">{["99K", "99C"].map(token => <div key={token} className="p-5 border border-slate-800 rounded-xl bg-slate-900/30"><div className="flex justify-between"><b className="text-lg text-purple-300">{token}</b><span className="text-[9px] border border-amber-800 text-amber-300 px-2 py-1 rounded-full">DEMO</span></div><p className="text-xs mt-2">{t(getTOKEN_SYSTEM()[token].name)}</p><p className="text-[10px] text-slate-500 mt-2">{t(getTOKEN_SYSTEM()[token].role)}</p><div className="mt-4 text-xs font-mono">{t("p0686")}{tokenExposure(ledger, token).toFixed(2)}</div><div className="text-[10px] text-slate-500 mt-1">{t("p0687")}{DEMO_TOKEN_CONFIG.governanceWeights[token] * 100}%</div></div>)}</div><div className="p-4 border border-blue-900/50 bg-blue-950/20 rounded-xl text-[11px] text-blue-200">{t("p0688")}<b>{power}%</b></div><div className="space-y-3">{getPROPOSALS().map(p => {
          const own = votes.filter(v => v.metadata?.proposalId === p.id);
          const added = ["support", "oppose", "abstain"].map(c => own.filter(v => v.metadata?.choice === c).reduce((s, v) => s + v.quantity, 0));
          const tally = p.base.map((v, i) => v + added[i]);
          const total = tally.reduce((a, b) => a + b, 0);
          return <div key={p.id} className="p-5 border border-slate-800 rounded-xl"><div className="flex flex-col md:flex-row md:items-start justify-between gap-2"><div><span className="text-[10px] text-purple-400 font-mono">{p.id}</span><h3 className="font-bold mt-1">{t(p.title)}</h3><p className="text-[10px] text-slate-500 mt-2">{t(p.summary)}</p></div><span className="text-[10px] text-slate-500">{t("p0689")} {new Date(p.end).toLocaleString("en-US")}</span></div><div className="grid grid-cols-3 gap-2 mt-4">{[[t("p0690"), tally[0]], [t("p0691"), tally[1]], [t("p0692"), tally[2]]].map(([label, value]) => <div key={String(label)} className="p-3 bg-slate-950 rounded-lg text-center text-[10px]"><b>{t(label)}</b><div className="mt-1 text-purple-300">{(Number(value) / total * 100).toFixed(1)}%</div></div>)}</div><div className="flex gap-2 mt-3">{[["support", t("p0690")], ["oppose", t("p0691")], ["abstain", t("p0692")]].map(([choice, label]) => <button key={choice} onClick={() => vote(p.id, p.title, choice)} disabled={own.length > 0} className="flex-1 py-2 bg-slate-800 disabled:opacity-40 rounded-lg text-xs">{t(label)}</button>)}</div></div>;
        })}</div></div>}
  {active === "rights" && <div className="grid md:grid-cols-3 gap-4">{[[t("p0693"), qualification.ido, t("p0694")], [t("p0695"), qualification.ipo, `≥ ${DEMO_TOKEN_CONFIG.eligibility.ipo99C} 99C`], [t("p0696"), qualification.preIpo, `≥ ${DEMO_TOKEN_CONFIG.eligibility.preIpo99C} 99C`]].map(([name, ok, rule]) => <div key={String(name)} className="p-5 border border-slate-800 rounded-xl"><b>{t(name)}</b><div className={`mt-4 text-sm ${ok === true ? "text-emerald-300" : "text-slate-500"}`}>{ok === null ? t("p0697") : ok ? t("p0698") : t("p0699")}</div><p className="mt-2 text-[10px] text-slate-500">{t("p0700")}{rule}{t("p0701")}</p></div>)}</div>}
  {active === "credential" && <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-4"><div className="p-5 border border-purple-800/60 rounded-xl bg-purple-950/10"><span className="text-[10px] text-purple-400">{t("p0702")}</span><h3 className="text-lg font-bold mt-2">{t("p0703")}</h3><p className="text-xs text-slate-400 mt-3">{t("p0704")}{walletAddress || t("p0250")}</p><p className="text-xs text-slate-400 mt-2">{t("p0272")}{power}%</p><p className="text-xs text-slate-400 mt-2">{t("p0705")}</p></div><div className="p-5 border border-slate-800 rounded-xl"><b>{t("p0706")}</b>{votes.length ? votes.map(v => <div key={v.id} className="mt-3 p-3 bg-slate-950 rounded-lg text-[10px]"><div>{v.symbol} · {t(v.status)}</div><div className="text-slate-600 mt-1">{v.createdAt} {t("p0707")} {v.quantity}</div></div>) : <p className="mt-4 text-xs text-slate-500">{t("p0708")}</p>}</div></div>}{notice && <p className="mt-5 text-xs text-purple-300">{t(notice)}</p>}</div>;
}

// portable-work/app/page.tsx
function getTRACK_RECORD_DATA() {
  return [{
    id: 1,
    name: t("f041"),
    code: "300436.SZ",
    sector: "Healthcare",
    multiplier: "10x+",
    status: "Verified"
  }, {
    id: 2,
    name: t("f042"),
    code: "603998.SH",
    sector: "Pharmaceuticals",
    multiplier: "10x+",
    status: "Documented"
  }, {
    id: 3,
    name: t("f043"),
    code: "300386.SZ",
    sector: t("p0712"),
    multiplier: "10x+",
    status: "Documented"
  }, {
    id: 4,
    name: t("f044"),
    code: "000008.SZ",
    sector: t("p0714"),
    multiplier: "10x+",
    status: "Documented"
  }, {
    id: 5,
    name: t("f045"),
    code: "300595.SZ",
    sector: t("p0716"),
    multiplier: "10x+",
    status: "Verified"
  }, {
    id: 6,
    name: t("f046"),
    code: "603517.SH",
    sector: "Consumer",
    multiplier: "10x+",
    status: "Verified"
  }, {
    id: 7,
    name: t("f047"),
    code: "02623.HK",
    sector: t("p0719"),
    multiplier: "10x+",
    status: "Documented"
  }, {
    id: 8,
    name: t("p0720"),
    code: "MRNA",
    sector: "Biotech",
    multiplier: "10x+",
    status: "Verified"
  }, {
    id: 9,
    name: t("p0721"),
    code: "FREQ",
    sector: "Biotech",
    multiplier: "10x+",
    status: "Documented"
  }, {
    id: 10,
    name: t("p0722"),
    code: "HKD",
    sector: t("p0723"),
    multiplier: "10x+",
    status: "Documented"
  }, {
    id: 11,
    name: t("p0724"),
    code: "OPT",
    sector: t("p0725"),
    multiplier: "10x+",
    status: "Verified"
  }];
}
function getCURRENT_PIPELINE_DATA() {
  return [{
    id: 1,
    name: t("f048"),
    tag: t("p0727"),
    desc: t("p0728"),
    status: "Available"
  }, {
    id: 2,
    name: t("f049"),
    tag: t("p0730"),
    desc: t("p0731"),
    status: "Available"
  }, {
    id: 3,
    name: t("f050"),
    tag: t("p0733"),
    desc: t("p0734"),
    status: "Allocation Full"
  }];
}
var StatusBadge = ({
  status
}) => {
  const {
    t
  } = useLang();
  const styles = {
    "已确定": t("p0735"),
    "待确认": t("p0736"),
    "Demo 暂定": t("p0737"),
    "未来规划": t("p0738")
  };
  const cls = styles[status] || styles["未来规划"];
  return <span className={`px-1.5 py-0.5 text-[9px] font-mono font-bold border rounded uppercase tracking-wider ${cls}`}>
      {t(status)}
    </span>;
};
var COLOR_MAP = {
  purple: {
    text: "text-purple-400",
    border: "border-purple-500/40",
    bg: "bg-purple-950/30"
  },
  indigo: {
    text: "text-indigo-400",
    border: "border-indigo-500/40",
    bg: "bg-indigo-950/30"
  },
  emerald: {
    text: "text-emerald-400",
    border: "border-emerald-500/40",
    bg: "bg-emerald-950/30"
  },
  slate: {
    text: "text-slate-400",
    border: "border-slate-700",
    bg: "bg-slate-900/40"
  }
};
var ModuleTabs = ({
  tabs,
  current,
  onChange
}) => {
  const {
    t
  } = useLang();
  return <div className="flex flex-wrap gap-2 mb-6">
    {tabs.map(tabItem => <button key={tabItem.id} onClick={() => onChange(tabItem.id)} className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1.5 ${current === tabItem.id ? "bg-purple-600 text-white border-purple-600" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"}`}>
        {t(tabItem.label)}{tabItem.state && <StatusBadge status={tabItem.state} />}
      </button>)}
  </div>;
};
function App({ studio = false } = {}) {
  const [currentModule, setCurrentModule] = useState8("home");
  const [currentSub, setCurrentSub] = useState8("");
  const [walletState, setWalletState] = useState8("disconnected");
  const [walletAddress, setWalletAddress] = useState8("");
  const [walletType, setWalletType] = useState8("");
  const [showWalletModal, setShowWalletModal] = useState8(false);
  const [showAccountPanel, setShowAccountPanel] = useState8(false);
  const [showNotifyPanel, setShowNotifyPanel] = useState8(false);
  const [showSearchPanel, setShowSearchPanel] = useState8(false);
  const [docPreview, setDocPreview] = useState8(null);
  const [selectedAsset, setSelectedAsset] = useState8(null);
  const [tradeAmount, setTradeAmount] = useState8("1000");
  const [tradeSuccess, setTradeSuccess] = useState8(false);
  const [watchlistCounters, setWatchlistCounters] = useState8({
    rSpaceX: 2847,
    rOpenAI: 4129,
    rxAI: 1953,
    rAnthropic: 3112,
    rByteDance: 1642
  });
  const [partnerSubmitting, setPartnerSubmitting] = useState8(false);
  const [partnerSuccess, setPartnerSuccess] = useState8(false);
  const [walletLedgers, setWalletLedgers] = useState8({});
  const [ledgersLoaded, setLedgersLoaded] = useState8(false);
  const [tradeTicket, setTradeTicket] = useState8(null);
  const [gateNotice, setGateNotice] = useState8("");
  const [langOpen, setLangOpen] = useState8(false);
  const {
    lang,
    setLang,
    t
  } = useLang();
  const activeLedger = walletAddress ? walletLedgers[walletAddress] ?? createEmptyLedger() : createEmptyLedger();
  const {
    admission,
    positions,
    records: orders,
    balances,
    membership
  } = activeLedger;
  const demoBalance = balances.USDT;
  const isAdmitted = Object.values(admission).every(Boolean);
  useEffect5(() => {
    try {
      const saved = localStorage.getItem(DEMO_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY_V3) || localStorage.getItem(LEGACY_STORAGE_KEY_V2);
      if (saved) setWalletLedgers(migrateLedgers(JSON.parse(saved)));
    } catch {} finally {
      setLedgersLoaded(true);
    }
  }, []);
  useEffect5(() => {
    if (ledgersLoaded) localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(walletLedgers));
  }, [ledgersLoaded, walletLedgers]);
  useEffect5(() => {
    const interval = setInterval(() => {
      setWatchlistCounters(prev => ({
        rSpaceX: prev.rSpaceX + (Math.random() > 0.4 ? 1 : 0),
        rOpenAI: prev.rOpenAI + (Math.random() > 0.3 ? 1 : 0),
        rxAI: prev.rxAI + (Math.random() > 0.5 ? 1 : 0),
        rAnthropic: prev.rAnthropic + (Math.random() > 0.6 ? 1 : 0),
        rByteDance: prev.rByteDance + (Math.random() > 0.5 ? 1 : 0)
      }));
    }, 4e3);
    return () => clearInterval(interval);
  }, []);
  useEffect5(() => {
    const params = new URLSearchParams(window.location.search);
    const initialModule = params.get("module");
    const initialSub = params.get("sub") || "";
    if (initialModule) {
      setCurrentModule(initialModule);
      setCurrentSub(initialSub);
    }
    const onMsg = event => {
      if (!studio || window.parent === window || event.source !== window.parent || event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || data.source !== "99labs-admin") return;
      if (data.type === "draft") applyContentOverrides(data.overrides || {}, typeof data.version === "number" ? data.version : contentVersion());
      if (data.type === "nav") {
        if (data.lang === "en" || data.lang === "zh") setLang(data.lang);
        if (typeof data.module === "string" && data.module) {
          setCurrentModule(data.module);
          setCurrentSub(typeof data.sub === "string" ? data.sub : "");
        }
      }
    };
    window.addEventListener("message", onMsg);
    if (studio && window.parent !== window) window.parent.postMessage({ source: "99labs-preview", type: "ready" }, window.location.origin);
    return () => window.removeEventListener("message", onMsg);
  }, [setLang, studio]);
  const navigate = (module, sub) => {
    if (module === "governance" && sub === "ido") {
      module = "trade-earn";
      sub = "launchpad";
    }
    setCurrentModule(module);
    setCurrentSub(sub || "");
    setShowAccountPanel(false);
    setShowNotifyPanel(false);
    setShowSearchPanel(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const handleConnectWallet = type => {
    setWalletState("connecting");
    setShowWalletModal(false);
    setWalletType(type);
    setTimeout(() => {
      const address = type === "okx" ? "9qJ9...Sol" : type === "metamask" ? "0x71C...8941" : "Phan...55X9";
      setWalletLedgers(prev => prev[address] ? prev : {
        ...prev,
        [address]: createEmptyLedger()
      });
      setWalletAddress(address);
      setWalletState("connected");
      setCurrentModule("account");
      setCurrentSub("compliance");
      setGateNotice(t("p0739"));
    }, 800);
  };
  const handleDisconnect = () => {
    setWalletState("disconnected");
    setWalletAddress("");
    setWalletType("");
    setShowAccountPanel(false);
  };
  const requireAdmission = action => {
    if (walletState !== "connected") {
      setGateNotice(t("p0740"));
      setShowWalletModal(true);
      return;
    }
    if (!isAdmitted) {
      setGateNotice(t("p0741"));
      navigate("account", "compliance");
      return;
    }
    setGateNotice("");
    action();
  };
  const replaceActiveLedger = next => {
    if (!walletAddress) return;
    setWalletLedgers(prev => ({
      ...prev,
      [walletAddress]: next
    }));
  };
  const resetActiveLedger = () => {
    if (!walletAddress || !window.confirm(t("p0742"))) return;
    setWalletLedgers(prev => ({
      ...prev,
      [walletAddress]: createEmptyLedger()
    }));
    setGateNotice(t("p0743"));
  };
  const advanceAdmission = key => {
    if (!walletAddress) return;
    setTimeout(() => setWalletLedgers(prev => {
      const ledger = prev[walletAddress] ?? createEmptyLedger();
      return {
        ...prev,
        [walletAddress]: {
          ...ledger,
          admission: {
            ...ledger.admission,
            [key]: true
          }
        }
      };
    }), 450);
  };
  const toggleMembership = () => {
    if (walletState !== "connected" || !walletAddress) {
      setGateNotice(t("p0744"));
      setShowWalletModal(true);
      return;
    }
    setWalletLedgers(prev => {
      const ledger = prev[walletAddress] ?? createEmptyLedger();
      const status = ledger.membership.status === "demo-member" ? "inactive" : "demo-member";
      return {
        ...prev,
        [walletAddress]: {
          ...ledger,
          membership: {
            ...ledger.membership,
            status
          }
        }
      };
    });
  };
  const executeTrade = quantity => {
    if (!tradeTicket) return {
      ok: false,
      message: t("p0745")
    };
    if (walletState !== "connected" || !isAdmitted) return {
      ok: false,
      message: t("p0746")
    };
    const result = applyTokenTrade(activeLedger, walletAddress, tradeTicket.asset, tradeTicket.side, quantity);
    if (result.ok) replaceActiveLedger(result.ledger);
    return {
      ok: result.ok,
      message: result.message
    };
  };
  const handleIpoApply = lots => requireAdmission(() => {
    const result = applyIpoApplication(activeLedger, walletAddress, lots);
    if (result.ok) replaceActiveLedger(result.ledger);
    setGateNotice(result.message);
  });
  const handlePreIpoSubscribe = () => {
    if (!selectedAsset || !isAdmitted || walletState !== "connected") {
      setTradeSuccess(false);
      setSelectedAsset(null);
      requireAdmission(() => void 0);
      return;
    }
    if (membership.status !== "demo-member") {
      setGateNotice(t("p0747"));
      return;
    }
    const amount = Number(tradeAmount);
    const result = applyPreIpoSubscription(activeLedger, walletAddress, selectedAsset, amount);
    if (result.ok) {
      replaceActiveLedger(result.ledger);
      setTradeSuccess(true);
    }
    setGateNotice(result.message);
  };
  const handlePartnerSubmit = e => {
    e.preventDefault();
    setPartnerSubmitting(true);
    setTimeout(() => {
      setPartnerSubmitting(false);
      setPartnerSuccess(true);
    }, 1200);
  };
  const openTrustDocument = type => {
    const msgs = {
      sec: t("p0748"),
      finra: t("p0749"),
      sipc: t("p0750"),
      sfc: t("p0751"),
      opinion: t("p0752")
    };
    setDocPreview({ type, title: msgs[type] || t("p0753") });
  };
  const mainNav = [{
    id: "home",
    label: t("home")
  }, {
    id: "markets",
    label: t("markets")
  }, {
    id: "trade-earn",
    label: t("tradeEarn")
  }, {
    id: "nft-nodes",
    label: t("nftNodes")
  }, {
    id: "governance",
    label: t("governance")
  }, {
    id: "docs",
    label: t("docs")
  }, {
    id: "institutional",
    label: t("institutional")
  }];
  return <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-purple-500/30 selection:text-purple-200">
      <div className="bg-purple-950/80 border-b border-purple-900/40 text-[10px] text-purple-300 font-mono text-center py-1.5 px-4 tracking-wider uppercase shrink-0 z-50 sticky top-0 backdrop-blur-md">{t("p0760")}</div>
      <header className="border-b border-slate-900 bg-slate-950/70 backdrop-blur-md sticky top-[28px] z-40 px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => navigate("home")}>
          <div className="w-7 h-7 bg-purple-600 rounded flex items-center justify-center font-black text-[11px] text-white tracking-tighter">99</div>
          <div className="hidden sm:block"><h1 className="text-xs font-black uppercase tracking-wider font-mono leading-none">99 Labs</h1><p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold mt-0.5">{t("p0761")}</p></div>
        </div>
        <nav className="hidden lg:flex items-center gap-0.5 overflow-x-auto max-w-full scrollbar-none shrink">
          {mainNav.map(tab => <button key={tab.id} onClick={() => navigate(tab.id)} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${currentModule === tab.id ? "bg-purple-600 text-white" : "text-slate-400 hover:text-slate-200"}`}>{t(tab.label)}</button>)}
        </nav>
        <div className="flex items-center gap-1.5 shrink-0">
          
          <button onClick={() => setShowSearchPanel(s => !s)} className="w-7 h-7 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 flex items-center justify-center text-xs">🔍</button>
          <button onClick={() => setShowNotifyPanel(s => !s)} className="w-7 h-7 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 flex items-center justify-center text-xs relative">🔔<span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-purple-500 rounded-full" /></button>
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)} className="flex h-7 px-2 rounded-md bg-slate-900 border border-slate-800 text-[10px] text-slate-400 items-center gap-1">
              {lang === "en" ? "EN" : "中文"} <span className="text-[8px]">▾</span>
            </button>
            {langOpen && <div className="absolute top-8 right-0 z-50 bg-slate-900 border border-slate-700 rounded-lg shadow-lg min-w-[140px] py-1">
                <button onClick={() => {
              setLang("en");
              setLangOpen(false);
            }} className={`block w-full text-left px-3 py-1.5 text-[11px] ${lang === "en" ? "bg-purple-950/40 text-purple-300" : "text-slate-300 hover:bg-slate-800"}`}>English {lang === "en" ? "✓" : ""}</button>
                <button onClick={() => {
              setLang("zh");
              setLangOpen(false);
            }} className={`block w-full text-left px-3 py-1.5 text-[11px] ${lang === "zh" ? "bg-purple-950/40 text-purple-300" : "text-slate-300 hover:bg-slate-800"}`}>简体中文</button>
              </div>}
          </div>
          {!studio && <button type="button" data-testid="site-lock" onClick={() => window.dispatchEvent(new Event("99labs-lock"))} className="h-10 px-3 rounded-full border border-slate-700 text-[12px] font-bold text-slate-200">{t("lockSite")}</button>}
          {!studio && <a data-testid="admin-entry" href={`${previewPathPrefix(window.location.hostname, window.location.pathname) || ""}/admin`} target="_blank" rel="noopener noreferrer" className="h-12 min-w-[148px] px-5 rounded-full text-[15px] font-black tracking-wide text-slate-950 inline-flex items-center justify-center gap-2 whitespace-nowrap hover:brightness-110" style={{ background: "linear-gradient(90deg,#fff36a,#ff9f1a 38%,#ff2d55)", boxShadow: "0 0 0 3px rgba(255,220,60,.75), 0 0 28px 6px rgba(255,120,20,.95)" }}><span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>✎</span>{t("adminEntry")}</a>}
          <button className="hidden md:flex h-7 px-2 rounded-md bg-slate-900 border border-slate-800 text-[10px] text-emerald-400 items-center font-mono">{t("p0762")}</button>
          {walletState === "disconnected" ? <button onClick={() => setShowWalletModal(true)} className="px-2.5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-bold rounded-lg">{t("connect")}</button> : walletState === "connecting" ? <button className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-purple-400 text-[11px] font-mono rounded-lg">{t("connecting")}</button> : <button onClick={() => setShowAccountPanel(s => !s)} className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-purple-400 text-[10px] font-mono font-bold rounded-lg hover:border-purple-800">● {walletAddress} · <span className={isAdmitted ? "text-emerald-400" : "text-amber-400"}>{isAdmitted ? t("certified") : t("pendingCert")}</span></button>}
          <button className="hidden md:flex w-7 h-7 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 items-center justify-center text-xs">?</button>
        </div>
      </header>
      <nav className="lg:hidden flex overflow-x-auto items-center gap-1 px-3 py-2 border-b border-slate-900 bg-slate-950/80 scrollbar-none">
        {!studio && <a data-testid="admin-entry-mobile" href={`${previewPathPrefix(window.location.hostname, window.location.pathname) || ""}/admin`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full text-[13px] font-black text-slate-950 inline-flex items-center gap-1.5 whitespace-nowrap" style={{ background: "linear-gradient(90deg,#fff36a,#ff9f1a 38%,#ff2d55)", boxShadow: "0 0 0 2px rgba(255,220,60,.7), 0 0 18px rgba(255,120,20,.95)" }}><span aria-hidden="true">✎</span>{t("adminEntry")}</a>}
        {mainNav.map(tab => <button key={tab.id} onClick={() => navigate(tab.id)} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap ${currentModule === tab.id ? "bg-purple-600 text-white" : "text-slate-400"}`}>{t(tab.label)}</button>)}
      </nav>
      {gateNotice && <div className="px-4 py-2 bg-amber-950/50 border-b border-amber-900/50 text-center text-[10px] text-amber-300 font-mono"><span>{gateNotice}</span><button onClick={() => setGateNotice("")} className="ml-3 text-amber-500">✕</button></div>}

      {showSearchPanel && <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-32" onClick={() => setShowSearchPanel(false)}><div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-xl p-4" onClick={e => e.stopPropagation()}><input autoFocus placeholder={t("search")} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none" /><div className="mt-3 text-[10px] text-slate-500 font-mono">{t("p0765")}</div></div></div>}
      {showNotifyPanel && <div className="fixed top-[120px] right-4 z-50 w-80 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-2xl"><div className="flex justify-between items-center mb-3"><span className="text-xs font-bold text-slate-200">{t("notifyCenter")}</span><button onClick={() => setShowNotifyPanel(false)} className="text-slate-500 text-xs">✕</button></div><div className="space-y-2 text-[11px]"><div className="p-2 bg-slate-950 border border-slate-800 rounded"><div className="text-slate-300">{t("p0767")}</div><div className="text-slate-500 mt-0.5 font-mono">{t("p0768")}</div></div><div className="p-2 bg-slate-950 border border-slate-800 rounded"><div className="text-slate-300">{t("p0769")}</div><div className="text-slate-500 mt-0.5 font-mono">{t("p0770")}</div></div></div></div>}
      
      {showAccountPanel && walletState === "connected" && <div className="fixed top-[120px] right-4 z-50 w-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-gradient-to-br from-purple-950/40 to-slate-900">
            <div className="flex justify-between items-start">
              <div><div className="text-[10px] text-slate-500 font-mono uppercase">{t("p0771")} {walletType.toUpperCase()}</div><div className="text-sm font-mono font-bold text-purple-400 mt-1">{walletAddress}</div><div className={`text-[10px] mt-1 ${isAdmitted ? "text-emerald-400" : "text-amber-400"}`}>● {isAdmitted ? t("p0772") : t("pendingCert")} {t("p0773")}</div></div>
              <button onClick={() => setShowAccountPanel(false)} className="text-slate-500">✕</button>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="p-2 bg-slate-950/60 border border-slate-800 rounded text-center"><div className="text-[9px] text-slate-500 font-mono">{t("p0774")}</div><div className="text-xs font-bold text-slate-200">{balances.USDT.toFixed(2)}</div><div className="text-[8px] text-slate-600">Demo</div></div>
              <div className="p-2 bg-slate-950/60 border border-slate-800 rounded text-center"><div className="text-[9px] text-slate-500 font-mono">{t("p0775")}</div><div className="text-xs font-bold text-blue-300">{balances.HKD.toFixed(2)}</div><div className="text-[8px] text-slate-600">Demo</div></div>
              <div className="p-2 bg-slate-950/60 border border-slate-800 rounded text-center"><div className="text-[9px] text-slate-500 font-mono">{t("p0776")}</div><div className="text-xs font-bold text-purple-400">{membership.status === "demo-member" ? t("p0777") : t("f053")}</div><div className="text-[8px] text-slate-600">{t("p0779")}</div></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1 p-3 text-[11px] font-mono">
            {[[t("personalProfile"), "profile"], [t("complianceStatus"), "compliance"], [t("myWallet"), "wallet"], [t("myAssets"), "assets"], [t("myRights"), "rights"], [t("applications"), "orders"], [t("history"), "history"], [t("security"), "security"]].map(([label, key]) => <button key={key} onClick={() => navigate("account", key)} className="p-2 text-left text-slate-300 hover:bg-slate-800 rounded transition-all">{t(label)}</button>)}
          </div>
          <div className="p-3 border-t border-slate-800 flex justify-between items-center"><button onClick={handleDisconnect} className="text-[10px] text-slate-500 font-mono hover:text-slate-300">{t("disconnect")}</button><button onClick={() => navigate("account")} className="text-[10px] text-purple-400 font-mono hover:text-purple-300">{t("p0788")}</button></div>
        </div>}

      {showWalletModal && <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowWalletModal(false)}><div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6" onClick={e => e.stopPropagation()}><div className="flex justify-between items-start mb-4"><div><h3 className="text-sm font-bold text-white">{t("walletConnect")}</h3><p className="text-[11px] text-slate-500 mt-1">{t("selectWallet")}</p></div><button onClick={() => setShowWalletModal(false)} className="text-slate-500">✕</button></div><div className="space-y-2">{[{
            id: "metamask",
            name: t("p0789"),
            tag: "EVM"
          }, {
            id: "okx",
            name: t("p0790"),
            tag: t("p0791")
          }, {
            id: "phantom",
            name: t("p0792"),
            tag: "SOL"
          }].map(w => <button key={w.id} onClick={() => handleConnectWallet(w.id)} className="w-full p-3 border border-slate-800 bg-slate-950 rounded-lg flex justify-between items-center hover:border-purple-700 transition-all"><span className="text-xs font-bold text-slate-200">{t(w.name)}</span><span className="text-[9px] font-mono text-slate-400">{w.tag}</span></button>)}</div><p className="text-[10px] text-slate-600 mt-4 text-center">{t("demoMode")}</p></div></div>}

      {selectedAsset && <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => {
      setSelectedAsset(null);
      setTradeSuccess(false);
    }}>
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4"><div><h3 className="text-sm font-bold text-white">{t("p0793")} {selectedAsset.id}</h3><p className="text-[11px] text-slate-500 mt-1">{t(selectedAsset.name)} {t("p0794")}{selectedAsset.price.toLocaleString()}</p></div><button onClick={() => {
            setSelectedAsset(null);
            setTradeSuccess(false);
          }} className="text-slate-500">✕</button></div>
            {tradeSuccess ? <div className="py-6 text-center"><div className="w-12 h-12 mx-auto bg-emerald-950/60 border border-emerald-800 rounded-full flex items-center justify-center text-emerald-400 text-xl mb-3">✓</div><p className="text-sm text-slate-200 font-bold">{t("p0795")}</p><p className="text-[11px] text-slate-500 mt-1">{t("p0796")}</p><button onClick={() => {
            setSelectedAsset(null);
            setTradeSuccess(false);
          }} className="mt-4 px-4 py-2 bg-slate-800 text-slate-200 text-xs rounded-lg">{t("f017")}</button></div> : <div className="space-y-3"><div><label className="text-[10px] text-slate-500 font-mono uppercase">{t("p0797")}</label><input type="number" value={tradeAmount} onChange={e => setTradeAmount(e.target.value)} className="w-full mt-1 bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-sm text-slate-200 outline-none font-mono" /></div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded text-[11px] font-mono space-y-1"><div className="flex justify-between"><span className="text-slate-500">{t("p0798")}</span><span className="text-purple-400">{t("p0174")}</span></div><div className="flex justify-between"><span className="text-slate-500">{t("p0799")}</span><span className="text-slate-300">{(Number(tradeAmount || 0) / selectedAsset.price).toFixed(4)}</span></div><div className="flex justify-between"><span className="text-slate-500">{t("p0248")}</span><StatusBadge status="Demo 暂定" /></div></div>
              <button onClick={handlePreIpoSubscribe} className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg">{t("p0800")}</button></div>}
          </div>
        </div>}
      {tradeTicket && <TradeModal trade={tradeTicket} balance={demoBalance} holding={positions[tradeTicket.asset.tokenSymbol]?.quantity || 0} onClose={() => setTradeTicket(null)} onExecute={executeTrade} />}

      {docPreview && <div className="fixed inset-0 z-[80] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setDocPreview(null)}><div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6" onClick={e => e.stopPropagation()}><div className="flex justify-between gap-3"><div><div className="text-[10px] text-purple-300 font-mono">{lang === "zh" ? "文档预览" : "Document preview"}</div><h3 className="text-base font-bold text-white mt-1">{docPreview.title}</h3></div><button type="button" onClick={() => setDocPreview(null)} className="text-slate-500">✕</button></div><div className="mt-4 text-xs text-slate-400 leading-relaxed space-y-3">{(COMPLIANCE[docPreview.type]?.[lang === "zh" ? "zh" : "en"] || [{ paragraphs: [t("p0955")] }]).map((block, i) => <section key={i}>{block.heading && <h4 className="font-bold text-slate-200">{block.heading}</h4>}{block.paragraphs.map((text, j) => <p key={j}>{text}</p>)}</section>)}</div></div></div>}
      <main className="min-h-[calc(100vh-180px)]">
        {currentModule === "home" && <HomePage navigate={navigate} openTrustDocument={openTrustDocument} />}
        {currentModule === "markets" && <EnhancedMarketsPage currentSub={currentSub} setSub={setCurrentSub} watchlistCounters={watchlistCounters} onPreIpo={asset => requireAdmission(() => setSelectedAsset(asset))} onTrade={(asset, side) => requireAdmission(() => setTradeTicket({
        asset,
        side
      }))} onIpoApply={handleIpoApply} membership={membership} onToggleMembership={toggleMembership} orders={orders} />}
        {currentModule === "trade-earn" && <UpgradedTradeEarnPage currentSub={currentSub} setSub={setCurrentSub} ledger={activeLedger} walletAddress={walletAddress} replaceLedger={replaceActiveLedger} requireAdmission={requireAdmission} onNavigate={navigate} />}
        {currentModule === "nft-nodes" && <UpgradedNftNodesPage currentSub={currentSub} setSub={setCurrentSub} ledger={activeLedger} walletAddress={walletAddress} replaceLedger={replaceActiveLedger} requireAdmission={requireAdmission} />}
        {currentModule === "governance" && <GovernanceV2 currentSub={currentSub} setSub={setCurrentSub} ledger={activeLedger} walletAddress={walletAddress} replaceLedger={replaceActiveLedger} requireAdmission={requireAdmission} />}
        {currentModule === "docs" && <DocsPage currentSub={currentSub} setSub={setCurrentSub} openTrustDocument={openTrustDocument} />}
        {currentModule === "institutional" && <InstitutionalPage currentSub={currentSub} setSub={setCurrentSub} partnerSubmitting={partnerSubmitting} partnerSuccess={partnerSuccess} handlePartnerSubmit={handlePartnerSubmit} setPartnerSuccess={setPartnerSuccess} />}
        {currentModule === "account" && <EnhancedAccountPage currentSub={currentSub} setSub={setCurrentSub} walletState={walletState} walletAddress={walletAddress} walletType={walletType} admission={admission} onAdvanceAdmission={advanceAdmission} balances={balances} positions={positions} orders={orders} membership={membership} onToggleMembership={toggleMembership} ledger={activeLedger} onReset={resetActiveLedger} />}
      </main>

      <section className="bg-slate-950 px-6 pt-6 border-t border-slate-900"><div className="max-w-6xl mx-auto p-4 bg-purple-950/20 border border-purple-900/40 rounded-lg text-[10px] font-mono text-purple-400 leading-relaxed"><strong>{t("p0801")}</strong> {t("p0802")} <strong>{t("p0803")}</strong>{t("p0804")}<strong>{t("p0805")}</strong>{t("p0806")}</div></section>
      
      <footer className="bg-slate-950 px-6 py-10 text-xs text-slate-500 shrink-0">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><h4 className="font-mono text-slate-400 font-bold uppercase tracking-wider mb-3">{t("p0807")}</h4><ul className="space-y-1.5 font-bold"><li><button onClick={() => navigate("home")} className="hover:text-purple-400">{t("p0808")}</button></li><li><button onClick={() => navigate("markets", "us-token")} className="hover:text-purple-400">{t("p0809")}</button></li><li><button onClick={() => navigate("docs", "track-record")} className="hover:text-purple-400">{t("p0810")}</button></li></ul></div>
          <div><h4 className="font-mono text-slate-400 font-bold uppercase tracking-wider mb-3">{t("p0811")}</h4><ul className="space-y-1.5"><li><button onClick={() => navigate("home")} className="hover:text-purple-400">{t("p0812")}</button></li><li><button onClick={() => navigate("institutional")} className="hover:text-purple-400">{t("p0813")}</button></li></ul></div>
          <div><h4 className="font-mono text-slate-400 font-bold uppercase tracking-wider mb-3">{t("p0814")}</h4><ul className="space-y-1.5 text-left"><li><button onClick={() => navigate("docs", "spv")} className="hover:text-slate-200 block text-left">{t("p0815")}</button></li><li><button onClick={() => navigate("docs", "compliance")} className="hover:text-slate-200 block text-left">{t("p0816")}</button></li><li><button onClick={() => navigate("docs", "risk")} className="hover:text-slate-200 block text-left">{t("p0817")}</button></li></ul></div>
          <div><h4 className="font-mono text-slate-400 font-bold uppercase tracking-wider mb-3">{t("p0818")}</h4><p className="text-[11px] leading-relaxed text-slate-600 font-mono">{t("p0819")}</p></div>
        </div>
        <div className="max-w-6xl mx-auto border-t border-slate-900/60 mt-8 pt-6 text-center text-[10px] font-mono text-slate-600">{t("p0820")}</div>
      </footer>
    </div>;
}
function HomePage({
  navigate,
  openTrustDocument
}) {
  const {
    t
  } = useLang();
  return <div className="animate-fadeIn">
      <section className="max-w-6xl mx-auto px-6 pt-12 md:pt-16 pb-6 text-center">
        <span className="px-2.5 py-1 bg-purple-950/60 border border-purple-900 text-purple-400 text-[10px] font-bold uppercase tracking-widest rounded">{t("p0821")}</span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-4 max-w-3xl mx-auto leading-tight font-mono">{t("p0822")}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-600">{t("p0823")}</span></h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto mt-4 leading-relaxed">{t("p0824")} <strong>{t("p0825")}</strong> {t("p0826")}</p>
        <div className="flex justify-center gap-3 max-w-md mx-auto mt-8 font-mono px-2"><button onClick={() => navigate("markets", "pre-ipo")} className="flex-1 p-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-[11px] md:text-xs font-bold uppercase tracking-wider shadow-lg truncate">{t("p0827")}</button><button onClick={() => navigate("institutional")} className="flex-1 p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 rounded-xl text-[11px] md:text-xs font-bold uppercase tracking-wider truncate">{t("p0828")}</button></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto mt-10 border-t border-slate-900 pt-6 text-left font-mono text-[11px] text-slate-400">
          <div onClick={() => openTrustDocument("sec")} className="p-3 bg-slate-900/20 border border-slate-900 rounded-lg cursor-pointer hover:border-purple-500/50"><div className="text-purple-400 font-bold">{t("p0829")}</div><div className="text-[10px] text-slate-500 mt-0.5">{t("p0830")}</div></div>
          <div onClick={() => openTrustDocument("finra")} className="p-3 bg-slate-900/20 border border-slate-800 rounded-lg cursor-pointer hover:border-purple-500/50"><div className="text-indigo-400 font-bold">{t("p0831")}</div><div className="text-[10px] text-slate-500 mt-0.5">{t("p0832")}</div></div>
          <div onClick={() => openTrustDocument("sipc")} className="p-3 bg-slate-900/20 border border-slate-800 rounded-lg cursor-pointer hover:border-purple-500/50"><div className="text-purple-400 font-bold">{t("p0833")}</div><div className="text-[10px] text-slate-500 mt-0.5">{t("p0834")}</div></div>
          <div onClick={() => openTrustDocument("sfc")} className="p-3 bg-slate-900/20 border border-slate-800 rounded-lg cursor-pointer hover:border-purple-500/50"><div className="text-emerald-400 font-bold">{t("p0835")}</div><div className="text-[10px] text-slate-500 mt-0.5">{t("p0836")}</div></div>
        </div>
      </section>
      <div className="border-t border-b border-purple-950/40 bg-slate-950 py-3.5 overflow-hidden shrink-0 mb-6"><div className="flex whitespace-nowrap gap-16 text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest animate-marquee"><span>{t("p0837")}</span><span>{t("p0838")}</span><span>{t("p0839")}</span><span>{t("p0840")}</span></div></div>
      <section className="bg-slate-950 py-12 border-b border-slate-900"><div className="max-w-6xl mx-auto px-6"><div className="mb-7 text-center"><span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p0841")}</span><h3 className="text-lg font-bold tracking-tight text-white mt-1">{t("p0842")}</h3><p className="text-[11px] text-slate-500 mt-2">{t("p0843")}</p></div><div className="grid grid-cols-1 lg:grid-cols-2 gap-5">{[{
            title: t("p0844"),
            tone: "purple",
            items: [{
              label: t("tokenizedUS"),
              module: "markets",
              sub: "us-token"
            }, {
              label: t("tokenizedHK"),
              module: "markets",
              sub: "hk-token"
            }, {
              label: t("p0122"),
              module: "markets",
              sub: "ipo"
            }, {
              label: t("p0845"),
              module: "markets",
              sub: "pre-ipo"
            }]
          }, {
            title: t("p0846"),
            tone: "indigo",
            items: [{
              label: t("p0847"),
              module: "governance",
              sub: "ido"
            }, {
              label: t("nftNodes"),
              module: "nft-nodes",
              sub: "market"
            }, {
              label: t("tradeEarn"),
              module: "trade-earn",
              sub: "trade"
            }, {
              label: t("governance"),
              module: "governance",
              sub: "token"
            }]
          }].map(group => <div key={group.title} className={`p-5 bg-slate-900/30 border rounded-xl ${group.tone === "purple" ? "border-purple-900/60" : "border-indigo-900/60"}`}><h4 className="text-xs font-black text-slate-200 font-mono mb-4">{t(group.title)}</h4><div className="grid grid-cols-2 gap-3">{group.items.map(item => <button key={item.label} onClick={() => navigate(item.module, item.sub)} className="p-3 bg-slate-950/70 border border-slate-800 hover:border-purple-500/60 rounded-lg text-left transition-all"><span className="text-xs font-bold text-slate-200">{t(item.label)}</span><div className="text-[10px] text-purple-400 mt-1 font-mono">{t("p0848")}</div></button>)}</div></div>)}</div></div></section>
      <section className="bg-slate-950 py-12"><div className="max-w-6xl mx-auto px-6"><div className="mb-6"><span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p0849")}</span><h3 className="text-lg font-bold tracking-tight text-white mt-1">{t("p0850")}</h3></div><div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">{getTRACK_RECORD_DATA().map(item => <div key={item.id} className="p-3 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded"><div className="flex items-center justify-between"><span className="text-[10px] text-slate-500 font-mono font-bold">{item.code}</span></div><h4 className="text-xs font-bold text-slate-200 mt-1.5 truncate">{t(item.name)}</h4><div className="text-base font-black font-mono text-purple-400 mt-2">{item.multiplier}</div></div>)}</div><div className="mt-4 text-center"><button onClick={() => navigate("docs", "track-record")} className="text-[11px] text-purple-400 font-mono hover:text-purple-300">{t("p0851")}</button></div></div></section>
      <section className="border-t border-slate-900 bg-slate-900/20 py-12"><div className="max-w-6xl mx-auto px-6"><div className="mb-6"><span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p0852")}</span><h3 className="text-lg font-bold tracking-tight text-white mt-1">{t("p0853")}</h3><p className="text-slate-500 text-[11px] mt-1">{t("p0854")}</p></div><div className="grid grid-cols-1 md:grid-cols-4 gap-4">{getCURRENT_PIPELINE_DATA().map(item => <div key={item.id} className="p-4 bg-slate-950 border border-slate-800 rounded-lg flex flex-col justify-between"><div><div className="flex justify-between items-center mb-2"><span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-[9px] font-mono text-slate-400 uppercase">{item.tag}</span><span className={`w-1.5 h-1.5 rounded-full ${item.status === "Available" ? "bg-emerald-500" : "bg-amber-500"}`} /></div><h4 className="text-sm font-bold text-slate-200">{t(item.name)}</h4><p className="text-slate-400 text-xs mt-2">{t(item.desc)}</p></div><button onClick={() => navigate("markets", "pre-ipo")} className="w-full py-1.5 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold rounded mt-4">{t("p0178")}</button></div>)}</div></div></section>
      <section className="border-t border-slate-900 bg-slate-950 py-12"><div className="max-w-6xl mx-auto px-6"><div className="text-center mb-10"><span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p0855")}</span><h3 className="text-lg font-bold text-white mt-1">{t("p0856")}</h3></div><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg"><h4 className="text-xs font-bold text-purple-400 font-mono">{t("p0857")}</h4><p className="text-slate-400 text-[11px] mt-2">{t("p0858")}</p></div><div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg"><h4 className="text-xs font-bold text-purple-400 font-mono">{t("p0859")}</h4><p className="text-slate-400 text-[11px] mt-2">{t("p0860")}</p></div><div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg"><h4 className="text-xs font-bold text-purple-400 font-mono">{t("p0861")}</h4><p className="text-slate-400 text-[11px] mt-2">{t("p0862")}</p></div></div></div></section>
      <section className="border-t border-slate-900 bg-slate-900/10 py-12"><div className="max-w-6xl mx-auto px-6"><div className="text-center mb-10"><span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p0863")}</span><h3 className="text-lg font-bold text-white mt-1">{t("p0864")}</h3></div><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><div className="p-5 bg-slate-950 border border-slate-800 rounded-lg border-l-2 border-l-purple-500"><h4 className="text-xs font-black text-slate-200 font-mono">{t("p0865")}</h4><p className="text-slate-400 text-[11px] mt-2">{t("p0866")}</p></div><div className="p-5 bg-slate-950 border border-slate-800 rounded-lg border-l-2 border-l-indigo-500"><h4 className="text-xs font-black text-purple-400 font-mono">{t("p0867")}</h4><p className="text-slate-400 text-[11px] mt-2">{t("p0868")}</p></div><div className="p-5 bg-slate-950 border border-slate-800 rounded-lg border-l-2 border-l-purple-500"><h4 className="text-xs font-black text-purple-400 font-mono">{t("p0869")}</h4><p className="text-slate-400 text-[11px] mt-2">{t("p0870")}</p></div></div></div></section>
      <section className="border-t border-slate-900 bg-slate-950 py-12"><div className="max-w-6xl mx-auto px-6"><div className="text-center mb-10"><span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p0871")}</span><h3 className="text-lg font-bold text-white mt-1">{t("p0872")}</h3></div><div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono"><div className="p-4 bg-slate-900/40 border border-slate-800 rounded-lg"><div className="text-purple-400 font-bold mb-1">{t("p0873")}</div><p className="text-slate-400 text-[11px] leading-relaxed">{t("p0874")}</p></div><div className="p-4 bg-slate-900/40 border border-slate-800 rounded-lg"><div className="text-purple-400 font-bold mb-1">{t("p0875")}</div><p className="text-slate-400 text-[11px] leading-relaxed">{t("p0876")}</p></div><div className="p-4 bg-slate-900/40 border border-slate-800 rounded-lg"><div className="text-purple-400 font-bold mb-1">{t("p0877")}</div><p className="text-slate-400 text-[11px] leading-relaxed">{t("p0878")}</p></div><div className="p-4 bg-slate-900/40 border border-slate-800 rounded-lg"><div className="text-purple-400 font-bold mb-1">{t("p0879")}</div><p className="text-slate-400 text-[11px] leading-relaxed">{t("p0880")}</p></div></div><div className="mt-6 text-center"><button onClick={() => navigate("docs", "how-it-works")} className="text-[11px] text-purple-400 font-mono">{t("p0881")}</button></div></div></section>
      <section className="border-t border-slate-900 bg-gradient-to-b from-slate-950 to-purple-950/20 py-16 text-center"><div className="max-w-xl mx-auto px-6"><h4 className="text-lg font-bold text-white mb-4">{t("p0882")}</h4><button onClick={() => navigate("markets", "pre-ipo")} className="px-8 py-3 bg-purple-600 text-white font-mono font-bold text-xs rounded tracking-widest">{t("p0883")}</button></div></section>
    </div>;
}
function DocsPage({
  currentSub,
  setSub,
  openTrustDocument
}) {
  const {
    t,
    lang
  } = useLang();
  const DOC_NAV = [{
    group: t("p0884"),
    items: [{
      id: "platform",
      label: t("p0885")
    }, {
      id: "how-it-works",
      label: t("p0886")
    }]
  }, {
    group: t("p0887"),
    items: [{
      id: "preipo",
      label: t("p0888")
    }, {
      id: "spv",
      label: t("p0889")
    }, {
      id: "tokenization",
      label: t("p0890")
    }, {
      id: "sub-flow",
      label: t("p0891")
    }, {
      id: "exit",
      label: t("p0892")
    }]
  }, {
    group: t("p0893"),
    items: [{
      id: "nft-intro",
      label: t("p0894")
    }, {
      id: "nft-usage",
      label: t("p0895")
    }, {
      id: "nft-acquire",
      label: t("p0896")
    }, {
      id: "nft-transfer",
      label: t("p0897")
    }, {
      id: "nft-node",
      label: t("p0898")
    }]
  }, {
    group: t("p0899"),
    items: [{
      id: "checker-business",
      label: t("p0900")
    }, {
      id: "checker-income",
      label: t("p0901")
    }, {
      id: "checker-tasks",
      label: t("p0902")
    }, {
      id: "checker-modes",
      label: t("p0903")
    }, {
      id: "checker-institutional",
      label: t("p0904")
    }, {
      id: "checker-risk",
      label: t("p0905")
    }, {
      id: "node-intro",
      label: t("p0906")
    }, {
      id: "node-usage",
      label: t("p0907")
    }, {
      id: "node-tier",
      label: t("p0908")
    }, {
      id: "node-rights",
      label: t("p0909")
    }, {
      id: "node-buy",
      label: t("p0910")
    }, {
      id: "nft-staking-doc",
      label: t("p0289")
    }, {
      id: "node-rewards",
      label: t("p0911")
    }]
  }, {
    group: t("p0912"),
    items: [{
      id: "mining",
      label: t("p0913")
    }, {
      id: "mining-generate",
      label: t("p0914")
    }, {
      id: "mining-relation",
      label: t("p0915")
    }, {
      id: "mining-utility",
      label: t("p0916")
    }, {
      id: "mining-claim",
      label: t("p0917")
    }, {
      id: "mining-circulation",
      label: t("p0918")
    }]
  }, {
    group: t("p0919"),
    items: [{
      id: "gov",
      label: t("p0920")
    }, {
      id: "gov-acquire",
      label: t("p0921")
    }, {
      id: "gov-power",
      label: t("p0262")
    }, {
      id: "gov-rights",
      label: t("p0922")
    }, {
      id: "credential",
      label: t("p0260")
    }, {
      id: "gov-tier",
      label: t("p0261")
    }, {
      id: "gov-vote",
      label: t("p0923")
    }]
  }, {
    group: t("p0924"),
    items: [{
      id: "ido",
      label: t("p0925")
    }, {
      id: "ido-flow",
      label: t("p0926")
    }, {
      id: "ido-eligibility",
      label: t("p0927")
    }, {
      id: "ido-whitelist",
      label: t("p0928")
    }, {
      id: "ido-vesting",
      label: t("p0929")
    }, {
      id: "ido-claim",
      label: t("p0930")
    }]
  }, {
    group: t("p0931"),
    items: [{
      id: "trade-swap",
      label: t("p0932")
    }, {
      id: "trade-nft",
      label: t("p0933")
    }, {
      id: "trade-ido",
      label: t("p0934")
    }, {
      id: "trade-thirdparty",
      label: t("p0935")
    }, {
      id: "trade-earn",
      label: t("p0936")
    }, {
      id: "trade-defi",
      label: t("p0937")
    }]
  }, {
    group: t("p0938"),
    items: [{
      id: "kyc",
      label: "KYC"
    }, {
      id: "kyt",
      label: "KYT"
    }, {
      id: "suitability",
      label: t("p0939")
    }, {
      id: "jurisdiction",
      label: t("p0940")
    }, {
      id: "compliance",
      label: t("p0941")
    }, {
      id: "risk",
      label: t("p0942")
    }, {
      id: "terms",
      label: t("p0943")
    }, {
      id: "privacy",
      label: t("p0944")
    }]
  }, {
    group: t("p0945"),
    items: [{
      id: "track-record",
      label: t("p0946")
    }, {
      id: "heritage",
      label: t("p0947")
    }, {
      id: "background",
      label: t("p0948")
    }, {
      id: "coop",
      label: t("p0949")
    }]
  }, {
    group: t("p0950"),
    items: [{
      id: "faq",
      label: "FAQ"
    }, {
      id: "common-ops",
      label: t("p0951")
    }, {
      id: "support",
      label: t("p0952")
    }, {
      id: "ticket",
      label: t("p0953")
    }]
  }];
  const active = currentSub || "platform";
  const renderContent = () => {
    if (active === "whitepaper") {
      const doc = whitepaperBlocks(lang === "zh" ? "zh" : "en");
      return <div className="p-6 md:p-8 border border-purple-900/50 bg-purple-950/10 rounded-xl"><h2 className="text-xl font-bold text-white">{t("p0954")}</h2><p className="mt-3 text-xs text-slate-400 leading-relaxed">{t("p0955")}</p><div className="space-y-4 mt-6">{doc.blocks.map((block, i) => <section key={i} className="p-4 border border-slate-800 rounded-lg bg-slate-950/40">{block.heading && <h3 className="text-sm font-bold text-purple-300 mb-2">{block.heading}</h3>}{block.paragraphs.map((paragraph, j) => <p key={j} className="text-xs text-slate-300 leading-relaxed mb-2">{paragraph}</p>)}</section>)}</div></div>;
    }
    if (active === "checker-business") {
      const rows = [[t("p0956"), t("p0957"), t("p0958")], [t("p0959"), t("p0960"), t("p0961")], [t("p0962"), t("p0963"), t("p0964")], [t("p0965"), t("p0966"), t("p0967")], [t("p0968"), t("p0969"), t("p0970")], [t("p0971"), t("p0972"), t("p0973")], [t("p0974"), t("p0975"), t("p0976")], [t("p0977"), t("p0978"), t("p0979")], [t("p0980"), t("p0981"), t("p0982")]];
      return <div><div className="flex justify-between gap-4"><div><h2 className="text-xl font-bold">{t("p0983")}</h2><p className="mt-3 text-xs text-slate-400">{t("p0984")}<a href="https://docs.aethir.com/checker-guide/how-to-purchase-checker-nodes/faq/general" target="_blank" rel="noreferrer" className="text-blue-300">{t("p0985")}</a></p></div><StatusBadge status="Demo 暂定" /></div><div className="mt-6 overflow-x-auto border border-slate-800 rounded-xl"><table className="w-full min-w-[760px] text-xs"><thead className="bg-slate-950 text-slate-400"><tr><th className="p-4 text-left">{t("p0986")}</th><th className="p-4 text-left">{t("p0987")}</th><th className="p-4 text-left text-purple-300">{t("p0988")}</th></tr></thead><tbody>{rows.map(row => <tr key={row[0]} className="border-t border-slate-800"><td className="p-4 font-bold">{row[0]}</td><td className="p-4 text-slate-400">{row[1]}</td><td className="p-4 text-slate-300">{row[2]}</td></tr>)}</tbody></table></div><div className="grid md:grid-cols-3 gap-4 mt-6">{[[t("p0989"), t("p0990")], [t("p0991"), t("p0992")], [t("p0993"), t("p0994")]].map(([title, text]) => <div key={title} className="p-5 border border-slate-800 rounded-xl"><b>{t(title)}</b><p className="mt-3 text-[11px] text-slate-400 leading-relaxed">{t(text)}</p></div>)}</div></div>;
    }
    if (active === "track-record") {
      return <div>
          <h2 className="text-xl font-bold text-white mb-6">{t("p0995")}</h2>
          <div className="bg-slate-900/30 border border-slate-800 rounded-lg overflow-x-auto touch-pan-x">
            <table className="w-full text-left border-collapse text-xs min-w-[650px]">
              <thead><tr className="bg-slate-950 border-b border-slate-800 font-mono text-slate-400 uppercase text-[10px]"><th className="p-4">{t("p0996")}</th><th className="p-4">{t("p0997")}</th><th className="p-4">{t("p0998")}</th><th className="p-4">{t("p0999")}</th><th className="p-4">{t("p0248")}</th></tr></thead>
              <tbody className="divide-y divide-slate-900 font-mono">
                {getTRACK_RECORD_DATA().map(item => <tr key={item.id} className="hover:bg-slate-900/40 text-slate-300">
                    <td className="p-4 font-bold text-purple-400">{item.code}</td>
                    <td className="p-4 font-sans font-bold text-slate-200">{t(item.name)}</td>
                    <td className="p-4 text-slate-400">{item.sector}</td>
                    <td className="p-4 text-sm font-black">{item.multiplier}</td>
                    <td className="p-4"><span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-emerald-400">✓ {t(item.status)}</span></td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>;
    }
    if (active === "heritage") {
      return <div>
          <h2 className="text-xl font-bold text-white mb-8">{t("p1001")}</h2>
          <div className="space-y-6 font-mono text-xs mb-12">
            <div className="p-5 bg-slate-900/20 border border-slate-800 rounded-lg">
              <span className="text-purple-400 font-bold block mb-1">{t("p1002")}</span>
              <p className="text-slate-400 leading-relaxed">{t("p1003")}</p>
            </div>
            <div className="p-5 bg-slate-900/20 border border-slate-800 rounded-lg">
              <span className="text-indigo-400 font-bold block mb-1">{t("p1004")}</span>
              <p className="text-slate-400 leading-relaxed">{t("p1005")}</p>
            </div>
            <div className="p-5 bg-purple-950/10 border border-purple-900/40 rounded-lg">
              <span className="text-purple-400 font-bold block mb-1">{t("p1006")}</span>
              <p className="text-slate-400 leading-relaxed">{t("p1007")}</p>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-10">
            <div className="mb-6">
              <span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p1008")}</span>
              <h3 className="text-lg font-bold text-white mt-1">{t("p1009")}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              {[{
              title: t("p1010"),
              tag: t("p1011"),
              color: "purple",
              desc: t("p1012"),
              key: "sec"
            }, {
              title: t("p1013"),
              tag: t("p1014"),
              color: "indigo",
              desc: t("p1015"),
              key: "finra"
            }, {
              title: t("p1016"),
              tag: t("p1017"),
              color: "purple",
              desc: t("p1018"),
              key: "sipc"
            }, {
              title: t("p1019"),
              tag: t("p1020"),
              color: "emerald",
              desc: t("p1021"),
              key: "sfc"
            }].map(card => {
              const cls = COLOR_MAP[card.color] || COLOR_MAP.slate;
              return <div key={card.key} className={`p-5 bg-slate-900/30 border ${cls.border} rounded-xl relative overflow-hidden hover:opacity-90 transition-all`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className={`text-xl font-black ${cls.text} font-sans tracking-tight`}>{t(card.title)}</div>
                      <span className="text-[9px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800 uppercase">{card.tag}</span>
                    </div>
                    <p className="text-slate-200 font-bold mb-2 text-[13px]">{t(card.title)} {t("f021")}</p>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{t(card.desc)}</p>
                    <button onClick={() => openTrustDocument(card.key)} className="mt-4 text-[10px] px-3 py-1.5 bg-slate-900 hover:bg-purple-950 border border-slate-700 hover:border-purple-600 text-purple-400 rounded transition-all font-mono w-full">{t("p1022")}</button>
                  </div>;
            })}
            </div>
          </div>
        </div>;
    }
    if (active === "how-it-works") {
      return <div>
          <h2 className="text-xl font-bold text-white mb-4">{t("p1023")}</h2>
          <p className="text-slate-400 max-w-3xl text-[13px] leading-relaxed mb-8">{t("p1024")}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 font-mono font-bold text-sm">01</div>
                <div className="text-base font-bold text-white font-mono">{t("p1025")}</div>
              </div>
              <p className="text-slate-400 text-[13px] leading-relaxed mb-4">{t("p0874")}</p>
              <div className="my-3 p-2.5 bg-purple-950/30 border border-purple-900/30 rounded text-[11px] text-purple-300 leading-relaxed font-mono">
                <strong>{t("p1026")}</strong>{t("p1027")} </div>
              <button onClick={() => openTrustDocument("opinion")} className="mt-2 text-[10px] px-3 py-1 bg-purple-950/40 hover:bg-purple-950 border border-purple-900/50 text-purple-300 rounded transition-all font-mono w-full">{t("p1028")}</button>
              <div className="text-[11px] text-purple-400/90 font-mono border-t border-slate-900 pt-3 mt-4">{t("p1029")}</div>
            </div>

            <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 font-mono font-bold text-sm">02</div>
                <div className="text-base font-bold text-white font-mono">{t("p1030")}</div>
              </div>
              <p className="text-slate-400 text-[13px] leading-relaxed mb-4">{t("p1031")}</p>
              <div className="my-3 p-2.5 bg-purple-950/30 border border-purple-900/30 rounded text-[11px] text-purple-300 leading-relaxed font-mono">
                <strong>{t("p1026")}</strong>{t("p1032")} </div>
              <div className="text-[11px] text-purple-400/90 font-mono border-t border-slate-900 pt-3 mt-4">{t("p1033")}</div>
            </div>

            <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 font-mono font-bold text-sm">03</div>
                <div className="text-base font-bold text-white font-mono">{t("p1034")}</div>
              </div>
              <p className="text-slate-400 text-[13px] leading-relaxed mb-3">{t("p1035")}</p>
              <div className="my-2 p-3 bg-slate-950/70 border border-slate-800 rounded text-[10px] font-mono">
                <div className="text-purple-400 font-bold mb-1.5 tracking-[1px] text-[9px]">{t("p1036")}</div>
                <div className="space-y-[2px] text-slate-300">
                  <div className="flex justify-between"><span>{t("p1037")}</span><span className="text-emerald-400">{t("p1038")}</span></div>
                  <div className="flex justify-between"><span>{t("p1039")}</span><span className="text-emerald-400">24 / 7</span></div>
                  <div className="flex justify-between"><span>{t("p1040")}</span><span className="text-emerald-400">{t("p1041")}</span></div>
                  <div className="flex justify-between"><span>{t("p1042")}</span><span className="text-emerald-400">{t("p1043")}</span></div>
                </div>
              </div>
              <div className="text-[11px] text-purple-400/90 font-mono border-t border-slate-900 pt-3 mt-4">{t("p1044")}</div>
            </div>

            <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 font-mono font-bold text-sm">04</div>
                <div className="text-base font-bold text-white font-mono">{t("p1045")}</div>
              </div>
              <p className="text-slate-400 text-[13px] leading-relaxed mb-6">{t("p0880")}</p>
              <div className="text-[11px] text-purple-400/90 font-mono border-t border-slate-900 pt-3">{t("p1046")}</div>
            </div>
          </div>
        </div>;
    }
    if (active === "spv") {
      return <div className="bg-slate-900/20 border border-slate-800 rounded-xl p-6 text-xs font-mono text-slate-400 leading-relaxed space-y-3">
          <p className="text-purple-400 font-bold text-sm">{t("p1047")}</p>
          <p>{t("p1048")}</p>
        </div>;
    }
    if (active === "compliance") {
      return <div className="bg-slate-900/20 border border-slate-800 rounded-xl p-6 text-xs font-mono text-slate-400 leading-relaxed space-y-3">
          <p className="text-emerald-400 font-bold">{t("p1049")}</p>
          <p>{t("p1050")}</p>
        </div>;
    }
    if (active === "risk") {
      return <div className="bg-slate-900/10 border border-slate-900 rounded-xl p-6 text-slate-400 text-xs font-mono space-y-4 leading-relaxed">
          <p className="text-purple-400 font-bold">{t("p1051")}</p>
          <p>{t("p1052")}</p>
        </div>;
    }
    const CORE_DOCS = {
      platform: {
        title: t("p1053"),
        intro: t("p1054"),
        points: [t("p1055"), t("p1056"), t("p1057"), t("p1058")],
        status: "已更新"
      },
      "nft-intro": {
        title: t("p1059"),
        intro: t("p1060"),
        points: [t("p1061"), t("p1062"), t("p1063")],
        status: "Demo 规则"
      },
      "nft-usage": {
        title: t("p1064"),
        intro: t("p1065"),
        points: [t("p1066"), t("p1067"), t("p1068")],
        status: "Demo 规则"
      },
      "nft-acquire": {
        title: t("p1069"),
        intro: t("p1070"),
        points: [t("p1071"), t("p1072"), t("p1073")],
        status: "Demo 规则"
      },
      "nft-transfer": {
        title: t("p1074"),
        intro: t("p1075"),
        points: [t("p1076"), t("p1077"), t("p1078")],
        status: "部分实现"
      },
      "nft-node": {
        title: t("p1079"),
        intro: t("p1080"),
        points: [t("p1081"), t("p1082"), t("p1083")],
        status: "Demo 已接通"
      },
      "checker-income": {
        title: t("p0901"),
        intro: t("p1084"),
        points: [t("p1085"), t("p1086"), t("p1087")],
        status: "Demo 参数"
      },
      "checker-tasks": {
        title: t("p1088"),
        intro: t("p1089"),
        points: [t("p1090"), t("p1091"), t("p1092"), t("p1093")],
        status: "Demo 已接通"
      },
      "checker-modes": {
        title: t("p1094"),
        intro: t("p1095"),
        points: [t("p1096"), t("p1097"), t("p1098")],
        status: "Demo 已接通"
      },
      "checker-institutional": {
        title: t("p1099"),
        intro: t("p1100"),
        points: [t("p1101"), t("p1102"), t("p1103")],
        status: "Demo 参数"
      },
      "checker-risk": {
        title: t("p1104"),
        intro: t("p1105"),
        points: [t("p1106"), t("p1107"), t("p1108")],
        status: "Demo 参数"
      },
      "node-intro": {
        title: t("p1109"),
        intro: t("p1110"),
        points: [t("p1111"), t("p0388"), t("p1112")],
        status: "Demo 已接通"
      },
      "node-usage": {
        title: t("p0907"),
        intro: t("p1113"),
        points: [t("p1114"), t("p1115"), t("p1116")],
        status: "Mock"
      },
      "node-tier": {
        title: t("p0908"),
        intro: t("p1117"),
        points: [t("p1118"), t("p1119"), t("p1120")],
        status: "Demo 参数"
      },
      "node-rights": {
        title: t("p0909"),
        intro: t("p1121"),
        points: [t("p1122"), t("p1123"), t("p1124")],
        status: "部分实现"
      },
      "node-buy": {
        title: t("p0910"),
        intro: t("p1125"),
        points: [t("p1126"), t("p1127"), t("p1128")],
        status: "Demo 已接通"
      },
      "nft-staking-doc": {
        title: t("p1129"),
        intro: t("p1130"),
        points: [t("p1131"), t("p1132"), t("p1133")],
        status: "Demo 已接通"
      },
      "node-rewards": {
        title: t("p0911"),
        intro: t("p1134"),
        points: [t("p1135"), t("p1136"), t("p1137")],
        status: "Demo 已接通"
      },
      mining: {
        title: t("p1138"),
        intro: t("p1139"),
        points: [t("p1140"), t("p1141"), t("p1142")],
        status: "Demo 定义"
      },
      "mining-generate": {
        title: t("p1143"),
        intro: t("p1144"),
        points: [t("p1145"), t("p1146"), t("p1147")],
        status: "Demo 已接通"
      },
      "mining-relation": {
        title: t("p1148"),
        intro: t("p1149"),
        points: [t("p1150"), t("p1151"), t("p1152")],
        status: "已更新"
      },
      "mining-utility": {
        title: t("p1153"),
        intro: t("p1154"),
        points: [t("p1155"), t("p1156"), t("p1157")],
        status: "Demo 参数"
      },
      "mining-claim": {
        title: t("p1158"),
        intro: t("p1159"),
        points: [t("p1160"), t("p1161"), t("p1162")],
        status: "Demo 已接通"
      },
      "mining-circulation": {
        title: t("p1163"),
        intro: t("p1164"),
        points: [t("p1165"), t("p1166"), t("p1167")],
        status: "Pending"
      },
      gov: {
        title: t("p1168"),
        intro: t("p1169"),
        points: [t("p1170"), t("p1171"), t("p1172")],
        status: "Demo 参数"
      },
      "gov-acquire": {
        title: t("p1173"),
        intro: t("p1174"),
        points: [t("p1175"), t("p1176"), t("p1177")],
        status: "Pending"
      },
      "gov-power": {
        title: t("p0262"),
        intro: t("p1178"),
        points: [t("p1179"), t("p1180"), t("p1181")],
        status: "Demo 已接通"
      },
      "gov-rights": {
        title: t("p0922"),
        intro: t("p1182"),
        points: [t("p1183"), t("p1184"), t("p1185")],
        status: "Demo 参数"
      },
      credential: {
        title: t("p0260"),
        intro: t("p1186"),
        points: [t("p1187"), t("p1188"), t("p1189")],
        status: "Demo"
      },
      "gov-tier": {
        title: t("p0261"),
        intro: t("p1190"),
        points: [t("p1191"), t("p1192"), t("p1193")],
        status: "待确认"
      },
      "gov-vote": {
        title: t("p1194"),
        intro: t("p1195"),
        points: [t("p1196"), t("p1197"), t("p1198")],
        status: "部分实现"
      },
      ido: {
        title: t("p1199"),
        intro: t("p1200"),
        points: [t("p1201"), t("p1202"), t("p1203")],
        status: "已更新"
      },
      "ido-flow": {
        title: t("p0926"),
        intro: t("p1204"),
        points: [t("p1205"), t("p1206"), t("p1207")],
        status: "Demo 已接通"
      },
      "ido-eligibility": {
        title: t("p1208"),
        intro: t("p1209"),
        points: [t("p1210"), t("p1185"), t("p1211")],
        status: "待确认"
      },
      "ido-whitelist": {
        title: t("p1212"),
        intro: t("p1213"),
        points: [t("p1214"), t("p1215"), t("p1216")],
        status: "Demo"
      },
      "ido-vesting": {
        title: t("p0929"),
        intro: t("p1217"),
        points: [t("p1218"), t("p1219"), t("p1220")],
        status: "未接通"
      },
      "ido-claim": {
        title: t("p0930"),
        intro: t("p1221"),
        points: [t("p1222"), t("p1223"), t("p1224")],
        status: "未接通"
      }
    };
    const doc = CORE_DOCS[active];
    if (doc) return <div><div className="flex items-start justify-between gap-4"><div><h2 className="text-xl font-bold text-white">{t(doc.title)}</h2><p className="mt-3 text-sm text-slate-400 leading-relaxed">{t(doc.intro)}</p></div><StatusBadge status={doc.status === "已更新" || doc.status.includes("已接通") ? "已确定" : "Demo 暂定"} /></div><div className="grid md:grid-cols-2 gap-3 mt-7">{doc.points.map(point => <div key={point} className="p-4 border border-slate-800 bg-slate-900/20 rounded-xl text-xs text-slate-300">{point}</div>)}</div></div>;
    return <div className="bg-slate-900/20 border border-slate-800 rounded-xl p-8 text-center">
        <div className="text-xs font-mono text-slate-500">{t("p1225")}</div>
        <div className="mt-2"><StatusBadge status="Demo 暂定" /></div>
        <p className="text-[11px] text-slate-600 font-mono mt-3">{t("p1226")}</p>
      </div>;
  };
  return <div className="max-w-6xl mx-auto px-6 py-10 animate-fadeIn flex flex-col md:flex-row gap-8 min-h-[700px]">
      {
      /* 左侧 Sidebar 导航 */
    }
      <div className="w-full md:w-64 shrink-0 border-r border-slate-800 md:pr-4">
        <div className="mb-6">
          <span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p1227")}</span>
          <h2 className="text-xl font-bold text-white mt-1">{t("p1228")}</h2>
        </div>
        <div className="space-y-4 md:max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin pr-2">
          {DOC_NAV.map(group => <div key={group.group}>
              <div className="text-xs font-bold text-slate-500 mb-1 font-mono">{t(group.group)}</div>
              <ul className="space-y-0.5 border-l border-slate-800 pl-2">
                {group.items.map(item => <li key={item.id}>
                    <button onClick={() => setSub(item.id)} className={`w-full text-left px-2 py-1 text-[11px] rounded transition-all ${active === item.id ? "bg-purple-600/20 text-purple-400 font-bold border-l-2 border-purple-500 -ml-[1px]" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`}>
                      {t(item.label)}
                    </button>
                  </li>)}
              </ul>
            </div>)}
          <div className="pt-4 border-t border-slate-800"><button onClick={() => setSub("whitepaper")} className={`w-full text-left p-3 rounded-lg border ${active === "whitepaper" ? "border-purple-600 text-purple-300" : "border-slate-800 text-slate-400"}`}><span className="block text-xs font-bold">{t("p1229")}</span><span className="block text-[10px] mt-1 text-amber-400">{t("p1230")}</span></button></div>
        </div>
      </div>

      {
      /* 右侧内容区 */
    }
      <div className="flex-1">
        {renderContent()}
      </div>
    </div>;
}
function InstitutionalPage({
  currentSub,
  setSub,
  partnerSubmitting,
  partnerSuccess,
  handlePartnerSubmit,
  setPartnerSuccess
}) {
  const {
    t
  } = useLang();
  const tabs = [{
    id: "overview",
    label: t("p1231"),
    state: "已确定"
  }, {
    id: "exchange",
    label: t("p1232"),
    state: "已确定"
  }, {
    id: "asset-issuer",
    label: t("p1233"),
    state: "Demo 暂定"
  }, {
    id: "ido",
    label: t("p1234"),
    state: "Demo 暂定"
  }, {
    id: "checker",
    label: t("p1235"),
    state: "Demo 暂定"
  }, {
    id: "api",
    label: t("p1236"),
    state: "Demo 暂定"
  }, {
    id: "contact",
    label: t("p1237"),
    state: "已确定"
  }];
  const active = currentSub || "overview";
  return <div className="max-w-6xl mx-auto px-6 py-10 animate-fadeIn">
      <div className="border-b border-slate-900 pb-6 mb-8">
        <span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest font-black">{t("p1238")}</span>
        <h2 className="text-xl font-bold text-white mt-1">{t("p1239")}</h2>
      </div>
      <ModuleTabs tabs={tabs} current={active} onChange={id2 => setSub(id2)} />

      {active === "checker" && <div className="space-y-6"><div className="p-5 border border-blue-900/50 bg-blue-950/10 rounded-xl"><h3 className="font-bold">{t("p1240")}</h3><p className="mt-2 text-[11px] text-slate-400">{t("p1241")}</p></div><div className="grid md:grid-cols-3 gap-4">{[{
          name: t("p1242"),
          count: t("p1243"),
          amount: "$4,500",
          rights: t("p1244")
        }, {
          name: t("p1245"),
          count: t("p1246"),
          amount: "$45,000",
          rights: t("p1247")
        }, {
          name: t("p1248"),
          count: t("p1249"),
          amount: "$450,000",
          rights: t("p1250")
        }].map(item => <div key={item.name} className="p-5 border border-slate-800 rounded-xl"><span className="text-[9px] text-amber-300 border border-amber-900 rounded-full px-2 py-1">{t("p1251")}</span><h4 className="mt-4 font-bold text-purple-300">{t(item.name)}</h4><p className="mt-3 text-sm font-mono">{item.count}</p><p className="mt-1 text-xs">{t("p1252")} {item.amount}</p><p className="mt-3 text-[10px] text-slate-500 leading-relaxed">{item.rights}</p><button onClick={() => setSub("contact")} className="w-full mt-5 py-2 border border-purple-800 rounded-lg text-xs">{t("p1253")}</button></div>)}</div><div className="p-5 border border-amber-900/50 rounded-xl text-[11px] text-amber-200"><b>{t("p1254")}</b>{t("p1255")}</div></div>}

      {(active === "overview" || active === "exchange") && <div>
          <div className="mb-10">
            <div className="mb-5">
              <span className="px-3 py-1 bg-purple-950/60 border border-purple-900 text-purple-400 text-[10px] font-mono font-bold uppercase tracking-widest rounded">{t("p1256")}</span>
              <h3 className="text-lg font-bold text-white mt-2">{t("p1257")}</h3>
            </div>
            <div className="bg-slate-900/30 border border-slate-800 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm min-w-[550px]">
                <thead><tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono uppercase text-[11px]"><th className="p-4 w-[18%]">{t("p0986")}</th><th className="p-4">{t("p1258")}</th><th className="p-4">{t("p1259")}</th><th className="p-4 text-purple-400">{t("p1260")}</th></tr></thead>
                <tbody className="divide-y divide-slate-800 text-slate-300 font-mono text-[13px]">
                  <tr><td className="p-4 font-bold text-slate-400">{t("p1261")}</td><td className="p-4">{t("p1262")}</td><td className="p-4">{t("p1263")}</td><td className="p-4 text-purple-400 font-bold">{t("p1264")}</td></tr>
                  <tr><td className="p-4 font-bold text-slate-400">{t("p1265")}</td><td className="p-4">{t("p1266")}</td><td className="p-4">{t("p1267")}</td><td className="p-4 text-purple-400 font-bold">{t("p1268")}</td></tr>
                  <tr><td className="p-4 font-bold text-slate-400">{t("p1269")}</td><td className="p-4">{t("p1270")}</td><td className="p-4">{t("p1271")}</td><td className="p-4 text-purple-400 font-bold">{t("p1272")}</td></tr>
                  <tr><td className="p-4 font-bold text-slate-400">{t("p1273")}</td><td className="p-4">{t("p1274")}</td><td className="p-4">{t("p1275")}</td><td className="p-4 text-purple-400 font-bold">{t("p1276")}</td></tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-sm text-slate-400">
              <span className="text-purple-400 font-bold">{t("p1277")}</span> {t("p1278")}<strong className="text-purple-400">{t("p1279")}</strong>.
            </div>
          </div>

          <div className="mb-12">
            <div className="text-center mb-6">
              <span className="px-2 py-0.5 bg-purple-950 text-purple-400 font-mono text-[10px] uppercase tracking-wider rounded border border-purple-900/50">{t("p1280")}</span>
              <h3 className="text-base font-bold text-slate-200 mt-2">{t("p0856")}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-xl">
                <div className="text-purple-400 font-bold font-mono text-sm">{t("p1281")}</div>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{t("p1282")}</p>
              </div>
              <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-xl">
                <div className="text-purple-400 font-bold font-mono text-sm">{t("p1283")}</div>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{t("p1284")}</p>
              </div>
              <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-xl">
                <div className="text-purple-400 font-bold font-mono text-sm">{t("p1285")}</div>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{t("p1286")}</p>
              </div>
            </div>
          </div>

          <div className="mb-12 border-t border-slate-900 pt-10">
            <div className="text-center mb-6">
              <span className="px-2 py-0.5 bg-slate-900 text-slate-400 font-mono text-[10px] uppercase tracking-wider rounded border border-slate-800">{t("p1287")}</span>
              <h3 className="text-base font-bold text-slate-200 mt-2">{t("p1288")}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 bg-slate-900/30 border border-purple-900/30 rounded-lg border-l-4 border-l-purple-500">
                <div className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-1">{t("p1289")}</div>
                <p className="text-slate-400 mt-1.5 leading-relaxed">{t("p1290")}</p>
              </div>
              <div className="p-4 bg-slate-900/30 border border-indigo-900/30 rounded-lg border-l-4 border-l-indigo-500">
                <div className="font-bold text-purple-400 uppercase tracking-wider text-[11px] mb-1">{t("p1291")}</div>
                <p className="text-slate-400 mt-1.5 leading-relaxed">{t("p1292")}</p>
              </div>
              <div className="p-4 bg-slate-900/30 border border-purple-900/30 rounded-lg border-l-4 border-l-purple-500">
                <div className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-1">{t("p1293")}</div>
                <p className="text-slate-400 mt-1.5 leading-relaxed">{t("p1294")}</p>
              </div>
            </div>
          </div>
        </div>}

      {["asset-issuer", "ido", "api"].includes(active) && <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {active === "asset-issuer" && [t("p1295"), t("p1296"), t("p1297")].map(tabItem => <div key={tabItem} className="p-5 bg-slate-900/30 border border-slate-800 rounded-lg flex justify-between items-center"><span className="text-sm font-bold text-slate-200">{tabItem}</span><StatusBadge status="Demo 暂定" /></div>)}
          {active === "ido" && [t("p1234"), t("p1298"), t("p1299")].map(tabItem => <div key={tabItem} className="p-5 bg-slate-900/30 border border-slate-800 rounded-lg flex justify-between items-center"><span className="text-sm font-bold text-slate-200">{tabItem}</span><StatusBadge status="Demo 暂定" /></div>)}
          {active === "api" && [t("p0865"), t("p1301"), t("p1302"), t("p1303"), t("p1304")].map(tabItem => <div key={tabItem} className="p-5 bg-slate-900/30 border border-slate-800 rounded-lg flex justify-between items-center"><span className="text-sm font-bold text-slate-200">{tabItem}</span><StatusBadge status="Demo 暂定" /></div>)}
        </div>}

      {(active === "contact" || active === "exchange") && <div className="border-t border-slate-900 pt-10">
          <div className="p-6 bg-slate-900/20 border border-slate-800 rounded-xl max-w-xl mx-auto shadow-2xl">
            <h3 className="text-sm font-bold text-slate-200 mb-2 text-center font-mono uppercase tracking-wider">{t("p1305")}</h3>
            <p className="text-slate-500 text-[11px] font-mono text-center mb-5">{t("p1306")}</p>
            {partnerSuccess ? <div className="py-8 text-center font-mono">
                <div className="w-12 h-12 bg-purple-950/60 border border-purple-800 text-purple-400 rounded-full flex items-center justify-center mx-auto text-xl mb-4">✓</div>
                <h4 className="text-sm font-bold text-slate-200">{t("p1307")}</h4>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{t("p1308")}</p>
                <p className="text-[10px] text-slate-600 mt-4">{t("p1309")}</p>
                <button type="button" onClick={() => setPartnerSuccess(false)} className="mt-6 px-6 py-1.5 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-bold rounded">{t("p1310")}</button>
              </div> : <form onSubmit={handlePartnerSubmit} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div><label className="block text-slate-400 mb-1">{t("p1311")}</label><input type="text" required placeholder={t("p1312")} className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none" /></div>
                  <div><label className="block text-slate-400 mb-1">{t("p1313")}</label><input type="text" required placeholder={t("p1314")} className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none" /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div><label className="block text-slate-400 mb-1">{t("p1315")}</label><input type="text" placeholder={t("p1316")} className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none" /></div>
                  <div><label className="block text-slate-400 mb-1">{t("p1317")}</label><input type="email" required placeholder={t("p1318")} className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none" /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div><label className="block text-slate-400 mb-1">{t("p1319")}</label><input type="text" required placeholder={t("p1320")} className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none" /></div>
                  <div><label className="block text-slate-400 mb-1">{t("p1321")}</label><input type="text" placeholder="https://www.exchange.com" className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none" /></div>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1.5">{t("p1322")}</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 bg-slate-950 p-3 rounded border border-slate-900 text-[11px]">
                    <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" defaultChecked className="accent-purple-600" /> {t("p1323")}</label>
                    <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" className="accent-purple-600" /> {t("p1324")}</label>
                    <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" className="accent-purple-600" /> {t("p0869")}</label>
                  </div>
                </div>
                <div><label className="block text-slate-400 mb-1">{t("p1325")}</label><textarea rows={2} placeholder={t("p1326")} className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500/50 rounded px-3 py-2 text-slate-200 outline-none resize-none" /></div>
                <button type="submit" disabled={partnerSubmitting} className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-950 text-white font-bold rounded-xl text-xs">
                  {partnerSubmitting ? t("p1327") : t("p1328")}
                </button>
              </form>}
          </div>
        </div>}
    </div>;
}

// 点击内嵌参考图时打开大图，避免浏览器阻止 data: 页面导航。
function openReferenceImage(event) {
  event.preventDefault();
  const bytes = Uint8Array.from(atob(REFERENCE_IMAGE.split(",")[1]), char => char.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], {
    type: "image/png"
  }));
  window.open(url, "_blank", "noopener,noreferrer");
  window.setTimeout(() => URL.revokeObjectURL(url), 120000);
}

// portable-work/app/portable-entry.tsx
function PortablePage() {
  const [mounted, setMounted] = useState(false);
  const [studio, setStudio] = useState(false);
  const [gate, setGate] = useState("checking");
  const [gatePassword, setGatePassword] = useState("");
  const [gateSubmitting, setGateSubmitting] = useState(false);
  const [gateError, setGateError] = useState("");
  const [lang, setLang] = useLangState("en");
  const [contentRev, setContentRev] = useState(0);
  currentLang = lang;
  const t = input => translate(lang, input);
  useEffect(() => {
    document.title = "99 Labs | Pre-IPO + RWA Tokenization Platform Demo";
    const style = document.createElement("style");
    style.id = "99-labs-portable-css";
    style.setAttribute("translate", "no");
    style.textContent = PORTABLE_CSS;
    document.head.appendChild(style);
    const params = new URLSearchParams(window.location.search);
    const isStudio = params.get("studio") === "1";
    setStudio(isStudio);
    setMounted(true);
    const unsub = subscribeContent(() => setContentRev(n => n + 1));
    let stop = false;
    const checkGate = async () => {
      try {
        const data = await siteAccess({ data: { action: "session", studio: isStudio } });
        if (!stop) setGate(data && data.unlocked ? "open" : "locked");
      } catch {
        if (!stop) setGate("locked");
      }
    };
    const onLock = () => {
      void siteAccess({ data: { action: "logout" } }).then(() => {
        applyContentOverrides({}, 0);
        setGate("locked");
        setGatePassword("");
        setGateError("");
      });
    };
    window.addEventListener("99labs-lock", onLock);
    void checkGate();
    return () => {
      stop = true;
      style.remove();
      unsub();
      window.removeEventListener("99labs-lock", onLock);
    };
  }, []);
  useEffect(() => {
    if (gate !== "open" || studio) return;
    let active = true;
    let busy = false;
    const pull = async () => {
      if (busy) return;
      busy = true;
      try {
        const session = await siteAccess({ data: { action: "session" } });
        if (!active) return;
        if (!session?.unlocked) {
          applyContentOverrides({}, 0);
          setGate("locked");
          return;
        }
        const data = await getPublicContent();
        if (active && data && typeof data.version === "number" && data.version !== contentVersion()) {
          applyContentOverrides(data.overrides || {}, data.version);
        }
      } catch {} finally { busy = false; }
    };
    void pull();
    const timer = window.setInterval(() => void pull(), 3000);
    const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("99labs-content-v1") : null;
    if (channel) channel.onmessage = () => void pull();
    return () => { active = false; window.clearInterval(timer); channel?.close(); };
  }, [gate, studio]);
  const submitGate = event => {
    event.preventDefault();
    if (gateSubmitting) return;
    setGateSubmitting(true);
    setGateError("");
    void siteAccess({ data: { action: "login", password: gatePassword } }).then(data => {
      if (data && data.unlocked) {
        setGate("open");
        setGatePassword("");
        return;
      }
      const code = data?.error;
      setGateError(code === "rate" ? (lang === "zh" ? "尝试次数过多，请稍后重试。" : "Too many attempts. Please try later.") : code === "config" ? (lang === "zh" ? "网站访问环境变量未配置，请联系管理员。" : "Website access is not configured. Contact the administrator.") : (lang === "zh" ? "密码不正确。" : "Incorrect password."));
    }).catch(() => setGateError(lang === "zh" ? "访问验证服务暂不可用。" : "Access verification is unavailable.")).finally(() => setGateSubmitting(false));
  };
  if (!mounted || gate === "checking") return <div style={{
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#020617",
    color: "#94a3b8"
  }}>{t("loading")}</div>;
  if (gate !== "open") return <div style={{
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#020617",
    color: "#e2e8f0",
    padding: 24
  }}>
    <form onSubmit={submitGate} data-testid="site-gate" style={{ width: "100%", maxWidth: 420, background: "#0f172a", border: "1px solid #334155", borderRadius: 16, padding: 28 }}>
      <div style={{ width: 40, height: 40, borderRadius: 8, background: "#9333ea", display: "grid", placeItems: "center", fontWeight: 900, margin: "0 auto 12px" }}>99</div>
      <h1 style={{ textAlign: "center", fontSize: 22, margin: 0 }}>99 LABS</h1>
      <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 13, lineHeight: 1.6 }}>{lang === "zh" ? "请输入网站访问密码后浏览 Demo。此密码不能进入后台。" : "Enter the website access password to view the demo. It does not open the admin studio."}</p>
      <label htmlFor="site-password" style={{ display: "block", marginTop: 16, fontSize: 12, color: "#cbd5e1" }}>{lang === "zh" ? "访问密码" : "Access password"}</label>
      <input id="site-password" data-testid="site-password" type="password" autoComplete="current-password" required value={gatePassword} onChange={event => setGatePassword(event.target.value)} style={{ width: "100%", height: 44, marginTop: 8, borderRadius: 8, border: "1px solid #334155", background: "#020617", color: "#e2e8f0", padding: "0 12px" }} />
      {gateError && <p style={{ color: "#fda4af", fontSize: 13 }}>{gateError}</p>}
      <button type="submit" data-testid="site-enter" disabled={gateSubmitting} style={{ width: "100%", height: 44, marginTop: 16, borderRadius: 8, border: 0, background: "#9333ea", color: "white", fontWeight: 700 }}>{gateSubmitting ? (lang === "zh" ? "正在验证…" : "Verifying…") : (lang === "zh" ? "进入网站" : "Enter site")}</button>
    </form>
  </div>;
  return <LangContext.Provider value={{
    lang,
    setLang,
    t,
    contentRev
  }}><App studio={studio} /></LangContext.Provider>;
}
var PORTABLE_CSS = '/*! tailwindcss v4.2.1 | MIT License | https://tailwindcss.com */\n@layer properties;\n@layer theme, base, components, utilities;\n@layer theme {\n  :root, :host {\n    --color-red-300: oklch(80.8% 0.114 19.571);\n    --color-red-900: oklch(39.6% 0.141 25.723);\n    --color-amber-200: oklch(92.4% 0.12 95.746);\n    --color-amber-300: oklch(87.9% 0.169 91.605);\n    --color-amber-400: oklch(82.8% 0.189 84.429);\n    --color-amber-500: oklch(76.9% 0.188 70.08);\n    --color-amber-800: oklch(47.3% 0.137 46.201);\n    --color-amber-900: oklch(41.4% 0.112 45.904);\n    --color-amber-950: oklch(27.9% 0.077 45.635);\n    --color-emerald-300: oklch(84.5% 0.143 164.978);\n    --color-emerald-400: oklch(76.5% 0.177 163.223);\n    --color-emerald-500: oklch(69.6% 0.17 162.48);\n    --color-emerald-600: oklch(59.6% 0.145 163.225);\n    --color-emerald-800: oklch(43.2% 0.095 166.913);\n    --color-emerald-900: oklch(37.8% 0.077 168.94);\n    --color-emerald-950: oklch(26.2% 0.051 172.552);\n    --color-blue-200: oklch(88.2% 0.059 254.128);\n    --color-blue-300: oklch(80.9% 0.105 251.813);\n    --color-blue-400: oklch(70.7% 0.165 254.624);\n    --color-blue-500: oklch(62.3% 0.214 259.815);\n    --color-blue-800: oklch(42.4% 0.199 265.638);\n    --color-blue-900: oklch(37.9% 0.146 265.522);\n    --color-blue-950: oklch(28.2% 0.091 267.935);\n    --color-indigo-400: oklch(67.3% 0.182 276.935);\n    --color-indigo-500: oklch(58.5% 0.233 277.117);\n    --color-indigo-900: oklch(35.9% 0.144 278.697);\n    --color-indigo-950: oklch(25.7% 0.09 281.288);\n    --color-purple-200: oklch(90.2% 0.063 306.703);\n    --color-purple-300: oklch(82.7% 0.119 306.383);\n    --color-purple-400: oklch(71.4% 0.203 305.504);\n    --color-purple-500: oklch(62.7% 0.265 303.9);\n    --color-purple-600: oklch(55.8% 0.288 302.321);\n    --color-purple-700: oklch(49.6% 0.265 301.924);\n    --color-purple-800: oklch(43.8% 0.218 303.724);\n    --color-purple-900: oklch(38.1% 0.176 304.987);\n    --color-purple-950: oklch(29.1% 0.149 302.717);\n    --color-fuchsia-500: oklch(66.7% 0.295 322.15);\n    --color-rose-300: oklch(81% 0.117 11.638);\n    --color-rose-400: oklch(71.2% 0.194 13.428);\n    --color-rose-500: oklch(64.5% 0.246 16.439);\n    --color-rose-600: oklch(58.6% 0.253 17.585);\n    --color-rose-800: oklch(45.5% 0.188 13.697);\n    --color-rose-900: oklch(41% 0.159 10.272);\n    --color-rose-950: oklch(27.1% 0.105 12.094);\n    --color-slate-100: oklch(96.8% 0.007 247.896);\n    --color-slate-200: oklch(92.9% 0.013 255.508);\n    --color-slate-300: oklch(86.9% 0.022 252.894);\n    --color-slate-400: oklch(70.4% 0.04 256.788);\n    --color-slate-500: oklch(55.4% 0.046 257.417);\n    --color-slate-600: oklch(44.6% 0.043 257.281);\n    --color-slate-700: oklch(37.2% 0.044 257.287);\n    --color-slate-800: oklch(27.9% 0.041 260.031);\n    --color-slate-900: oklch(20.8% 0.042 265.755);\n    --color-slate-950: oklch(12.9% 0.042 264.695);\n    --color-white: #fff;\n    --spacing: 0.25rem;\n    --container-sm: 24rem;\n    --container-md: 28rem;\n    --container-lg: 32rem;\n    --container-xl: 36rem;\n    --container-2xl: 42rem;\n    --container-3xl: 48rem;\n    --container-6xl: 72rem;\n    --text-xs: 0.75rem;\n    --text-xs--line-height: calc(1 / 0.75);\n    --text-sm: 0.875rem;\n    --text-sm--line-height: calc(1.25 / 0.875);\n    --text-base: 1rem;\n    --text-base--line-height: calc(1.5 / 1);\n    --text-lg: 1.125rem;\n    --text-lg--line-height: calc(1.75 / 1.125);\n    --text-xl: 1.25rem;\n    --text-xl--line-height: calc(1.75 / 1.25);\n    --text-2xl: 1.5rem;\n    --text-2xl--line-height: calc(2 / 1.5);\n    --text-3xl: 1.875rem;\n    --text-3xl--line-height: calc(2.25 / 1.875);\n    --text-5xl: 3rem;\n    --text-5xl--line-height: 1;\n    --font-weight-bold: 700;\n    --font-weight-extrabold: 800;\n    --font-weight-black: 900;\n    --tracking-tighter: -0.05em;\n    --tracking-tight: -0.025em;\n    --tracking-wider: 0.05em;\n    --tracking-widest: 0.1em;\n    --leading-tight: 1.25;\n    --leading-relaxed: 1.625;\n    --radius-md: 0.375rem;\n    --radius-lg: 0.5rem;\n    --radius-xl: 0.75rem;\n    --radius-2xl: 1rem;\n    --blur-sm: 8px;\n    --blur-md: 12px;\n    --default-transition-duration: 150ms;\n    --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n    --default-font-family: var(--font-geist-sans);\n    --default-mono-font-family: var(--font-geist-mono);\n  }\n}\n@layer base {\n  *, ::after, ::before, ::backdrop, ::file-selector-button {\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n    border: 0 solid;\n  }\n  html, :host {\n    line-height: 1.5;\n    -webkit-text-size-adjust: 100%;\n    tab-size: 4;\n    font-family: var(--default-font-family, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");\n    font-feature-settings: var(--default-font-feature-settings, normal);\n    font-variation-settings: var(--default-font-variation-settings, normal);\n    -webkit-tap-highlight-color: transparent;\n  }\n  hr {\n    height: 0;\n    color: inherit;\n    border-top-width: 1px;\n  }\n  abbr:where([title]) {\n    -webkit-text-decoration: underline dotted;\n    text-decoration: underline dotted;\n  }\n  h1, h2, h3, h4, h5, h6 {\n    font-size: inherit;\n    font-weight: inherit;\n  }\n  a {\n    color: inherit;\n    -webkit-text-decoration: inherit;\n    text-decoration: inherit;\n  }\n  b, strong {\n    font-weight: bolder;\n  }\n  code, kbd, samp, pre {\n    font-family: var(--default-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);\n    font-feature-settings: var(--default-mono-font-feature-settings, normal);\n    font-variation-settings: var(--default-mono-font-variation-settings, normal);\n    font-size: 1em;\n  }\n  small {\n    font-size: 80%;\n  }\n  sub, sup {\n    font-size: 75%;\n    line-height: 0;\n    position: relative;\n    vertical-align: baseline;\n  }\n  sub {\n    bottom: -0.25em;\n  }\n  sup {\n    top: -0.5em;\n  }\n  table {\n    text-indent: 0;\n    border-color: inherit;\n    border-collapse: collapse;\n  }\n  :-moz-focusring {\n    outline: auto;\n  }\n  progress {\n    vertical-align: baseline;\n  }\n  summary {\n    display: list-item;\n  }\n  ol, ul, menu {\n    list-style: none;\n  }\n  img, svg, video, canvas, audio, iframe, embed, object {\n    display: block;\n    vertical-align: middle;\n  }\n  img, video {\n    max-width: 100%;\n    height: auto;\n  }\n  button, input, select, optgroup, textarea, ::file-selector-button {\n    font: inherit;\n    font-feature-settings: inherit;\n    font-variation-settings: inherit;\n    letter-spacing: inherit;\n    color: inherit;\n    border-radius: 0;\n    background-color: transparent;\n    opacity: 1;\n  }\n  :where(select:is([multiple], [size])) optgroup {\n    font-weight: bolder;\n  }\n  :where(select:is([multiple], [size])) optgroup option {\n    padding-inline-start: 20px;\n  }\n  ::file-selector-button {\n    margin-inline-end: 4px;\n  }\n  ::placeholder {\n    opacity: 1;\n  }\n  @supports (not (-webkit-appearance: -apple-pay-button))  or (contain-intrinsic-size: 1px) {\n    ::placeholder {\n      color: currentcolor;\n      @supports (color: color-mix(in lab, red, red)) {\n        color: color-mix(in oklab, currentcolor 50%, transparent);\n      }\n    }\n  }\n  textarea {\n    resize: vertical;\n  }\n  ::-webkit-search-decoration {\n    -webkit-appearance: none;\n  }\n  ::-webkit-date-and-time-value {\n    min-height: 1lh;\n    text-align: inherit;\n  }\n  ::-webkit-datetime-edit {\n    display: inline-flex;\n  }\n  ::-webkit-datetime-edit-fields-wrapper {\n    padding: 0;\n  }\n  ::-webkit-datetime-edit, ::-webkit-datetime-edit-year-field, ::-webkit-datetime-edit-month-field, ::-webkit-datetime-edit-day-field, ::-webkit-datetime-edit-hour-field, ::-webkit-datetime-edit-minute-field, ::-webkit-datetime-edit-second-field, ::-webkit-datetime-edit-millisecond-field, ::-webkit-datetime-edit-meridiem-field {\n    padding-block: 0;\n  }\n  ::-webkit-calendar-picker-indicator {\n    line-height: 1;\n  }\n  :-moz-ui-invalid {\n    box-shadow: none;\n  }\n  button, input:where([type="button"], [type="reset"], [type="submit"]), ::file-selector-button {\n    appearance: button;\n  }\n  ::-webkit-inner-spin-button, ::-webkit-outer-spin-button {\n    height: auto;\n  }\n  [hidden]:where(:not([hidden="until-found"])) {\n    display: none !important;\n  }\n}\n@layer utilities {\n  .visible {\n    visibility: visible;\n  }\n  .absolute {\n    position: absolute;\n  }\n  .fixed {\n    position: fixed;\n  }\n  .relative {\n    position: relative;\n  }\n  .sticky {\n    position: sticky;\n  }\n  .inset-0 {\n    inset: calc(var(--spacing) * 0);\n  }\n  .start {\n    inset-inline-start: var(--spacing);\n  }\n  .end {\n    inset-inline-end: var(--spacing);\n  }\n  .-top-0\\.5 {\n    top: calc(var(--spacing) * -0.5);\n  }\n  .top-0 {\n    top: calc(var(--spacing) * 0);\n  }\n  .top-1 {\n    top: calc(var(--spacing) * 1);\n  }\n  .top-\\[28px\\] {\n    top: 28px;\n  }\n  .top-\\[120px\\] {\n    top: 120px;\n  }\n  .-right-0\\.5 {\n    right: calc(var(--spacing) * -0.5);\n  }\n  .right-2 {\n    right: calc(var(--spacing) * 2);\n  }\n  .right-4 {\n    right: calc(var(--spacing) * 4);\n  }\n  .bottom-2 {\n    bottom: calc(var(--spacing) * 2);\n  }\n  .bottom-\\[24\\%\\] {\n    bottom: 24%;\n  }\n  .bottom-\\[34\\%\\] {\n    bottom: 34%;\n  }\n  .bottom-\\[40\\%\\] {\n    bottom: 40%;\n  }\n  .left-2 {\n    left: calc(var(--spacing) * 2);\n  }\n  .left-\\[24\\%\\] {\n    left: 24%;\n  }\n  .left-\\[41\\%\\] {\n    left: 41%;\n  }\n  .left-\\[49\\%\\] {\n    left: 49%;\n  }\n  .z-10 {\n    z-index: 10;\n  }\n  .z-40 {\n    z-index: 40;\n  }\n  .z-50 {\n    z-index: 50;\n  }\n  .z-\\[70\\] {\n    z-index: 70;\n  }\n  .z-\\[80\\] {\n    z-index: 80;\n  }\n  .col-span-2 {\n    grid-column: span 2 / span 2;\n  }\n  .mx-auto {\n    margin-inline: auto;\n  }\n  .-my-2 {\n    margin-block: calc(var(--spacing) * -2);\n  }\n  .my-2 {\n    margin-block: calc(var(--spacing) * 2);\n  }\n  .my-3 {\n    margin-block: calc(var(--spacing) * 3);\n  }\n  .my-4 {\n    margin-block: calc(var(--spacing) * 4);\n  }\n  .mt-0\\.5 {\n    margin-top: calc(var(--spacing) * 0.5);\n  }\n  .mt-1 {\n    margin-top: calc(var(--spacing) * 1);\n  }\n  .mt-1\\.5 {\n    margin-top: calc(var(--spacing) * 1.5);\n  }\n  .mt-2 {\n    margin-top: calc(var(--spacing) * 2);\n  }\n  .mt-3 {\n    margin-top: calc(var(--spacing) * 3);\n  }\n  .mt-4 {\n    margin-top: calc(var(--spacing) * 4);\n  }\n  .mt-5 {\n    margin-top: calc(var(--spacing) * 5);\n  }\n  .mt-6 {\n    margin-top: calc(var(--spacing) * 6);\n  }\n  .mt-7 {\n    margin-top: calc(var(--spacing) * 7);\n  }\n  .mt-8 {\n    margin-top: calc(var(--spacing) * 8);\n  }\n  .mt-10 {\n    margin-top: calc(var(--spacing) * 10);\n  }\n  .mb-1 {\n    margin-bottom: calc(var(--spacing) * 1);\n  }\n  .mb-1\\.5 {\n    margin-bottom: calc(var(--spacing) * 1.5);\n  }\n  .mb-2 {\n    margin-bottom: calc(var(--spacing) * 2);\n  }\n  .mb-3 {\n    margin-bottom: calc(var(--spacing) * 3);\n  }\n  .mb-4 {\n    margin-bottom: calc(var(--spacing) * 4);\n  }\n  .mb-5 {\n    margin-bottom: calc(var(--spacing) * 5);\n  }\n  .mb-6 {\n    margin-bottom: calc(var(--spacing) * 6);\n  }\n  .mb-7 {\n    margin-bottom: calc(var(--spacing) * 7);\n  }\n  .mb-8 {\n    margin-bottom: calc(var(--spacing) * 8);\n  }\n  .mb-10 {\n    margin-bottom: calc(var(--spacing) * 10);\n  }\n  .mb-12 {\n    margin-bottom: calc(var(--spacing) * 12);\n  }\n  .-ml-\\[1px\\] {\n    margin-left: calc(1px * -1);\n  }\n  .ml-1 {\n    margin-left: calc(var(--spacing) * 1);\n  }\n  .ml-2 {\n    margin-left: calc(var(--spacing) * 2);\n  }\n  .ml-3 {\n    margin-left: calc(var(--spacing) * 3);\n  }\n  .ml-auto {\n    margin-left: auto;\n  }\n  .block {\n    display: block;\n  }\n  .flex {\n    display: flex;\n  }\n  .grid {\n    display: grid;\n  }\n  .hidden {\n    display: none;\n  }\n  .inline-block {\n    display: inline-block;\n  }\n  .inline-flex {\n    display: inline-flex;\n  }\n  .table {\n    display: table;\n  }\n  .h-1\\.5 {\n    height: calc(var(--spacing) * 1.5);\n  }\n  .h-2 {\n    height: calc(var(--spacing) * 2);\n  }\n  .h-7 {\n    height: calc(var(--spacing) * 7);\n  }\n  .h-8 {\n    height: calc(var(--spacing) * 8);\n  }\n  .h-9 {\n    height: calc(var(--spacing) * 9);\n  }\n  .h-12 {\n    height: calc(var(--spacing) * 12);\n  }\n  .h-14 {\n    height: calc(var(--spacing) * 14);\n  }\n  .h-48 {\n    height: calc(var(--spacing) * 48);\n  }\n  .h-full {\n    height: 100%;\n  }\n  .max-h-80 {\n    max-height: calc(var(--spacing) * 80);\n  }\n  .max-h-\\[520px\\] {\n    max-height: 520px;\n  }\n  .max-h-\\[560px\\] {\n    max-height: 560px;\n  }\n  .min-h-20 {\n    min-height: calc(var(--spacing) * 20);\n  }\n  .min-h-\\[700px\\] {\n    min-height: 700px;\n  }\n  .min-h-\\[calc\\(100vh-180px\\)\\] {\n    min-height: calc(100vh - 180px);\n  }\n  .min-h-screen {\n    min-height: 100vh;\n  }\n  .w-1\\.5 {\n    width: calc(var(--spacing) * 1.5);\n  }\n  .w-2 {\n    width: calc(var(--spacing) * 2);\n  }\n  .w-7 {\n    width: calc(var(--spacing) * 7);\n  }\n  .w-8 {\n    width: calc(var(--spacing) * 8);\n  }\n  .w-9 {\n    width: calc(var(--spacing) * 9);\n  }\n  .w-12 {\n    width: calc(var(--spacing) * 12);\n  }\n  .w-80 {\n    width: calc(var(--spacing) * 80);\n  }\n  .w-96 {\n    width: calc(var(--spacing) * 96);\n  }\n  .w-\\[18\\%\\] {\n    width: 18%;\n  }\n  .w-full {\n    width: 100%;\n  }\n  .max-w-2xl {\n    max-width: var(--container-2xl);\n  }\n  .max-w-3xl {\n    max-width: var(--container-3xl);\n  }\n  .max-w-6xl {\n    max-width: var(--container-6xl);\n  }\n  .max-w-full {\n    max-width: 100%;\n  }\n  .max-w-lg {\n    max-width: var(--container-lg);\n  }\n  .max-w-md {\n    max-width: var(--container-md);\n  }\n  .max-w-sm {\n    max-width: var(--container-sm);\n  }\n  .max-w-xl {\n    max-width: var(--container-xl);\n  }\n  .min-w-0 {\n    min-width: calc(var(--spacing) * 0);\n  }\n  .min-w-\\[2px\\] {\n    min-width: 2px;\n  }\n  .min-w-\\[550px\\] {\n    min-width: 550px;\n  }\n  .min-w-\\[600px\\] {\n    min-width: 600px;\n  }\n  .min-w-\\[650px\\] {\n    min-width: 650px;\n  }\n  .min-w-\\[700px\\] {\n    min-width: 700px;\n  }\n  .min-w-\\[720px\\] {\n    min-width: 720px;\n  }\n  .min-w-\\[760px\\] {\n    min-width: 760px;\n  }\n  .flex-1 {\n    flex: 1;\n  }\n  .shrink {\n    flex-shrink: 1;\n  }\n  .shrink-0 {\n    flex-shrink: 0;\n  }\n  .border-collapse {\n    border-collapse: collapse;\n  }\n  .cursor-pointer {\n    cursor: pointer;\n  }\n  .touch-pan-x {\n    --tw-pan-x: pan-x;\n    touch-action: var(--tw-pan-x,) var(--tw-pan-y,) var(--tw-pinch-zoom,);\n  }\n  .resize-none {\n    resize: none;\n  }\n  .grid-cols-1 {\n    grid-template-columns: repeat(1, minmax(0, 1fr));\n  }\n  .grid-cols-2 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .grid-cols-3 {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .grid-cols-7 {\n    grid-template-columns: repeat(7, minmax(0, 1fr));\n  }\n  .flex-col {\n    flex-direction: column;\n  }\n  .flex-wrap {\n    flex-wrap: wrap;\n  }\n  .items-center {\n    align-items: center;\n  }\n  .items-end {\n    align-items: flex-end;\n  }\n  .items-start {\n    align-items: flex-start;\n  }\n  .justify-between {\n    justify-content: space-between;\n  }\n  .justify-center {\n    justify-content: center;\n  }\n  .gap-0\\.5 {\n    gap: calc(var(--spacing) * 0.5);\n  }\n  .gap-1 {\n    gap: calc(var(--spacing) * 1);\n  }\n  .gap-1\\.5 {\n    gap: calc(var(--spacing) * 1.5);\n  }\n  .gap-2 {\n    gap: calc(var(--spacing) * 2);\n  }\n  .gap-3 {\n    gap: calc(var(--spacing) * 3);\n  }\n  .gap-4 {\n    gap: calc(var(--spacing) * 4);\n  }\n  .gap-5 {\n    gap: calc(var(--spacing) * 5);\n  }\n  .gap-6 {\n    gap: calc(var(--spacing) * 6);\n  }\n  .gap-8 {\n    gap: calc(var(--spacing) * 8);\n  }\n  .gap-16 {\n    gap: calc(var(--spacing) * 16);\n  }\n  .gap-\\[2px\\] {\n    gap: 2px;\n  }\n  .space-y-0\\.5 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 0.5) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 0.5) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-1 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 1) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 1) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-1\\.5 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-2 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-3 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-4 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-5 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-6 {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));\n      margin-block-end: calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .space-y-\\[2px\\] {\n    :where(& > :not(:last-child)) {\n      --tw-space-y-reverse: 0;\n      margin-block-start: calc(2px * var(--tw-space-y-reverse));\n      margin-block-end: calc(2px * calc(1 - var(--tw-space-y-reverse)));\n    }\n  }\n  .gap-x-4 {\n    column-gap: calc(var(--spacing) * 4);\n  }\n  .gap-y-1 {\n    row-gap: calc(var(--spacing) * 1);\n  }\n  .gap-y-2 {\n    row-gap: calc(var(--spacing) * 2);\n  }\n  .divide-y {\n    :where(& > :not(:last-child)) {\n      --tw-divide-y-reverse: 0;\n      border-bottom-style: var(--tw-border-style);\n      border-top-style: var(--tw-border-style);\n      border-top-width: calc(1px * var(--tw-divide-y-reverse));\n      border-bottom-width: calc(1px * calc(1 - var(--tw-divide-y-reverse)));\n    }\n  }\n  .divide-slate-800 {\n    :where(& > :not(:last-child)) {\n      border-color: var(--color-slate-800);\n    }\n  }\n  .divide-slate-900 {\n    :where(& > :not(:last-child)) {\n      border-color: var(--color-slate-900);\n    }\n  }\n  .truncate {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .overflow-hidden {\n    overflow: hidden;\n  }\n  .overflow-x-auto {\n    overflow-x: auto;\n  }\n  .overflow-y-auto {\n    overflow-y: auto;\n  }\n  .rounded {\n    border-radius: 0.25rem;\n  }\n  .rounded-2xl {\n    border-radius: var(--radius-2xl);\n  }\n  .rounded-full {\n    border-radius: calc(infinity * 1px);\n  }\n  .rounded-lg {\n    border-radius: var(--radius-lg);\n  }\n  .rounded-md {\n    border-radius: var(--radius-md);\n  }\n  .rounded-xl {\n    border-radius: var(--radius-xl);\n  }\n  .rounded-t {\n    border-top-left-radius: 0.25rem;\n    border-top-right-radius: 0.25rem;\n  }\n  .border {\n    border-style: var(--tw-border-style);\n    border-width: 1px;\n  }\n  .border-t {\n    border-top-style: var(--tw-border-style);\n    border-top-width: 1px;\n  }\n  .border-r {\n    border-right-style: var(--tw-border-style);\n    border-right-width: 1px;\n  }\n  .border-b {\n    border-bottom-style: var(--tw-border-style);\n    border-bottom-width: 1px;\n  }\n  .border-l {\n    border-left-style: var(--tw-border-style);\n    border-left-width: 1px;\n  }\n  .border-l-2 {\n    border-left-style: var(--tw-border-style);\n    border-left-width: 2px;\n  }\n  .border-l-4 {\n    border-left-style: var(--tw-border-style);\n    border-left-width: 4px;\n  }\n  .border-dashed {\n    --tw-border-style: dashed;\n    border-style: dashed;\n  }\n  .border-amber-800 {\n    border-color: var(--color-amber-800);\n  }\n  .border-amber-900 {\n    border-color: var(--color-amber-900);\n  }\n  .border-amber-900\\/40 {\n    border-color: color-mix(in srgb, oklch(41.4% 0.112 45.904) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-amber-900) 40%, transparent);\n    }\n  }\n  .border-amber-900\\/50 {\n    border-color: color-mix(in srgb, oklch(41.4% 0.112 45.904) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-amber-900) 50%, transparent);\n    }\n  }\n  .border-amber-900\\/60 {\n    border-color: color-mix(in srgb, oklch(41.4% 0.112 45.904) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-amber-900) 60%, transparent);\n    }\n  }\n  .border-blue-800 {\n    border-color: var(--color-blue-800);\n  }\n  .border-blue-900\\/40 {\n    border-color: color-mix(in srgb, oklch(37.9% 0.146 265.522) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-blue-900) 40%, transparent);\n    }\n  }\n  .border-blue-900\\/50 {\n    border-color: color-mix(in srgb, oklch(37.9% 0.146 265.522) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-blue-900) 50%, transparent);\n    }\n  }\n  .border-blue-900\\/60 {\n    border-color: color-mix(in srgb, oklch(37.9% 0.146 265.522) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-blue-900) 60%, transparent);\n    }\n  }\n  .border-emerald-500\\/40 {\n    border-color: color-mix(in srgb, oklch(69.6% 0.17 162.48) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-emerald-500) 40%, transparent);\n    }\n  }\n  .border-emerald-800 {\n    border-color: var(--color-emerald-800);\n  }\n  .border-emerald-900 {\n    border-color: var(--color-emerald-900);\n  }\n  .border-emerald-900\\/50 {\n    border-color: color-mix(in srgb, oklch(37.8% 0.077 168.94) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-emerald-900) 50%, transparent);\n    }\n  }\n  .border-emerald-900\\/60 {\n    border-color: color-mix(in srgb, oklch(37.8% 0.077 168.94) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-emerald-900) 60%, transparent);\n    }\n  }\n  .border-indigo-500\\/40 {\n    border-color: color-mix(in srgb, oklch(58.5% 0.233 277.117) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-indigo-500) 40%, transparent);\n    }\n  }\n  .border-indigo-900\\/30 {\n    border-color: color-mix(in srgb, oklch(35.9% 0.144 278.697) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-indigo-900) 30%, transparent);\n    }\n  }\n  .border-indigo-900\\/60 {\n    border-color: color-mix(in srgb, oklch(35.9% 0.144 278.697) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-indigo-900) 60%, transparent);\n    }\n  }\n  .border-purple-400 {\n    border-color: var(--color-purple-400);\n  }\n  .border-purple-500 {\n    border-color: var(--color-purple-500);\n  }\n  .border-purple-500\\/40 {\n    border-color: color-mix(in srgb, oklch(62.7% 0.265 303.9) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-500) 40%, transparent);\n    }\n  }\n  .border-purple-600 {\n    border-color: var(--color-purple-600);\n  }\n  .border-purple-700\\/60 {\n    border-color: color-mix(in srgb, oklch(49.6% 0.265 301.924) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-700) 60%, transparent);\n    }\n  }\n  .border-purple-800 {\n    border-color: var(--color-purple-800);\n  }\n  .border-purple-800\\/60 {\n    border-color: color-mix(in srgb, oklch(43.8% 0.218 303.724) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-800) 60%, transparent);\n    }\n  }\n  .border-purple-900 {\n    border-color: var(--color-purple-900);\n  }\n  .border-purple-900\\/30 {\n    border-color: color-mix(in srgb, oklch(38.1% 0.176 304.987) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-900) 30%, transparent);\n    }\n  }\n  .border-purple-900\\/40 {\n    border-color: color-mix(in srgb, oklch(38.1% 0.176 304.987) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-900) 40%, transparent);\n    }\n  }\n  .border-purple-900\\/50 {\n    border-color: color-mix(in srgb, oklch(38.1% 0.176 304.987) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-900) 50%, transparent);\n    }\n  }\n  .border-purple-900\\/60 {\n    border-color: color-mix(in srgb, oklch(38.1% 0.176 304.987) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-900) 60%, transparent);\n    }\n  }\n  .border-purple-950\\/40 {\n    border-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-purple-950) 40%, transparent);\n    }\n  }\n  .border-red-900 {\n    border-color: var(--color-red-900);\n  }\n  .border-rose-800 {\n    border-color: var(--color-rose-800);\n  }\n  .border-rose-900 {\n    border-color: var(--color-rose-900);\n  }\n  .border-slate-700 {\n    border-color: var(--color-slate-700);\n  }\n  .border-slate-700\\/60 {\n    border-color: color-mix(in srgb, oklch(37.2% 0.044 257.287) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-slate-700) 60%, transparent);\n    }\n  }\n  .border-slate-800 {\n    border-color: var(--color-slate-800);\n  }\n  .border-slate-900 {\n    border-color: var(--color-slate-900);\n  }\n  .border-slate-900\\/60 {\n    border-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      border-color: color-mix(in oklab, var(--color-slate-900) 60%, transparent);\n    }\n  }\n  .border-l-indigo-500 {\n    border-left-color: var(--color-indigo-500);\n  }\n  .border-l-purple-500 {\n    border-left-color: var(--color-purple-500);\n  }\n  .bg-amber-300 {\n    background-color: var(--color-amber-300);\n  }\n  .bg-amber-500 {\n    background-color: var(--color-amber-500);\n  }\n  .bg-amber-950\\/10 {\n    background-color: color-mix(in srgb, oklch(27.9% 0.077 45.635) 10%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-amber-950) 10%, transparent);\n    }\n  }\n  .bg-amber-950\\/20 {\n    background-color: color-mix(in srgb, oklch(27.9% 0.077 45.635) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-amber-950) 20%, transparent);\n    }\n  }\n  .bg-amber-950\\/50 {\n    background-color: color-mix(in srgb, oklch(27.9% 0.077 45.635) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-amber-950) 50%, transparent);\n    }\n  }\n  .bg-amber-950\\/60 {\n    background-color: color-mix(in srgb, oklch(27.9% 0.077 45.635) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-amber-950) 60%, transparent);\n    }\n  }\n  .bg-blue-500 {\n    background-color: var(--color-blue-500);\n  }\n  .bg-blue-950\\/10 {\n    background-color: color-mix(in srgb, oklch(28.2% 0.091 267.935) 10%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-blue-950) 10%, transparent);\n    }\n  }\n  .bg-blue-950\\/20 {\n    background-color: color-mix(in srgb, oklch(28.2% 0.091 267.935) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-blue-950) 20%, transparent);\n    }\n  }\n  .bg-blue-950\\/50 {\n    background-color: color-mix(in srgb, oklch(28.2% 0.091 267.935) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-blue-950) 50%, transparent);\n    }\n  }\n  .bg-blue-950\\/60 {\n    background-color: color-mix(in srgb, oklch(28.2% 0.091 267.935) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-blue-950) 60%, transparent);\n    }\n  }\n  .bg-emerald-500 {\n    background-color: var(--color-emerald-500);\n  }\n  .bg-emerald-600 {\n    background-color: var(--color-emerald-600);\n  }\n  .bg-emerald-950\\/20 {\n    background-color: color-mix(in srgb, oklch(26.2% 0.051 172.552) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-emerald-950) 20%, transparent);\n    }\n  }\n  .bg-emerald-950\\/25 {\n    background-color: color-mix(in srgb, oklch(26.2% 0.051 172.552) 25%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-emerald-950) 25%, transparent);\n    }\n  }\n  .bg-emerald-950\\/30 {\n    background-color: color-mix(in srgb, oklch(26.2% 0.051 172.552) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-emerald-950) 30%, transparent);\n    }\n  }\n  .bg-emerald-950\\/50 {\n    background-color: color-mix(in srgb, oklch(26.2% 0.051 172.552) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-emerald-950) 50%, transparent);\n    }\n  }\n  .bg-emerald-950\\/60 {\n    background-color: color-mix(in srgb, oklch(26.2% 0.051 172.552) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-emerald-950) 60%, transparent);\n    }\n  }\n  .bg-fuchsia-500 {\n    background-color: var(--color-fuchsia-500);\n  }\n  .bg-indigo-950\\/30 {\n    background-color: color-mix(in srgb, oklch(25.7% 0.09 281.288) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-indigo-950) 30%, transparent);\n    }\n  }\n  .bg-purple-500 {\n    background-color: var(--color-purple-500);\n  }\n  .bg-purple-600 {\n    background-color: var(--color-purple-600);\n  }\n  .bg-purple-600\\/20 {\n    background-color: color-mix(in srgb, oklch(55.8% 0.288 302.321) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-600) 20%, transparent);\n    }\n  }\n  .bg-purple-950 {\n    background-color: var(--color-purple-950);\n  }\n  .bg-purple-950\\/10 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 10%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 10%, transparent);\n    }\n  }\n  .bg-purple-950\\/20 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 20%, transparent);\n    }\n  }\n  .bg-purple-950\\/25 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 25%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 25%, transparent);\n    }\n  }\n  .bg-purple-950\\/30 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 30%, transparent);\n    }\n  }\n  .bg-purple-950\\/40 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 40%, transparent);\n    }\n  }\n  .bg-purple-950\\/50 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 50%, transparent);\n    }\n  }\n  .bg-purple-950\\/60 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 60%, transparent);\n    }\n  }\n  .bg-purple-950\\/80 {\n    background-color: color-mix(in srgb, oklch(29.1% 0.149 302.717) 80%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-purple-950) 80%, transparent);\n    }\n  }\n  .bg-rose-500 {\n    background-color: var(--color-rose-500);\n  }\n  .bg-rose-600 {\n    background-color: var(--color-rose-600);\n  }\n  .bg-rose-950\\/30 {\n    background-color: color-mix(in srgb, oklch(27.1% 0.105 12.094) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-rose-950) 30%, transparent);\n    }\n  }\n  .bg-slate-800 {\n    background-color: var(--color-slate-800);\n  }\n  .bg-slate-800\\/60 {\n    background-color: color-mix(in srgb, oklch(27.9% 0.041 260.031) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-800) 60%, transparent);\n    }\n  }\n  .bg-slate-900 {\n    background-color: var(--color-slate-900);\n  }\n  .bg-slate-900\\/10 {\n    background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 10%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-900) 10%, transparent);\n    }\n  }\n  .bg-slate-900\\/20 {\n    background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-900) 20%, transparent);\n    }\n  }\n  .bg-slate-900\\/30 {\n    background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-900) 30%, transparent);\n    }\n  }\n  .bg-slate-900\\/35 {\n    background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 35%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-900) 35%, transparent);\n    }\n  }\n  .bg-slate-900\\/40 {\n    background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-900) 40%, transparent);\n    }\n  }\n  .bg-slate-900\\/70 {\n    background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 70%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-900) 70%, transparent);\n    }\n  }\n  .bg-slate-950 {\n    background-color: var(--color-slate-950);\n  }\n  .bg-slate-950\\/30 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 30%, transparent);\n    }\n  }\n  .bg-slate-950\\/40 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 40%, transparent);\n    }\n  }\n  .bg-slate-950\\/50 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 50%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 50%, transparent);\n    }\n  }\n  .bg-slate-950\\/60 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 60%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 60%, transparent);\n    }\n  }\n  .bg-slate-950\\/70 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 70%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 70%, transparent);\n    }\n  }\n  .bg-slate-950\\/80 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 80%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 80%, transparent);\n    }\n  }\n  .bg-slate-950\\/85 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 85%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 85%, transparent);\n    }\n  }\n  .bg-slate-950\\/90 {\n    background-color: color-mix(in srgb, oklch(12.9% 0.042 264.695) 90%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      background-color: color-mix(in oklab, var(--color-slate-950) 90%, transparent);\n    }\n  }\n  .bg-transparent {\n    background-color: transparent;\n  }\n  .bg-gradient-to-b {\n    --tw-gradient-position: to bottom in oklab;\n    background-image: linear-gradient(var(--tw-gradient-stops));\n  }\n  .bg-gradient-to-br {\n    --tw-gradient-position: to bottom right in oklab;\n    background-image: linear-gradient(var(--tw-gradient-stops));\n  }\n  .bg-gradient-to-r {\n    --tw-gradient-position: to right in oklab;\n    background-image: linear-gradient(var(--tw-gradient-stops));\n  }\n  .bg-gradient-to-t {\n    --tw-gradient-position: to top in oklab;\n    background-image: linear-gradient(var(--tw-gradient-stops));\n  }\n  .from-purple-400 {\n    --tw-gradient-from: var(--color-purple-400);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .from-purple-800 {\n    --tw-gradient-from: var(--color-purple-800);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .from-purple-950\\/30 {\n    --tw-gradient-from: color-mix(in srgb, oklch(29.1% 0.149 302.717) 30%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      --tw-gradient-from: color-mix(in oklab, var(--color-purple-950) 30%, transparent);\n    }\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .from-purple-950\\/40 {\n    --tw-gradient-from: color-mix(in srgb, oklch(29.1% 0.149 302.717) 40%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      --tw-gradient-from: color-mix(in oklab, var(--color-purple-950) 40%, transparent);\n    }\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .from-slate-900 {\n    --tw-gradient-from: var(--color-slate-900);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .from-slate-950 {\n    --tw-gradient-from: var(--color-slate-950);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .via-indigo-400 {\n    --tw-gradient-via: var(--color-indigo-400);\n    --tw-gradient-via-stops: var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);\n    --tw-gradient-stops: var(--tw-gradient-via-stops);\n  }\n  .to-purple-400 {\n    --tw-gradient-to: var(--color-purple-400);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .to-purple-600 {\n    --tw-gradient-to: var(--color-purple-600);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .to-purple-950\\/20 {\n    --tw-gradient-to: color-mix(in srgb, oklch(29.1% 0.149 302.717) 20%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      --tw-gradient-to: color-mix(in oklab, var(--color-purple-950) 20%, transparent);\n    }\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .to-slate-900 {\n    --tw-gradient-to: var(--color-slate-900);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .to-slate-950 {\n    --tw-gradient-to: var(--color-slate-950);\n    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));\n  }\n  .bg-clip-text {\n    background-clip: text;\n  }\n  .p-1 {\n    padding: calc(var(--spacing) * 1);\n  }\n  .p-2 {\n    padding: calc(var(--spacing) * 2);\n  }\n  .p-2\\.5 {\n    padding: calc(var(--spacing) * 2.5);\n  }\n  .p-3 {\n    padding: calc(var(--spacing) * 3);\n  }\n  .p-4 {\n    padding: calc(var(--spacing) * 4);\n  }\n  .p-5 {\n    padding: calc(var(--spacing) * 5);\n  }\n  .p-6 {\n    padding: calc(var(--spacing) * 6);\n  }\n  .p-8 {\n    padding: calc(var(--spacing) * 8);\n  }\n  .p-10 {\n    padding: calc(var(--spacing) * 10);\n  }\n  .px-1\\.5 {\n    padding-inline: calc(var(--spacing) * 1.5);\n  }\n  .px-2 {\n    padding-inline: calc(var(--spacing) * 2);\n  }\n  .px-2\\.5 {\n    padding-inline: calc(var(--spacing) * 2.5);\n  }\n  .px-3 {\n    padding-inline: calc(var(--spacing) * 3);\n  }\n  .px-4 {\n    padding-inline: calc(var(--spacing) * 4);\n  }\n  .px-5 {\n    padding-inline: calc(var(--spacing) * 5);\n  }\n  .px-6 {\n    padding-inline: calc(var(--spacing) * 6);\n  }\n  .px-8 {\n    padding-inline: calc(var(--spacing) * 8);\n  }\n  .py-0\\.5 {\n    padding-block: calc(var(--spacing) * 0.5);\n  }\n  .py-1 {\n    padding-block: calc(var(--spacing) * 1);\n  }\n  .py-1\\.5 {\n    padding-block: calc(var(--spacing) * 1.5);\n  }\n  .py-2 {\n    padding-block: calc(var(--spacing) * 2);\n  }\n  .py-2\\.5 {\n    padding-block: calc(var(--spacing) * 2.5);\n  }\n  .py-3 {\n    padding-block: calc(var(--spacing) * 3);\n  }\n  .py-3\\.5 {\n    padding-block: calc(var(--spacing) * 3.5);\n  }\n  .py-6 {\n    padding-block: calc(var(--spacing) * 6);\n  }\n  .py-8 {\n    padding-block: calc(var(--spacing) * 8);\n  }\n  .py-10 {\n    padding-block: calc(var(--spacing) * 10);\n  }\n  .py-12 {\n    padding-block: calc(var(--spacing) * 12);\n  }\n  .py-16 {\n    padding-block: calc(var(--spacing) * 16);\n  }\n  .pt-2 {\n    padding-top: calc(var(--spacing) * 2);\n  }\n  .pt-3 {\n    padding-top: calc(var(--spacing) * 3);\n  }\n  .pt-4 {\n    padding-top: calc(var(--spacing) * 4);\n  }\n  .pt-6 {\n    padding-top: calc(var(--spacing) * 6);\n  }\n  .pt-10 {\n    padding-top: calc(var(--spacing) * 10);\n  }\n  .pt-12 {\n    padding-top: calc(var(--spacing) * 12);\n  }\n  .pt-32 {\n    padding-top: calc(var(--spacing) * 32);\n  }\n  .pr-2 {\n    padding-right: calc(var(--spacing) * 2);\n  }\n  .pb-1 {\n    padding-bottom: calc(var(--spacing) * 1);\n  }\n  .pb-3 {\n    padding-bottom: calc(var(--spacing) * 3);\n  }\n  .pb-6 {\n    padding-bottom: calc(var(--spacing) * 6);\n  }\n  .pl-2 {\n    padding-left: calc(var(--spacing) * 2);\n  }\n  .text-center {\n    text-align: center;\n  }\n  .text-left {\n    text-align: left;\n  }\n  .text-right {\n    text-align: right;\n  }\n  .font-mono {\n    font-family: var(--font-geist-mono);\n  }\n  .font-sans {\n    font-family: var(--font-geist-sans);\n  }\n  .text-2xl {\n    font-size: var(--text-2xl);\n    line-height: var(--tw-leading, var(--text-2xl--line-height));\n  }\n  .text-3xl {\n    font-size: var(--text-3xl);\n    line-height: var(--tw-leading, var(--text-3xl--line-height));\n  }\n  .text-base {\n    font-size: var(--text-base);\n    line-height: var(--tw-leading, var(--text-base--line-height));\n  }\n  .text-lg {\n    font-size: var(--text-lg);\n    line-height: var(--tw-leading, var(--text-lg--line-height));\n  }\n  .text-sm {\n    font-size: var(--text-sm);\n    line-height: var(--tw-leading, var(--text-sm--line-height));\n  }\n  .text-xl {\n    font-size: var(--text-xl);\n    line-height: var(--tw-leading, var(--text-xl--line-height));\n  }\n  .text-xs {\n    font-size: var(--text-xs);\n    line-height: var(--tw-leading, var(--text-xs--line-height));\n  }\n  .text-\\[8px\\] {\n    font-size: 8px;\n  }\n  .text-\\[9px\\] {\n    font-size: 9px;\n  }\n  .text-\\[10px\\] {\n    font-size: 10px;\n  }\n  .text-\\[11px\\] {\n    font-size: 11px;\n  }\n  .text-\\[13px\\] {\n    font-size: 13px;\n  }\n  .leading-none {\n    --tw-leading: 1;\n    line-height: 1;\n  }\n  .leading-relaxed {\n    --tw-leading: var(--leading-relaxed);\n    line-height: var(--leading-relaxed);\n  }\n  .leading-tight {\n    --tw-leading: var(--leading-tight);\n    line-height: var(--leading-tight);\n  }\n  .font-black {\n    --tw-font-weight: var(--font-weight-black);\n    font-weight: var(--font-weight-black);\n  }\n  .font-bold {\n    --tw-font-weight: var(--font-weight-bold);\n    font-weight: var(--font-weight-bold);\n  }\n  .font-extrabold {\n    --tw-font-weight: var(--font-weight-extrabold);\n    font-weight: var(--font-weight-extrabold);\n  }\n  .tracking-\\[1px\\] {\n    --tw-tracking: 1px;\n    letter-spacing: 1px;\n  }\n  .tracking-tight {\n    --tw-tracking: var(--tracking-tight);\n    letter-spacing: var(--tracking-tight);\n  }\n  .tracking-tighter {\n    --tw-tracking: var(--tracking-tighter);\n    letter-spacing: var(--tracking-tighter);\n  }\n  .tracking-wider {\n    --tw-tracking: var(--tracking-wider);\n    letter-spacing: var(--tracking-wider);\n  }\n  .tracking-widest {\n    --tw-tracking: var(--tracking-widest);\n    letter-spacing: var(--tracking-widest);\n  }\n  .break-all {\n    word-break: break-all;\n  }\n  .whitespace-nowrap {\n    white-space: nowrap;\n  }\n  .text-amber-200 {\n    color: var(--color-amber-200);\n  }\n  .text-amber-300 {\n    color: var(--color-amber-300);\n  }\n  .text-amber-300\\/80 {\n    color: color-mix(in srgb, oklch(87.9% 0.169 91.605) 80%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      color: color-mix(in oklab, var(--color-amber-300) 80%, transparent);\n    }\n  }\n  .text-amber-400 {\n    color: var(--color-amber-400);\n  }\n  .text-amber-500 {\n    color: var(--color-amber-500);\n  }\n  .text-blue-200 {\n    color: var(--color-blue-200);\n  }\n  .text-blue-300 {\n    color: var(--color-blue-300);\n  }\n  .text-blue-400 {\n    color: var(--color-blue-400);\n  }\n  .text-emerald-300 {\n    color: var(--color-emerald-300);\n  }\n  .text-emerald-400 {\n    color: var(--color-emerald-400);\n  }\n  .text-emerald-500 {\n    color: var(--color-emerald-500);\n  }\n  .text-indigo-400 {\n    color: var(--color-indigo-400);\n  }\n  .text-purple-200 {\n    color: var(--color-purple-200);\n  }\n  .text-purple-300 {\n    color: var(--color-purple-300);\n  }\n  .text-purple-400 {\n    color: var(--color-purple-400);\n  }\n  .text-purple-400\\/90 {\n    color: color-mix(in srgb, oklch(71.4% 0.203 305.504) 90%, transparent);\n    @supports (color: color-mix(in lab, red, red)) {\n      color: color-mix(in oklab, var(--color-purple-400) 90%, transparent);\n    }\n  }\n  .text-purple-500 {\n    color: var(--color-purple-500);\n  }\n  .text-red-300 {\n    color: var(--color-red-300);\n  }\n  .text-rose-300 {\n    color: var(--color-rose-300);\n  }\n  .text-rose-400 {\n    color: var(--color-rose-400);\n  }\n  .text-slate-100 {\n    color: var(--color-slate-100);\n  }\n  .text-slate-200 {\n    color: var(--color-slate-200);\n  }\n  .text-slate-300 {\n    color: var(--color-slate-300);\n  }\n  .text-slate-400 {\n    color: var(--color-slate-400);\n  }\n  .text-slate-500 {\n    color: var(--color-slate-500);\n  }\n  .text-slate-600 {\n    color: var(--color-slate-600);\n  }\n  .text-transparent {\n    color: transparent;\n  }\n  .text-white {\n    color: var(--color-white);\n  }\n  .uppercase {\n    text-transform: uppercase;\n  }\n  .antialiased {\n    -webkit-font-smoothing: antialiased;\n    -moz-osx-font-smoothing: grayscale;\n  }\n  .accent-purple-600 {\n    accent-color: var(--color-purple-600);\n  }\n  .shadow-2xl {\n    --tw-shadow: 0 25px 50px -12px var(--tw-shadow-color, rgb(0 0 0 / 0.25));\n    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);\n  }\n  .shadow-lg {\n    --tw-shadow: 0 10px 15px -3px var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 4px 6px -4px var(--tw-shadow-color, rgb(0 0 0 / 0.1));\n    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);\n  }\n  .\\[filter\\:drop-shadow\\(0_0_5px_rgba\\(168\\,85\\,247\\,0\\.95\\)\\)\\] {\n    filter: drop-shadow(0 0 5px rgba(168,85,247,0.95));\n  }\n  .backdrop-blur-md {\n    --tw-backdrop-blur: blur(var(--blur-md));\n    -webkit-backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);\n    backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);\n  }\n  .backdrop-blur-sm {\n    --tw-backdrop-blur: blur(var(--blur-sm));\n    -webkit-backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);\n    backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);\n  }\n  .transition-all {\n    transition-property: all;\n    transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));\n    transition-duration: var(--tw-duration, var(--default-transition-duration));\n  }\n  .transition-colors {\n    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;\n    transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));\n    transition-duration: var(--tw-duration, var(--default-transition-duration));\n  }\n  .outline-none {\n    --tw-outline-style: none;\n    outline-style: none;\n  }\n  .selection\\:bg-purple-500\\/30 {\n    & *::selection {\n      background-color: color-mix(in srgb, oklch(62.7% 0.265 303.9) 30%, transparent);\n      @supports (color: color-mix(in lab, red, red)) {\n        background-color: color-mix(in oklab, var(--color-purple-500) 30%, transparent);\n      }\n    }\n    &::selection {\n      background-color: color-mix(in srgb, oklch(62.7% 0.265 303.9) 30%, transparent);\n      @supports (color: color-mix(in lab, red, red)) {\n        background-color: color-mix(in oklab, var(--color-purple-500) 30%, transparent);\n      }\n    }\n  }\n  .selection\\:text-purple-200 {\n    & *::selection {\n      color: var(--color-purple-200);\n    }\n    &::selection {\n      color: var(--color-purple-200);\n    }\n  }\n  .hover\\:border-purple-500\\/50 {\n    &:hover {\n      @media (hover: hover) {\n        border-color: color-mix(in srgb, oklch(62.7% 0.265 303.9) 50%, transparent);\n        @supports (color: color-mix(in lab, red, red)) {\n          border-color: color-mix(in oklab, var(--color-purple-500) 50%, transparent);\n        }\n      }\n    }\n  }\n  .hover\\:border-purple-500\\/60 {\n    &:hover {\n      @media (hover: hover) {\n        border-color: color-mix(in srgb, oklch(62.7% 0.265 303.9) 60%, transparent);\n        @supports (color: color-mix(in lab, red, red)) {\n          border-color: color-mix(in oklab, var(--color-purple-500) 60%, transparent);\n        }\n      }\n    }\n  }\n  .hover\\:border-purple-600 {\n    &:hover {\n      @media (hover: hover) {\n        border-color: var(--color-purple-600);\n      }\n    }\n  }\n  .hover\\:border-purple-700 {\n    &:hover {\n      @media (hover: hover) {\n        border-color: var(--color-purple-700);\n      }\n    }\n  }\n  .hover\\:border-purple-800 {\n    &:hover {\n      @media (hover: hover) {\n        border-color: var(--color-purple-800);\n      }\n    }\n  }\n  .hover\\:border-purple-800\\/70 {\n    &:hover {\n      @media (hover: hover) {\n        border-color: color-mix(in srgb, oklch(43.8% 0.218 303.724) 70%, transparent);\n        @supports (color: color-mix(in lab, red, red)) {\n          border-color: color-mix(in oklab, var(--color-purple-800) 70%, transparent);\n        }\n      }\n    }\n  }\n  .hover\\:bg-emerald-500 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-emerald-500);\n      }\n    }\n  }\n  .hover\\:bg-purple-500 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-purple-500);\n      }\n    }\n  }\n  .hover\\:bg-purple-950 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-purple-950);\n      }\n    }\n  }\n  .hover\\:bg-rose-500 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-rose-500);\n      }\n    }\n  }\n  .hover\\:bg-slate-700 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-slate-700);\n      }\n    }\n  }\n  .hover\\:bg-slate-800 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-slate-800);\n      }\n    }\n  }\n  .hover\\:bg-slate-900 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: var(--color-slate-900);\n      }\n    }\n  }\n  .hover\\:bg-slate-900\\/20 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 20%, transparent);\n        @supports (color: color-mix(in lab, red, red)) {\n          background-color: color-mix(in oklab, var(--color-slate-900) 20%, transparent);\n        }\n      }\n    }\n  }\n  .hover\\:bg-slate-900\\/40 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 40%, transparent);\n        @supports (color: color-mix(in lab, red, red)) {\n          background-color: color-mix(in oklab, var(--color-slate-900) 40%, transparent);\n        }\n      }\n    }\n  }\n  .hover\\:bg-slate-900\\/50 {\n    &:hover {\n      @media (hover: hover) {\n        background-color: color-mix(in srgb, oklch(20.8% 0.042 265.755) 50%, transparent);\n        @supports (color: color-mix(in lab, red, red)) {\n          background-color: color-mix(in oklab, var(--color-slate-900) 50%, transparent);\n        }\n      }\n    }\n  }\n  .hover\\:text-amber-400 {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-amber-400);\n      }\n    }\n  }\n  .hover\\:text-purple-200 {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-purple-200);\n      }\n    }\n  }\n  .hover\\:text-purple-300 {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-purple-300);\n      }\n    }\n  }\n  .hover\\:text-purple-400 {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-purple-400);\n      }\n    }\n  }\n  .hover\\:text-slate-200 {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-slate-200);\n      }\n    }\n  }\n  .hover\\:text-slate-300 {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-slate-300);\n      }\n    }\n  }\n  .hover\\:text-white {\n    &:hover {\n      @media (hover: hover) {\n        color: var(--color-white);\n      }\n    }\n  }\n  .hover\\:opacity-90 {\n    &:hover {\n      @media (hover: hover) {\n        opacity: 90%;\n      }\n    }\n  }\n  .focus\\:border-purple-500\\/50 {\n    &:focus {\n      border-color: color-mix(in srgb, oklch(62.7% 0.265 303.9) 50%, transparent);\n      @supports (color: color-mix(in lab, red, red)) {\n        border-color: color-mix(in oklab, var(--color-purple-500) 50%, transparent);\n      }\n    }\n  }\n  .focus\\:border-purple-600 {\n    &:focus {\n      border-color: var(--color-purple-600);\n    }\n  }\n  .focus\\:border-purple-700 {\n    &:focus {\n      border-color: var(--color-purple-700);\n    }\n  }\n  .disabled\\:bg-purple-950 {\n    &:disabled {\n      background-color: var(--color-purple-950);\n    }\n  }\n  .disabled\\:bg-slate-800 {\n    &:disabled {\n      background-color: var(--color-slate-800);\n    }\n  }\n  .disabled\\:text-slate-600 {\n    &:disabled {\n      color: var(--color-slate-600);\n    }\n  }\n  .disabled\\:opacity-40 {\n    &:disabled {\n      opacity: 40%;\n    }\n  }\n  .disabled\\:opacity-50 {\n    &:disabled {\n      opacity: 50%;\n    }\n  }\n  .sm\\:block {\n    @media (width >= 40rem) {\n      display: block;\n    }\n  }\n  .md\\:flex {\n    @media (width >= 48rem) {\n      display: flex;\n    }\n  }\n  .md\\:max-h-\\[calc\\(100vh-200px\\)\\] {\n    @media (width >= 48rem) {\n      max-height: calc(100vh - 200px);\n    }\n  }\n  .md\\:w-64 {\n    @media (width >= 48rem) {\n      width: calc(var(--spacing) * 64);\n    }\n  }\n  .md\\:w-72 {\n    @media (width >= 48rem) {\n      width: calc(var(--spacing) * 72);\n    }\n  }\n  .md\\:grid-cols-2 {\n    @media (width >= 48rem) {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n  }\n  .md\\:grid-cols-3 {\n    @media (width >= 48rem) {\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n    }\n  }\n  .md\\:grid-cols-4 {\n    @media (width >= 48rem) {\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n    }\n  }\n  .md\\:grid-cols-5 {\n    @media (width >= 48rem) {\n      grid-template-columns: repeat(5, minmax(0, 1fr));\n    }\n  }\n  .md\\:flex-row {\n    @media (width >= 48rem) {\n      flex-direction: row;\n    }\n  }\n  .md\\:items-center {\n    @media (width >= 48rem) {\n      align-items: center;\n    }\n  }\n  .md\\:items-end {\n    @media (width >= 48rem) {\n      align-items: flex-end;\n    }\n  }\n  .md\\:items-start {\n    @media (width >= 48rem) {\n      align-items: flex-start;\n    }\n  }\n  .md\\:justify-between {\n    @media (width >= 48rem) {\n      justify-content: space-between;\n    }\n  }\n  .md\\:px-6 {\n    @media (width >= 48rem) {\n      padding-inline: calc(var(--spacing) * 6);\n    }\n  }\n  .md\\:pt-16 {\n    @media (width >= 48rem) {\n      padding-top: calc(var(--spacing) * 16);\n    }\n  }\n  .md\\:pr-4 {\n    @media (width >= 48rem) {\n      padding-right: calc(var(--spacing) * 4);\n    }\n  }\n  .md\\:text-5xl {\n    @media (width >= 48rem) {\n      font-size: var(--text-5xl);\n      line-height: var(--tw-leading, var(--text-5xl--line-height));\n    }\n  }\n  .md\\:text-sm {\n    @media (width >= 48rem) {\n      font-size: var(--text-sm);\n      line-height: var(--tw-leading, var(--text-sm--line-height));\n    }\n  }\n  .md\\:text-xs {\n    @media (width >= 48rem) {\n      font-size: var(--text-xs);\n      line-height: var(--tw-leading, var(--text-xs--line-height));\n    }\n  }\n  .lg\\:flex {\n    @media (width >= 64rem) {\n      display: flex;\n    }\n  }\n  .lg\\:hidden {\n    @media (width >= 64rem) {\n      display: none;\n    }\n  }\n  .lg\\:grid-cols-2 {\n    @media (width >= 64rem) {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n  }\n  .lg\\:grid-cols-4 {\n    @media (width >= 64rem) {\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n    }\n  }\n  .lg\\:grid-cols-6 {\n    @media (width >= 64rem) {\n      grid-template-columns: repeat(6, minmax(0, 1fr));\n    }\n  }\n  .lg\\:grid-cols-8 {\n    @media (width >= 64rem) {\n      grid-template-columns: repeat(8, minmax(0, 1fr));\n    }\n  }\n  .lg\\:grid-cols-\\[\\.8fr_1\\.2fr\\] {\n    @media (width >= 64rem) {\n      grid-template-columns: .8fr 1.2fr;\n    }\n  }\n  .lg\\:grid-cols-\\[1\\.2fr_\\.8fr\\] {\n    @media (width >= 64rem) {\n      grid-template-columns: 1.2fr .8fr;\n    }\n  }\n  .lg\\:grid-cols-\\[1\\.3fr_\\.7fr\\] {\n    @media (width >= 64rem) {\n      grid-template-columns: 1.3fr .7fr;\n    }\n  }\n  .lg\\:flex-row {\n    @media (width >= 64rem) {\n      flex-direction: row;\n    }\n  }\n  .lg\\:items-center {\n    @media (width >= 64rem) {\n      align-items: center;\n    }\n  }\n  .lg\\:items-end {\n    @media (width >= 64rem) {\n      align-items: flex-end;\n    }\n  }\n  .xl\\:grid-cols-3 {\n    @media (width >= 80rem) {\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n    }\n  }\n}\n:root {\n  --background: #020617;\n  --foreground: #f1f5f9;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --background: #0a0a0a;\n    --foreground: #ededed;\n  }\n}\nbody {\n  background: var(--background);\n  color: var(--foreground);\n  font-family: Arial, Helvetica, sans-serif;\n  margin: 0;\n}\nbutton, input, textarea, select {\n  font: inherit;\n}\nbutton {\n  cursor: pointer;\n}\nbutton:disabled {\n  cursor: not-allowed;\n}\n.scrollbar-none {\n  scrollbar-width: none;\n}\n.scrollbar-none::-webkit-scrollbar {\n  display: none;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.animate-fadeIn {\n  animation: fadeIn 240ms ease-out;\n}\n@property --tw-pan-x {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-pan-y {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-pinch-zoom {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-space-y-reverse {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0;\n}\n@property --tw-divide-y-reverse {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0;\n}\n@property --tw-border-style {\n  syntax: "*";\n  inherits: false;\n  initial-value: solid;\n}\n@property --tw-gradient-position {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-gradient-from {\n  syntax: "<color>";\n  inherits: false;\n  initial-value: #0000;\n}\n@property --tw-gradient-via {\n  syntax: "<color>";\n  inherits: false;\n  initial-value: #0000;\n}\n@property --tw-gradient-to {\n  syntax: "<color>";\n  inherits: false;\n  initial-value: #0000;\n}\n@property --tw-gradient-stops {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-gradient-via-stops {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-gradient-from-position {\n  syntax: "<length-percentage>";\n  inherits: false;\n  initial-value: 0%;\n}\n@property --tw-gradient-via-position {\n  syntax: "<length-percentage>";\n  inherits: false;\n  initial-value: 50%;\n}\n@property --tw-gradient-to-position {\n  syntax: "<length-percentage>";\n  inherits: false;\n  initial-value: 100%;\n}\n@property --tw-leading {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-font-weight {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-tracking {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-shadow {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0 0 #0000;\n}\n@property --tw-shadow-color {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-shadow-alpha {\n  syntax: "<percentage>";\n  inherits: false;\n  initial-value: 100%;\n}\n@property --tw-inset-shadow {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0 0 #0000;\n}\n@property --tw-inset-shadow-color {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-inset-shadow-alpha {\n  syntax: "<percentage>";\n  inherits: false;\n  initial-value: 100%;\n}\n@property --tw-ring-color {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-ring-shadow {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0 0 #0000;\n}\n@property --tw-inset-ring-color {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-inset-ring-shadow {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0 0 #0000;\n}\n@property --tw-ring-inset {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-ring-offset-width {\n  syntax: "<length>";\n  inherits: false;\n  initial-value: 0px;\n}\n@property --tw-ring-offset-color {\n  syntax: "*";\n  inherits: false;\n  initial-value: #fff;\n}\n@property --tw-ring-offset-shadow {\n  syntax: "*";\n  inherits: false;\n  initial-value: 0 0 #0000;\n}\n@property --tw-backdrop-blur {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-brightness {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-contrast {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-grayscale {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-hue-rotate {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-invert {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-opacity {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-saturate {\n  syntax: "*";\n  inherits: false;\n}\n@property --tw-backdrop-sepia {\n  syntax: "*";\n  inherits: false;\n}\n@layer properties {\n  @supports ((-webkit-hyphens: none) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {\n    *, ::before, ::after, ::backdrop {\n      --tw-pan-x: initial;\n      --tw-pan-y: initial;\n      --tw-pinch-zoom: initial;\n      --tw-space-y-reverse: 0;\n      --tw-divide-y-reverse: 0;\n      --tw-border-style: solid;\n      --tw-gradient-position: initial;\n      --tw-gradient-from: #0000;\n      --tw-gradient-via: #0000;\n      --tw-gradient-to: #0000;\n      --tw-gradient-stops: initial;\n      --tw-gradient-via-stops: initial;\n      --tw-gradient-from-position: 0%;\n      --tw-gradient-via-position: 50%;\n      --tw-gradient-to-position: 100%;\n      --tw-leading: initial;\n      --tw-font-weight: initial;\n      --tw-tracking: initial;\n      --tw-shadow: 0 0 #0000;\n      --tw-shadow-color: initial;\n      --tw-shadow-alpha: 100%;\n      --tw-inset-shadow: 0 0 #0000;\n      --tw-inset-shadow-color: initial;\n      --tw-inset-shadow-alpha: 100%;\n      --tw-ring-color: initial;\n      --tw-ring-shadow: 0 0 #0000;\n      --tw-inset-ring-color: initial;\n      --tw-inset-ring-shadow: 0 0 #0000;\n      --tw-ring-inset: initial;\n      --tw-ring-offset-width: 0px;\n      --tw-ring-offset-color: #fff;\n      --tw-ring-offset-shadow: 0 0 #0000;\n      --tw-backdrop-blur: initial;\n      --tw-backdrop-brightness: initial;\n      --tw-backdrop-contrast: initial;\n      --tw-backdrop-grayscale: initial;\n      --tw-backdrop-hue-rotate: initial;\n      --tw-backdrop-invert: initial;\n      --tw-backdrop-opacity: initial;\n      --tw-backdrop-saturate: initial;\n      --tw-backdrop-sepia: initial;\n    }\n  }\n}\n\n:root { --font-geist-sans: Arial, Helvetica, sans-serif; --font-geist-mono: ui-monospace, SFMono-Regular, Menlo, monospace; } html body { margin: 0; padding: 0; }';
export { PortablePage as default };