# Cloudflare Workers 部署

本仓库使用 Cloudflare Workers Static Assets 托管 Vite 构建产物，不需要单独的后端 Worker 代码、数据库或 R2。

## 1. GitHub Secrets

在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中添加：

| Secret | 内容 |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare Account API Token |
| `CLOUDFLARE_ACCOUNT_ID` | 要部署到的 Cloudflare Account ID |

API Token 建议使用 Cloudflare 的 **Edit Cloudflare Workers** 模板，并仅授权目标 Account。不要把 Token 写入源码、提交到 Git 或粘贴到 Issue / 日志中。

## 2. 自动构建和部署

工作流文件：`.github/workflows/cloudflare.yml`

- Pull Request：安装依赖、运行测试、类型检查并构建，不部署生产站点。
- 推送到 `main`：运行测试和构建；配置好上述两个 Secrets 后，使用 Cloudflare 官方 Wrangler Action 发布 Worker。
- 手动发布：在 GitHub **Actions → Build & Deploy (Cloudflare Workers) → Run workflow** 中触发。

如果 Secrets 尚未配置，测试和构建仍会执行，部署步骤会跳过并给出提示。

## 3. 静态资源路由

`wrangler.jsonc` 将 `./dist` 作为静态资源目录，并启用 SPA 回退。Vite 生产构建完成后，Cloudflare Workers 会直接提供 HTML、JavaScript、CSS 和其他静态资源。

默认 Worker 名称为 `ninebotdebug-web`。首次发布后，可在 Cloudflare Workers 控制台查看实际的 `workers.dev` 地址；不要根据账户名猜测域名。

## 4. BLE 与隐私

Cloudflare 只托管网页静态资源。Web Bluetooth API 在用户手机浏览器内运行，车辆 BLE 数据直接在手机与车辆之间传输，不经由 Worker。

iOS 仍需使用支持 Web Bluetooth 的浏览器（例如 Bluefy）；普通 iOS Safari / Chrome 不会因为站点部署在 Cloudflare 而获得 Web Bluetooth 支持。

## 5. 固件文件的当前加载方式

当前 `src/data/assets.ts` 中的内置固件清单使用固定上游 commit 的 jsDelivr / GitHub Raw 镜像下载，并在浏览器端校验文件大小及 SHA-256。也就是说，部署本网页本身不会自动把这些 BIN 固件复制到 Cloudflare Static Assets；首次下载固件仍需要访问相应外部镜像。

如需完全由 Cloudflare 托管固件，需要另行把确认来源和 SHA-256 的 BIN 文件加入 `public/firmware/`，再调整固件加载器。不要仅凭文件名或 SHA 清单就把未经验证的固件标记为可安全刷写。
