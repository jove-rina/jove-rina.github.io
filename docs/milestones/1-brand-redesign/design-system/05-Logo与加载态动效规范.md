# Logo 与加载态动效工程规范（Solaris Orbit 定稿 · 开发交接版）

> 状态：归档参考（2026-12-05）。现行加载态见 `docs/demos/logo-motion/` 与 `docs/demos/hero-intro/`。
> 归属角色：设计师
> 所属里程碑：`1-brand-redesign`（Obsidian Atelier × Spatial Lab）
> 交互基准原型：[banner-ignition-demo.html](../../../demos/hero-intro/banner-ignition-demo.html)、[logo-motion-demo.html](../../../demos/logo-motion/logo-motion-demo.html)

---

## 1. 品牌徽标几何结构（`Solaris Orbit` / 日蚀星环仪）

**Solaris Orbit** 采用四元素、三层独立动效容器设计，使同一套矢量图形可在 **静止品牌标 / 三幕式 Hero 融合入场 / 加载态 / AI 思考态 / 按钮内联状态机** 间无缝切换。

- **标准视图框**：`viewBox="0 0 32 32"`
- **安全区**：四周留白 `3.5px`（外环圆心 `(16, 16)`，半径 `12.5`，边宽 `1.8`）
- **SVG 分层结构与旋转原点铁律**：
  - 所有需要 CSS `rotate` 或 `scale` 的 SVG 子元素（`.nav-orbit`、`.nav-core`、`.slingshot-inner`、`.slingshot-core`、`.mini-orbit`、`.radar-ping`）**必须显式声明** `transform-box: view-box; transform-origin: 16px 16px;`，避免跨浏览器坐标原点漂移。
  - 外环琥珀追踪光束**禁止**对 `<circle>` 叠加 `transform="rotate(-90 16 16)"`（会与 CSS `drop-shadow` / `transform-origin` 产生坐标冲突导致光弧脱轨），必须统一使用正上方 `(16, 3.5)` 起笔的整圆 `<path>`。

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <!-- Layer 1: 外环（静止基准 / 3D 俯冲入场 / 追踪光束底轨） -->
  <circle class="solaris-outer" cx="16" cy="16" r="12.5" stroke="#F4F4F6" stroke-width="1.8"/>

  <!-- Layer 2: 内层 270° 卫星轨道 + 琥珀卫星点（逆向旋转 / 悬停甩尾） -->
  <g class="solaris-orbit">
    <path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#F4F4F6" stroke-width="1.75" stroke-linecap="round"/>
    <circle cx="9.6" cy="11.2" r="1.7" fill="#E8A855"/>
  </g>

  <!-- Layer 3: 日蚀核心（引力点火 / 脉冲呼吸 / 完成态转青钛） -->
  <circle class="solaris-core" cx="16" cy="16" r="3.4" fill="#E8A855"/>
</svg>
```

---

## 2. 专用缓动与光学 Tokens

除 `04-动效与转场工程规范.md` 定义的基础曲线外，`Solaris Orbit` 动效体系使用以下 4 条太空力学曲线：

```css
:root {
  --ease-impact: cubic-bezier(0.16, 1, 0.3, 1);          /* 曲率俯冲急刹、耀斑、顶栏承接 */
  --ease-slingshot: cubic-bezier(0.76, 0, 0.24, 1);      /* 天体引力弹弓变速（近地点加速、远地点减速） */
  --ease-logo-spring: cubic-bezier(0.34, 1.36, 0.64, 1); /* 核心点火回弹 */
  --ease-dissolve: cubic-bezier(0.4, 0, 0.2, 1);         /* Act II 能量释放与星云羽化消散 */
}
```

---

## 3. 场景一：首页三幕式 Hero 星云融合入场（入场 → 过渡 → 转场落位）

**核心设计原则**：**不使用遮挡页面的独立全屏黑幕**，也不在落位后保留巨型 Logo 水印。整个过程直接在首页现有的黑曜暖琥珀星云画布（WebGL / Canvas）中连续完成三幕衔接，最终无缝转场为纯净的方案 D 首页 Hero。

### 3.1 触发与频控策略
- **每次访问或刷新首页**均在现有星云画布内自动播放完整三幕序列（不设 `sessionStorage` 单次会话频控，不设页脚重播入口）；入场前将 `history.scrollRestoration` 设为 `manual` 并归零 `scrollTop`（配合 `.hero { overflow-anchor: none }`），避免连续刷新和动画位移动效引发滚动条漂移；入场阶段屏蔽顶栏下方 `.transition-scanline`。
- **`prefers-reduced-motion: reduce`**：跳过 `ACT I` 与 `ACT II`，直接挂载 `.act-hero`、`act-settled` 与 `text-play` 呈现静态首屏与最终数字。

### 3.2 三幕状态机与精确时间轴（挂载于 `body`：`act-ignition` → `act-transition` → `act-hero`）

#### ACT I · 星云内入场点火（`0ms – 1650ms`，类 `.act-ignition`）
- **背景星云画布（共享同一 Canvas/WebGL）**：
  - 暖琥珀星云光核初始定位于视口正中 `(50%, 47%)`，光强 `0.28`；底部山脊剪影暂沉于视口下方（`ridgeLift = 0`），定向压暗罩 `.hero-veil` 保持低透明度 `0.28`。
  - `90` 颗星尘粒子（20% `#E8A855`，80% `#F4F4F6`）在 `0–950ms` 内产生柔和的向心曲率拉丝汇聚（`warpPull` 最大 `0.22`）。
- **中央 `Solaris Orbit` 瞬态舞台（`.intro-celestial`，`156×156px`，`perspective: 440px`）**：

| 图层 / 光学元素 | 初始态 | 动画关键帧 | 延迟 (`delay`) | 时长 (`duration`) | 曲线 |
| --- | --- | --- | --- | --- | --- |
| 外环 `.intro-outer` | `opacity: 0; scale(2.2) rotateX(66deg) rotateY(-26deg) rotateZ(-145deg)` | 3D 陀螺俯冲锁死至 `scale(1) rotate(0)` | `120ms` | `1080ms` | `--ease-impact` |
| 内轨 `.intro-inner` | `opacity: 0; scale(0.32) rotateX(-52deg) rotateZ(230deg)` | 逆向高速旋入，`45%` 处微过冲 `scale(1.08) rotateZ(-10deg)` 后归零 | `280ms` | `1200ms` | `--ease-impact` |
| 核心 `.intro-core` | `opacity: 0; scale(0)` | `50%` 爆闪至 `scale(1.42) brightness(1.7)` 后回稳至 `scale(1)` | `540ms` | `880ms` | `--ease-logo-spring` |
| 日冕 `.intro-corona` | `opacity: 0; scale(0.2)` | 爆发至 `scale(1.28)` 后收束至 `opacity: 0.4; scale(0.96)` | `460ms` | `1850ms` | `--ease-impact` |
| 水平耀斑 `.intro-flare` | `scaleX(0.05); opacity: 0` | `20%` 处横贯 `96vw`（`max-width: 1240px`）爆闪消散 | `620ms` | `1450ms` | `--ease-impact` |
| 双层冲击波 | `120×120` 圆环 `scale(0.42)` | 琥珀主环 & 银白次环先后扩张至 `scale(5.4)` 淡出 | `650ms` / `800ms` | `1550ms` / `1800ms` | `--ease-impact` |
| 瞬态字标 `JOVE RINA ATELIER` | `letter-spacing: 0.56em; blur(6px); translateY(8px)` | 聚焦至 `0.28em`、`blur(0)`、`opacity: 0.92` | `660ms` | `1050ms` | `--ease-impact` |

#### ACT II · 能量过渡与视觉移交（`1650ms – 1980ms`，叠加 `.act-transition`）
- **中央 Logo 羽化退场**：`.intro-celestial` 执行 `opacity: 0; transform: scale(1.26) translateY(-18px); filter: blur(10px)`（`760ms–920ms`），彻底释放能量并融入星云，不留残影。
- **背景星云连续漂移**：同一星云光核以阻尼 `0.045` 由中央 `(50%, 47%)` 平滑漂移至 Hero 偏右构图重心 `(64%, 36%)`；山脊剪影从底部上浮 `110px` 归位；`.hero-veil` 升至 `opacity: 1` 为左侧正文建立高对比度底衬。
- **顶栏承接动量**：`.nav` 由 `translateY(-14px); opacity: 0` 平滑滑入（`720ms`），左上角 `Solaris Orbit` 品牌标同步触发 `.catching` 承接动效——内轨执行 `-200deg → 0deg` 制动旋入（`1050ms --ease-impact`），核心脉冲点亮 `scale(0.4 → 1.45 → 1)`（`900ms --ease-logo-spring`），完成「中央巨型星环 → 顶栏品牌标」的视觉接力。

#### ACT III · Hero 纯净落位（`1980ms+`，移除 `.act-ignition` 并挂载 `.act-hero` + `.text-play`）
- `.intro-celestial` 置为 `visibility: hidden; opacity: 0`（零残影、零事件拦截）。
- Hero 前景顺着光学余波逐层浮现（延迟均相对 `ACT III` 触发点计算）：
  1. 眉标 `.eyebrow`：`delay 80ms` / `640ms` 上浮淡入。
  2. 主文案三拍诗意动效（见下方 `3.3` 节详细参数）。
  3. CTA 按钮组：`delay 1280ms` / `720ms` 上浮淡入。
  4. 右侧 `Live Ledger` 卡片：`delay 640ms` / `820ms`，由 `translateY(20px) scale(0.975) blur(4px)` 聚焦落位。
  5. 底部 `MetricStrip`：`delay 880ms` / `720ms` 淡入，数字同步执行 `860ms` 三次缓出计数。

### 3.3 Hero 主文案三拍诗意动效（`微光入夜 / 字句生星。/ 因好奇而起，在开源中生长。`）

紧接 `ACT III` 挂载 `.text-play` 后，首页主文案按文案意象分三拍演绎（支持 `中 / EN` 双语切换）：
- **双语拆词规则**：中文按单字拆分（`['微','光','入','夜']`、`['字','句','生','星']` + 独立句号 `'。'`）；英文按词拆分（`['A ','glimmer ','enters ','the ','night.']`、`['Stars ','are ','born ','of ','words']` + 独立句点 `'.'`，英文第二行保持 `Instrument Serif` 斜体）。

| 节拍 | 文案 | 动效机制与视觉隐喻 | 精确时序与参数 |
| --- | --- | --- | --- |
| **Beat 1** | **微光入夜**<br>*(A glimmer enters the night.)* | **微光凝结 + 光束扫掠**：每字由 `opacity: 0; translateY(28%) scale(0.96); blur(6px)` 凝结显影；同步一束 `width: 32%; skewX(-18deg)` 暖琥珀微光（`rgba(247,212,156,0.34)`）从左至右掠过字面 | 逐字 `delay: calc(140ms + var(--i) * 75ms)`，时长 `680ms–780ms` `--ease-impact`；扫光 `1050ms --ease-impact`（`delay 280ms`） |
| **Beat 2** | **字句生星。**<br>*(Stars are born of words.)* | **逐字点亮 + 星尘迸发 + 星环定格**：字符由 `translateY(26%) scale(0.92); blur(5px)` 亮起；点亮瞬间执行 `starIgniteGlow`（`#F7D49C` 强光晕回稳至常驻 `4.6s` 星辉微呼吸）；落到句号 `。` 时触发 `18×18px` 星环扩张（`scale(0.25 → 2.9)`），并在句号坐标 Canvas 迸发 `16` 颗上浮消散的暖琥珀星尘粒子 | 逐字 `delay: calc(460ms + var(--i) * 90ms)`，时长 `720ms–820ms` `--ease-logo-spring`；星环 `delay 880ms / 1300ms`；Canvas 粒子于 `840ms` 触发 |
| **Beat 3** | **因好奇而起，在开源中生长。**<br>*(Born of curiosity, growing in the open.)* | **光点萌芽 + 字距有机生长**：句首 `6px` 琥珀种子点（`.grow-seed`）由 `scale(0)` 弹出并亮起微晕；整句从微收紧字距 `-0.04em`、`translateX(-8px)`、`blur(3px)` 平滑舒展生长至 `0.03em` | 种子点 `delay 920ms / 620ms` `--ease-logo-spring`；正文 `delay 980ms`，`letter-spacing` 时长 `1180ms` `--ease-impact` |

- **双语切换与降级**：`.line-glimmer` / `.line-stellar` 显式收敛为 `width: fit-content; max-width: 100%;`，确保 `.glimmer-sweep` 贴合文本宽度扫掠；Beat 3 过渡规则仅在 `body.text-play` 下激活，切换 `中 / EN` 时重新拆分词元并重播 `.text-play` 三拍完整序列；`prefers-reduced-motion: reduce` 下所有字符直接置为 `opacity: 1; transform: none; filter: none; letter-spacing: normal;`，不启动星尘粒子与常驻呼吸动画。

---

## 4. 场景二：站内通用加载态（两套互补规格）

### 4.1 主加载态：引力弹弓变速轨道（`Gravitational Slingshot`）
适用场景：页面局部异步数据拉取、详情页舞台初始化、面板加载骨架替代。

- **尺寸**：标准 `64px–82px`；紧凑卡片内 `32px–40px`。
- **修复后的标准 SVG 结构**（严丝合缝贴合外环，无 `rotate(-90)` 脱轨风险）：

```xml
<svg class="slingshot-svg" viewBox="0 0 32 32" fill="none">
  <circle cx="16" cy="16" r="12.5" stroke="rgba(244,244,246,0.14)" stroke-width="1.6"/>
  <path class="slingshot-outer-beam" d="M16 3.5 A12.5 12.5 0 1 1 15.999 3.5" stroke-width="2.1" stroke-linecap="round"/>
  <g class="slingshot-inner">
    <path d="M16 8.5 A7.5 7.5 0 1 1 8.5 16" stroke="#F4F4F6" stroke-width="1.75" stroke-linecap="round"/>
    <circle cx="9.6" cy="11.2" r="1.8" fill="#E8A855"/>
  </g>
  <circle class="slingshot-core" cx="16" cy="16" r="3.4" fill="#E8A855"/>
</svg>
```

- **运动机制（周期 `2.7s`，`infinite`）**：
  - **外环琥珀光束 `.slingshot-outer-beam`**：`stroke: #E8A855`，`drop-shadow(0 0 7px rgba(232,168,85,0.65))`，`stroke-dashoffset: 79 → 0`，`stroke-dasharray` 在 `50%` 处由 `10 69` 拉长为 `34 45`，曲线 `--ease-slingshot`。
  - **内层 270° 卫星轨 `.slingshot-inner`**：`transform-box: view-box; transform-origin: 16px 16px;`，逆时针 `rotate(0deg → -360deg)`，曲线 `--ease-slingshot`。
  - **日蚀核心 `.slingshot-core`**：`transform-box: view-box; transform-origin: 16px 16px;`，`2.7s ease-in-out` 呼吸缩放 `scale(0.86 ↔ 1.2)`。

### 4.2 AI 思考 / 空间扫描态：双轴 3D 陀螺仪进动（`3D Gyroscopic Telemetry`）
适用场景：Future AI 能力演示区、指令岛智能检索中、复杂拓扑推导态。

- **容器**：外盒 `84×84px`–`96×96px`，设置 `perspective: 240px`，3 个 SVG 图层绝对定位叠放。
- **运动机制**：
  - **外环平面 (`gyroPrecess1`，`4.4s ease-in-out infinite`)**：`(rotateX(26deg) rotateY(-18deg) rotateZ(0deg))` → `50% (-24deg, 22deg, 180deg)` → `100% (26deg, -18deg, 360deg)`。
  - **内轨平面 (`gyroPrecess2`，`3.5s --ease-slingshot infinite`)**：内轨描边 `#E8A855`、卫星 `#F7D49C`，沿逆向倾斜平面 `(rotateX(-34deg) rotateY(24deg) rotateZ(0deg))` → `50% (32deg, -24deg, -180deg)` → `100% (-34deg, 24deg, -360deg)`。
  - **中心雷达波 (`radarPing`，`3.3s --ease-impact infinite`)**：`transform-box: view-box; transform-origin: 16px 16px;`，半径 `11` 琥珀细环由 `scale(0.35); opacity: 0.8` 扩张至 `scale(1.55); opacity: 0`。

---

## 5. 场景三：微交互（顶栏悬停 & 按钮内联状态机）

### 5.1 TopNav 徽标悬停甩尾
- 尺寸 `24×24px`–`26×26px`。
- `.nav-orbit` 与 `.nav-core` 均显式设置 `transform-box: view-box; transform-origin: 16px 16px;`。
- 悬停 `:hover` 时：
  - `.nav-orbit` 执行 `transform: rotate(220deg)`（`980ms --ease-impact`）。
  - `.nav-core` 执行 `transform: scale(1.2)` + `drop-shadow(0 0 6px rgba(232, 168, 85, 0.85))`（`480ms --ease-logo-spring`）。

### 5.2 按钮内联状态机（`data-state="idle | loading | success | error"`）
适用场景：复制命令。按钮内使用迷你 `Solaris Orbit`。复制文本优先取当前 Tab 的 `copy`，否则取安装块 `copy`，再否则取去掉提示符后的可见命令。
- **`idle`**：边框 `--border-strong`，琥珀光束 `opacity: 0`，核心 `#E8A855`。
- **`loading`**：边框亮起 `--border-amber`，文字 `#E8A855`，文案「同步中 / Syncing…」；至少停留约 `480ms`。迷你内轨与光束循环旋转。
- **`success`**：边框切至 `--border-teal`，底色 `#132422`，文字与核心切至 `--signal-teal`（`#5EEAD4`），文案「已复制 ✓ / Copied ✓」，`1800ms` 后回到 `idle`。
- **`error`**：文案「请按 ⌘C / Press ⌘C」。安装命令被选中；状态保持到下一次点击。
- 成功和失败都向 `aria-live="polite"` 播报。

---

## 6. 性能与无障碍降级规范（`prefers-reduced-motion: reduce`）

- 开启 `prefers-reduced-motion: reduce` 后：
  1. 首页直接挂载 `.act-hero` 呈现静态首屏（星云光核直接位于 `(64%, 36%)`，山脊就位，数字直接显示终值），跳过 `ACT I` / `ACT II`。
  2. 循环加载动画停止，保留 `Solaris Orbit` 静态矢量。舞台文案是「同步中 / SYNCING...」。复制按钮文案是「复制 / Copy」「同步中 / Syncing…」「已复制 ✓ / Copied ✓」「请按 ⌘C / Press ⌘C」。
  3. 按钮 `idle`、`loading`、`success`、`error` 的颜色与文字状态切换仍然可用。
