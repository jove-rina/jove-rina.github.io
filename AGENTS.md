<!-- collab:generated 2.0.0 sha=114ee3640193 BEGIN：本块由 collab 生成。要改规则，请改下方「协作配置」后让 AI 用 collab 重新生成，不要手改本块。collab：https://github.com/rina-coding/rinova-skills -->
# AGENTS.md

Jove Rina 品牌站：纯静态多页品牌站，推送到 main 后由 GitHub Actions 发布到 GitHub Pages。技术栈：Vite 8 + TypeScript + Less，无前端框架，lucide 图标构建期内联 SVG；pnpm 12.3.4，Node >=22.12。

与用户沟通使用简体中文；文档和日志使用简体中文，代码标识保留原文。

## 开工前

1. **确认角色**：本项目的角色是产品、设计、开发、测试，链路为 产品 → 设计 → 开发 → 测试。用户没指明角色时按任务推断：写需求 → 产品；出视觉稿 → 设计；改代码、写单测 → 开发；执行测试、写 E2E、出报告 → 测试；推断不了就问。
2. **确认位置**：项目文档都在 `docs/`。
3. **读现状**：读对应层级的 `README.md`、`milestones/README.md` 和当前里程碑的 `README.md`；不存在就跳过。
4. **取身份和时间**：执行 `git config user.name`、`git branch --show-current` 和 `TZ=Asia/Shanghai date '+%Y-%m-%d %H:%M'`，用于日志和报告；时间不要估计。

## 一步

**一步**指完成一次用户请求，或到达一次角色交接点，以先到者为准。每步结束时写日志并提交；一步之内的多次修改不分别写日志或提交。

同一个 AI 承担多个角色时，做完一个角色的一步就停下，说明交给谁、交了什么；用户同意后再以下一个角色继续。

## 硬约束

- 只写当前角色范围内的文件；别人负责的文档有问题，写进自己的日志转交，不代改。
- 开发**不执行任何测试**，测试交给测试角色；开发只跑 lint、类型检查和构建。
- 根层文档只写现行最终形态，不链接里程碑；已归档的里程碑不回改，不作现行依据。
- 在当前分支工作，不擅自切换或新建分支。
- 一步完成、开发检查通过后自行 commit，**这一步的日志和工作内容放在同一个提交里**；**push 必须先问用户**。
- 结构改动（移动、改名、拆分、合并，不改行为）和行为改动（新功能、缺陷修复）分开提交，日志随最后一个提交。

## 动手前先读

| 当你要…… | 先读 |
| --- | --- |
| 判断写入范围、交接给下一个角色 | [角色与分工](docs/agents/角色与分工.md) |
| 新建或修改文档 | [文档结构](docs/agents/文档结构.md) |
| 开始一项任务、决定跳过哪个环节 | [工作流程](docs/agents/工作流程.md) |
| 开里程碑、收尾、归档 | [里程碑](docs/agents/里程碑.md) |
| 出测试报告 | [测试](docs/agents/测试.md) |
| 写日志、提交 | [日志与提交](docs/agents/日志与提交.md) |

## 收尾自检

- [ ] 没有越出当前角色的写入范围。
- [ ] 开发没有执行测试；开发检查已通过。
- [ ] 对外契约有变化时，`接口契约.md` 在同一次提交里更新。
- [ ] 日志已写（同主题已有日志时是追加），时间取自 `date`。
- [ ] 工作内容和日志在同一个提交里，没有 push。
<!-- collab:generated END -->

<!-- collab:config BEGIN：协作配置，collab 据此生成上方规则。 -->
## 协作配置

改下面的值后，让 AI 用 collab 重新生成。留空表示「无」。重新生成时本块按模板重写，自己的说明请写进「项目补充」。

```yaml
version: 2.0.0

# 项目；coding_rules 是已有编码规范的路径
project.name: Jove Rina 品牌站
project.summary: 纯静态多页品牌站，推送到 main 后由 GitHub Actions 发布到 GitHub Pages
project.stack: Vite 8 + TypeScript + Less，无前端框架，lucide 图标构建期内联 SVG；pnpm 12.3.4，Node >=22.12
project.coding_rules:

# 语言：lang.doc 取 zh-CN / en / 其他语言名；lang.filename 取 zh / en，只对 zh-CN 生效
lang.comm: 简体中文
lang.doc: zh-CN
lang.filename: zh

# 角色：product 产品 / design 设计 / develop 开发 / test 测试；relay 取 ask 交接时停下 / auto 自动接力
roles: [product, design, develop, test]
relay: ask

# 文档：doc.scope 取 project / module / both；module_map 每行「目录 | 类型 | 有界面 yes/no」
doc.scope: project
doc.root: docs/
doc.module_dir: __docs__
doc.module_map:
milestones: true

# 测试：test.kind 取 none / unit / e2e / unit+e2e；dev_self_check：有测试角色时开发能否执行单测自检
test.kind:
test.dev_self_check: true
test.unit_location:
test.unit_cmd:
test.unit_full_cmd:
test.e2e_location:
test.e2e_tool:
test.e2e_cmd:
test.exclude:

# 开发检查命令
check.lint:
check.type: pnpm typecheck
check.build: pnpm build

# 日志与提交：log.granularity 取 step / merge；git.commit 取 auto 自行提交 / manual 不提交
log.granularity: merge
log.timezone: Asia/Shanghai
git.commit: auto
git.convention: "Conventional Commits：type(scope): 中文说明，例如 feat(hero): 用 WebGL 星云替换首屏视频"

# 其他：comments 取 none / jsdoc / 规范文件路径；shims 可选 CLAUDE.md、GEMINI.md；vendor 是放 collab 副本的目录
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
