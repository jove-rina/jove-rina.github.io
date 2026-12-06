# 2026-12-07 接入 Cloudflare Web Analytics

## 背景

仓库所有者决定接入 Cloudflare Web Analytics 做站点访问分析（此前只有 `docs/logs/owner/2026-12-06-统计接入调研与建议.md` 的调研记录，无任何脚本）。本次落地手动模式：Cloudflare 侧建站拿 token，仓库侧构建期注入。

## 改动

- `vite.config.ts`：新增 `analyticsPlugin()`，`apply: 'build'`，`transformIndexHtml` 用 `order: 'post'`，在 `</body>` 前插入 beacon 内联脚本。token 默认值写在 `DEFAULT_BEACON_TOKEN`（`app.jove-rina.top` 的站点 token，随页面公开，属官方设计）；环境变量 `CF_BEACON_TOKEN` 非空时优先，便于轮换不改代码。
- `beaconSnippet()` 用两次 `JSON.stringify` 生成 `data-cf-beacon` 的取值：外层得到内联脚本里的 JS 字符串字面量，内容才是 beacon 要求的 JSON。
- 运行时白名单：内联脚本先判 `location.hostname !== 'app.jove-rina.top'` 直接返回，命中才 `createElement('script')` 挂 `beacon.min.js`。这样 `dist` 被本地 `http.server` 打开不会污染线上数据。
- `.github/workflows/deploy.yml`：`pnpm build` 步骤加 `env: CF_BEACON_TOKEN: ${{ vars.CF_BEACON_TOKEN }}`，便于用仓库变量覆盖默认 token；变量不设时为空串，回落到配置里的默认值。
- 同次更新 `docs/架构设计.md`（第 7、8 节）、`docs/API与使用说明.md`（6.1 与第 7 节）、`CHANGELOG.md`。

## 验证

- `pnpm typecheck` 通过。
- 不设 `CF_BEACON_TOKEN` 构建：EXIT=0，`grep -rl cloudflareinsights dist/` 命中 0 个文件 —— 未配置时行为与接入前完全一致。
- `CF_BEACON_TOKEN=sanity1234token` 构建：EXIT=0，命中 8 个文件（首页 + 7 个项目页），`dist/index.html` 内联脚本的 `data-cf-beacon` 为 `{"token":"sanity1234token"}`。
- 负向实测：用 `python3 -m http.server -d dist` 打开真实构建，`document.querySelectorAll('script[src*=cloudflareinsights]').length` 为 0，`performance.getEntriesByType('resource')` 里 cloudflareinsights 条目 0 条。
- 正向实测：把 `dist` 副本里的白名单临时改成 `localhost` 后打开，beacon 脚本标签 1 个，`performance` 里出现 `https://static.cloudflareinsights.com/beacon.min.js` 与 `https://cloudflareinsights.com/cdn-cgi/rum` 两条 —— 加载与上报链路都通。

## 待确认

- `docs/PRD.md` 第 6 节 Q2「是否正式承诺无 Cookie、无第三方脚本、无追踪」仍为待确认。beacon 是第三方脚本（无 Cookie），与「无第三方脚本」直接冲突；页头对 `fonts.googleapis.com` 的请求同样算第三方。按角色边界未改 PRD，交产品经理确认口径。
- beacon token 随 HTML 公开可见（官方设计），他人可伪造上报。已记入架构风险表。

## 尚未完成

- 需在线上确认：`beacon.min.js` 与 `cloudflareinsights.com/cdn-cgi/rum` 两条请求真的发出且 token 正确（部署后实测）。Cloudflare 面板约 5 分钟后出数。
- 每个构建产物页面都会注入 token，本地 `http.server` 因 hostname 白名单不上报；真实站点的一次访问即为一条真实 pageview，测试访问会记入。
