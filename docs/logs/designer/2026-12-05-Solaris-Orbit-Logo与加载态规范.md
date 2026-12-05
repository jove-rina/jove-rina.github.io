# 设计师日志：Solaris Orbit Logo 定稿与加载态动效规范

- 日期：2026-12-05
- 角色：设计师
- 所属里程碑：`1-brand-redesign`

## 1. 背景与调整过程

1. 原方案 `JR Prism` 在外轮廓闭合与琥珀斜线衔接上存在视觉突兀问题，经多轮方案比选后，仓库所有者正式选定 **Candidate 3：`Solaris Orbit`（日蚀星环仪）** 作为品牌主徽标。
2. 针对初版 Logo Motion 偏呆板的问题，重构为太空科技曲率冲击语言（星尘向心坍缩 + 3D 陀螺仪双轴逆向锁死 + 水平镜头耀斑 + 双层冲击波 + 引力弹弓变速轨道 + 双轴 3D 陀螺仪 AI 思考态），并根据仓库所有者反馈将整体节奏放慢约 1.5–1.6 倍以增强深空仪器的沉稳惯性感。

## 2. 本次产出与同步更新

- **交互原型定稿**：`docs/demos/hero-intro/banner-ignition-demo.html`（三幕式 Hero 星云融合入场 + 首页三拍诗意文字 Motion + 加载态修复验证）与 `docs/demos/logo-motion/logo-motion-demo.html`
- **新增开发交接规范**：`docs/milestones/1-brand-redesign/design-system/05-Logo与加载态动效规范.md`（含三幕式 Hero 融合时序、`微光入夜 / 字句生星。/ 因好奇而起，在开源中生长。` 三拍文字动效及外环 `<path>` + `transform-box: view-box` 修复铁律）
- **口径同步**：更新 `design-system/00`、`02`、`03`、`04` 及里程碑 `README.md`，将现行品牌标口径统一由 `JR Prism` 切换为 `Solaris Orbit`。
- **现行实现回写（2026-12-05）**：按开发落地后的实际口径回写 `05-Logo与加载态动效规范.md` 第 3.1 与 3.3 节——取消 `jr_hero_intro_played` 单次会话频控（每次访问/刷新首页均播放完整三幕入场）、补充防滚动漂移与入场屏蔽 `.transition-scanline` 约束，并写明 `.line-glimmer` / `.line-stellar` `fit-content` 宽度与 Beat 3 `text-play` 重播条件。
