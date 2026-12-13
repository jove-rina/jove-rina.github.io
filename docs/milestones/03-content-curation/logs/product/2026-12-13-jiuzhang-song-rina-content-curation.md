# 内容梳理与 Rinova Skills 上线

- 角色：产品
- 人员：Rina
- 里程碑：03-content-curation

## 2026-12-13 13:36 立项并完成本期需求与内容盘点初稿

- 分支：main
- 状态：进行中｜已完成里程碑立项、需求文档、Rinova Skills 页面内容草案、首页与 7 个项目页内容盘点初稿｜Q1–Q3 待所有者确认，设计可先按现有口径出稿｜下一负责人：设计

### 过程

1. 阅读 `AGENTS.md`、`docs/README.md`、`docs/milestones/README.md`、`docs/需求文档.md`，以及角色、工作流程、里程碑、日志与文档结构细则。
2. 与仓库所有者确认三项取舍：本期做全站内容梳理并新增 Rinova Skills；新项目归入首页「Rinova 工具链」；项目页以「技能集合」为主，collab 作为首个技能。
3. 核对站内数据与外部来源（GitHub 仓库元信息、Release / 标签、npm registry、SKILL.md 与 LICENSE）：
   - Rinova Playground 站点写 `npm 0.1.5` 和「未发布」，npm 实际已到 `0.8.2`，确认过期。
   - 根层需求文档的首页项目卡顺序与实际排序表不一致。
   - Void 版本 `0.4.0` 有 `package.json` 与 CHANGELOG 依据，但仓库没有 LICENSE；首页「全部开源」表述需要复核。
   - Devtools、ACP、两个 Hermes 技能与 Axure 的版本和许可已核对一致。
4. 建立里程碑 `03-content-curation`，登记到里程碑索引和文档中心；写本期需求、Rinova Skills 页面内容草案与内容盘点。
5. 根层 `docs/需求文档.md`、代码和构建产物均未改；基线在归档时统一改写。

### 改动文件

- `docs/milestones/03-content-curation/README.md`（新建）
- `docs/milestones/03-content-curation/需求文档.md`（新建）
- `docs/milestones/03-content-curation/product/rinova-skills.md`（新建）
- `docs/milestones/03-content-curation/product/内容盘点.md`（新建）
- `docs/milestones/README.md`（登记当前里程碑）
- `docs/README.md`（同步当前里程碑）
- `docs/milestones/03-content-curation/logs/product/2026-12-13-jiuzhang-song-rina-content-curation.md`（本日志）

### 检查结果

- 纯文档变更：已核对新建文件、相对链接、里程碑索引和代码块配对，无失效的站内链接。
- 未运行 `pnpm typecheck` 或 `pnpm build`，未执行任何测试：本步为产品文档，不含代码。
- 工作区原有 `AGENTS.md` 与 `docs/agents/` 的未提交修改不属于本步，未暂存、未提交。

## 2026-12-13 14:00 归档：许可口径与根层需求回写

- 分支：main
- 状态：已完成。所有者确认 Q1 / Q2 的最终口径，根层 `需求文档.md` 已按最终形态回写。

### 决定

- Q1 Void 许可：站点标注「未声明 / Not declared」，不在本次仓库补 LICENSE；后续如需补许可证，另开工作。
- Q2 首页许可口径：按实际列出三种协议。指标副注 `MIT · CC0 · GPL-3.0`，Hero 台账「全部开源 · 多种开放许可 · 持续交付」，核心能力写明 MIT / CC0 / GPL。

### 回写

- `docs/需求文档.md`：8 个项目页；slug 增加 `rinova-skills`；首页卡片顺序改为 Devtools、Playground、ACP、Void、Skills、Windows、WeChat、Axure，并写明 12 列跨度；指标带写明 08 / 04 / 02 / MIT 与三种许可；安装方式支持命令行与 AI 提示词；正文区块加入协议、技能、预设、命令、环境；FR-1、FR-10 与指令岛非目标同步为 8 个项目。
- `docs/README.md`：站点形态改为 8 个项目页，当前里程碑改为「无」。

### 检查结果

- 纯文档变更：已核对数字、slug、排序与实际 `RANK` 一致。
- 未运行构建或测试：本角色只回写需求文档；站点文案改动由开发实现、测试在第 3 轮验证。
