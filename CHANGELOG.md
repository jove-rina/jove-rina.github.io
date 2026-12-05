# Changelog

本文记录对使用方式、页面结构、数据契约、构建部署或协作流程有影响的变更。日期按 Asia/Shanghai。

## [Unreleased]

### Changed

- 按方案 D 动效规范补齐首屏遮罩入场、星云视差与点击涟漪、跨页空间转场、1px 光边、磁吸按钮、包管理器滑块、拓扑脉冲、视口形变和 `⌘K` 弹簧展开，并在 `prefers-reduced-motion` 下停掉持续动画。
- 品牌标切换为 Solaris Orbit：Favicon、顶栏与页脚使用同一套三层矢量；顶栏悬停甩尾内轨并点亮核心。
- 首页每次打开或刷新都在现有星云里播放三幕式 Hero 入场（含 `.intro-flare` 水平耀斑与星尘圆点），入场期间屏蔽顶部 `.transition-scanline` 并锁定 `scrollRestoration` 与 `overflow-anchor` 防止连续刷新滚动漂移。落位后主文案按三拍逐字演出，切换语言会重播。减少动态效果时直接进入落位后的首屏。
- 复制按钮改为 `idle / loading / success` 状态机。截图未完成时显示引力弹弓，指令岛检索与拓扑点击分别显示陀螺仪与推导提示。
- 全站样式改为在文档头部阻塞加载，换页时不再先闪出无样式白页。

### Documentation

- 初始化 milestone role workflow：新增 `AGENTS.md`、`docs/` 基线文档、角色日志与里程碑索引。
- 新增 `docs/API与使用说明.md`，集中说明项目数据契约、新增项目页步骤、i18n 与部署方式。
- 归档里程碑 1，并把方案 D 的现行视觉、页面、组件、产品与架构回写到根目录基线。
- 移除测试角色，以及 `docs/测试用例.md`、`docs/验收规范.md` 和协作流程中的测试环节。
