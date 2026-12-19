# 99 Labs V0.6.2 — GitHub Ready

Bilingual, password-protected Pre-IPO / RWA demo. TanStack Start + React + Vite + Nitro, Node 22, PostgreSQL.

## 2026-12-19 更新说明 / Release notes

- Removed the homepage Download button and all on-site PDF, HTML, CSV, ICS and brief export controls. Whitepaper and compliance notes are available for online review. External reference links remain.
- No source archive, real .env file, or source-download endpoint is included. Client-side JavaScript is still inherently viewable in a browser; never place confidential data, private keys or secrets in client code.
- Kept independent site and admin passwords. Admin now reports invalid password, missing authentication settings, missing database, unavailable database, rate limiting and service errors separately; no false success if DB load fails.
- Existing 3-second content refresh and 2-second autosave are retained. Batches are validated, content/history/version are written in one DB transaction, autosave requests are serialized, and drafts are retained after failed saves.
- A missing database on Vercel no longer crashes initialization. The website displays built-in demo copy; admin editing is unavailable until a real database is connected.

## 一、上传到 GitHub（已有仓库可直接更新）

解压 ZIP，将项目根目录下的全部文件和目录上传。Mac Finder 使用 Command + Shift + . 显示隐藏文件。
GitHub 仓库须为 Private。根目录必须能看到 package.json、page.tsx、src、migrations、vite.config.ts。保留 .gitignore 和 .env.example。
可以在原仓库更新文件，保留现有 Vercel 项目与环境变量，不必删除仓库或新建项目。如果覆盖旧仓库，删除已废弃的 src/lib/doc-download.ts。
不要上传任何真实 .env 或 .env.local、node_modules、其他 ZIP、构建缓存。不要将此源代码压缩包放在 public 目录。

## 二、Vercel 配置

| Setting | Value |
|---|---|
| Framework Preset | Other（不是 Next.js） |
| Node.js | 22.x |
| Install Command | npm install |
| Build Command | npm run build |
| Output Directory | 留空 |
| Root Directory | 项目根目录 |

在 Vercel 项目 Settings → Environment Variables 检查四项环境变量，Production 环境必选：

| Name | Value / Purpose |
|---|---|
| WEBSITE_ACCESS_PASSWORD | 之前设置的网站查看密码 |
| ADMIN_EDIT_PASSWORD | 之前设置的独立管理员密码 |
| ADMIN_SESSION_SECRET | 之前设置的随机会话签名密钥，或用 openssl rand -hex 32 生成 |
| DATABASE_URL | 真实 PostgreSQL 连接字符串（可使用 Neon） |

前三项已配置的，保留原值即可。不将密码或密钥写入 GitHub。正式对外使用前应更换独立强密码，不与第三方共享管理员密码。

## 三、数据库（必须完成一次，才能在线修改和永久保存文案）

1. 创建一个 PostgreSQL 数据库，例如在 https://neon.com/ 的账户中创建数据库，或在 Vercel Marketplace 连接已有 Neon 数据库。
2. 从数据库控制台的 Connect / Connection details 获取 PostgreSQL 连接字符串（建议使用池化连接）。
3. 在 Vercel 的现有项目中新增 DATABASE_URL，Value 填完整连接字符串，选择 Production。此变量只能在服务端使用，切勿加 VITE_ 前缀。
4. 在 Deployments 中 Redeploy。若已经上传新版本，确保它是包含本版本代码的新部署。
5. 构建日志中应能看到 [migrate] applied 0002_content.sql 或 [migrate] up to date；migration 负责创建 content_overrides、content_history、content_meta，无需手动写表。
6. 数据库密码、连接串及密钥不要发送到聊天或截图中。如构建日志存在迁移失败，检查连接字符串及数据库权限，修复后重新部署。

不需要任何真实链上、钱包交易或资产托管连接。没有 DATABASE_URL 时不能实现跨浏览器的永久文案保存；Vercel 不允许退回到本地内存数据库假装保存。DEV 环境可使用嵌入式 PGLite，但它仅为临时演示。

## 四、验收步骤

1. 重新打开网站；输错访问密码应有提示，输入正确网站密码应进入 Demo。
2. 首页没有 Download 按钮，白皮书页面仅在线阅读，其他文件导出按钮已取消。
3. 点击 ADMIN，新标签打开 /admin；网站访问密码不能登入管理员后台。
4. 输入管理员密码；若 DATABASE_URL 尚未配置，会明确显示缺失数据库，而非一直无反应。
5. 进入后台，选择首页等菜单，修改一个中英文标题/说明。右侧 iframe 应立即预览，停止输入约 2 秒后显示已保存。
6. 另开普通网站浏览器窗口，验证保存文案约 3 秒内同步，刷新及重新部署（使用同一数据库）后仍然显示。
7. 点击管理员历史版本，验证恢复默认/撤销；仅允许静态文案编辑，不允许编辑源代码或直接更改业务规则。
8. 网站 Lock / 后台退出后重新进入应需要对应密码；两个会话独立。

## 五、测试说明

```sh
npm install
npm run test:cms
npm run typecheck
npm run build
```

CMS regression tests use mock cookie and SQL adapters to exercise the actual server authentication and content-dispatch code; they do not replace a live PostgreSQL integration or browser end-to-end test. The full original Grok development-template test suite also contains tests for unshipped .grok/AGENTS.md fixtures and an assumption of no CMS migrations; these nine pre-existing failures are unrelated to the changes and were reproduced in V0.6.1. The independent CMS tests do not need those fixtures. Production build and live deployment must be verified using installed dependencies and the configured database.
