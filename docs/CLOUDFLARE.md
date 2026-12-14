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

## 5. 固件文件与离线缓存

`public/firmware/` 内的 `.bin.b64` 文件随网页一起部署到 Cloudflare Static Assets。页面首次加载固件时先读取同源静态资源，解码后校验原始 BIN 的文件大小及 SHA-256；本地静态资源不可用时，再回退到固定上游 commit 的 jsDelivr / GitHub Raw 镜像。

Service Worker 会缓存同源固件资源，因此每份固件至少成功加载并校验一次后，后续可在离线状态使用。清除浏览器站点数据或更换设备后，需要重新联网加载。

NZMIX 的 v3.18 stock 与 v3.14 displayv4 均来自上游项目标注的第三方上传，虽然文件大小与 SHA-256 已记录，但 OTA 封装格式、目标板兼容性及实车刷写/恢复能力尚未验证；界面会持续显示风险说明，不应视为已验证可安全刷写。
