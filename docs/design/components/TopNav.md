# TopNav

全站吸顶顶栏。首页是锚点导航，项目页是面包屑加返回首页。

## 结构

- 高度桌面 `64px`、移动 `56px`。底色 `--bg-overlay`，底边 `1px` 发丝线，常驻，不随下滚隐藏。
- 左侧：`Solaris Orbit`（约 `24–26px`）和 `Jove Rina`。项目页在后面加 `/` 与项目名；项目名过长时截断。
- 首页桌面（`≥768px`）中间四个锚点：`Projects`、`Updates`、`Focus`、`About`。移动端隐藏这组锚点。
- 右侧：`⌘K` 胶囊、语言分段开关、首页的 `GH` 或项目页的 `← Home`。`⌘K` 胶囊在移动端隐藏，改由底部指令岛承担。

## 状态

- 导航默认 `--text-secondary`，悬停和当前区块为 `--text-primary`。当前区块在文字下加 `4×4px` 琥珀圆点。
- 悬停或键盘聚焦左侧品牌标时，标志播放引力弹弓变速轨道。减少动态时标志保持平面，核心仍会点亮。
- 可聚焦控件的 `focus-visible` 为 `2px solid var(--brand-amber)`，`outline-offset: 3px`。

## 边界

语言行为见 `docs/design/frameworks/导航与语言切换.md`。`⌘K` 打开的是 `CommandDock`，顶栏本身不做检索。
