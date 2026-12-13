# InstallBlock

项目页概览底座条的左栏。无 `tabs` 时展示单段命令，顶栏左侧是来源标签；有 `tabs` 时在顶栏切换包管理器。

## 结构

它嵌在概览底座条里，右栏是版本、平台、技术栈、许可和页内锚点。顶栏高 `38px`：左侧是 Tab 或来源标签，右侧是复制按钮。命令区背景偏深，可以横向滚动，等宽字。提示符 `$` 为琥珀，命令为 `--text-primary`，注释为 `--text-muted`。

选中 Tab 使用琥珀胶囊。滑块动效见 `docs/design/demos/site-motion/`。

## 复制状态

按钮使用 `data-state="idle | loading | success | error"`。

- `idle`：中性复制按钮，文案「复制 / Copy」。
- `loading`：写入剪贴板期间，至少停留约 `480ms`，文案「同步中 / Syncing…」。
- `success`：文案「已复制 ✓ / Copied ✓」，青钛外观，约 `1.8s` 后回到 `idle`。
- `error`：文案「请按 ⌘C / Press ⌘C」。安装命令被选中；状态保持到下一次点击。

成功和失败都会向 `aria-live="polite"` 播报。复制文本优先用当前 Tab 的 `copy`，否则用安装块的 `copy`，再否则退回可见命令文本。减少动态时不播放循环动画，状态仍会切换。
