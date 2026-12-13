# 首页排序与提示词双语

- 角色：设计
- 人员：Rina
- 里程碑：无

## 2026-12-13 14:14 同步首页设计稿与静帧

- 分支：main
- 状态：已完成；下一负责人：测试（回归 D-01）

### 过程

产品已把首页排序改为按最新发布版本日期从新到旧。设计稿同步这一口径：`docs/design/pages/home.md` 的项目卡列表改为 Skills 整行横幅第一，Devtools 7 列 + Playground 5 列，Void 7 列 + ACP 5 列，WeChat / Axure / Windows 各 4 列，并写明排序依据与 Hero 台账取前四项。顺带把 Devtools 的「工作台线框」修正为「工作台横幅图」，与现行实现一致。

两张现行静帧按新顺序重出，界面为中文，尺寸不变：桌面 1440×2400、手机 390×1540 @2x。截图用无头 Chrome 打开本地构建产物，等首屏入场结束、切到中文，隐藏底部检索胶囊并强制显示所有 `reveal` 卡片，再按视口裁切整页。桌面用 WebP 质量 82（108 KB），手机质量 85（85 KB），与旧帧体积接近。

### 改动文件

- `docs/design/pages/home.md`
- `docs/design/pages/05-home-desktop-2026-12.webp`
- `docs/design/pages/06-home-mobile-2026-12.webp`

### 检查结果

- `sips` 复核：桌面 1440×2400，手机 780×3080（390×1540 @2x），与文档标注一致。
- 逐张查看：桌面按 Skills → Devtools / Playground → Void / ACP → WeChat / Axure / Windows 排列，Hero 台账为 Skills、Devtools、Playground、Void；手机首屏与横幅卡为新顺序，无布局溢出。
- 纯设计文档与图片变更，未运行构建。
