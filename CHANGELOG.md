# Changelog

本文记录对使用方式、页面结构、数据契约、构建部署或协作流程有影响的变更。日期按 Asia/Shanghai。

## [Unreleased]

### Changed

- Rinova Skills 首页卡片和详情页从实际任务介绍 Collab，首屏可展开和复制完整配置提示词，保留独立升级入口。切换语言时同步重置复制反馈。

- 全站统一 Rinova Studio 品牌、双语页面标题和分享摘要，调整窄屏导航与关于区换行。

- 首页与八个项目页更新 Rinova Studio 组织链接及安装指令，补充 Collab 3.4.0 设计流程与升级范围，区分 Void 源码版和发行版。

### Added

- 临时托管《让我们荡起双桨》互动排练页 `/music/`，含三套舞台方案和参考音频。仅提供直链，不加入首页或指令岛。
- 新增 Rinova Skills 项目页（`/projects/rinova-skills/`，第 8 个项目）：以 Agent Skills 集合为主语、collab 为首个技能；安装区块支持「AI 提示词 / 手动安装」两种真实方式与复制，正文包含集合、技能、预设、升级、环境五个区块；注册到项目列表，进入上一 / 下一项目导航与指令岛。
- 首页新增整行 12 列横幅卡变体：`HomeProject.tier` 增加 `banner`，并支持 `span`、`kicker` 与 `map` 协议索引；Rinova Skills 排在 Void 之后，Void 桌面跨度由 6 列改为 7 列。指标带更新为 08 / 04 / 02，Rinova 分组计数改为 4 个项目，最近更新新增首条并支持 `new` 标记。
- 项目页新增 `protocol`、`skill`、`presets`、`commands`、`env` 五种正文区块，支持可选右侧 `aside`；`InstallTab` 支持双语 `label`、`kind: 'shell' | 'prompt'` 与 `hint`，安装切换改为预渲染面板，语言切换后重新定位选中指示块。
- 接入 Cloudflare Web Analytics（手动模式，无 Cookie）：`vite.config.ts` 新增 `analyticsPlugin()`，构建期向 8 个 HTML 入口注入 beacon，运行时只允许 `app.jove-rina.top` 加载，本地预览与本地打开 `dist` 不上报。token 默认写在配置里（随页面公开，官方设计），可用环境变量或仓库变量 `CF_BEACON_TOKEN` 覆盖。
- 截图条目支持可选的 `srcEn`：中文界面用 `src`，英文界面用 `srcEn`，按 `html[lang]` 切换，`alt` 共用。Devtools 项目页因此直接使用产品仓库 `docs/assets` 里的中英文官方图。
- `screenshots` 区块支持 `viewports: false`（隐藏桌面 / 平板 / 手机切换与右侧状态）和 `plainHead: true`（只显示标题，不显示序号 / 眉标与右侧说明）。
- 首页 `HomeProject.meta` 与 `heroPanel.items[].meta` 支持 `{ zh, en }`，Playground 的未发布标记随语言显示「未发布 / Unreleased」，Devtools 的「36 组件」也改为双语。
- 首页旗舰卡支持可选的 `banner` 大图，优先于 `schematic`；Devtools 卡片改用 `public/projects/rinova-devtools/home-banner.svg`（640×162）。

### Changed

- `/music/` 更新为《让我们荡起双桨》声部排练台，可切换演唱编制、追踪演员、查看手写谱和打印排练表。沿用原直链和参考音频。

- 首页项目卡、`⌘K` 指令岛与 Hero 实时台账统一按最新发布版本日期从新到旧排列：Rinova Skills、Rinova Devtools、Rinova Playground、Void、Rina Hermes ACP、Hermes WeChat、Axure Utilities、Windows Migration；台账只显示最新四个，ACP 退出。顺序集中在 `src/lib/project-order.ts` 的 `PROJECT_ORDER`，新增项目需同步登记。
- Rinova Skills 的 AI 提示词改为中英各一份：安装面板、`hint` 与复制内容都随界面语言切换，切换后复制到的是当前语言的提示词；安装 Tab 不再单独保存 `copy`，复制文本直接取当前可见面板的正文行，`hint` 不进入复制内容。指令岛每行复制按钮按语言写入 `data-copy-zh` / `data-copy-en`。
- 首页许可口径按实际列出：指标副注改为 `MIT · CC0 · GPL-3.0`，Hero 台账改为「全部开源 · 多种开放许可」，核心能力写明 MIT / CC0 / GPL；Void 项目页与页脚的许可改为「未声明 / Not declared」。项目页 LICENSE 与页脚 `license` 字段因此支持中英文。
- Rinova Playground 版本由 `npm 0.1.5` / 「未发布」统一为 `npm 0.8.2`：项目页徽标与版本栏、首页卡片、Hero 台账和最近更新同步修正。
- Devtools 项目页与首页卡更新到 1.0.1：版本、npm 安装命令、36 个内置组件、中英双语、⌘K 命令面板、列表键盘导航、5 套主题与 5 个像素角色等特性同步到页面；架构标题改为「Vue / React 组件」；界面图改用官方中英文 SVG，并直接显示、不再带桌面 / 平板 / 手机切换。核心包体积改为 1.0 实测的 124KB（minified gzip），旧的 30.5KB / 小于 35KB 口径已不适用于当前版本。
- 首页「Rinova 工具链」把 Devtools 放在第一位并升为旗舰卡；Rinova Playground 退到第二位，版本标记改为「未发布」，最近更新文案同步为尚未发布。
- 浏览器图标改为背景透明的 Solaris Orbit PNG（32、64、180），不再使用带深黑圆角底的内联 SVG。
- 从项目页返回首页时不再播放三幕入场，直接显示落位后的首屏。直接打开或刷新首页仍会播放。
- 首页「关于」标题右侧的介绍保持单行。联系方式去掉「反馈 Issue」。
- 除 Void 外的项目页去掉首屏流程图。这些页不再从特性卡或徽标自动补拓扑，首屏在桌面端保持原先左栏的阅读宽度。
- Void 的模块矩阵检视台改到正文区，不再占据顶部右侧。
- 全部项目详情页顶部改为方案 B：左对齐标题和行动按钮，下方是同一张黑曜底座条。左栏是安装或构建命令，右栏是 VERSION、PLATFORM、STACK、LICENSE 和 JUMP 锚点。背景只用 CSS 径向渐变和两道 SVG 圆弧。
- Rina Hermes ACP 去掉页底的版本、许可、协议三格，以及重复的 GitHub / Marketplace 按钮。这些入口已经在顶部底座条里。
- 去掉和顶部概览重复的页底入口：Axure Utilities 的源代码卡片和安装说明，Void 的版本与平台条，Playground 的版本与产物条，Windows Migration 快速上手里与顶部命令相同的前两步，以及 Devtools、Playground 页底的仓库或文档按钮。npm 入口改放到 Playground 顶部。
- Devtools 的核心包体积改放到顶部概览：30.5KB，核心包 gzip，目标小于 35KB。页底不再单列这一格。
- 站内跨页改为不透明深黑曜幕布：顶栏以下只保留 Solaris Orbit、目标页名称和暖琥珀进度丝。不再使用跨文档 View Transitions，也不再把旧页面做模糊缩小。减少动态时立即跳转；浏览器前进或后退会立刻撤下幕布。
- 按方案 D 动效规范补齐首屏遮罩入场、星云视差与点击涟漪、跨页空间转场、1px 光边、磁吸按钮、包管理器滑块、拓扑脉冲、视口形变和 `⌘K` 弹簧展开，并在 `prefers-reduced-motion` 下停掉持续动画。
- 顶栏品牌标悬停或键盘聚焦时播放引力弹弓变速轨道：外环琥珀光束与内轨以 `2.7s` 逆向变速旋转，核心同步呼吸。离开后回到平面。减少动态时不旋转，核心仍会点亮。页脚标志保持静止。
- 品牌标切换为 Solaris Orbit：Favicon、顶栏与页脚使用同一套三层矢量。
- 直接打开或刷新首页时，在现有星云里播放三幕式 Hero 入场（含 `.intro-flare` 水平耀斑与星尘圆点），入场期间屏蔽顶部 `.transition-scanline` 并锁定 `scrollRestoration` 与 `overflow-anchor` 防止连续刷新滚动漂移。落位后主文案按三拍逐字演出，切换语言会重播。减少动态效果时直接进入落位后的首屏。从项目页返回不播放这三段。
- 复制按钮改为 `idle / loading / success` 状态机。截图未完成时显示引力弹弓，指令岛检索与拓扑点击分别显示陀螺仪与推导提示。
- 修正 `⌘K` 指令岛每行复制按钮复制到别的项目命令的问题：复制文本改为随行写入按钮自身的 `data-copy-text`，不再用列表行号回查构建期索引。
- 全站样式改为在文档头部阻塞加载，换页时不再先闪出无样式白页。

### Documentation

- 归档里程碑 `03-content-curation`：根层需求与文档中心改为 8 个项目并同步首页卡片顺序、安装方式与正文区块；`docs/design/pages/home.md`、`project.md` 与组件规则同步横幅卡、安装提示词和 8 个项目，首页换用 2026-12 静帧；`docs/milestones/README.md` 标记为已归档。
- 新增里程碑 `03-content-curation`：需求文档、现有内容盘点、Rinova Skills 内容草案、设计规范与视觉稿、开发任务。
- 归档里程碑 2，并把页面转场、项目页概览、正文检视台、顶栏悬停和透明图标回写到根目录基线。
- 初始化 milestone role workflow：新增 `AGENTS.md`、`docs/` 基线文档、角色日志与里程碑索引。
- 新增 `docs/API与使用说明.md`，集中说明项目数据契约、新增项目页步骤、i18n 与部署方式。
- 归档里程碑 1，并把方案 D 的现行视觉、页面、组件、产品与架构回写到根目录基线。
- 移除测试角色，以及 `docs/测试用例.md`、`docs/验收规范.md` 和协作流程中的测试环节。
- 把方案 D 的最终设计稿放在 `docs/design/`，交互原型放在 `docs/demos/`，文件夹使用英文分类名。静态稿与全站动效原型中的品牌标改为已定稿的 Solaris Orbit，首页主文案改为「微光入夜 / 字句生星。」。
- 协作流程定为：产品定义 PRD，设计师负责设计、交互和 Demo，开发负责实现，不设测试。里程碑归档时把最终结果同步到基线。
