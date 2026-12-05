# HeroLiveLedger

首页 Hero 右侧的实时台账，数据来自 `HomeData.heroPanel`。

## 结构

- 圆角 `--radius-lg`，表面接近 `--bg-elevated`，发丝线边框，阴影 `--shadow-panel`。顶部有一条缩进的琥珀高光。
- 顶栏左侧是青钛圆点加台账标签，右侧是数量和「进行中 / Active」。
- 每行是链接：序号、项目名、版本或状态、箭头。底注用等宽字，颜色 `--text-muted`。

## 状态

行悬停时底色 `--bg-subtle`，边线 `--border-strong`，箭头变为琥珀并轻微斜移。整行是一个链接。

`items[].tone` 不决定行的颜色。台账不替代更新区块，它只展示首页数据里列出的近期条目。
