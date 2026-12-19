import type { ProjectPage } from '../../lib/types'

export const page: ProjectPage = {
  slug: 'rinova-devtools',
  name: 'Rinova Devtools',
  title: 'Rinova Devtools — 框架无关的前端调试面板',
  description: {
    zh: '一行接入任意 Web 应用：环境配置、网络重放、存储、日志与快捷操作，内置中英双语、⌘K 命令面板和 5 套主题，UI 运行在 Shadow DOM。',
    en: 'A framework-agnostic debugging panel: config, request replay, storage, logs and actions — with built-in i18n, a ⌘K command palette and five themes, isolated in Shadow DOM.',
  },
  repo: 'https://github.com/rinova-studio/rinova-devtools',
  hero: {
    icon: 'panel-left',
    title: 'Rinova Devtools',
    sub: {
      zh: '框架无关的前端调试面板 —— 一行接入，配置、网络、存储、日志、快捷操作与插件扩展；1.0 带来双语界面、命令面板与 36 个内置组件',
      en: 'Framework-agnostic debugging panel — one line to mount config, network, storage, logs, actions and plugins. 1.0 adds bilingual UI, a command palette and 36 built-in components.',
    },
    badges: [
      { icon: 'package', text: 'v1.0.1' },
      { icon: 'shield-check', text: 'Shadow DOM', tone: 'green' },
      { icon: 'component', text: '36 Components', tone: 'cyan' },
      { icon: 'globe', text: 'Framework-agnostic', tone: 'pink' },
    ],
    facts: {
      version: 'v1.0.1',
      platform: { zh: '框架无关', en: 'Framework-agnostic' },
      stack: 'TypeScript · Shadow DOM',
      license: 'MIT',
      measure: {
        num: '124KB',
        label: { zh: '核心包 gzip', en: 'Core gzip' },
        sub: { zh: 'min · 含 36 内置组件', en: 'minified · 36 components' },
      },
    },
    secondary: {
      label: { zh: '在线体验 ↗', en: 'Live playground ↗' },
      href: 'https://devtools.jove-rina.top',
    },
    install: {
      title: { zh: '安装', en: 'Install' },
      copy: 'pnpm add @rinova/devtools\npnpm add @rinova/devtools-vue\npnpm add @rinova/devtools-react',
      blocks: [
        {
          kind: 'comment',
          text: { zh: 'npm 1.0.1 · Native / Vue 3 / React 18+', en: 'npm 1.0.1 · Native / Vue 3 / React 18+' },
        },
        { kind: 'code', text: 'pnpm add @rinova/devtools' },
        { kind: 'code', text: 'pnpm add @rinova/devtools-vue' },
        { kind: 'code', text: 'pnpm add @rinova/devtools-react' },
        { kind: 'gap' },
        { kind: 'comment', text: { zh: '一行接入', en: 'Mount in one line' } },
        { kind: 'code', text: "createDevtools({ appName: 'My App' }).mount()" },
        { kind: 'gap' },
        { kind: 'comment', text: { zh: 'Vue 3 适配器', en: 'Vue 3 adapter' } },
        { kind: 'code', text: "app.use(createVueDevtools({ appName: 'My App' }))" },
      ],
    },
  },
  nav: [
    { href: '#screenshots', label: { zh: '截图', en: 'Screens' } },
    { href: '#features', label: { zh: '特性', en: 'Features' } },
    { href: '#architecture', label: { zh: '架构', en: 'Architecture' } },
  ],
  sections: [
    {
      type: 'screenshots',
      id: 'screenshots',
      label: { zh: '界面', en: 'UI' },
      title: { zh: '界面', en: 'UI' },
      viewports: false,
      plainHead: true,
      items: [
        {
          src: '/projects/rinova-devtools/panel-showcase.zh-CN.svg',
          srcEn: '/projects/rinova-devtools/panel-showcase.en-US.svg',
          alt: 'Rinova Devtools 1.0 网络面板与内置组件',
          caption: { zh: '深色主题 · 网络面板', en: 'Dark theme · network panel' },
        },
      ],
    },
    {
      type: 'features',
      id: 'features',
      label: { zh: '特性', en: 'FEATURES' },
      title: { zh: '核心特性', en: 'Core Features' },
      desc: {
        zh: '内置面板与业务插件同构 —— 新增一个面板不超过 40 行',
        en: 'Built-in panels and business plugins share one API — a new panel takes ≤ 40 lines.',
      },
      cards: [
        {
          icon: 'component',
          title: { zh: '框架无关内核', en: 'Framework-agnostic' },
          desc: {
            zh: '内核只依赖 DOM，Vue / React / Svelte / 原生页面同一套能力；适配器只做生命周期与响应式桥接。',
            en: 'The core only depends on the DOM — Vue, React, Svelte and plain pages share it. Adapters just bridge lifecycle and reactivity.',
          },
        },
        {
          icon: 'shield-check',
          title: { zh: 'Shadow DOM 隔离', en: 'Shadow DOM Isolation' },
          desc: {
            zh: 'UI 运行在 Shadow DOM，宿主样式与组件库互不污染；无 UI 库、无 CSS 框架、无远程资源与遥测。',
            en: 'The UI lives in a Shadow DOM, so host styles and component libraries never collide. No UI kit, no CSS framework, no remote assets or telemetry.',
          },
        },
        {
          icon: 'languages',
          title: { zh: '中英双语', en: 'Built-in i18n' },
          desc: {
            zh: '面板、插件与 36 个组件内置 zh-CN / en-US 字典；setLocale 原地切换，可注册自定义语言与文案覆盖。',
            en: 'Every panel, plugin and the 36 components ship zh-CN / en-US dictionaries; setLocale switches in place, with custom locales and message overrides.',
          },
        },
        {
          icon: 'command',
          title: { zh: '⌘K 命令面板', en: 'Command palette' },
          desc: {
            zh: '检索并执行面板切换、快捷操作与配置定位；大小写、词序与全半角归一，带最近使用记录。',
            en: 'Find and run panel switches, actions and config fields; case-, word-order- and width-insensitive, with a recent group.',
          },
        },
        {
          icon: 'network',
          title: { zh: '网络面板', en: 'Network panel' },
          desc: {
            zh: '补丁 fetch 与 XMLHttpRequest，记录状态、耗时、请求 / 响应体；5 页签详情、复制 cURL 与可编辑重放。',
            en: 'Patches fetch and XMLHttpRequest, records status, timing and bodies; five-tab detail, copy as cURL and editable replay.',
          },
        },
        {
          icon: 'database',
          title: { zh: '存储与日志', en: 'Storage & logs' },
          desc: {
            zh: '查看、编辑 localStorage / sessionStorage，查看与删除 Cookie；JSON 格式化、图片预览，捕获 console 与未捕获异常。',
            en: 'Inspect and edit localStorage / sessionStorage, view and delete cookies; JSON formatting, image preview and console / uncaught-error capture.',
          },
        },
        {
          icon: 'swatch-book',
          title: { zh: '主题与像素角色', en: 'Themes & mascots' },
          desc: {
            zh: '5 套内置主题各含深浅两套，5 个像素角色（Bot / Faye / 王子 / 公主 / 肥猫）随状态做出反应，也支持自定义主题。',
            en: 'Five built-in themes with dark and light palettes, five pixel mascots (Bot / Faye / Prince / Princess / Cat) reacting to state, plus custom themes.',
          },
        },
        {
          icon: 'keyboard',
          title: { zh: '键盘与插件', en: 'Keyboard & plugins' },
          desc: {
            zh: '列表全键盘导航（方向键 / Home / End / PageUp / PageDown），内置面板即插件；任意技术栈用 render(container, ctx) 扩展。',
            en: 'Full keyboard navigation (arrows / Home / End / PageUp / PageDown); built-in panels are plugins, and any stack can extend via render(container, ctx).',
          },
        },
      ],
    },
    {
      type: 'text',
      id: 'architecture',
      label: { zh: '架构', en: 'ARCHITECTURE' },
      title: { zh: '为什么不是再写一个 Vue / React 组件？', en: 'Why not another Vue / React component?' },
      desc: { zh: '从业务组件里拆出来的可复用外壳', en: 'A reusable shell extracted from a business component.' },
      html: {
        zh: '内部的 DevTools 组件证明了两件事：业务开发真正高频需要的是<strong>贴着业务的环境配置、快捷切号、Mock 开关</strong>；而把 1600 行的 Vue / React 组件复制到下一个项目，会把路由、用户 store、登录接口和 UI 库一起带过去。Rinova Devtools 因此把边界钉死：内核只认 DOM，能力以插件为单元，适配器不超过 150 行；1.0 起三个包同版本发布，按 SemVer 演进。',
        en: 'An internal DevTools component proved two things: teams need <strong>environment switching, quick account changes and mock toggles next to the app</strong>, and copying a 1600-line Vue or React component to the next project drags routing, user stores, login APIs and UI libraries along. Rinova Devtools fixes the boundary: the core only knows the DOM, capabilities are plugins, adapters stay under 150 lines, and since 1.0 all three packages ship together under SemVer.',
      },
    },
  ],
  footer: { license: 'MIT' },
}
