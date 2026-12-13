# Rinova Skills 上线与首页入口

- 角色：测试
- 人员：Rina
- 里程碑：03-content-curation

## 2026-12-13 13:54 首轮人工验收

- 分支：main
- 状态：待修复。21 项用例通过 19 项，D-01（安装方式切换后复制内容不更新）与 D-02（Rinova Skills 出现在 Hermes 技能 / IDE 与扩展筛选下）两项重要缺陷交回开发；本轮不提交。

### 过程

- 按 `需求文档.md` 第 5、6、7 节与 `设计规范.md` 先列用例，再核对 `2a8c243` 的实际差异与开发日志；上游结论未直接采用。
- 用例覆盖正常、边界与失败三类：新页可访问与内容真实、安装切换与复制、中英文切换、页内导航、命令盒换行、项目导航、指令岛、指标带、分组计数、横幅卡三档、四种筛选、最近更新、Hero 台账、7 个既有页、外链可达性、i18n 成对、构建产物与无脚本降级。
- 实际验收方式：Vite 开发服务器 + 浏览器 1160 / 760 / 390 走查，另在 `git rev-parse --short HEAD` 为 `2a8c243` 的工作区复跑 `pnpm typecheck` 与 `pnpm build`。
- 缺陷按同一编号登记在 `测试报告.md`，修复后回归并追加一轮。

### 改动文件

- 新增：`docs/milestones/03-content-curation/测试用例.md`、`docs/milestones/03-content-curation/测试报告.md`、本日志。

### 检查结果

- 用例：TC-01～TC-21 共 21 项，通过 19 项，不通过 2 项（TC-03、TC-12）。
- 缺陷：D-01 重要（0/2）、D-02 重要（0/2），证据见 `测试报告.md`。
- 构建复核：`pnpm typecheck`、`pnpm build` 通过；产物含 9 个 HTML 入口（首页 + 8 个项目页）；`git status` 无 `pnpm-lock.yaml` 差异。
- 外链：15 条中 14 条 200；npm 网页对脚本返回 403，registry 显示 `latest: 0.8.2`，判为可达。
- 未提交：结论为不通过，按协议记录证据后交回开发；根因定位见报告，未修改代码。

### 交接

- 交给开发：修复 D-01（`src/lib/shell.ts` 安装器用 `[data-copy]` 选到安装 Tab，应定位到 `.copy-btn`）与 D-02（`src/styles/home.less` 筛选态 `.tier-banner` 的 `display: flex` 覆盖 `[hidden]`），修完由测试回归 TC-03、TC-12 及关联用例。

## 2026-12-13 13:55 第二轮回归

- 分支：main
- 状态：已完成。D-01、D-02 修复后回归通过，全部用例通过。

### 过程

- 基线 `bc69ed5`，核对修复只动 `src/lib/shell.ts` 与 `src/styles/home.less`，未改数据与契约。
- D-01：切到「手动安装」后复制为两行手动命令且无 `$`；切回「AI 提示词」复制为 8 行提示词；单独点 Tab 不再触发剪贴板写入。
- D-02：「Hermes 技能」只剩 Windows Migration、WeChat Integration，「IDE 与扩展」只剩 ACP、Axure Utilities；Rinova 与全部均包含 Rinova Skills；筛选态横幅卡 `hidden` 时计算样式为 `display: none`。
- 关联回归：Playground 的 pnpm / npm / bun 三段 Tab 复制当前命令正确；指令岛检索与复制正常；中英文切换后指示块仍贴合。
- 本轮复核 `pnpm typecheck` 与 `pnpm build`，产物仍为 9 个 HTML 入口。

### 改动文件

- 追加：`docs/milestones/03-content-curation/测试报告.md` 第 2 轮；本日志。
- 新增（首轮产物，本轮一并提交）：`docs/milestones/03-content-curation/测试用例.md`。

### 检查结果

- 用例：TC-01～TC-21 全部通过；D-01、D-02 复验通过，复验计数 0/2。
- 构建：`pnpm typecheck`、`pnpm build` 通过；无 `pnpm-lock.yaml` 差异。
- 结论：通过。根层 7 → 8 个项目等描述按 6.4 留待归档同步。


## 2026-12-13 14:00 第三轮：归档时许可口径

- 分支：main
- 状态：已完成。归档时的许可文案与 Void 未声明标注验证通过，结论保持通过。

### 过程

- 核对首页指标副注、Hero 台账与核心能力在中英文下的三种许可表述。
- 核对 Void 概览与页脚在中文显示「未声明」、英文显示「Not declared」；抽查 Playground 页脚 `MIT` 仍正常。
- 本轮复核 `pnpm typecheck` 与 `pnpm build`，产物仍为 9 个 HTML 入口。

### 改动文件

- 追加：`docs/milestones/03-content-curation/测试报告.md` 第 3 轮；本日志。

### 检查结果

- 未发现新缺陷；结论维持「通过」。
- 归档后根层基线为最终依据，里程碑文档不再回改。
