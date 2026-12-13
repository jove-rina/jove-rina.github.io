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
