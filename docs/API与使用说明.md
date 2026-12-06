# API 与使用说明

> 状态：现行基线（2026-12-06）。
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
| `hero.facts` | 底座条右侧四项：`version`、`platform`、`stack`、`license`。`platform` 与 `stack` 可以是字符串或中英文。可选 `measure`：`num`、`label`、`sub`，显示在这四项下方 |
| `hero.secondary` | 可选的第二个行动按钮，含 `label` 与 `href`。GitHub 按钮始终指向 `repo` |
| `stage` | 可选正文检视台，不进入顶部概览。`mode` 为 `modules` 或 `pipeline`，`nodes` 必须恰好 3 项，每项含 `title`、`object`、3 行 `lines` 和 `summary`。不足 3 项或未提供时不渲染。当前只有 `rinova-void` 提供，模式为 `modules` |
| `footer` | 可选页脚许可与仓库信息 |

`hero.install.tabs` 可选。每一项包含 `id`、`label`、`command`、`copy`。有多项时安装器显示切换；没有 `tabs` 时展示原有 `blocks`。

### 2.3 `Section`

`sections` 是联合类型，当前支持：

- `features`：能力卡片。
- `compare`：问题 / 方案对比。
- `steps`：步骤与命令。
- `stats`：数字与 CTA。
- `qa`：问答 / 表格。
- `text`：自由 HTML 文本。
- `repo`：仓库卡片。
- `screenshots`：截图与图注。条目可选 `srcEn`；填写后中文界面用 `src`、英文界面用 `srcEn`，按 `html[lang]` 切换，`alt` 共用。区块可选 `viewports: false` 隐藏桌面 / 平板 / 手机切换与右侧状态，`plainHead: true` 只显示标题（不显示序号 / 眉标与右侧说明）。

新增区块类型属于数据契约变更，必须同次更新本文、`CHANGELOG.md`、渲染器与类型检查。

### 2.4 安装块复制行为

复制文本按这个顺序取值：当前 Tab 的 `copy`、安装块的 `copy`、去掉提示符后的可见命令。页面上若有装饰字符或注释，应提供 `copy`，确保用户拿到可执行命令。

复制按钮使用 `data-state="idle | loading | success | error"`。点击后先进入 `loading`（至少约 480 毫秒，文案「同步中 / Syncing…」），成功后进入 `success`（「已复制 ✓ / Copied ✓」），约 1.8 秒回到 `idle`。失败时进入 `error`（「请按 ⌘C / Press ⌘C」），安装命令会被选中。指令岛使用同一状态和同一组文案；每行的复制文本在渲染时写入该行按钮的 `data-copy-text`，取自构建期索引里对应项目的 `copy`：优先取该项目第一个 Tab 的 `copy`，否则取安装块 `copy`，再否则退回仓库地址。列表会按查询词过滤并重排，因此不能按行号回查索引。

### 2.5 首页扩展字段

`HomeProject` 可选：

| 字段 | 说明 |
| --- | --- |
| `tier` | `flagship`、`featured` 或 `compact`。不填时按分组摊平后的位置：前 2 个旗舰、其后 2 个重点、其余精密卡 |
| `schematic` | `playground`、`ide-acp`、`desktop` 或 `devtools`。只有旗舰卡会画出对应线框 |
| `banner` | 旗舰卡顶部大图路径，填写后优先于 `schematic`；图片放在 `.schematic` 的 162px 槽位内 |

`Stat` 可选 `sub` 与 `highlight`。`highlight: true` 时数字使用品牌琥珀色。

`HomeProject.meta` 与 `heroPanel.items[].meta` 的条目可以是字符串或 `{ zh, en }`；用后者时随界面语言切换（如「未发布 / Unreleased」）。

`HomeData.phrases` 与 `HomeData.marquee` 仍保留在类型和数据中，当前页面不渲染。`heroPanel.items[].tone` 同样保留，不决定颜色。

首页卡片的展示顺序由渲染器中的固定 slug 表决定，不是分组数组的原始顺序。未列入该表的新 slug 排在已排序卡片之后。现行顺序见 `docs/PRD.md`。

### 2.6 指令岛索引

`CommandEntry` 在构建期生成，字段为 `name`、`href`、`zh`、`en`、`tags`、`copy`。浏览器只对这份静态索引做匹配。新增项目页会自动进入索引，只要它已注册到 `projects` 数组。

## 3. 新增项目页

1. 新建 `src/data/projects/<slug>.ts`，导出满足 `ProjectPage` 的 `page`。
2. 在 `src/lib/pages.ts` 中导入并加入 `projects` 数组。
3. 新建 `projects/<slug>/index.html`；复制任意现有项目入口即可，正文仍由构建插件注入。
4. 在 `src/data/home.ts` 的 `projects.groups[].items` 中加入首页卡片。需要指定档位或线框时填写 `tier` 与 `schematic`。若要排进首页前部，同时把 slug 写入首页渲染器的固定顺序表，否则新卡会出现在已排序卡片之后。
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

- 直接打开或刷新首页时，在现有 Hero 星云里播放 Solaris Orbit 三幕入场：点火、过渡移交、Hero 落位。不使用全屏黑幕，也不记会话频控。从项目页返回首页时不播放，直接显示落位后的首屏；切换语言仍会重播三行主文案。
- 落位后主文案按三拍播放：`微光入夜`、`字句生星。`、`因好奇而起，在开源中生长。`。英文对应 `A glimmer enters the night.`、`Stars are born of words.`、`Born of curiosity, growing in the open.`。切换语言会重播这一段。
- `prefers-reduced-motion: reduce` 时跳过前两幕和逐字动画，星云光核与山脊直接就位，文案和指标数字直接显示终值。

### 4.2 指令岛与首页筛选

- `⌘K` / `Ctrl+K`、顶栏按钮和底部胶囊可打开指令岛。焦点不在输入控件中时，`/` 也可以打开。
- `Enter` 进入当前项目页。输入框没有选区时，`⌘C` / `Ctrl+C` 复制该项目安装命令。`Esc` 或点击遮罩关闭，并把焦点还给打开前的位置。
- 首页筛选的四个按钮只切换可见卡片和页眉说明，不写 URL，也不写入 `localStorage`。

### 4.3 页面转场

首页与项目页之间、项目页之间的站内跳转会经过极简幕布。幕布从顶栏下沿开始，铺满其余视口，背景是不透明的深黑曜色，中央只有三样东西：46px 的 Solaris Orbit、目标页面名称、一条 120px 的暖琥珀进度丝。

- 会拦截的跳转：项目卡片、首页列表、顶栏品牌与返回、页脚品牌、上一个 / 下一个项目，以及指令岛里选中的项目（点击或 `Enter`）。
- 不拦截：外链、`mailto:`、`target="_blank"`、下载、带 `⌘` / `Ctrl` / `Shift` / `Alt` 的点击，以及同一页里的锚点。
- 目标名称优先用链接上的 `data-transition-title`。没有该属性时，用指令岛索引里的项目名。回到首页时名称是 `Jove Rina`。
- 点击后把名称写入 `sessionStorage` 的 `jr_transition_target`，把时间写入 `jr_transition_at`。新页面只在 30 秒内承认这次跳转，承接幕布后即删除这两个键。
- 标准时序约 720ms。大约 340ms 时真正换页；新页面在幕布下退场，正文用约 380–420ms 从轻微下移和缩小回到原位。没有 hash 时滚动回到顶部；链接自带 hash 时滚到对应锚点。
- `prefers-reduced-motion: reduce` 时不显示幕布，点击后立即跳转。
- 浏览器前进、后退，或 `pageshow` 且 `persisted === true` 时，立刻去掉幕布并恢复页面可点。这是为了避免往返缓存把转场层留在页面上。

## 5. 静态资源

- `public/` 下文件会原样复制到 `dist/`。
- 浏览器图标放在 `public/` 根目录：`favicon-32x32.png`（32×32）、`favicon-64x64.png`（64×64）、`apple-touch-icon.png`（180×180）。三张都是背景透明的 Solaris Orbit。首页和各项目页用站点根路径引用。
- 项目截图建议放 `public/projects/<slug>/`。
- 引用路径使用站点根路径，例如 `/projects/rinova-devtools/panel-showcase.zh-CN.svg`。
- 新增图片时应提供有意义的中英文 alt 或图注；装饰性内容不得替代关键信息。

## 6. 部署

- 推送到 `main` 后，GitHub Actions 自动执行 `pnpm install --frozen-lockfile` 与 `pnpm build`。
- 构建产物 `dist/` 发布到 GitHub Pages。
- `public/CNAME` 保证自定义域名不变。

### 6.1 访问统计（Cloudflare Web Analytics）

- 统计走 Cloudflare 的手动模式：`vite.config.ts` 的 `analyticsPlugin()` 在构建期往每个 HTML 入口的 `</body>` 前注入 beacon 脚本。
- token 来源有两级：环境变量 `CF_BEACON_TOKEN` 非空时优先（CI 的值来自仓库变量 `Settings → Secrets and variables → Actions → Variables → CF_BEACON_TOKEN`），否则用 `vite.config.ts` 里的 `DEFAULT_BEACON_TOKEN`。
- 运行时白名单：内联脚本只在 `location.hostname === 'app.jove-rina.top'` 时才加载 `beacon.min.js`。本地用 `python3 -m http.server -d dist` 打开不会上报，可以放心验收。
- 本地验证注入是否生效：

  ```bash
  node node_modules/vite/bin/vite.js build
  grep -c cloudflareinsights dist/index.html   # 期望 1
  ```

- 轮换 token：在 Cloudflare「Web Analytics → Manage site」重新复制 snippet 里的 `token`，改 `DEFAULT_BEACON_TOKEN`，或建仓库变量 `CF_BEACON_TOKEN` 覆盖（后者不需要改代码）。
- beacon token 会随 HTML 暴露在页面源码里，这是官方设计；它不授予任何账号权限，但他人可以伪造上报。

## 7. 变更同步要求

以下变更必须与代码同次更新本文和 `CHANGELOG.md`：

- 新增或修改 `ProjectPage`、`Section`、`InstallBlock` 等数据契约。
- 修改新增项目页步骤、页面注册方式、静态资源路径规则。
- 修改 i18n 的语言集合、默认语言、存储键或切换行为。
- 修改指令岛索引字段、打开方式，或首页筛选是否写入 URL。
- 修改部署命令、构建入口或运行时脚本的使用方式。
- 修改统计接入方式：token 来源、hostname 白名单或注入点。
