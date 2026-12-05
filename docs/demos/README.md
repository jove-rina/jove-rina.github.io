# 交互原型

最终交互画面。每组原型的规则写在同一文件夹里。时长和曲线的 Token 在 `docs/设计规范.md`。

用浏览器打开 HTML。

| 文件夹 | 规则 | 原型 |
| --- | --- | --- |
| `hero-intro/` | [首屏入场](./hero-intro/README.md) | [banner-ignition-demo.html](./hero-intro/banner-ignition-demo.html) |
| `page-transition/` | [页面转场](./page-transition/README.md) | [page-transition-demo.html](./page-transition/page-transition-demo.html) |
| `site-motion/` | [微动](./site-motion/README.md) | [motion-demo.html](./site-motion/motion-demo.html) |
| `logo-motion/` | [标志与等待](./logo-motion/README.md) | [logo-motion-demo.html](./logo-motion/logo-motion-demo.html) |
| `detail-overview/` | [项目页概览](./detail-overview/README.md) | [detail-overview-demo.html](./detail-overview/detail-overview-demo.html) |
| `detail-stage/` | [正文检视台](./detail-stage/README.md) | [detail-stage-demo.html](./detail-stage/detail-stage-demo.html) |

静态画面在 `docs/design/`。

## 所有原型都遵守

动作只用来分层次和给反馈。移动和透明度可以动，模糊不超过 `4px`，颜色和边线可以变。不把宽高、位置和内外边距做成动画。

匀速只用于阅读进度和星云自己的时间。需要回弹时，刚度 `260`、阻尼 `24`、质量 `0.9`。

星云和连线上的光点离开画面或页面切到后台时停下来。换页的第一帧已经有布局。

## 减少动态

系统要求减少动态时：

| 画面 | 表现 |
| --- | --- |
| 首屏入场和三行主文案 | 直接显示落位后的首屏，文字和数字是最终样子 |
| 星云 | 只留一帧，不跟指针走，点击也不起涟漪 |
| 滚动出现、按钮跟随指针、卡片高光 | 不再位移或模糊 |
| 站内换页 | 不显示幕布，立即打开目标页 |
| 顶栏标志 | 保持平面。核心仍会点亮 |
| 正文检视台 | 内容立即切换 |
| 连线光点、在线点、等待中的环和陀螺 | 停止循环，留下静止图形和文字 |
| 语言、复制、安装切换、视口切换、检索 | 立即可用 |
