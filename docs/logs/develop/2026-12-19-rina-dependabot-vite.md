# Dependabot 告警修复

2026-12-19 22:53 · Rina · 开发 · detached HEAD

公开 `pnpm audit` 复现 Vite 8.3.5 的严重漏洞 GHSA-p4f5-76q4-ffq7，受影响范围为 `>=8.3.0 <8.3.7`，官方修复版本为 8.3.7。GitHub Dependabot API 需要认证，本次不能读取仓库告警的单条详情，因此不对两条严重提示作独立归因。

将开发依赖 Vite 精确升级到 8.3.7，锁文件同步 Rolldown 1.2.19 及其必要平台包。冻结安装、`pnpm audit`（critical/high/moderate/low 均为 0）、`pnpm typecheck`、`pnpm build` 和 `git diff --check` 通过。仅涉及 `package.json`、`pnpm-lock.yaml` 与本日志。

待完成｜提交、快进原目录 main、推送并复查 GitHub 告警和 Pages
