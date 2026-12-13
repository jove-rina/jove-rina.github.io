# Button

主次胶囊按钮。主按钮用于首页主行动，次按钮用于外链、返回和次要行动。

| 变体 | 高度 | 水平内边距 | 默认 | 悬停 |
| --- | --- | --- | --- | --- |
| Primary | 桌面 `46px`，移动 `48px` | `24px` | `--gradient-cta`，文字 `--text-inverse`，字重 600 | 略提亮，并上移 `1px` |
| Secondary | 桌面与移动 `46px` | `22px` | `--bg-elevated`，`1px` `--border-strong`，文字 `--text-primary` | 底色 `--bg-subtle`，边线改为琥珀 |

圆角均为 `--radius-pill`。按下回到原位。`focus-visible` 与顶栏相同，为 `2px` 琥珀描边、偏移 `3px`。

减少动态时取消磁吸位移，只保留颜色和边线变化。复制按钮不是这个组件，见 `InstallBlock` 与 `CommandDock`。
