# 里程碑 1：品牌站全面视觉升级（方案 D）

> 状态：**已归档**（2026-12-05 立项，2026-12-05 归档，日期按 Asia/Shanghai）
> 目标分支：`feature_milestone_1`。实现提交 `ce70422` 已在 `main` 与 `feature_milestone_1`。

## 归档结论（2026-12-05）

仓库所有者指示归档。方案 D 已落地，现行基线已回写根目录文档。本目录此后只作历史记录。

- 视觉与页面口径回写到 `docs/设计规范.md`、`docs/components/`、`docs/pages/`、`docs/frameworks/`。
- 产品信息架构回写到 `docs/PRD.md`。首页筛选、三幕入场、复制状态机和指令岛已写入现行需求。
- 架构与数据契约回写到 `docs/架构设计.md`、`docs/API与使用说明.md`。根目录 `README.md` 与 `CHANGELOG.md` 已同步。
- 开发任务记录 `pnpm typecheck` 与 `pnpm build` 已通过。本项目不设测试角色。
- `design-system/` 与根目录基线描述同一套最终行为：复制状态为 `idle / loading / success / error`，首页有四个筛选，项目卡按固定 slug 顺序排列，`phrases`、`marquee` 和 `tone` 保留在数据中但不参与渲染。

以下正文保留立项与交接时的记录。

## 原阶段说明（历史记录）

## 1. 最终定稿方向：方案 D（Obsidian Atelier × Spatial Lab）

仓库所有者已正式拍板采用 **方案 D** 作为本次品牌站全面升级的最终方案：

- **全站视觉基因**：方案 A 黑曜暖琥珀色系（`#09090B` / `#111114` / `#18181D` + `1px` 中性发丝线 + 暖琥珀 `#E8A855` + `<1%` 青钛微状态点）+ `Solaris Orbit`（日蚀星环仪）标志 + `Instrument Serif` × `Inter` × `JetBrains Mono`。
- **首页架构**：方案 A 黑曜工坊首页（重调色黑曜琥珀 WebGL 星云、雕塑感斜体宣言、Live Ledger、4 格发丝线指标带、Bento 旗舰项目矩阵、双栏变更日志、四格一体式核心能力矩阵）。
- **项目详情页架构**：方案 C v2.0 空间实验室（左对齐头部 + `pnpm | npm | bun` 终端安装器 + 右侧暖琥珀脉冲架构拓扑图 + 带 `Desktop | Tablet | Mobile` 视口切换的交互舞台 + 暖琥珀演化对比流）。
- **全站贯通交互**：黑曜琥珀悬浮 `⌘K` 意图指令岛（纯前端零后端检索 7 个项目与复制命令）。

## 2. 阶段顺序与分工

| 阶段 | 负责角色 | 产出文档 / 资产 | 状态 |
| --- | --- | --- | --- |
| 1. 方案探索与定稿 | 设计师 | 方案 A/B/C/D 视觉提案与 16 张 SVG 设计稿 | 已完成（方案 D 定稿） |
| 2. 开发级设计系统规范 | 设计师 | `design-system/00`–`05` 详细工程交接文档 | 已完成 |
| 3. 需求口径同步（按需） | 产品经理 | 如有文案或区块增删调整，更新里程碑 `PRD.md` | 未单独立项；现行口径在归档时写入根目录 `docs/PRD.md` |
| 4. 工程拆分与实现 | 开发工程师 | `feature_milestone_1`、`开发任务.md`、代码实现 | 已完成（`ce70422`） |
| 5. 归档与基线回写 | 仓库所有者指示，回写根目录基线 | 根目录设计、产品、架构、API 与 README | 已完成（2026-12-05） |

## 3. 设计资产

下面的设计系统与根目录基线是同一套最终口径。方案 A/B/C 只保留比选过程，不作为现行规则。

### 面向开发的详细设计系统文档（`design-system/`）
1. [00-设计系统总览与Tokens.md](./design-system/00-设计系统总览与Tokens.md) — CSS Tokens 全表、WCAG 对比度审计、字体加载与字阶矩阵、空间圆角、`Solaris Orbit` 精确 SVG 代码。
2. [01-框架与动效规范.md](./design-system/01-框架与动效规范.md) — 断点栅格、吸顶导航与分段语言框架、WebGL 星云着色器重调色 RGB 参数与降级策略。
3. [02-核心组件工程规范.md](./design-system/02-核心组件工程规范.md) — 10 个核心组件（含 `InstallBlock`、`ArchitectureTopology`、`InteractiveStagePlate`、`CommandDock` 等）精确像素尺寸、状态机与 ARIA 无障碍要求。
4. [03-页面布局与开发映射规范.md](./design-system/03-页面布局与开发映射规范.md) — 首页与项目详情页逐区块蓝图、与现有 `src/data/` 向后兼容扩展字段、10 条实现核对项。
5. [04-动效与转场工程规范.md](./design-system/04-动效与转场工程规范.md) — 电影级首屏入场编排、MPA 跨页空间转场（`@view-transition` + JS 兜底）、1px 光学金属光边、磁吸按钮、拓扑脉冲、视口形变与无障碍降级全表。
6. [05-Logo与加载态动效规范.md](./design-system/05-Logo与加载态动效规范.md) — `Solaris Orbit` 三幕式 Hero 星云融合入场（入场 → 过渡移交 → Hero 落位）、引力弹弓主加载态、双轴 3D 陀螺仪 AI 思考态与按钮内联状态机。

### 方案 D 视觉设计稿与交互原型（`assets-d/`）
- [assets-d/motion-demo.html](./assets-d/motion-demo.html)（**全站动效与转场基准原型**，直接在浏览器打开参照体感）
- [assets-d/banner-ignition-demo.html](./assets-d/banner-ignition-demo.html)（**Solaris Orbit 三幕式 Hero 星云融合入场与修复后加载态原型**）
- [assets-d/logo-motion-demo.html](./assets-d/logo-motion-demo.html)（**Solaris Orbit 加载态组件独立原型**）
- [设计方案-D-黑曜交互工坊.md](./设计方案-D-黑曜交互工坊.md)（方案摘要）
- [assets-d/01-brand-system.svg](./assets-d/01-brand-system.svg)（品牌与组件总览 1440×980）
- [assets-d/02-home-desktop.svg](./assets-d/02-home-desktop.svg)（首页桌面端 1440×2400）
- [assets-d/03-project-detail-desktop.svg](./assets-d/03-project-detail-desktop.svg)（项目详情页 1440×1780）
- [assets-d/04-home-mobile.svg](./assets-d/04-home-mobile.svg)（首页移动端 390×1540）

### 历史比选存档（仅供参考，不作开发依据）
- 方案 A：[设计方案.md](./设计方案.md)（`assets/`）
- 方案 B：[设计方案-B-瑞士白昼印务.md](./设计方案-B-瑞士白昼印务.md)（`assets-b/`）
- 方案 C v2.0：[设计方案-C-以太神经空间.md](./设计方案-C-以太神经空间.md)（`assets-c/`）

## 4. 归档条件

- [x] 仓库所有者确认方案 D 定稿。
- [x] 设计师产出开发级设计系统文档与完整 SVG 设计稿。
- [x] 开发工程师完成实现。`开发任务.md` 记录 `pnpm typecheck` 与 `pnpm build` 已通过，提交 `ce70422` 已在 `main`。
- [x] 仓库所有者于 2026-12-05 指示归档。本项目不设测试角色。
- [x] 现行基线已回写根目录 `docs/设计规范.md`、`docs/components/`、`docs/pages/`、`docs/frameworks/`，并同步产品、架构与 API。
