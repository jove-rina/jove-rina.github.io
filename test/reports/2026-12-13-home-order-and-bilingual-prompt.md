# 首页排序与提示词双语 测试报告

- 测试人员：Rina
- 分支：main
- 里程碑：无
- 范围：增量。被测改动为 `fec018e fix(home): 按最新发布排序并补齐中文安装提示词`，涉及 `src/lib/{project-order,render-home,command-index,sections,shell,types}.ts`、`src/data/home.ts`、`src/data/projects/{rinova-skills,rinova-playground}.ts`、`docs/接口契约.md`、`CHANGELOG.md`；受影响调用方为首页项目卡与筛选、Hero 台账、`⌘K` 指令岛、项目页安装器与复制按钮。

## 第 1 轮（2026-12-13）

- 验收方式：同会话人工验证（本地构建产物 `vite preview` + 1440 / 375 两档走查）
- 基线：`3367585`（被测代码为上一提交 `fec018e`，本提交只规范开发日志）
- 被测工作区：干净。用户原有的 `AGENTS.md`、`docs/agents/*` 修改未纳入本轮，也未暂存
- 被测文件与关联日志：`docs/logs/develop/2026-12-13-rina-home-order-and-bilingual-prompt.md`
- 直接影响与间接影响：首页卡片顺序与栅格、Hero 台账条目、首页四种筛选、⌘K 指令岛索引顺序与复制、Skills 安装面板与复制、其它项目页安装复制
- 实际覆盖：首页桌面与 375 移动端顺序、台账、四种筛选；Skills 中英文提示词面板、Tab 切换、hint 与复制；指令岛中英文复制；Playground（Tab 面板）与 Devtools（非 Tab 块）复制回归；构建产物检查
- 未覆盖项与原因：把提示词真实粘贴到第三方 AI 助手执行（涉及外部工具与真实项目）；线上部署后的表现（未 push）；Safari 与真实剪贴板读回（浏览器拒绝 `clipboard.readText` 权限，改用 `navigator.clipboard.writeText` 钩子捕获实际写入内容）
- 剩余风险：需求文档、首页设计文档与首页静帧仍写旧顺序，后续若照文档维护会与实现冲突；`⌘K` 无查询词时列表仍按名称排序，索引顺序只在评分相同时作次序依据

| 类型 | 命令 / 用例 | 结果 |
| --- | --- | --- |
| 人工验证 | TC-01 首页卡片顺序：Skills、Devtools、Playground、Void、ACP、WeChat、Axure、Windows | 通过（8 张卡按此顺序；栅格依次为 `span-12`、`span-7`、`span-5`、`span-7`、`span-5`、`span-4`×3） |
| 人工验证 | TC-02 Hero 台账只保留最新四个且顺序正确 | 通过（01 Skills `collab v3.0.1`、02 Devtools `v1.0.1`、03 Playground `npm 0.8.2`、04 Void `v0.4.0`；台账文本不含 ACP） |
| 人工验证 | TC-03 四种筛选的可见数量与顺序 | 通过（全部 8；Rinova 4：Skills、Devtools、Playground、Void；Hermes 技能 2：WeChat、Windows；IDE 与扩展 2：ACP、Axure） |
| 人工验证 | TC-04 375 移动端顺序与布局 | 通过（8 张卡单列 335px，顺序不变，`scrollWidth === innerWidth`） |
| 人工验证 | TC-05 ⌘K 指令岛 8 项与复制 | 通过（8 项齐全，Skills 行复制为当前语言提示词；无查询词时列表按名称排序，属既有行为） |
| 人工验证 | TC-06 Skills 中文界面：Tab、提示词、hint | 通过（Tab「AI 提示词 / 手动安装」，8 行中文提示词，第 5 行为「对话和文档使用简体中文」，hint 为中文） |
| 人工验证 | TC-07 Skills 英文界面：Tab、提示词、hint | 通过（Tab「AI prompt / Manual」，8 行英文，hint 英文） |
| 人工验证 | TC-08 中文提示词复制内容 | 通过（写入剪贴板为 8 行中文，与面板逐行一致，不含 hint，按钮状态 `success`「已复制 ✓」） |
| 人工验证 | TC-09 英文提示词复制内容 | 通过（8 行英文，无中文，不含 hint） |
| 人工验证 | TC-10 手动安装切换与复制 | 通过（面板 2 行带 `$`；复制为 `mkdir -p .agents/skills` 与 `cp -R skills/collab .agents/skills/`，不含 `$`） |
| 人工验证 | TC-11 切回提示词再复制 | 通过（中文界面下复制回中文 8 行，无 Tab 切换残留） |
| 人工验证 | TC-12 指令岛 Skills 行中英文复制 | 通过（中文界面 8 行中文；英文界面 8 行英文） |
| 人工验证 | TC-13 Playground（Tab 面板）复制回归 | 通过（pnpm 面板复制两行命令，无 `$`） |
| 人工验证 | TC-14 Devtools（非 Tab 块）复制回归 | 通过（三条 `pnpm add` 原样写入） |
| 人工验证 | TC-15 375 移动端 Skills 面板 | 通过（中英文各 8 行，自动换行，无横向滚动） |
| 人工验证 | TC-16 构建与产物 | 通过（`pnpm typecheck`、`pnpm build` 通过；产物含 `install.tab0.cmd.0–7`、`data-copy-panel`、指令岛 `copyZh` / `copyEn`） |

### 缺陷

| 编号 | 级别 | 描述 | 状态 | 连续复验失败次数（N/2） | 证据 |
| --- | --- | --- | --- | --- | --- |
| D-01 | 建议 | 需求文档与设计文档仍写旧顺序。`docs/需求文档.md` 第 3.2 节把 Devtools 列第一、Skills 列第五，Q3 又规定排序以该文为准；`docs/design/pages/home.md` 与首页静帧同旧口径 | 待产品 / 设计同步 | 0/2 | `docs/需求文档.md` 第 3.2 节原文顺序；实现为 Skills 第一 |

## 第 2 轮（2026-12-13）

- 验收方式：同会话人工验证（文档走查 + 静帧尺寸与画面复核）
- 基线：`e80c1f0`
- 被测工作区：干净。用户原有的 `AGENTS.md`、`docs/agents/*` 修改未纳入本轮，也未暂存
- 被测文件与关联日志：`docs/需求文档.md`（产品 `fe51656`）、`docs/design/pages/home.md` 与两张静帧（设计 `e80c1f0`）；关联日志 `docs/logs/product/`、`docs/logs/design/` 的同主题节
- 直接影响与间接影响：需求与设计文档的排序口径、首页设计稿与静帧；无代码变更
- 实际覆盖：D-01 回归；需求文档 3.2 / 3.3 / FR-4 / Q3；设计文档项目卡列表与横幅说明；桌面与手机静帧的尺寸、语言与画面顺序；文档内图片链接
- 未覆盖项与原因：同第 1 轮（真实 AI 助手执行提示词、线上部署、Safari 剪贴板）
- 剩余风险：无新增；历史日志与已归档里程碑仍保留旧顺序，属记录性质，不回改

| 类型 | 命令 / 用例 | 结果 |
| --- | --- | --- |
| 人工验证 | D-01 需求文档：3.2 顺序为 Skills、Devtools、Playground、Void、ACP、WeChat、Axure、Windows，写明按最新发布版本日期排序、台账取前四项、栅格 12 / 7 / 5 / 7 / 5 / 4 / 4 / 4 | 通过 |
| 人工验证 | D-01 需求文档：3.3 与 FR-4 写明提示词中英各一份、复制随语言且不含说明；Q3 记录排序依据 | 通过 |
| 人工验证 | D-01 设计文档：项目卡列表为 Skills 横幅第一，随后 Devtools / Playground、Void / ACP、WeChat / Axure / Windows，并写明排序依据与台账取前四项 | 通过 |
| 人工验证 | D-01 静帧：桌面 1440×2400、手机 780×3080（390×1540 @2x），均为中文界面；桌面画面顺序与台账为 Skills、Devtools、Playground、Void，手机首屏与 Skills 横幅卡为新顺序 | 通过 |
| 人工验证 | 文档内链接：`05-home-desktop-2026-12.webp`、`06-home-mobile-2026-12.webp` 与两张早期 SVG 均存在，`README.md` 链接未变 | 通过 |
| 人工验证 | 归档不受影响：已归档里程碑与历史日志未改动 | 通过 |

### 缺陷

| 编号 | 级别 | 描述 | 状态 | 连续复验失败次数（N/2） | 证据 |
| --- | --- | --- | --- | --- | --- |
| D-01 | 建议 | 需求文档与设计文档仍写旧顺序 | 已修复，复验通过 | 0/2 | 见上表：需求文档 3.2 与设计文档列表均为新顺序，静帧已重出 |

## 结论

通过。功能验收与 D-01 的文档、静帧回归均通过；需求文档、设计文档与首页静帧已统一为最新发布顺序。

