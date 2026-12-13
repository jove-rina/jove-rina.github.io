# MetricStrip

首页首屏底部的四格指标，数据来自 `HomeData.stats`。

桌面是四列，上下发丝线，列与列之间一条竖线。移动端（`<768px`）改为 `2×2`，并套上圆角表面。

每格左侧是等宽数字（`--text-stat`）。`highlight: true` 的数字用 `--brand-amber`。右侧是标题和可选副注 `sub`。副注使用 `--text-muted`，不再额外降低透明度。

减少动态时数字直接显示终值，不做滚动计数。
