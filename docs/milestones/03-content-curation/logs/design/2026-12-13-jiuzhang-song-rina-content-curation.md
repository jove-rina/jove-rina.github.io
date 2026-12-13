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
