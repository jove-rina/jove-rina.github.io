<!-- collab:generated 3.0.0 sha=ff629902ce3f BEGIN：本块由 collab 生成。要改规则，请改下方「协作配置」后让 AI 用 collab 重新生成，不要手改本块。collab：https://github.com/rina-coding/rinova-skills -->
# AGENTS.md

Jove Rina 品牌站：纯静态多页品牌站，推送到 main 后由 GitHub Actions 发布到 GitHub Pages。技术栈：Vite 8 + TypeScript + Less，无前端框架，lucide 图标构建期内联 SVG；pnpm 12.3.4，Node >=22.12。

与用户沟通使用简体中文；文档和日志使用简体中文，代码标识保留原文。

## 开工前

只读咨询、解释、分析和审阅直接答复，不改文件、不写日志、不提交。以下流程适用于实际变更和明确要求交付的报告。

仅修正笔误或格式、无行为变化且无需交接时，跳过完整流程和自动接力。只读目标段落、相关差异和日志与提交细则。仍须确认写入权限、身份和时间，检查工作区，核对改动和链接，简记并遵守提交规则。范围不明或扩大时恢复完整流程。

完整流程如下。

1. **确认角色**：本项目的角色是产品、设计、开发、测试，链路为 产品 → 设计 → 开发 → 测试。用户没指明角色时按任务推断：写需求 → 产品；出视觉稿 → 设计；改代码、写单测 → 开发；执行测试、写 E2E、出报告 → 测试；推断不了就问。
2. **确认位置**：项目文档都在 `docs/`。
3. **读现状**：读对应层级的 `README.md`、`milestones/README.md` 和当前里程碑的 `README.md`；不存在就跳过。
4. **取身份和时间**：执行 `git config user.name`、`git branch --show-current` 和 `TZ=Asia/Shanghai date '+%Y-%m-%d %H:%M'`，用于日志和报告；时间不要估计。
5. 测试角色先按工作流程从需求推导用例，再核对差异。改动前查看 `git status --short` 和相关差异，核对同主题最新日志的状态、待办和负责人。无 Git 时注明不可用，跳过 Git 操作。

## 一步

完成一次变更请求或到达角色交接点即为**一步**。按日志细则记录，微小修正可简记。阻塞时记录现场，不提交、不自动交接。

同一个 AI 承担多个角色时，做完一个角色的一步就停下，说明交给谁、交了什么；用户同意后再以下一个角色继续。

## 硬约束

- 按角色分工写入。跨角色只可同步本次变更必需的链接、改名或笔误，记入日志。语义变化交负责人，需求取舍问用户。
- 开发**不执行任何测试**，测试交给测试角色；开发只跑已配置的开发检查。
- 根层文档只写现行最终形态，不链接里程碑；已归档的里程碑不回改，不作现行依据。
- 在当前分支工作，不擅自切换或新建分支。
- 步骤完成且本角色必要检查通过后，只提交本步改动和日志。已有暂存、混合改动无法分离或本步未验证时不提交，说明原因。push 先问用户。
- 自动提交时添加当前 AI 工具的署名，避免重复。
- 结构改动（移动、改名、拆分、合并，不改行为）和行为改动（新功能、缺陷修复）分开提交，日志随最后一个提交。

## 完整流程按需阅读

| 当你要…… | 先读 |
| --- | --- |
| 判断写入范围、交接给下一个角色 | [角色与分工](docs/agents/角色与分工.md) |
| 新建或修改文档 | [文档结构](docs/agents/文档结构.md) |
| 开始一项任务、决定跳过哪个环节 | [工作流程](docs/agents/工作流程.md) |
| 开里程碑、收尾、归档 | [里程碑](docs/agents/里程碑.md) |
| 出测试报告 | [测试](docs/agents/测试.md) |
| 写日志、提交 | [日志与提交](docs/agents/日志与提交.md) |

## 收尾自检

- [ ] 已核对角色范围、必要同步和任务状态。
- [ ] 开发没有执行测试；已记录开发检查结果。
- [ ] 对外契约有变化时，`接口契约.md` 已随代码同步更新。
- [ ] 日志已写（追加到本人同主题日志），时间取自 `date`。
- [ ] 已核对提交范围，或说明未提交原因。没有 push。
<!-- collab:generated END -->

<!-- collab:config BEGIN config_sha=254e615216b1 source_sha=8b253be8f09b：协作配置，collab 据此生成上方规则。 -->
## 协作配置

改下面的值后，让 AI 用 collab 重新生成。留空表示「无」。重新生成时本块按模板重写，自己的说明请写进「项目补充」。

```yaml
version: 3.0.0

# coding_rules 填路径
project.name: Jove Rina 品牌站
project.summary: 纯静态多页品牌站，推送到 main 后由 GitHub Actions 发布到 GitHub Pages
project.stack: Vite 8 + TypeScript + Less，无前端框架，lucide 图标构建期内联 SVG；pnpm 12.3.4，Node >=22.12
project.coding_rules:

# lang.filename 仅限 zh-CN：zh / en
lang.comm: 简体中文
lang.doc: zh-CN
lang.filename: zh

# roles: product / design / develop / test；relay: ask 暂停 / auto 接力
roles: [product, design, develop, test]
relay: ask

# scope: project / module / both；module_map: 目录 | 类型 | UI yes/no
doc.scope: project
doc.root: docs/
doc.module_dir: __docs__
doc.module_map:
milestones: true

# kind: none / unit / e2e / unit+e2e；dev_self_check 允许开发自检单测
test.kind: none
test.dev_self_check: true
test.unit_location:
test.unit_cmd:
test.unit_full_cmd:
test.e2e_location:
test.e2e_tool:
test.e2e_cmd:
test.exclude:

check.lint:
check.type: pnpm typecheck
check.build: pnpm build

# granularity: step / merge；commit: auto / manual
log.granularity: merge
log.timezone: Asia/Shanghai
git.commit: auto
git.ai_attribution: true
git.convention: "Conventional Commits：type(scope): 中文说明，例如 feat(hero): 用 WebGL 星云替换首屏视频"

# comments: none / jsdoc / 路径；shims: CLAUDE.md / GEMINI.md；vendor 填目录
comments: none
agents_dir: docs/agents/
shims:
vendor:
```
<!-- collab:config END -->

## 项目补充

<!-- 本节由项目自己维护，collab 不会改动。 -->

### 现有文档与新协议的对应

新协议按固定文档名工作；仓库现行基线沿用旧名，不另建第二份：

| 协议中的文档 | 仓库现行位置 |
| --- | --- |
| `需求文档.md` | `docs/PRD.md` |
| `接口契约.md` | `docs/API与使用说明.md` |
| `设计规范.md` | `docs/设计规范.md` |
| `架构设计.md` | `docs/架构设计.md` |
| `design/` | `docs/design/`、`docs/demos/`、`docs/components/`、`docs/pages/`、`docs/frameworks/` |
| 文档入口 | `docs/README.md` |
| 测试用例 / 测试报告 | 暂无历史文件；测试角色按验收口径人工验证后写报告 |

- 不新建 `docs/需求文档.md` 或 `docs/接口契约.md`；新内容写进上表的现行文件。
- 设计稿与交互原型继续放 `docs/design/`、`docs/demos/`，组件 / 页面 / 框架说明放 `docs/components/`、`docs/pages/`、`docs/frameworks/`。
- 现有日志在 `docs/logs/product/`、`designer/`、`developer/`、`owner/`。继续沿用 `designer/`、`developer/`，不另建 `design/`、`develop/`；`owner/` 是仓库所有者日志，不属于协议角色。
- 现有里程碑目录为 `1-brand-redesign`、`2-transition-detail-logo`；后续沿用「序号-短主题」，不强制补零。
- `docs/README.md` 中「不设测试角色」的表述已过时，以本文件为准。
