# 微动

原型：[motion-demo.html](./motion-demo.html)

这里看的是页面里的小动作。站内换页见 `docs/design/demos/page-transition/`，首屏怎么进来见 `docs/design/demos/hero-intro/`，标志和等待图形见 `docs/design/demos/logo-motion/`。

- 指针靠近卡片时，边上有一条 `1px` 高光。主按钮和次按钮会轻轻靠向指针。
- 区块滚进画面时出现一次，用时 `560ms`，从下方 `18px` 处升起。
- 复制、语言、安装方式和视口宽度的切换用短滑块，不整页刷新。
- 底部检索展开时有一点回弹。输入文字后，旁边出现旋转的标志。

减少动态时这些位移都停掉，见 `docs/design/demos/README.md`。
