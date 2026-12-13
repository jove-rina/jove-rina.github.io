# Rinova Skills 项目页内容草案

- 归属：产品
- 用途：交付设计与开发的内容口径；版式、组件和视觉由设计决定
- 事实核对时间：2026-12-13

## 1. 页面身份

| 项 | 值 |
| --- | --- |
| slug | `rinova-skills` |
| 名称 | Rinova Skills |
| 首页分组 | Rinova 工具链（第 4 个） |
| 仓库 | `https://github.com/jove-rina/rinova-skills` |
| 许可 | MIT |

### SEO 标题与描述

- 中文标题：`Rinova Skills — 面向 AI 编程代理的 Agent Skills 集合`
- 英文标题：`Rinova Skills — Agent Skills for AI coding agents`
- 中文描述：`面向 Claude Code、Codex、Cursor 等 AI 编程代理的 Agent Skills 集合：用 AGENTS.md 承载角色、文档与里程碑，让 AI 按同一套规则工作。`
- 英文描述：`A collection of Agent Skills for Claude Code, Codex, Cursor and other AI coding agents — roles, docs and milestones carried by AGENTS.md, so AI works by the same rules.`

## 2. 顶部概览

- 名称：Rinova Skills
- 中文简介：`面向 AI 编程代理的 Agent Skills 集合：先装 collab，把角色、文档、里程碑和提交规则写进项目。`
- 英文简介：`A collection of Agent Skills for AI coding agents: start with collab to put roles, docs, milestones and commit rules into your project.`
- 标签：`collab v3.0.1`、`Agent Skills`、`Claude Code · Codex · Cursor`、`MIT`
- 事实栏：
  - VERSION：`collab v3.0.1`
  - PLATFORM：`Claude Code · Codex · Cursor`
  - STACK：`Agent Skills`
  - LICENSE：`MIT`
- 次按钮：`GitHub ↗`，指向仓库
- 安装区块：优先展示 AI 助手提示词，手动复制技能目录作为备选；不得出现 npm / pnpm 安装命令

### 安装区块草案

主路径（AI 助手提示词）：

```text
Install Collab for this project only and set up its collaboration protocol.
Get the latest stable collab/vX.Y.Z tag from https://github.com/jove-rina/rinova-skills.
Install only skills/collab into the project skills directory recognized by this AI tool and read SKILL.md.
If Collab already exists, check its version and local edits before replacing anything.
Inspect the project structure, existing rules and test commands. Recommend a preset and use English for chat and docs.
Ask me to confirm key choices together, including roles, testing, commit mode and how to handle any existing AGENTS.md.
Once confirmed, use Collab to generate AGENTS.md and the protocol docs, run check and report the files and results.
Do not commit or push.
```

共享安装时，把第一行的「for this project only」换成「in this tool's global skills directory」。

手动路径（从已下载的稳定版仓库根目录执行）：

```bash
mkdir -p .agents/skills
cp -R skills/collab .agents/skills/
```

全局安装把 `.agents/skills/` 换成 `$HOME/.agents/skills/`。页面需写明：生成协议需要 Python 3.8+；在线安装与升级还需要 Git 和 GitHub 访问。

## 3. 正文区块建议

### 3.1 集合，而不是单个技能

- 中文要点：`Rinova Skills 是一组可复用的 Agent Skills。每个技能放在独立目录里，以 SKILL.md 为入口，可以单独复制、升级和验证。`
- 英文要点：`Rinova Skills is a set of reusable Agent Skills. Each skill lives in its own directory with SKILL.md as its entry point, so it can be copied, upgraded and verified on its own.`
- 写作约束：把 collab 描述为「首个技能」，为后续技能留出结构；不要写成「Rinova Skills 就是 collab」。

### 3.2 技能列表（当前 1 个）

| 技能 | 作用 | 状态 |
| --- | --- | --- |
| collab | 把「角色 × 文档 × 里程碑」协作协议装进项目：询问角色、文档范围、测试、日志与语言，再由脚本生成精简的 AGENTS.md 与协议文档 | 可用，`collab v3.0.1` |

中文说明：`collab 把一套通用的「角色 × 文档 × 里程碑」协作协议装进项目：先问清角色（产品 / 设计 / 开发 / 测试）、文档范围、测试、日志与语言，再由内置脚本生成精简的 AGENTS.md 和协议文档，让任何 AI 按同一套规则工作。`

英文说明：`collab installs a generic "roles × docs × milestones" collaboration protocol into a project: it asks about roles (PM / Designer / Developer / Tester), doc scope, testing, logging and language, then a bundled script renders a trimmed AGENTS.md and protocol docs that any AI can follow.`

### 3.3 三种预设

| 预设 | 适用场景 | 说明 |
| --- | --- | --- |
| `solo` | 单人开发者 | 一个 AI 顺序承担多个角色，流程最轻 |
| `dev-test` | 开发与测试分开 | 开发完成后交给测试；修复后回归 |
| `team` | 小团队 | 产品、设计、开发、测试完整链路 |

中文一句话：`按协作方式选预设：solo 适合单人，dev-test 把开发与测试分开，team 走产品、设计、开发、测试完整链路。`

英文一句话：`Pick a preset for how you work: solo for one developer, dev-test to separate development and testing, team for the full product, design, development and testing chain.`

### 3.4 安装与升级

- 安装：AI 助手提示词优先；手动路径为复制 `skills/collab` 到项目级或全局技能目录。
- 升级：先预览版本与文件变化，再指定 `collab/vX.Y.Z` 标签并加 `--apply`。

```bash
SKILL=".agents/skills/collab"
python3 "$SKILL/scripts/update.py" --project .
```

```bash
TAG="collab/vX.Y.Z"
python3 "$SKILL/scripts/update.py" --project . --tag "$TAG" --apply
```

- 全局安装时把 `SKILL` 改为 `"$HOME/.agents/skills/collab"`。
- 页面不承诺自动升级；说明升级由用户确认标签后执行。

### 3.5 支持的工具与环境

- 支持：Claude Code、Codex、Cursor，以及其他能编辑文件、运行命令的 AI 编程代理。
- 环境：生成协议需要 Python 3.8+；在线安装与升级需要 Git 和 GitHub 访问。
- 安装位置：项目级 `.agents/skills/`；全局 `$HOME/.agents/skills/`。
- 中英文模板内置，站点页面本身仍按全站规则提供中英文。

### 3.6 许可与仓库

- `MIT`，仓库：<https://github.com/jove-rina/rinova-skills>
- 可自由使用、修改与分享；页面不写 CC0。

## 4. 事实来源

| 事实 | 来源 |
| --- | --- |
| 定位、技能列表、安装与升级步骤、预设、环境要求 | 仓库 `README.md`（默认分支 `master`） |
| 许可 | 仓库 `LICENSE`（MIT） |
| 最新稳定标签 | 仓库标签 `collab/v3.0.1`；GitHub Releases 最新条目为 `Collab v3.0.0` |
| 支持工具 | 仓库 README 与仓库简介 |

## 5. 交付给设计的问题

1. 顶部概览如何在不伪造包管理器标签的前提下展示安装方式。
2. 技能列表目前只有 1 项，如何排版才能既成立又为后续技能留出扩展。
3. 三种预设用表格、卡片还是流程条呈现。
4. 首页卡片层级由设计决定；内容顺序为 Rinova 工具链第 4 个，排在 Void 之后。
