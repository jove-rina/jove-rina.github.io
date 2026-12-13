# Rinova Skills 上线与首页入口

- 角色：开发
- 人员：Rina
- 里程碑：03-content-curation

## 2026-12-13 13:49 项目页、首页入口与契约同步

- 分支：main
- 状态：开发完成，待测试。`pnpm typecheck` 与 `pnpm build` 通过；未执行测试，未 push。

### 过程

- 按 `需求文档.md`、`设计规范.md` 与 `product/rinova-skills.md` 拆出 `开发任务.md`，先扩契约，再落页面与首页入口。
- 新增 `rinova-skills` 项目页：顶部概览、AI 提示词 / 手动安装两种方式、集合 / 技能 / 预设 / 升级 / 环境五个正文区块；注册到项目列表末尾，上一页为 Void、下一页为 Windows Migration。
- 安装 Tab 改为预渲染面板：`InstallTab` 支持双语 `label`、`kind: 'shell' | 'prompt'` 与 `hint`；切换时只改面板可见性和复制文本，语言切换后重新定位选中指示块，避免中文标签变宽后指示块错位。
- 首页新增 `banner` 档 12 列横幅卡与 `span` / `kicker` / `map` 字段；Rinova Skills 排在 Void 之后，Void 跨度 6 → 7；筛选视图中的横幅卡回到普通两列卡，并补回图标。
- 指标带改为 08 / 04 / 02 / MIT，Rinova 分组计数改为 4 个项目；最近更新首条新增 Rinova Skills，并移除 ACP 条目以保持 4 行；Playground 项目页、首页卡片、Hero 台账和更新条目统一为 `npm 0.8.2`。
- 许可口径 Q1 / Q2 未由所有者确认，按设计规范保持 `MIT` 指标与 `MIT / CC0` 副注，不把 Void 写成 MIT / CC0。Q3 按 PRD 5.4 与设计规范第 3.3 节执行。

### 改动文件

- 新增：`src/data/projects/rinova-skills.ts`、`projects/rinova-skills/index.html`、`docs/milestones/03-content-curation/开发任务.md`、本日志。
- 数据与类型：`src/lib/types.ts`、`src/lib/pages.ts`、`src/data/home.ts`、`src/data/projects/rinova-playground.ts`、`src/lib/icons.ts`。
- 渲染与运行时：`src/lib/sections.ts`、`src/lib/render-home.ts`、`src/lib/shell.ts`。
- 样式：`src/styles/fx.less`、`src/styles/home.less`、`src/styles/layout.less`、`src/styles/project.less`。
- 契约与记录：`docs/接口契约.md`、`docs/架构设计.md`、`CHANGELOG.md`。

### 检查结果

- `pnpm typecheck`：通过。
- `pnpm build`：通过；产物含首页与 8 个项目页，`rinova-skills` 页面 45.04 kB（gzip 12.37 kB）。
- `git status`：pnpm 未写入 `pnpm-lock.yaml` 差异。
- 按设计稿在 1160 / 760 / 390 三个宽度走查了项目页、首页横幅卡与筛选视图，并验证了安装方式切换、复制文本与中英文切换；属开发自检，不作为验收结论。
- 未执行自动化测试、人工验收与测试报告，交给测试角色。

## 2026-12-13 13:54 修复首轮测试缺陷 D-01、D-02

- 分支：main
- 状态：待验证。测试首轮判不通过的 D-01、D-02 已修复，`pnpm typecheck` 与 `pnpm build` 通过；未执行测试，未 push。

### 过程

- D-01：安装器用 `[data-copy]` 取复制按钮时，先命中了同样带 `data-copy` 的安装 Tab，复制按钮的 `data-copy-text` 从不随面板更新；同时 `initCopy` 的点击委托把 Tab 也当成复制按钮，点 Tab 会顺带复制面板文本。两处选择器统一收窄为 `[data-copy]:not([data-install-tab])`，复制按钮恢复为 `.copy-btn`，Tab 只负责切换。
- D-02：筛选态 `.bento.is-filtered .tier-banner` 的 `display: flex` 优先级高于 `.bento-card[hidden]`，横幅卡置 `hidden` 后仍显示。补 `.bento.is-filtered .tier-banner[hidden] { display: none; }`。
- 未改动数据、契约与页面内容；Playground 的三段安装 Tab 与 Rinova Skills 的两种方式共用同一套修复。

### 改动文件

- `src/lib/shell.ts`
- `src/styles/home.less`

### 检查结果

- `pnpm typecheck`：通过。
- `pnpm build`：通过；产物仍为 9 个 HTML 入口。
- `git status`：无 `pnpm-lock.yaml` 差异。
- 未执行测试与回归，交给测试角色验证 TC-03、TC-12 及关联用例。


## 2026-12-13 14:00 归档：许可字段与里程碑状态

- 分支：main
- 状态：已归档。许可口径落地，根层契约与里程碑索引同步，`pnpm typecheck` 与 `pnpm build` 通过。

### 过程

- `ProjectPage.hero.facts.license` 与 `footer.license` 从字符串扩展为 `LocalText`，概览与页脚共用 `renderLocal`，语言切换后「未声明 / Not declared」随界面切换；其他项目的字符串许可保持原样。
- 首页指标副注、Hero 台账与核心能力按所有者口径改为 `MIT · CC0 · GPL-3.0`、多种开放许可；Void 概览与页脚标注未声明。
- `docs/接口契约.md` 同步两项字段说明；`CHANGELOG.md` 增加许可口径与归档条目。
- 里程碑 `README.md` 写明已完成、完成日期与测试结论；`docs/milestones/README.md` 标记 03 已归档、当前里程碑为「无」。

### 改动文件

- 代码：`src/data/home.ts`、`src/data/projects/rinova-void.ts`、`src/lib/types.ts`、`src/lib/sections.ts`。
- 契约与记录：`docs/接口契约.md`、`CHANGELOG.md`、里程碑 `README.md`、`docs/milestones/README.md`、本日志。

### 检查结果

- `pnpm typecheck`：通过。
- `pnpm build`：通过；9 个 HTML 入口，Void 页 36.82 kB（gzip 11.18 kB），首页 55.47 kB（gzip 13.31 kB）。
- `git status`：无 `pnpm-lock.yaml` 差异。
- 未执行测试与回归，交给测试角色做第 3 轮验证（已通过）。
