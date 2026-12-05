# 里程碑 2：页面转场、详情页与 LOGO 动画

> 状态：**已归档**（2026-12-05 立项，2026-12-06 归档，日期按 Asia/Shanghai）
> 目标分支：`feature_milestone_2`，自 `main` 的 `df5947f` 切出。实现提交 `5c9f5e2` 已在 `main` 与 `feature_milestone_2`。

## 归档结论（2026-12-06）

仓库所有者指示归档。本目录只作参考，不是现行契约。要执行的规则以根目录基线为准。

- 产品规则回写到 `docs/PRD.md`：页面转场、项目页概览、从详情页返回首页不播放三幕入场、顶栏悬停，以及减少动态时的表现。
- 交互原型放在 `docs/demos/page-transition/`、`docs/demos/detail-overview/`、`docs/demos/detail-stage/`。顶栏悬停仍在 `docs/demos/logo-motion/`。
- 项目页画面规则在 `docs/design/pages/project.md`。透明图标说明在 `docs/design/brand/`。检视台组件说明在 `docs/components/StageInspector.md`。
- 架构与数据契约在实现时已写入 `docs/架构设计.md`、`docs/API与使用说明.md` 和根目录 `CHANGELOG.md`。
- 开发任务记录 `pnpm typecheck` 与 `pnpm build` 已通过。本项目不设测试角色。
- 本目录的设计规范和 `assets/` 只保留当时的探索与交接。

以下正文保留立项与交接时的记录。

## 原阶段说明（历史记录）

## 1. 目标

在里程碑 1 已落地的品牌站上，优化三处体验：

1. 页面转场
2. 详情页
3. LOGO 动画细节

仓库所有者已确认三条都完成。当时的口径见本目录 `PRD.md`。

## 2. 阶段顺序与分工

| 阶段 | 负责角色 | 产出 | 状态 |
| --- | --- | --- | --- |
| 1. 产品定义 | 产品经理 | 本目录 `PRD.md` | 已完成。M2-1、M2-2、M2-3 的规则都已写入 |
| 2. 设计、交互与 Demo | 设计师 | `M2-1` 页面转场、`M2-2` 详情页方案 B、`M2-3` 顶栏悬停 | 已完成 |
| 3. 实现 | 开发工程师 | 本目录 `开发任务.md`、代码，以及同次更新架构、API 与 `CHANGELOG.md` | 已完成。M2-1、M2-2、M2-3 都已落地 |
| 4. 归档 | 仓库所有者指示后，把最终结果回写根目录基线 | 根目录产品、设计、架构与 API | 已完成（2026-12-06） |

### 当时的设计资产（归档参考）

- **M2-1 页面转场**：[assets/page-transition-demo.html](./assets/page-transition-demo.html) · [设计规范-页面转场.md](./设计规范-页面转场.md)
- **M2-2 详情页优化（方案 B）**：[assets/detail-overview-v2-demo.html](./assets/detail-overview-v2-demo.html) · [设计规范-详情页.md](./设计规范-详情页.md)。Void 的正文检视台见 [assets/detail-flow-demo.html](./assets/detail-flow-demo.html) · [设计规范-详情页双模态检视台.md](./设计规范-详情页双模态检视台.md)
- **M2-3 顶栏悬停**：悬停与键盘聚焦播放引力弹弓变速轨道。现行规则在 `docs/design/brand/README.md` 与 `docs/demos/logo-motion/README.md`
- **M2-3 Web 透明 PNG 图标**：[assets/favicon/](./assets/favicon/) · [设计规范-Web图标PNG.md](./设计规范-Web图标PNG.md)

## 3. 归档条件

- [x] 产品规则已写入本目录 `PRD.md`，待确认项已关闭或明确搁置。
- [x] 设计师完成对应设计、交互与 Demo，并写入设计文档。
- [x] 开发工程师完成实现。`开发任务.md` 记录 `pnpm typecheck` 与 `pnpm build` 已通过。
- [x] 仓库所有者于 2026-12-06 指示归档。
- [x] 最终结果已回写根目录基线。本目录此后只作参考。
