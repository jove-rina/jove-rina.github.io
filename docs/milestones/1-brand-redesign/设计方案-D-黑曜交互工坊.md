# Jove Rina 品牌站融合定稿候选方案 D — Obsidian Atelier × Spatial Lab（黑曜交互工坊）

> 文档状态：归档参考（2026-12-05）。方案 D 的布局方向后来落地，但品牌标改为 Solaris Orbit，首页主文案改为「微光入夜 / 字句生星。」。本文里的 JR Prism 与 “Tools crafted / to disappear.” 不是现行规则。
> 归属角色：设计师
> 所属里程碑：`1-brand-redesign`
> 融合策略：**首页架构取方案 A（Obsidian Atelier）+ 项目详情页交互架构取方案 C v2.0（Spatial Lab）+ 全站色彩、字体、圆角与品牌标志 100% 统一方案 A 黑曜暖琥珀体系**。

---

## 1. 融合设计逻辑：静谧的门面，鲜活的实验室

方案 D 将前几轮探索中最优的两部分深度融合成一套**零割裂感、高度统一的品牌设计系统**：

| 模块 | 来源 | 融合后的统一体验 |
| --- | --- | --- |
| **全站色彩、字体与品牌标** | **方案 A** | 深黑曜石阶梯（`#09090B` / `#111114` / `#18181D`）+ 唯一主品牌色 **暖琥珀金 `#E8A855`** + 微状态色 **极光青钛 `#5EEAD4`** + `JR Prism` 折光菱镜徽标 + `Instrument Serif` × `Inter` × `JetBrains Mono`。 |
| **首页信息架构与首屏** | **方案 A** | 左对齐 12 列瑞士发丝线网格、重调色黑曜琥珀 WebGL 星云、雕塑感斜体宣言、右侧 `Atelier Live Ledger` 实时台账、4 格发丝线指标带、Bento 旗舰项目矩阵（带微缩线框预览）、双栏工程变更日志、四格一体式核心能力矩阵。 |
| **项目详情页与高交互模块** | **方案 C v2.0** | 升级为**黑曜琥珀版空间实验室**：首屏左侧并排支持 `pnpm | npm | bun` 切换动效的终端安装器，右侧内置**可悬停的实时架构数据流拓扑图**；主展示区升级为带 `Desktop | Tablet | Mobile` 视口切换滑块的交互式舞台；演化对比区采用琥珀光脉冲连线。 |
| **跨页贯通交互** | **方案 C 融入方案 A** | 全站顶栏与底部统一配备极克制的**黑曜琥珀 `⌘K` 指令岛**，支持纯前端瞬时检索 7 个开源项目与复制安装命令，让首页与项目页共享同一套操作感。 |

---

## 2. 统一设计系统（100% 方案 A 色系 × 融合组件库）

![方案 D 融合设计系统与组件规范](../../design/brand/01-brand-system.svg)

### 2.1 全站唯一色彩 Tokens（WCAG AA/AAA 审计）

| Token | 色值 | 用途 | 对比度（相对 `#09090B`） |
| --- | --- | --- | --- |
| `--bg-canvas` | `#09090B` | 全站主画布（深黑曜石） | — |
| `--bg-elevated` | `#111114` | 一级卡片、Live Ledger、拓扑容器、指令岛统一底色 | — |
| `--bg-subtle` | `#18181D` | 二级表面、Hover 态底色、切换器滑块 | — |
| `--bg-well` | `#0A0A0D` | 终端命令槽、代码预览深凹底色 | — |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | **全站统一 1px 中性发丝线**（首页与详情页一致） | — |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | 悬浮态边界线 | — |
| `--border-amber` | `rgba(232, 168, 85, 0.42)` | 仅用于当前唯一激活节点 / Tab / ⌘K 聚焦态 | — |
| `--text-primary` | `#F4F4F6` | 主标题、核心正文 | **18.2 : 1 (AAA)** |
| `--text-secondary` | `#A1A1AA` | 描述文案、副标题、非激活项 | **7.7 : 1 (AAA)** |
| `--text-muted` | `#71717A` | 索引编号、日期、注释（禁止二次降 opacity） | **4.6 : 1 (AA)** |
| `--brand-amber` | `#E8A855` | **唯一主品牌色**：斜体点睛、主按钮、激活脉冲、拓扑高亮 | **9.8 : 1 (AAA)** |
| `--brand-amber-bright` | `#F3C47D` | 主按钮金属渐变亮端 / Hover 提亮 | **12.5 : 1 (AAA)** |
| `--signal-teal` | `#5EEAD4` | 仅限 4px 实时在线脉冲点与复制成功态（全站占比 `< 1%`） | **14.1 : 1 (AAA)** |

### 2.2 统一视觉纪律
- **首页与项目页零色差**：彻底移除了方案 C 原有的光学蓝、紫、绿装饰色；项目详情页的拓扑连线、激活节点、包管理器选中态、演化流光点与 `⌘K` 指示点全部统一为 **暖琥珀 `#E8A855`**。
- **统一的圆角体系**：一级容器统一 `14px`，次级模块 `10px`，标签 `6px`，胶囊按钮与指令岛 `999px`。
- **统一的动效语言**：全站基于 `motion`（`stiffness: 260, damping: 24`）实现克制而顺滑的交互反馈，严格支持 `prefers-reduced-motion: reduce` 静态降级。

---

## 3. 页面视觉稿（4 张全新融合 SVG）

### 3.1 首页桌面端（1440px）— 方案 A 骨架 + ⌘K 指令入口

![方案 D 首页桌面端设计稿](../../design/pages/02-home-desktop.svg)

- **TopNav**：`JR Prism` 徽标 + `Jove Rina` + 4 项锚点导航 + 右侧 `⌘K` 快捷检索胶囊与 `中 | EN` 分段开关。
- **Hero**：重调色黑曜琥珀 WebGL 星云 + 左侧雕塑感大标题（`Tools crafted` / *`to disappear.`*）+ 暖琥珀主按钮 + 右侧 `Atelier Live Ledger` 实时台账 + 底部 4 格发丝线指标带。
- **01 / PROJECTS**：不对称 Bento 旗舰矩阵（`Rinova Playground` 7 列 + `Rina Hermes ACP` 5 列，第二行 `Void` + `Rinova Devtools`，第三行 3 列精密标准卡）。
- **02 / UPDATES & 03 / FOCUS**：双栏工程变更日志 + 四格一体式发丝线能力矩阵 + 底部轻量悬浮 `⌘K` 指令岛。

### 3.2 项目详情页桌面端（1440px）— 方案 C 空间实验室 × 黑曜琥珀色系

![方案 D 项目详情页桌面端设计稿](../../design/pages/03-project-detail-desktop.svg)

- **Spatial Atelier Hero**：
  - 左侧：面包屑眉标 + 标题 + 摘要 + **支持 `pnpm | npm | bun` 切换动效的拟真终端安装器**（激活态为暖琥珀微边，复制成功反馈为青钛 `Copied ✓`）。
  - 右侧：**实时架构数据流拓扑图**（如 `*.demo.vue → Live Stage / API Contract + Manifest / Shiki Source`，默认中性发丝线，悬停或选中链路亮起暖琥珀脉冲光点）。
- **01 / INTERACTIVE STAGE PREVIEW**：带 `Desktop | Tablet | Mobile` 视口切换滑块的黑曜玻璃演示舞台，右侧附实时事件流日志。
- **02 / CORE CAPABILITIES & 03 / EVOLUTION FLOW**：3 列统一中性发丝线能力卡 + 中央带暖琥珀脉冲连线的 `Legacy Workflow → Atelier Workflow` 演化对比 + 底部上/下一个项目导航与悬浮 `⌘K` 指令岛。

### 3.3 首页移动端（390px）

![方案 D 首页移动端设计稿](../../design/pages/04-home-mobile.svg)

- 390px 视口下完整保留方案 A 的清晰阅读节律（顶栏 + 雕塑感标题 + 全宽暖琥珀 CTA + 紧凑 Live Ledger + 2×2 指标格 + 单列旗舰卡），并在底部增加拇指一键可达的黑曜琥珀 `⌘K` 指令胶囊。

---

## 4. 开发落地交接清单（定稿后可直接启动）

若仓库所有者确认采用 **方案 D** 作为最终定稿，开发工程师自 `main` 切出 `feature_milestone_1` 后可按以下顺序拆分 `开发任务.md`：

1. **Design Tokens & 品牌标**：更新 `src/styles/tokens.less`（黑曜暖琥珀色阶、字阶、圆角），替换 `index.html` Favicon 为 `JR Prism` SVG，引入 `Instrument Serif`（仅用于英文展示斜体词）。
2. **全局壳层与 `⌘K` 指令岛**：升级 `TopNav`（含 `中 | EN` 分段开关与 `⌘K` 触发器），新增纯前端零依赖 `CommandDock` 模块（索引 `src/data/home.ts` 与全部 7 个项目数据）。
3. **首屏 WebGL 星云重调色**：将现有星云着色器从紫青粉重调为深空黑曜石 + 暖琥珀微光星尘 + 暗银山脊，移除 `fx.less` 中冗余极光球、旋转光带、打字机与跑马灯。
4. **首页 Bento 重构**：按 `02-home-desktop.svg` 与 `04-home-mobile.svg` 重构首页 Hero、4 格指标带、Bento 旗舰矩阵（含内联 SVG 微缩线框图）、双栏 Updates 与四格 Focus 矩阵。
5. **项目详情页交互实验室升级**：按 `03-project-detail-desktop.svg` 升级项目页头部（`pnpm/npm/bun` 终端切换 + 架构数据流拓扑图）、交互视口预览台与演化对比流。
