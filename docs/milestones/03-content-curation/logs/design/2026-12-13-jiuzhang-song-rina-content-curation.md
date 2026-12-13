# 内容梳理与 Rinova Skills 上线

- 角色：设计
- 人员：Rina
- 里程碑：03-content-curation

## 2026-12-13 13:42 Rinova Skills 页面与首页入口视觉稿

- 分支：main
- 状态：进行中｜已完成项目页、首页入口、筛选视图的 HTML 视觉稿与本期设计规范｜待开发按规范落地｜下一负责人：开发

### 过程

1. 阅读本期需求、`product/rinova-skills.md`、`docs/设计规范.md`，以及项目页、首页、安装块、项目卡、指标带、更新台账和指令岛的现行规则。
2. 项目页沿用统一骨架：左对齐标题、底座条、事实栏、页内锚点；安装区块改为「AI 提示词 / 手动安装」两种真实方式，不使用不存在的包管理器。
3. 首页按 8 张卡重新排布：Devtools 7 + Playground 5，ACP 5 + Void 7，Rinova Skills 12 列横幅，Windows / WeChat / Axure 各 4 列；筛选视图保持两列，横幅卡回到普通卡。
4. 产出 `design/rinova-skills-page-demo.html`，包含项目页、首页入口、筛选 Rinova 三个视图和 Desktop / Tablet / Mobile 三种宽度。
5. 用浏览器预览走查三种宽度，验证安装方式切换与复制状态；记录现行 `home.md` 和首页 SVG 的顺序、版本落后于实现，留到归档时同步。

### 改动文件

- `docs/milestones/03-content-curation/design/rinova-skills-page-demo.html`（新建）
- `docs/milestones/03-content-curation/设计规范.md`（新建）
- `docs/milestones/03-content-curation/logs/design/2026-12-13-jiuzhang-song-rina-content-curation.md`（本日志）

### 检查结果

- 设计稿为自包含 HTML；已用浏览器预览检查项目页、首页入口、筛选视图，以及 `1160px`、`760px`、`390px` 三种宽度。
- 安装方式 Tab 与复制按钮状态可用；视觉稿不依赖构建。
- 未运行 `pnpm typecheck` 或 `pnpm build`，未执行任何测试：本步为设计文档与静态视觉稿，不含代码。
- 工作区原有 `AGENTS.md` 与 `docs/agents/` 的未提交修改不属于本步，未暂存、未提交。

## 2026-12-13 14:00 归档：设计基线同步

- 分支：main
- 状态：已完成。首页卡片顺序、横幅卡、安装提示词与 8 个项目回写根层设计资料。

### 回写

- `docs/design/pages/home.md`：改为 8 张卡（Devtools 7 + Playground 5、ACP 5 + Void 7、Skills 整行 12、其余各 4）；写明横幅卡结构与筛选视图降级；桌面与手机改用 2026-12 静帧，旧 SVG 标为早期静帧。
- 新增 `docs/design/pages/05-home-desktop-2026-12.webp`、`06-home-mobile-2026-12.webp`，为中文界面、关闭底栏胶囊后的现行静帧；`docs/design/pages/README.md` 同步索引。
- `docs/design/pages/project.md`：八个项目共用；安装方式支持命令行与 AI 提示词；正文加入五种组合区块；未声明许可显示「未声明」。
- `docs/design/components/ProjectBentoCard.md`：新增 `banner` 档与筛选视图规则；`InstallBlock.md`：两种 `kind`、当前面板复制与 Tab 不触发复制；`CommandDock.md`、`demos/detail-overview/README.md` 改为 8 个项目。
- `docs/设计规范.md`：现行基线日期更新到 2026-12-13；Token 与用色规则未变。

### 检查结果

- 静帧由无头 Chrome 在 1440 / 390 宽度、中文界面下截取，隐藏底部固定胶囊，压缩为 WebP（桌面 102KB、手机 85KB）。
- 未运行构建或测试：设计资料同步不改变运行时代码。
