# 首页

- 桌面：[02-home-desktop.svg](./02-home-desktop.svg)，1440×2400
- 手机：[04-home-mobile.svg](./04-home-mobile.svg)，390×1540

![首页桌面端](./02-home-desktop.svg)

![首页移动端](./04-home-mobile.svg)

打开 `/` 后，第一屏要能看清品牌，并进入项目、更新或联系。

## 画面顺序

| 顺序 | 区域 | 桌面 | 手机 |
| --- | --- | --- | --- |
| 1 | 顶栏 | 高 `64px`，内容宽 `1240px`。左侧标志和站名，中间四个锚点，右侧检索、语言和 GitHub | 高 `56px`。只留标志、站名和语言 |
| 2 | 首屏 | 左侧三行主文案和两个按钮，右侧四条近期项目，底部四格数字 | 改成单列。数字变成 `2×2` |
| 3 | 项目 | 四个筛选和大小不一的项目卡。前两张带线框 | 单列。前两张仍保留线框 |
| 4 | 更新 | 日期、项目、说明排成行 | 改成上下堆叠 |
| 5 | 关注点 | 四格连在同一个框里 | 改成四行 |
| 6 | 关于与联系 | 左侧说明，右侧联系和技术标签 | 改成单列 |
| 7 | 页脚 | 给底部检索条留出空位 | 同样留出空位 |

`1440×900` 时，首屏文案、右侧列表和四格数字都在第一屏里，页面不横向滚动。

## 首屏三行

- `微光入夜` / `A glimmer enters the night.`
- `字句生星。` / `Stars are born of words.`
- `因好奇而起，在开源中生长。` / `Born of curiosity, growing in the open.`

这三行怎么出现，见 `docs/design/demos/hero-intro/`。

## 项目卡

筛选是「全部」「Rinova」「Hermes 技能」「IDE 与扩展」。筛选只换掉能看见的卡片和旁边的一句说明，地址不变。「IDE 与扩展」同时包含 IDE 插件和扩展。

从左到右、从上到下：

1. Rinova Playground，占较宽的一格，带工作台线框
2. Rina Hermes ACP，占较窄的一格，带侧栏线框
3. Void 与 Rinova Devtools，两格等宽
4. Windows Migration、WeChat Integration、Axure Utilities，三格等宽

星云只铺在首屏背后。列表行、项目卡和联系项都可以点。
