# API 与使用说明

> 状态：初始化基线草案（2026-12-05），待开发工程师确认。
> 归属：开发工程师。
> 范围：本项目没有对外 HTTP API；本文中的 “API” 指页面数据契约、构建接入方式与使用说明。本文只写现行接口，不写迁移过程。

## 1. 本地命令

| 命令 | 用途 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动 Vite 开发服务器，默认 `http://localhost:5173` |
| `pnpm typecheck` | 运行 TypeScript 类型检查，不产出文件 |
| `pnpm build` | 先类型检查，再构建 `dist/` |
| `pnpm preview` | 本地预览构建产物 |

当前没有 `pnpm test` 或 E2E 命令。

## 2. 页面数据契约

核心类型定义在 `src/lib/types.ts`。

### 2.1 `L10n`

```ts
interface L10n {
  zh: string
  en: string
}
```

所有需要运行时语言切换的文案都应使用 `L10n` 或进入渲染时生成的 `data-i18n` 字典。

### 2.2 `ProjectPage`

项目页数据必须满足 `ProjectPage`：

| 字段 | 说明 |
| --- | --- |
| `slug` | URL 中的项目标识，对应 `projects/<slug>/` |
| `name` | 项目短名 |
| `title` | HTML title |
| `description` | 中英文页面描述 |
| `repo` | 仓库链接 |
| `hero` | Hero 图标、标题、简介、徽标与安装块 |
| `nav` | 页内导航项 |
| `sections` | 内容区块数组 |
| `footer` | 可选页脚许可与仓库信息 |

### 2.3 `Section`

`sections` 是联合类型，当前支持：

- `features`：能力卡片。
- `compare`：问题 / 方案对比。
- `steps`：步骤与命令。
- `stats`：数字与 CTA。
- `qa`：问答 / 表格。
- `text`：自由 HTML 文本。
- `repo`：仓库卡片。
- `screenshots`：截图与图注。

新增区块类型属于数据契约变更，必须同次更新本文、`CHANGELOG.md`、渲染器与类型检查。

### 2.4 安装块复制行为

`hero.install.copy` 是复制按钮优先使用的纯命令文本；未提供时，浏览器端退回复制 `.install-body` 的可见文本。若页面展示内容包含装饰字符或注释，应提供 `copy`，确保用户复制到可直接执行的命令。

复制按钮使用 `data-state="idle | loading | success"`。点击后先进入 `loading`，写入剪贴板成功后进入 `success`，约 1.8 秒回到 `idle`。失败时保留原命令文本可选中，并提示手动复制。指令岛里的复制按钮使用同一状态，不改变 `copy` 字段。

## 3. 新增项目页

1. 新建 `src/data/projects/<slug>.ts`，导出满足 `ProjectPage` 的 `page`。
2. 在 `src/lib/pages.ts` 中导入并加入 `projects` 数组。
3. 新建 `projects/<slug>/index.html`；复制任意现有项目入口即可，正文仍由构建插件注入。
4. 在 `src/data/home.ts` 的 `projects.groups[].items` 中加入首页卡片。
5. 图片放 `public/projects/<slug>/`，数据中用 `/projects/<slug>/<file>` 引用。
6. 运行 `pnpm typecheck` 与 `pnpm build`。
7. 若项目页数量、接入步骤或数据契约对外可见地变化，同次更新本文与 `CHANGELOG.md`。

## 4. i18n 使用说明

- 运行时语言只有 `zh` 与 `en`。
- 本地存储键为 `jove-lang`。
- 当前默认语言逻辑：只有存储值为 `zh` 时使用中文，否则使用英文。
- 切换语言会更新 `<html lang>`、语言选择器与所有带 `data-i18n` 的节点。
- 渲染器会自动生成 `data-i18n` key 与页面级 `#i18n-data` 字典；新增字段优先走现有 `Loc` 机制，不手写字典。

### 4.1 首页三幕式入场

- 每次打开或刷新首页，都在现有 Hero 星云里播放 Solaris Orbit 三幕入场：点火、过渡移交、Hero 落位。不使用全屏黑幕，也不记会话频控。
- 落位后主文案按三拍播放：`微光入夜`、`字句生星。`、`因好奇而起，在开源中生长。`。英文对应 `A glimmer enters the night.`、`Stars are born of words.`、`Born of curiosity, growing in the open.`。切换语言会重播这一段。
- `prefers-reduced-motion: reduce` 时跳过前两幕和逐字动画，星云光核与山脊直接就位，文案和指标数字直接显示终值。

## 5. 静态资源

- `public/` 下文件会原样复制到 `dist/`。
- 项目截图建议放 `public/projects/<slug>/`。
- 引用路径使用站点根路径，例如 `/projects/rinova-devtools/panel-dark.png`。
- 新增图片时应提供有意义的中英文 alt 或图注；装饰性内容不得替代关键信息。

## 6. 部署

- 推送到 `main` 后，GitHub Actions 自动执行 `pnpm install --frozen-lockfile` 与 `pnpm build`。
- 构建产物 `dist/` 发布到 GitHub Pages。
- `public/CNAME` 保证自定义域名不变。

## 7. 变更同步要求

以下变更必须与代码同次更新本文和 `CHANGELOG.md`：

- 新增或修改 `ProjectPage`、`Section`、`InstallBlock` 等数据契约。
- 修改新增项目页步骤、页面注册方式、静态资源路径规则。
- 修改 i18n 的语言集合、默认语言、存储键或切换行为。
- 修改部署命令、构建入口或运行时脚本的使用方式。
