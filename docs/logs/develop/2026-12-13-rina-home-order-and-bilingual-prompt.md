# 首页排序与提示词双语

- 角色：开发
- 人员：Rina
- 里程碑：无
- 跳过环节：产品、设计（排序口径与「中英各一份」由用户直接确认；需求文档、首页设计文档与静帧的旧顺序待对应角色同步）

## 2026-12-13 14:06 开发完成

- 分支：main
- 状态：已完成，`pnpm typecheck` 与 `pnpm build` 通过，复制与语言切换已在构建产物中复核；下一负责人：测试

### 过程

用户反馈两处：Rinova Skills 的 AI 提示词只有英文，中文界面拿到的是英文提示词；首页项目卡与 Hero 右侧「实时 · 公开构建」台账没有按最新时间排序。排序口径经确认取「最新发布版本日期」，台账只保留最新四个。

各项目最新发布版本日期：Skills 2026-12-13（collab v3.0.1）、Devtools 2026-12-06（v1.0.1）、Playground 2026-11-06（npm 0.8.2）、Void 2026-07-08（v0.4.0）、ACP 2026-06-22、WeChat 2026-06-17、Axure 2026-06-16、Windows 2026-06-14。

排序方面：新增 `src/lib/project-order.ts` 导出 `PROJECT_ORDER`，首页卡片按此顺序摆放；档位仍由数据里的 `tier` 决定，Skills 保持整行横幅、Devtools 与 Playground 为旗舰、Void 7 列 + ACP 5 列。`command-index.ts` 不再按 `home.projects.groups` 的分组顺序排序，改用 `PROJECT_ORDER`；`⌘K` 无查询词时列表仍按名称排序，索引顺序只在评分相同时作次序依据。`home.ts` 的 `heroPanel.items` 换成 Skills、Devtools、Playground、Void 四项，ACP 退出台账。

提示词方面：`InstallTab.command` 由 `string` 改为 `LocalText`，面板按中英文分行渲染，每一行通过 `loc.span` 生成 `data-i18n`，语言切换时逐行替换。Skills 的中文提示词按英文八行逐条对应，第 5 行改为「对话和文档使用简体中文」；共享安装的 `hint` 改为引用中文提示词里的「只为当前项目安装」。安装 Tab 删除 `copy` 字段，面板展示与复制共用 `command`；复制按钮带 `data-copy-panel`，点击时读取当前可见面板的正文行——提示词取 `.install-prompt-line`，命令行取 `.install-line` 并去掉行首提示符，`hint` 不进入复制内容；切换 Tab 只重置按钮状态。指令岛索引把 `copy` 拆成 `copyZh` / `copyEn`，渲染到按钮的 `data-copy-zh` / `data-copy-en`，点击时按当前界面语言选一份。

### 改动文件

- `src/lib/project-order.ts`（新增）、`src/lib/render-home.ts`、`src/lib/command-index.ts`、`src/lib/sections.ts`、`src/lib/shell.ts`、`src/lib/types.ts`
- `src/data/home.ts`、`src/data/projects/rinova-skills.ts`、`src/data/projects/rinova-playground.ts`
- `docs/接口契约.md`、`CHANGELOG.md`

### 检查结果

- `pnpm typecheck`（`tsc --noEmit`）通过。
- `pnpm build` 通过；产物中确认 `install.tab0.cmd.0–7` 八个逐行键、复制按钮的 `data-copy-panel`，指令岛 JSON 带 `copyZh` / `copyEn`。
- 按分工未执行页面测试，交给测试角色验收。

需求文档、首页设计文档与首页静帧里的项目顺序仍是旧口径，属于产品与设计角色的同步项。
