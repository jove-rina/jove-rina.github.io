# 品牌

画面：[01-brand-system.svg](./01-brand-system.svg)，1440×980。

![品牌与组件总览](./01-brand-system.svg)

板上从左到右是标志、色彩、字阶，下方是按钮、标签和发丝线卡片。

## 标志

`Solaris Orbit` 画在 `32×32` 的方格里。外环圆心在 `(16, 16)`，半径 `12.5`，线宽 `1.8`。外环和开口内轨是 `#F4F4F6`，卫星和中心圆是 `#E8A855`。页头和页脚用同一套图形，背景透明。

浏览器标签页和桌面书签使用三张背景透明的 PNG：`/favicon-32x32.png`、`/favicon-64x64.png`、`/apple-touch-icon.png`（`180×180`）。透明源矢量是 [solaris-orbit-transparent.svg](./solaris-orbit-transparent.svg)。

悬停或键盘聚焦顶栏标志时，外环走琥珀变速光束，内轨逆向变速旋转，中心一起呼吸。离开后回到平面。减少动态时不旋转，核心仍会点亮。这个动作在 `docs/design/demos/logo-motion/`。

## 板面上的限制

- 标题是近白。需要强调的词用暖琥珀，不用彩色渐变字。
- 卡片只有一条发丝线，不按类别改成紫、青、粉或绿。
- 青钛只用于很小的在线点和复制成功。
