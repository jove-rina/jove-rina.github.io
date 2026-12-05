# AGENTS.md

本文件是 `jove-rina.github.io` 的项目级协作规则。项目内规则优先于通用的 milestone role workflow 技能；本文件未覆盖时，再按通用技能执行。

## 1. 项目事实

- 项目：Jove Rina 品牌站，纯静态多页站点。
- 技术栈：Vite 8 + TypeScript + Less；无前端框架；lucide 图标在构建期内联为 SVG。
- 包管理：`pnpm@12.3.4`；Node 要求 `>=22.12`，CI 使用 Node 24。
- 部署：推送到 `main` 后由 `.github/workflows/deploy.yml` 构建并发布到 GitHub Pages。
- 验证命令：
  - `pnpm typecheck`
  - `pnpm build`
- 本项目不设测试角色，也不维护测试用例、验收规范、功能验收或自动化测试。
- 已知工具问题：pnpm `12.3.4` 的非安装命令可能向 `pnpm-lock.yaml` 写入无关 `@pnpm/exe` 变更（上游 issue：<https://github.com/pnpm/pnpm/issues/14575>）。运行 pnpm 后必须检查 `git status`；除非开发工程师明确修复该问题，不得误提交这类偶发 lockfile diff。

## 2. 文档体系入口

- 文档中心：`docs/README.md`
- 里程碑索引：`docs/milestones/README.md`
- 当前里程碑：无进行中里程碑；如有新里程碑，以 `docs/milestones/README.md` 为准。
- 根目录 `docs/` 只放现行基线；里程碑目录只放阶段工作与归档结论。

## 3. 角色与写入范围

| 角色 | 默认写入范围 | 不做 |
| --- | --- | --- |
| 产品经理 | 根目录与里程碑 `PRD.md`、产品日志 | 不写实现代码、不定色值字号 |
| 设计师 | `docs/设计规范.md`、`docs/components/`、`docs/pages/`、`docs/frameworks/`、里程碑设计文档与 `assets/`、设计日志 | 不改 PRD、不实现代码 |
| 开发工程师 | 代码、`docs/架构设计.md`、`docs/API与使用说明.md`、`CHANGELOG.md`、里程碑 `开发任务.md`、开发日志 | 不改 PRD 或设计规范 |
| 仓库所有者 / 用户 | 决策、口径确认、任务分派、所有者日志 | 不默认可越界改写所有正式文档 |

发现其他角色负责的文档有问题时，写入自己的日志，说明问题、影响与建议，交对应负责人处理。

## 4. 开工前检查

```text
- [ ] 确认自己的角色、任务、里程碑与分支约束
- [ ] 阅读 AGENTS.md、docs/README.md、docs/milestones/README.md、当前里程碑 README / PRD
- [ ] 阅读与本角色相关的根目录基线文档
- [ ] 确认写入范围；发现越界依赖时先记录并转交
- [ ] 检查工作区是否已有他人未提交改动，避免覆盖
```

## 5. 标准工作流

1. 产品经理梳理需求，产出或更新 PRD。PRD 只写业务规则、交互流转、状态与待确认问题，不写实现代码。
2. 涉及 UI、视觉、布局、组件或交互表现时，设计师先更新设计规范与组件 / 页面 / 框架文档。
3. 开发工程师拆 `开发任务.md`，实现代码，并运行 `pnpm typecheck` 与 `pnpm build`。
4. 实现完成后归档里程碑；成为新基线的内容由对应负责人回写根目录文档。

## 6. 变更顺序

1. 设计或 UI 变更：先改设计规范或 `docs/components/` / `docs/pages/` / `docs/frameworks/`，再落地代码。
2. 交互流程变更：先写进 PRD，再落地代码。
3. 对外使用方式、数据契约或页面接入方式变更：同一次提交更新 `docs/API与使用说明.md` 与 `CHANGELOG.md`。
4. 架构变化：同一次提交更新 `docs/架构设计.md`。
5. 阶段内容成为新基线时，由对应负责人更新根目录那一份，不复制第二份现行口径。

## 7. Git 与分支约定

- `main` 是部署基线分支。
- 里程碑实现默认使用 `feature_milestone_<序号>`，自 `main` 切出；本次文档体系初始化属于仓库所有者授权的脚手架工作，可在当前工作区直接落地。
- 未经用户确认，不执行 `git push`。
- 不覆盖他人未提交改动；动手前先运行 `git status --short --branch`。
- 提交信息沿用仓库现有习惯：`type(scope): 中文说明`，例如 `feat(hero): 用 WebGL 星云替换首屏视频`。
- 不提交秘密、令牌或本地隐私文件。

## 8. 文档写作约定

- 对外文档使用简体中文；组件名、API、代码标识保持原文。
- 里程碑目录命名为 `序号-短主题`。
- 配图放对应里程碑 `assets/`，文内用相对路径引用。
- 标题从一级标题开始；日期按 Asia/Shanghai。
- `开发任务.md` 只写目标、范围、依赖、顺序、ownership 与状态，不贴实现代码。
- 日志只记过程，不替代正式文档；日志按角色目录与日期命名，并更新 `docs/logs/README.md` 索引。

## 9. 完成前自检

```text
- [ ] 只写了本角色允许写入的范围
- [ ] 需求 / 设计 / API 的先文档后代码顺序已满足
- [ ] 对外接口、changelog 或架构文档已同次更新
- [ ] 已运行与改动相关的 `pnpm typecheck` / `pnpm build`，或说明未运行原因
- [ ] 正式文档与日志没有互相替代
- [ ] 已按要求写角色日志并更新索引
- [ ] 需要移交的下一角色已明确
```
