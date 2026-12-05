# 2026-12-05 Solaris Orbit 落地

对照 `design-system/05-Logo与加载态动效规范.md` 与 `assets-d/logo-motion-demo.html`，把品牌标从 JR Prism 换成 Solaris Orbit。

Favicon、顶栏和页脚共用三层矢量。顶栏悬停时内轨转 220°，核心放大并点亮。首页在 `sessionStorage` 键 `jr_boot_played` 未写入时播放 2600ms 曲率启动，开播即写键；减少动态效果时不画星尘，只留约 260ms 遥测条。页脚重播不清除该键。首屏入场等到启动开始退场后再升起。

截图未完成时用引力弹弓盖住舞台。指令岛有查询词时显示迷你陀螺仪。拓扑节点点击后短时显示推导提示。复制按钮走 idle、loading、success。`prefers-reduced-motion: reduce` 下循环动画停掉，静态徽标和文案还在。

`tsc --noEmit` 与 `vite build` 的结果记在同一次完成说明里。下一步交给测试工程师核对启动频控、顶栏悬停、复制状态和降级。
