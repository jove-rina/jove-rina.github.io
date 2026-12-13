# 首页排序与提示词双语

- 角色：测试
- 人员：Rina
- 里程碑：无

## 2026-12-13 14:11 验收完成

- 分支：main
- 状态：有条件通过（功能全部通过，文档待同步）；下一负责人：产品、设计（同步需求文档、首页设计文档与静帧的项目顺序）

### 过程

按用户确认的两条口径推导用例：排序取「最新发布版本日期」，首页卡片与 Hero 台账共用；提示词中英各一份，界面语言、面板与复制内容同步。基线取 `3367585`（被测代码 `fec018e`），在本地 `vite preview` 上以 1440 与 375 两档走查。

首页实测 8 张卡顺序为 Skills、Devtools、Playground、Void、ACP、WeChat、Axure、Windows，栅格 12 / 7 / 5 / 7 / 5 / 4 / 4 / 4；台账四项为 Skills、Devtools、Playground、Void，ACP 已退出。四种筛选的可见数量为 8 / 4 / 2 / 2，顺序不变；375 下八卡单列，无横向滚动。

Skills 页中英文提示词各 8 行，Tab 与 hint 同步；中文第 5 行是「对话和文档使用简体中文」。复制内容改用 `navigator.clipboard.writeText` 钩子捕获（浏览器拒绝 `readText` 权限）：中文界面写入 8 行中文、英文界面写入 8 行英文，均不含 hint；手动安装复制两行命令且不带 `$`；切回提示词无残留。指令岛 Skills 行复制同样随语言切换；Playground 与 Devtools 的复制回归正常。

### 改动文件

- `test/reports/2026-12-13-home-order-and-bilingual-prompt.md`
- `docs/logs/test/2026-12-13-rina-home-order-and-bilingual-prompt.md`

### 检查结果

- TC-01～TC-16 全部通过；`pnpm typecheck`、`pnpm build` 通过。
- 缺陷 D-01（建议）：需求文档、设计文档与首页静帧仍为旧顺序，交产品与设计同步。
- 未覆盖：真实 AI 助手执行提示词、线上部署、Safari 与真实剪贴板读回。
