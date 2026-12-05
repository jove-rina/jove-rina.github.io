# 设计系统总览与 Design Tokens（方案 D 定稿 · 开发交接版）

> 状态：归档参考（2026-12-05）。现行契约见根目录 `docs/设计规范.md` 与 `docs/design/`。
> 归属角色：设计师
> 所属里程碑：`1-brand-redesign`（Obsidian Atelier × Spatial Lab）
> 视觉参考：[品牌与组件总览](../../../design/brand/01-brand-system.svg)、[首页桌面端](../../../design/pages/02-home-desktop.svg)、[项目页桌面端](../../../design/pages/03-project-detail-desktop.svg)、[首页移动端](../../../design/pages/04-home-mobile.svg)

---

## 1. 体系定位与文件映射

本文是里程碑 1 的交接记录，只作参考。现行视觉契约见根目录 `docs/设计规范.md`、`docs/components/`、`docs/pages/`、`docs/frameworks/` 与 `docs/design/`。

| 文档 | 内容范围 | 对应代码落点（参考） |
| --- | --- | --- |
| `00-设计系统总览与Tokens.md`（本文） | 色彩、对比度、字体、字阶、空间、圆角、边框、阴影、品牌标 SVG | `src/styles/tokens.less`、`index.html` |
| `01-框架与动效规范.md` | 站点壳层、断点栅格、语言框架、WebGL 星云调色、Motion 动效与降级 | `src/styles/layout.less`、`src/styles/fx.less`、星云与动效脚本 |
| `02-核心组件工程规范.md` | 10 个核心组件尺寸、状态机、键盘无障碍与数据字段映射 | 组件渲染模板与样式模块 |
| `03-页面布局与开发映射规范.md` | 首页与项目详情页逐区块蓝图、数据兼容性、实现核对清单 | `src/styles/home.less`、`src/styles/project.less`、`src/data/*` |
| `04-动效与转场工程规范.md` | 首屏电影级入场、MPA 空间转场、1px 光学光边、微交互与降级 | 全局转场、光边追踪与组件状态脚本 |
| `05-Logo与加载态动效规范.md` | `Solaris Orbit` 曲率冲击启动、引力弹弓加载、3D 陀螺仪、内联按钮 | Logo 分层 SVG 与加载状态机 |

---

## 2. 色彩系统（Color Tokens）

全站采用 **96% 黑曜石中性灰阶 + 3% 暖琥珀品牌光 + <1% 极光青钛微状态点** 的严格配比。

### 2.1 CSS Custom Properties 定义清单（`src/styles/tokens.less`）

```css
:root {
  /* ── Surface & Canvas ── */
  --bg-canvas: #09090b;                 /* 页面主画布（深黑曜石） */
  --bg-elevated: #111114;               /* 一级卡片、面板、拓扑容器、指令岛 */
  --bg-subtle: #18181d;                 /* 二级表面、Hover 提亮、滑块激活底 */
  --bg-well: #0a0a0d;                   /* 终端命令槽、代码预览、线框预览深底 */
  --bg-overlay: rgba(9, 9, 11, 0.84);   /* 吸顶导航栏毛玻璃底色 */
  --bg-amber-tint: #15120e;             /* 暖琥珀微光卡片底（演化方案 / Next 导航） */
  --bg-amber-badge: #241c11;            /* 暖琥珀胶囊/Tab 选中底 */
  --bg-teal-badge: #132422;             /* 复制成功 / 实时标签极淡底 */

  /* ── Borders (1px Hairline System) ── */
  --border-hairline: rgba(255, 255, 255, 0.08);   /* 全局默认 1px 结构发丝线 */
  --border-strong: rgba(255, 255, 255, 0.16);     /* Hover / 次按钮 / 聚焦前边界 */
  --border-amber: rgba(232, 168, 85, 0.42);       /* 当前唯一焦点：选中 Tab / 节点 / ⌘K */
  --border-amber-muted: #3d2e1a;                  /* 琥珀标签/指令岛常驻细边 */
  --border-teal: #1e4a44;                         /* 仅用于 Copied ✓ 成功边框 */

  /* ── Typography Colors ── */
  --text-primary: #f4f4f6;              /* 主标题、核心正文（18.2:1 AAA） */
  --text-secondary: #a1a1aa;            /* 副标题、卡片正文、非激活导航（7.7:1 AAA） */
  --text-muted: #71717a;                /* 编号、日期、注释（4.6:1 AA，禁止叠加 opacity） */
  --text-inverse: #09090b;              /* 暖琥珀实心按钮上的深色文字（9.8:1 AAA） */

  /* ── Brand & Signal Accents ── */
  --brand-amber: #e8a855;               /* 唯一主品牌色：高光、脉冲、斜体点睛 */
  --brand-amber-bright: #f3c47d;        /* 主按钮金属渐变亮端 / Hover 提亮 */
  --brand-amber-deep: #d9943b;          /* 主按钮金属渐变暗端 */
  --brand-amber-soft: rgba(232, 168, 85, 0.12);   /* 琥珀悬停极淡铺底 */
  --signal-teal: #5eead4;               /* 仅限 4px 在线脉冲点与 Copied ✓ 反馈 */

  /* ── Gradients (Restricted Use) ── */
  --gradient-cta: linear-gradient(135deg, #f3c47d 0%, #d9943b 100%);
  --gradient-rim-amber: linear-gradient(90deg, transparent 0%, rgba(232, 168, 85, 0.58) 50%, transparent 100%);
  --gradient-rim-white: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.22) 50%, transparent 100%);
}
```

### 2.2 色彩使用红线（代码审查必查）

| 规则 | 允许 | 禁止 |
| --- | --- | --- |
| **标题文字** | `#F4F4F6` 纯白 + 关键斜体词 `#E8A855` | 禁止 `background-clip: text` 彩色渐变大标题 |
| **卡片边框** | 统一 `1px solid var(--border-hairline)`，Hover 提亮至 `--border-strong` 或 `--border-amber` | 禁止按分类给不同卡片套蓝/绿/紫/粉彩色边框 |
| **投影与光晕** | 顶部 `1px` 极细高光线（`--gradient-rim-amber`）+ 极轻中性深阴影 `0 24px 64px rgba(0,0,0,0.45)` | 禁止彩色弥散霓虹阴影（如 `rgba(167,139,250,0.2)`） |
| **可读性底线** | 所有可见文本满足 WCAG AA（`≥ 4.5:1`） | 禁止对 `--text-muted`（`#71717A`）再次叠加 `opacity < 1` |
| **青钛色范围** | 仅 4px 在线呼吸点、`Copied ✓` 反馈 | 禁止将 `--signal-teal` 用于大标题、卡片边框或主按钮 |

---

## 3. 字体与排版系统（Typography）

### 3.1 字体栈与加载策略

```css
:root {
  --font-display: 'Instrument Serif', Georgia, 'Times New Roman', serif;
  --font-sans: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}
```

- **性能约束**：
  - 英文展示斜体词加载 `Instrument Serif:ital@1`（仅斜体子集，体积约 15–20KB），**不加载**大体积中文字体 `Noto Serif SC`；中文环境下展示标题继续使用 `Noto Sans SC`（字重 `600`）搭配 `--brand-amber` 色彩区分，保证首屏加载速度。
  - 现有 `index.html` 的 Google Fonts 链接更新为加载 `Inter:wght@400;500;600;700`、`Noto+Sans+SC:wght@400;500;600;700`、`JetBrains+Mono:wght@400;500;600` 与 `Instrument+Serif:ital@1`（移除未使用的 `300/800/900` 字重以节省带宽）。
  - 所有数字指标、版本号、日期统一开启 `font-variant-numeric: tabular-nums`。

### 3.2 完整字阶矩阵（Type Scale）

| Token / 角色 | 桌面端 (`≥1024px`) | 平板 (`768–1023px`) | 移动端 (`<768px`) | 字重 | 行高 | 字距 | 字体栈 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `--text-hero` | `clamp(52px, 5.4vw, 76px)` | `52px` | `40px` | `600` | `1.04` | `-0.035em` | `--font-sans` |
| `--text-hero-italic` | `clamp(58px, 6.0vw, 84px)` | `58px` | `46px` | `400 italic` | `1.0` | `-0.015em` | `--font-display` |
| `--text-page-h1` | `clamp(38px, 4.0vw, 54px)` | `40px` | `32px` | `600` | `1.08` | `-0.03em` | `--font-sans` |
| `--text-section-h2` | `clamp(28px, 2.8vw, 38px)` | `30px` | `26px` | `600` | `1.15` | `-0.025em` | `--font-sans` |
| `--text-card-lg` | `22px` | `20px` | `18px` | `600` | `1.28` | `-0.015em` | `--font-sans` |
| `--text-card-md` | `18px` | `17px` | `17px` | `600` | `1.32` | `-0.01em` | `--font-sans` |
| `--text-lead` | `18px` | `16px` | `14.5px` | `400` | `1.62` | `0` | `--font-sans` |
| `--text-body` | `14px` | `14px` | `13.5px` | `400` | `1.7` | `0` | `--font-sans` |
| `--text-mono-code` | `13px` | `12.5px` | `12px` | `400` | `1.65` | `0` | `--font-mono` |
| `--text-kicker` | `11px` | `11px` | `10px` | `500` | `1.4` | `0.16em` | `--font-mono`（全大写） |
| `--text-stat` | `30px` | `26px` | `22px` | `500` | `1.0` | `-0.02em` | `--font-mono` |

---

## 4. 空间、圆角、阴影与层级 Tokens

### 4.1 间距基准（4px / 8px 步进）

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
  --space-28: 112px;

  /* ── Radii ── */
  --radius-lg: 14px;      /* 一级卡片、终端、拓扑容器、舞台外框 */
  --radius-md: 10px;      /* 内部模块、预览窗、节点卡片 */
  --radius-sm: 6px;       /* 技术标签、版本号胶囊、快捷键角标 */
  --radius-pill: 999px;   /* 主次 CTA、分段语言开关、⌘K 指令岛 */

  /* ── Elevation & Z-Index ── */
  --shadow-panel: 0 24px 64px rgba(0, 0, 0, 0.48);
  --shadow-dock: 0 18px 48px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(232, 168, 85, 0.14);
  --z-bg: 0;
  --z-content: 1;
  --z-nav: 100;
  --z-dock: 150;
  --z-modal: 200;
}
```

---

## 5. 品牌徽标：Solaris Orbit（日蚀星环仪）精确矢量规格

用于替换 `index.html` 现有紫青渐变方块 Favicon，以及 `TopNav`、`Footer` 和加载态品牌印记（完整分轴动效规范见 `05-Logo与加载态动效规范.md`）：

- **标准视图框**：`viewBox="0 0 32 32"`
- **安全区**：四周留白 `3.5px`（外环圆心 `(16, 16)`，半径 `12.5`，边宽 `1.8`）。
- **标准 SVG 代码**（可直接内联至 `TopNav` 与编码为 Favicon Data URI）：

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="24" height="24" fill="none">
  <circle cx="16" cy="16" r="12.5" stroke="#F4F4F6" stroke-width="1.8"/>
  <path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#F4F4F6" stroke-width="1.75" stroke-linecap="round"/>
  <circle cx="9.6" cy="11.2" r="1.7" fill="#E8A855"/>
  <circle cx="16" cy="16" r="3.4" fill="#E8A855"/>
</svg>
```

- **Favicon 变体**：在 `32×32` 画布底层增加 `<rect width="32" height="32" rx="7" fill="#09090B"/>`，确保在亮色浏览器标签页中同样清晰锐利。
