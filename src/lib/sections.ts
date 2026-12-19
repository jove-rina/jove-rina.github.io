import { solaris, solarisGyro, solarisMini, solarisNav, solarisSlingshot } from './brand'
import { icon, githubIcon, type IconName } from './icons'
import { Loc, esc } from './loc'
import type { CommandEntry } from './command-index'
import type {
  Cta,
  InstallBlock,
  InstallPart,
  InstallTab,
  L10n,
  LocalText,
  ProjectPage,
  Section,
  Stage,
  Stat,
  Step,
  Screenshot,
} from './types'

const COPY: Record<string, L10n> = {
  'nav.home': { zh: '首页', en: 'Home' },
  'nav.projects': { zh: '项目', en: 'Projects' },
  'nav.focus': { zh: '核心', en: 'Focus' },
  'nav.about': { zh: '关于', en: 'About' },
  'nav.updates': { zh: '更新', en: 'Updates' },
  'nav.back': { zh: '返回首页', en: 'Home' },
  'footer.made': { zh: '开源 · 匠心工具', en: 'Open Source · Craft Tools' },
  'filter.all': { zh: '全部', en: 'All' },
  'filter.rinova': { zh: 'Rinova', en: 'Rinova' },
  'filter.skills': { zh: 'Hermes 技能', en: 'Hermes Skills' },
  'filter.ide': { zh: 'IDE 与扩展', en: 'IDE & Ext' },
  'cmd.placeholder': { zh: '搜索项目，或复制安装命令', en: 'Search projects or copy an install command' },
  'cmd.title': { zh: '快速指令', en: 'Quick command palette' },
  'cmd.empty': { zh: '没有匹配的项目', en: 'No matching projects' },
  'cmd.help': { zh: '↑↓ 选择 · Enter 打开 · ⌘C 复制 · Esc 关闭', en: '↑↓ select · Enter open · ⌘C copy · Esc close' },
  'cmd.jump': { zh: '⌘K 跳转', en: '⌘K Jump' },
  'ledger.live': { zh: '实时 · 公开构建', en: 'Live · Building in public' },
  'ledger.active': { zh: '进行中', en: 'Active' },
  'project.prev': { zh: '上一个项目', en: 'Previous Project' },
  'project.next': { zh: '下一个项目', en: 'Next Project' },
  'stage.desktop': { zh: '桌面', en: 'Desktop' },
  'stage.tablet': { zh: '平板', en: 'Tablet' },
  'stage.mobile': { zh: '手机', en: 'Mobile' },
  'stage.live': { zh: '实机画面', en: 'Live sandbox' },
  'install.copy': { zh: '复制', en: 'Copy' },
  'stage.sync': { zh: '同步中', en: 'SYNCING...' },
  'cmd.scan': { zh: '检索中', en: 'SCANNING' },
}

export function sharedDict(): Record<string, L10n> {
  return { ...COPY }
}

function langToggle(): string {
  return `<div class="lang-toggle" role="group" aria-label="Language" data-current="zh">
      <span class="lang-thumb" aria-hidden="true"></span>
      <button type="button" data-lang="zh" aria-pressed="true">中</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>`
}

function external(href: string): string {
  return href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''
}

export function sectionHead(
  loc: Loc,
  opts: {
    index: string
    labelKey: string
    label: L10n
    titleKey: string
    title: L10n
    descKey?: string
    desc?: L10n
    aside?: string
  },
): string {
  const aside = opts.aside ?? ''
  const desc = opts.desc && opts.descKey ? loc.el('p', opts.descKey, opts.desc, opts.aside ? 'section-lead' : 'section-aside') : ''
  return `<div class="section-head">
      <div class="section-head-copy">
        <div class="kicker"><span class="kicker-idx">${esc(opts.index)}</span><span class="kicker-slash">/</span>${loc.span(opts.labelKey, opts.label)}</div>
        ${loc.el('h2', opts.titleKey, opts.title)}
        ${opts.aside ? desc : ''}
      </div>
      ${opts.aside ? aside : desc}
    </div>`
}

export function renderHomeNav(loc: Loc): string {
  return `<nav class="nav" id="nav">
  <div class="nav-progress" aria-hidden="true"></div>
  <div class="nav-inner">
    <a href="/" class="nav-brand">${solarisNav()}<span class="nav-word">Rinova Studio</span></a>
    <div class="nav-links">
      <a href="#projects" ${loc.attr('nav.projects', COPY['nav.projects'])}>${COPY['nav.projects'].zh}</a>
      <a href="#updates" ${loc.attr('nav.updates', COPY['nav.updates'])}>${COPY['nav.updates'].zh}</a>
      <a href="#focus" ${loc.attr('nav.focus', COPY['nav.focus'])}>${COPY['nav.focus'].zh}</a>
      <a href="#about" ${loc.attr('nav.about', COPY['nav.about'])}>${COPY['nav.about'].zh}</a>
    </div>
    <div class="nav-tools">
      <button type="button" class="nav-chip cmd-trigger" data-cmd-open aria-haspopup="dialog" aria-expanded="false" aria-controls="cmdDialog">
        ${loc.span('cmd.jump', COPY['cmd.jump'])}
      </button>
      ${langToggle()}
      <a class="nav-chip" href="https://github.com/rinova-studio" target="_blank" rel="noopener">${githubIcon('ico ico-xs')}<span>GitHub</span></a>
    </div>
  </div>
</nav>`
}

export function renderProjectNav(loc: Loc, name: string): string {
  return `<nav class="nav" id="nav">
  <div class="nav-progress" aria-hidden="true"></div>
  <div class="nav-inner">
    <a href="/" class="nav-brand" data-transition-title="Rinova Studio">${solarisNav()}<span class="nav-word">Rinova Studio</span><span class="nav-sep">/</span><span class="nav-project">${esc(name)}</span></a>
    <div class="nav-tools">
      <button type="button" class="nav-chip cmd-trigger" data-cmd-open aria-haspopup="dialog" aria-expanded="false" aria-controls="cmdDialog">
        ${loc.span('cmd.jump', COPY['cmd.jump'])}
      </button>
      ${langToggle()}
      <a class="nav-chip" href="/" data-transition-title="Rinova Studio">${icon('arrow-left', 'ico ico-xs')} ${loc.span('nav.back', COPY['nav.back'])}</a>
    </div>
  </div>
</nav>`
}

const PORTAL_BOOT = `<script>(function(){try{var root=document.documentElement;if(!root.classList.contains('portal-arriving'))return;var title=root.getAttribute('data-portal-title')||'';var name=document.querySelector('[data-portal-name]');if(name)name.textContent=title;var veil=document.querySelector('[data-portal-veil]');if(veil){veil.classList.add('active');veil.setAttribute('aria-hidden','false')}var at=Number(sessionStorage.getItem('jr_transition_at')||0);var p=Math.max(0,Math.min(1,(Date.now()-at)/720));var eased=1-Math.pow(1-p,2.2);var fill=document.querySelector('[data-portal-fill]');if(fill)fill.style.transform='scaleX('+eased+')'}catch(e){}})()</script>`

export function renderMotionChrome(): string {
  return `<div class="portal-veil" data-portal-veil aria-live="polite" aria-hidden="true">
  <div class="portal-core">
    <div class="portal-loader">${solarisSlingshot()}</div>
    <div class="portal-title" data-portal-name></div>
    <div class="portal-track" aria-hidden="true"><div class="portal-fill" data-portal-fill></div></div>
  </div>
</div>
${PORTAL_BOOT}
<div class="transition-scanline" data-scanline aria-hidden="true"></div>`
}

export function renderFooter(loc: Loc, opts: { repo: string; license?: LocalText }): string {
  const repoLabel = opts.repo.replace('https://github.com/', '')
  return `<footer class="footer">
  <div class="footer-inner wrap">
    <a class="footer-brand" href="/" data-transition-title="Rinova Studio">${solaris(20)}<span>Rinova Studio</span></a>
    <p class="footer-meta">
      <span ${loc.attr('footer.made', COPY['footer.made'])}>${COPY['footer.made'].zh}</span>
      ${opts.license ? renderLocal(loc, 'footer.license', opts.license) : ''}
      <a href="${esc(opts.repo)}" target="_blank" rel="noopener">${esc(repoLabel)}</a>
    </p>
  </div>
</footer>`
}

export function renderCommandDock(loc: Loc, entries: CommandEntry[]): string {
  const json = JSON.stringify(entries).replace(/</g, '\\u003c')
  return `<div class="cmd-dock">
  <button type="button" class="cmd-pill" data-cmd-open aria-haspopup="dialog" aria-expanded="false" aria-controls="cmdDialog">
    <span class="cmd-dot" aria-hidden="true"></span>
    <span class="cmd-placeholder" ${loc.attr('cmd.placeholder', COPY['cmd.placeholder'])}>${COPY['cmd.placeholder'].zh}</span>
    <kbd class="cmd-kbd" data-cmd-kbd>⌘K</kbd>
  </button>
</div>
<div class="cmd-layer" data-cmd-layer hidden>
  <div class="cmd-backdrop" data-cmd-close></div>
  <div class="cmd-dialog" id="cmdDialog" role="dialog" aria-modal="true" aria-labelledby="cmdTitle">
    <h2 id="cmdTitle" class="visually-hidden" ${loc.attr('cmd.title', COPY['cmd.title'])}>${COPY['cmd.title'].zh}</h2>
    <div class="cmd-search">
      <span class="cmd-dot" aria-hidden="true"></span>
      <input id="cmdInput" class="cmd-input" data-cmd-input type="text" role="combobox" aria-expanded="true" aria-controls="cmdList" aria-autocomplete="list" autocomplete="off" spellcheck="false" />
      <span class="cmd-scan" data-cmd-scan hidden>${solarisGyro(true)}<span ${loc.attr('cmd.scan', COPY['cmd.scan'])}>${COPY['cmd.scan'].zh}</span></span>
    </div>
    <ul id="cmdList" class="cmd-list" role="listbox" data-cmd-list></ul>
    <p class="cmd-empty" data-cmd-empty hidden ${loc.attr('cmd.empty', COPY['cmd.empty'])}>${COPY['cmd.empty'].zh}</p>
    <p class="cmd-help" ${loc.attr('cmd.help', COPY['cmd.help'])}>${COPY['cmd.help'].zh}</p>
  </div>
</div>
<p class="visually-hidden" aria-live="polite" data-copy-live></p>
<script id="command-index" type="application/json">${json}</script>`
}

function renderLocal(loc: Loc, key: string, value: LocalText, cls?: string): string {
  if (typeof value === 'string') return `<span${cls ? ` class="${cls}"` : ''}>${esc(value)}</span>`
  return loc.span(key, value, cls)
}

function chipLocal(loc: Loc, key: string, value: LocalText): string {
  if (typeof value === 'string') return `<span class="chip">${esc(value)}</span>`
  return loc.span(key, value, 'chip')
}

function installMark(install: ProjectPage['hero']['install']): string {
  if (install.mark) return install.mark
  const blob = [
    install.copy ? localText(install.copy) : '',
    ...(install.tabs ?? []).map((tab) => `${localText(tab.label)} ${localText(tab.command)}`),
    ...install.blocks.map((block) => (block.kind === 'code' ? block.text : block.kind === 'comment' ? block.text.en : '')),
  ].join(' ')
  if (/hermes skills/i.test(blob)) return 'HERMES SKILL'
  if (/marketplace\.visualstudio|\.vsix/i.test(blob)) return 'VSIX'
  if (/chrome:\/\/extensions|manifest v3/i.test(blob)) return 'EXTENSION'
  if (/\/releases/i.test(blob)) return 'RELEASE'
  if (/pnpm|npm|bun/.test(blob)) return 'PNPM'
  return 'TERMINAL'
}

function localText(value: LocalText): string {
  return typeof value === 'string' ? value : value.zh
}

function textLines(value: string): string[] {
  return value.split('\n').filter((line) => line.trim().length > 0)
}

function commandLines(command: string): string {
  const lines = textLines(command)
  if (!lines.length) return ''
  return lines
    .map((line) => `<div class="install-line"><span class="prompt">$</span> <span class="install-command">${esc(line)}</span></div>`)
    .join('')
}

function shellPanelLines(loc: Loc, key: string, command: LocalText): string {
  if (typeof command === 'string') return commandLines(command)
  const zh = textLines(command.zh)
  const en = textLines(command.en)
  const count = Math.max(zh.length, en.length)
  return Array.from({ length: count }, (_, i) => {
    const line = loc.span(`${key}.${i}`, { zh: zh[i] ?? '', en: en[i] ?? '' }, 'install-command')
    return `<div class="install-line"><span class="prompt">$</span> ${line}</div>`
  }).join('')
}

function promptPanelLines(loc: Loc, key: string, command: LocalText, previewLines?: number): string {
  if (typeof command === 'string' && !previewLines) {
    return textLines(command).map((line) => `<span class="install-prompt-line">${esc(line)}</span>`).join('')
  }
  const zh = textLines(typeof command === 'string' ? command : command.zh)
  const en = textLines(typeof command === 'string' ? command : command.en)
  const lines = Array.from({ length: Math.max(zh.length, en.length) }, (_, i) =>
    loc.span(`${key}.${i}`, { zh: zh[i] ?? '', en: en[i] ?? '' }, 'install-prompt-line'),
  )
  if (!previewLines || lines.length <= previewLines) return lines.join('')
  return `${lines.slice(0, previewLines).join('')}
    <details class="prompt-more">
      <summary>
        ${loc.span(key + '.expand', { zh: '展开全文', en: 'Show full prompt' }, 'prompt-expand')}
        ${loc.span(key + '.collapse', { zh: '收起全文', en: 'Show less' }, 'prompt-collapse')}
      </summary>
      ${lines.slice(previewLines).join('')}
    </details>`
}

function shellLines(code: string): string {
  return code
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line) => `<span class="cmd-line"><span class="prompt">$</span>${esc(line)}</span>`)
    .join('\n')
}

function attr(value: string): string {
  return esc(value).replace(/\r?\n/g, '&#10;')
}

export function renderInstall(loc: Loc, install: ProjectPage['hero']['install']): string {
  const tabs = install.tabs ?? []
  const active = tabs[0]
  const copyText = active ? '' : install.copy || ''
  const body = active
    ? tabs.map((tab, i) => renderInstallPanel(loc, tab, i)).join('')
    : install.blocks.map((block, i) => renderInstallBlock(block, loc, i)).join('')
  const preview = tabs.length === 1 && active?.previewLines
  const tabsHtml = tabs.length && !preview
    ? `<div class="install-tabs" role="tablist" data-install-tabs>
        <span class="tab-thumb" aria-hidden="true"></span>
        ${tabs
          .map(
            (tab, i) =>
              `<button type="button" class="install-tab" role="tab" data-install-tab data-kind="${tab.kind ?? 'shell'}" aria-selected="${i === 0 ? 'true' : 'false'}">${typeof tab.label === 'string' ? esc(tab.label) : loc.span(`install.tab${i}`, tab.label)}</button>`,
          )
          .join('')}
      </div>`
    : `<span class="install-mark">${esc(installMark(install))}</span>`
  return `<div class="vb-cmd-pane" id="install" data-install>
    <div class="vb-pane-bar">
      ${tabsHtml}
      <button class="copy-btn" type="button" data-copy data-state="idle"${active ? ' data-copy-panel' : ''}${copyText ? ` data-copy-text="${attr(copyText)}"` : ''}>
        ${solarisMini()}
        <span class="copy-label">${COPY['install.copy'].zh}</span>${preview ? loc.span('install.full', { zh: '复制全文', en: 'Copy full prompt' }, 'copy-full') : ''}
      </button>
    </div>
    <div class="vb-cmd-body install-body" data-install-body>${body}</div>
  </div>`
}

function renderInstallPanel(loc: Loc, tab: InstallTab, index: number): string {
  const kind = tab.kind ?? 'shell'
  const key = `install.tab${index}.cmd`
  const code = kind === 'prompt' ? promptPanelLines(loc, key, tab.command, tab.previewLines) : shellPanelLines(loc, key, tab.command)
  const hint = tab.hint ? loc.el('p', `install.tab${index}.hint`, tab.hint, 'install-hint') : ''
  return `<div class="install-panel" data-install-panel="${index}"${index === 0 ? '' : ' hidden'}>${code}${hint}</div>`
}

function renderInstallBlock(block: InstallBlock, loc: Loc, index: number): string {
  switch (block.kind) {
    case 'comment':
      return `<div class="install-note"># ${loc.span(`install.b${index}.comment`, block.text)}</div>`
    case 'code':
      return `<div class="install-line"><span class="prompt">$</span> <span class="${block.cls ?? 'install-command'}">${block.text}</span></div>`
    case 'inline':
      return `<div class="install-note">${block.parts.map((part, j) => renderPart(part, loc, `install.b${index}.p${j}`)).join('')}</div>`
    case 'gap':
      return ''
  }
}

function renderPart(part: InstallPart, loc: Loc, key: string): string {
  if (typeof part === 'string') return part
  const inner = loc.span(key, part.text)
  if (part.href) return `<a href="${esc(part.href)}" target="_blank" rel="noopener">${inner}</a>`
  return part.cls ? `<span class="${part.cls}">${inner}</span>` : inner
}

function renderStage(loc: Loc, stage: Stage): string {
  if (stage.nodes.length !== 3 || stage.nodes.some((node) => node.lines.length !== 3)) return ''
  const mode = stage.mode
  const active = mode === 'pipeline' ? 1 : 0
  const head = mode === 'pipeline' ? 'PIPELINE' : 'MODULES'
  const nodes = stage.nodes
    .map((node, index) => {
      const on = index === active
      return `<button type="button" class="pipe-node${on ? ' active' : ''}" data-stage-node="${index}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="node-idx">${String(index + 1).padStart(2, '0')}</span>
        ${renderLocal(loc, `inspect.${index}.title`, node.title, 'node-title')}
      </button>`
    })
    .join('')
  const panes = stage.nodes
    .map((node, index) => {
      const lines = node.lines
        .map((line, lineIndex) => renderLocal(loc, `inspect.${index}.line${lineIndex}`, line, 'code-line'))
        .join('')
      return `<div class="inspector-pane" data-stage-pane="${index}"${index === active ? '' : ' hidden'}>
        ${renderLocal(loc, `inspect.${index}.object`, node.object, 'inspector-bar')}
        <div class="inspector-body">${lines}</div>
        ${renderLocal(loc, `inspect.${index}.summary`, node.summary, 'inspector-foot')}
      </div>`
    })
    .join('')
  return `<aside class="stage-card specular-card" data-inspector data-mode="${mode}" data-active="${active}">
    <div class="stage-head">${head}</div>
    <div class="pipe-bus" role="group" aria-label="${head}">${nodes}</div>
    <div class="inspector">${panes}</div>
  </aside>`
}

function factValue(loc: Loc, key: string, value: LocalText, cls: string): string {
  return renderLocal(loc, key, value, cls)
}

export function renderDetailHero(loc: Loc, page: ProjectPage): string {
  const facts = page.hero.facts
  const secondary = page.hero.secondary
  const anchors = page.nav
    .map((link, index) => {
      const key = `anchor.${link.href.replace('#', '')}`
      const sep = index === 0 ? '' : '<span aria-hidden="true">·</span>'
      return `${sep}<a href="${esc(link.href)}" ${loc.attr(key, link.label)}>${link.label.zh}</a>`
    })
    .join('')
  const secondaryHtml = secondary
    ? `<a class="pill-btn amber" href="${esc(secondary.href)}" target="_blank" rel="noopener" ${loc.attr('hero.secondary', secondary.label)}>${secondary.label.zh}</a>`
    : ''
  return `<header class="detail-hero"${page.slug === 'rinova-skills' ? ' id="collection"' : ''}>
  <div class="hero-backdrop" aria-hidden="true">
    <div class="css-nebula-glow"></div>
    <svg class="orbital-arcs" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <radialGradient id="detail-arc-fade" cx="55%" cy="28%" r="58%">
          <stop offset="0%" stop-color="#E8A855" stop-opacity="0.18"/>
          <stop offset="55%" stop-color="#F4F4F6" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="760" cy="140" r="240" stroke="url(#detail-arc-fade)" stroke-width="1"/>
      <circle cx="760" cy="140" r="390" stroke="url(#detail-arc-fade)" stroke-width="1" stroke-dasharray="6 10"/>
    </svg>
    <div class="hero-mask"></div>
  </div>
  <div class="wrap">
    <div class="vb-head">
      <div>
        <h1 class="vb-title">${esc(page.hero.title)}</h1>
        ${loc.el('p', 'hero.sub', page.hero.sub, 'vb-sub')}
      </div>
      <div class="vb-actions">
        <a class="pill-btn" href="${esc(page.repo)}" target="_blank" rel="noopener">GitHub ↗</a>
        ${secondaryHtml}
      </div>
    </div>
    <div class="vb-strip"${page.slug === 'rinova-skills' ? ' id="start"' : ''}>
      ${renderInstall(loc, page.hero.install)}
      <div class="vb-meta-pane">
        <dl class="vb-meta-grid">
          <div><dt class="vb-kv-k">VERSION</dt><dd class="vb-kv-v amber">${esc(facts.version)}</dd></div>
          <div><dt class="vb-kv-k">PLATFORM</dt>${factValue(loc, 'hero.platform', facts.platform, 'vb-kv-v')}</div>
          <div><dt class="vb-kv-k">STACK</dt>${factValue(loc, 'hero.stack', facts.stack, 'vb-kv-v')}</div>
          <div><dt class="vb-kv-k">LICENSE</dt>${factValue(loc, 'hero.license', facts.license, 'vb-kv-v')}</div>
          ${facts.measure ? `<div class="vb-measure"><div class="vb-kv-v amber">${esc(facts.measure.num)}</div>${loc.el('div', 'hero.measure', facts.measure.label, 'vb-measure-label')}${facts.measure.sub ? loc.el('div', 'hero.measure.sub', facts.measure.sub, 'vb-measure-sub') : ''}</div>` : ''}
        </dl>
        ${anchors ? `<nav class="vb-anchors" aria-label="JUMP"><span class="vb-jump">JUMP</span>${anchors}</nav>` : ''}
      </div>
    </div>
  </div>
</header>`
}

export function renderInspectSection(loc: Loc, page: ProjectPage): string {
  if (!page.stage) return ''
  const stage = renderStage(loc, page.stage)
  if (!stage) return ''
  return `<section class="section" id="inspect"><div class="wrap">${stage}</div></section>`
}

function header(s: { label?: L10n; title: L10n; desc?: L10n; aside?: string }, loc: Loc, base: string, index: number): string {
  if (!s.title) return ''
  return sectionHead(loc, {
    index: String(index + 1).padStart(2, '0'),
    labelKey: `${base}.label`,
    label: s.label ?? { zh: '章节', en: 'SECTION' },
    titleKey: `${base}.title`,
    title: s.title,
    descKey: s.desc ? `${base}.desc` : undefined,
    desc: s.desc,
    aside: s.aside ? `<div class="section-aside-note">${esc(s.aside)}</div>` : undefined,
  })
}

function shotImg(shot: Screenshot, lazy = false): string {
  const lazyAttr = lazy ? ' loading="lazy"' : ''
  const zh = `<img src="${esc(shot.src)}" alt="${esc(shot.alt)}"${lazyAttr} />`
  if (!shot.srcEn) return zh
  return `<img class="shot-lang--zh" src="${esc(shot.src)}" alt="${esc(shot.alt)}"${lazyAttr} /><img class="shot-lang--en" src="${esc(shot.srcEn)}" alt="${esc(shot.alt)}"${lazyAttr} />`
}

export function renderSection(s: Section, loc: Loc, index: number): string {
  const base = s.id ?? `s${index}`
  switch (s.type) {
    case 'features':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="feature-grid">
      ${s.cards
        .map((card, i) => {
          const tag = card.title.en.split(/[^A-Za-z0-9]+/).filter(Boolean)[0]?.toUpperCase() ?? 'ITEM'
          return `<article class="cap-card reveal">
        <div class="cap-kicker">${String(i + 1).padStart(2, '0')} // ${esc(tag)}</div>
        <div class="cap-icon">${icon(card.icon)}</div>
        ${loc.el('h3', `${base}.card${i + 1}.title`, card.title)}
        ${loc.el('p', `${base}.card${i + 1}.desc`, card.desc)}
      </article>`
        })
        .join('')}
    </div>
  </div>
</section>`
    case 'compare': {
      const problem = s.cards.find((card) => card.tone === 'problem') ?? s.cards[0]
      const solution = s.cards.find((card) => card.tone === 'solution') ?? s.cards[1] ?? s.cards[0]
      const cardHtml = (card: typeof problem, i: number, kind: 'legacy' | 'atelier') => `<article class="evo-card evo-${kind} reveal">
        <div class="evo-label">${loc.span(`${base}.card${i + 1}.label`, card.label)}</div>
        ${loc.el('h3', `${base}.card${i + 1}.title`, card.title)}
        ${loc.el('p', `${base}.card${i + 1}.desc`, card.desc)}
      </article>`
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="evolution">
      ${cardHtml(problem, 0, 'legacy')}
      <div class="evo-bridge" aria-hidden="true"><span class="evo-line"></span><span class="evo-pulse"></span></div>
      ${cardHtml(solution, 1, 'atelier')}
    </div>
  </div>
</section>`
    }
    case 'steps':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="workflow-list">
      ${s.steps.map((step, i) => renderStep(step, loc, base, i)).join('')}
    </div>
  </div>
</section>`
    case 'stats':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${s.title ? header({ label: s.label, title: s.title, desc: s.desc }, loc, base, index) : ''}
    ${statsRow(s.stats, loc, base)}
    ${s.ctas?.length ? `<div class="cta-row">${s.ctas.map((cta, i) => renderCta(cta, loc, base, i)).join('')}</div>` : ''}
  </div>
</section>`
    case 'qa':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    ${statsRow(s.stats, loc, base)}
    <div class="qa-table-wrap reveal">
      <table class="qa-table">
        <thead><tr>${s.table.head.map((cell, i) => `<th ${loc.attr(`${base}.th${i}`, cell)}>${cell.zh}</th>`).join('')}</tr></thead>
        <tbody>
          ${s.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
          ${s.table.final ? `<tr class="round-final">${s.table.final.map((cell) => `<td>${cell}</td>`).join('')}</tr>` : ''}
        </tbody>
      </table>
    </div>
  </div>
</section>`
    case 'protocol':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="protocol-grid">
      ${s.cards
        .map(
          (card, i) => `<article class="protocol-card reveal">
        <div class="protocol-num">${String(i + 1).padStart(2, '0')}</div>
        ${loc.el('h3', `${base}.card${i + 1}.title`, card.title)}
        ${loc.el('p', `${base}.card${i + 1}.desc`, card.desc)}
      </article>`,
        )
        .join('')}
    </div>
    ${s.quote ? loc.el('blockquote', `${base}.quote`, s.quote, 'protocol-quote') : ''}
  </div>
</section>`
    case 'skill':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <article class="skill-card reveal">
      <div class="skill-main">
        <div class="skill-top">
          <span class="skill-icon" aria-hidden="true">${icon('users')}</span>
          <span class="skill-name">${esc(s.skill.name)}</span>
          <span class="chip amber">${esc(s.skill.version)}</span>
          <span class="chip">${esc(s.skill.license)}</span>
        </div>
        ${loc.el('p', `${base}.skill.desc`, s.skill.desc, 'skill-desc')}
        <div class="skill-meta">${s.skill.meta.map((item, i) => chipLocal(loc, `${base}.skill.meta${i}`, item)).join('')}</div>
        ${s.skill.note ? loc.el('p', `${base}.skill.note`, s.skill.note, 'skill-note') : ''}
      </div>
      <div class="skill-side">
        <div class="side-label">${loc.span(`${base}.skill.flowLabel`, s.skill.flowLabel)}</div>
        ${s.skill.flow
          .map(
            (step, i) => `<div class="flow-step">
          <div class="flow-num">${String(i + 1).padStart(2, '0')}</div>
          <div>
            ${loc.el('h4', `${base}.skill.flow${i + 1}.title`, step.title)}
            ${loc.el('p', `${base}.skill.flow${i + 1}.desc`, step.desc)}
          </div>
        </div>`,
          )
          .join('')}
      </div>
    </article>
  </div>
</section>`
    case 'presets':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="preset-grid">
      ${s.cards
        .map(
          (card, i) => `<article class="preset-card reveal">
        <div class="preset-name">${esc(card.name)}</div>
        <div class="role-chain">${card.roles
          .map((role, j) => `${j ? '<span class="role-arrow" aria-hidden="true">→</span>' : ''}${loc.span(`${base}.card${i + 1}.role${j}`, role, 'role-chip')}`)
          .join('')}</div>
        ${loc.el('p', `${base}.card${i + 1}.desc`, card.desc)}
        <div class="preset-foot">${esc(card.foot)}</div>
      </article>`,
        )
        .join('')}
    </div>
  </div>
</section>`
    case 'commands':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="upgrade-grid">
      ${s.boxes
        .map(
          (box, i) => `<div class="cmd-box reveal">
        <div class="cmd-box-head"><span>${loc.span(`${base}.box${i + 1}.title`, box.title)}</span><span>${esc(box.tag)}</span></div>
        <pre>${shellLines(box.code)}</pre>
      </div>`,
        )
        .join('')}
    </div>
    ${s.note ? loc.el('p', `${base}.note`, s.note, 'upgrade-note') : ''}
  </div>
</section>`
    case 'env':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="env-grid">
      ${s.rows
        .map(
          (row, i) => `<div class="env-row reveal">
        <div class="env-k">${loc.span(`${base}.row${i + 1}.key`, row.key)}</div>
        ${loc.el('div', `${base}.row${i + 1}.value`, row.value, 'env-v')}
      </div>`,
        )
        .join('')}
    </div>
    ${s.note ? loc.el('p', `${base}.note`, s.note, 'env-note') : ''}
  </div>
</section>`
    case 'text':
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <div class="prose-panel reveal">${loc.el('div', `${base}.body`, s.html, 'prose')}</div>
  </div>
</section>`
    case 'repo':
      return `<section class="section">
  <div class="wrap">
    <a class="repo-card reveal" href="${esc(s.href)}" target="_blank" rel="noopener">
      <div>
        <div class="kicker">${loc.span(`${base}.label`, s.label)}</div>
        <div class="repo-name">${esc(s.name)}</div>
      </div>
      <span class="repo-go">GitHub ${icon('arrow-up-right', 'ico ico-xs')}</span>
    </a>
  </div>
</section>`
    case 'screenshots': {
      const [primary, ...rest] = s.items
      if (!primary) return ''
      const caption = primary.caption
      const showViewports = s.viewports !== false
      const head = s.plainHead
        ? `<div class="section-head is-plain"><div class="section-head-copy">${loc.el('h2', `${base}.title`, s.title)}</div></div>`
        : header(s, loc, base, index)
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${head}
    <figure class="stage specular-card reveal" data-stage>
      <div class="stage-bar${showViewports ? '' : ' is-plain'}">
        <span class="stage-file">${caption ? loc.span(`${base}.cap0`, caption) : esc(primary.alt)}</span>
        ${
          showViewports
            ? `<div class="viewport-switch" role="group" aria-label="Viewport">
          <span class="vp-thumb" aria-hidden="true"></span>
          <button type="button" data-viewport-btn data-viewport="desktop" aria-pressed="true">${loc.span('stage.desktop', COPY['stage.desktop'])}</button>
          <button type="button" data-viewport-btn data-viewport="tablet" aria-pressed="false">${loc.span('stage.tablet', COPY['stage.tablet'])}</button>
          <button type="button" data-viewport-btn data-viewport="mobile" aria-pressed="false">${loc.span('stage.mobile', COPY['stage.mobile'])}</button>
        </div>
        <span class="stage-status"><i class="pulse-dot"></i>${loc.span('stage.live', COPY['stage.live'])}</span>`
            : ''
        }
      </div>
      <div class="stage-frame" data-stage-frame data-viewport="desktop">
        <div class="stage-loader">${solarisSlingshot()}<span class="stage-loader-label" ${loc.attr('stage.sync', COPY['stage.sync'])}>${COPY['stage.sync'].zh}</span></div>
        <div class="stage-shot">${shotImg(primary)}</div>
      </div>
    </figure>
    ${
      rest.length
        ? `<div class="shot-grid">${rest
            .map(
              (shot, i) => `<figure class="shot-card reveal">
          ${shotImg(shot, true)}
          ${shot.caption ? `<figcaption ${loc.attr(`${base}.cap${i + 1}`, shot.caption)}>${shot.caption.zh}</figcaption>` : ''}
        </figure>`,
            )
            .join('')}</div>`
        : ''
    }
  </div>
</section>`
    }
  }
}

function renderStep(step: Step, loc: Loc, base: string, i: number): string {
  return `<article class="workflow-step reveal">
    <div class="step-num">${String(i + 1).padStart(2, '0')}</div>
    <div class="step-body">
      ${loc.el('h3', `${base}.step${i + 1}.title`, step.title)}
      ${step.desc ? loc.el('p', `${base}.step${i + 1}.desc`, step.desc) : ''}
      ${step.code ? `<div class="step-code">${step.code}</div>` : ''}
    </div>
  </article>`
}

function statsRow(stats: Stat[], loc: Loc, base: string): string {
  return `<div class="stats-row">
    ${stats
      .map(
        (stat, i) => `<article class="stat-card reveal">
      <div class="num${stat.highlight ? ' is-amber' : ''}">${esc(stat.num)}</div>
      ${loc.el('div', `${base}.stat${i + 1}.label`, stat.label, 'label')}
      ${stat.sub ? loc.el('div', `${base}.stat${i + 1}.sub`, stat.sub, 'sub') : ''}
    </article>`,
      )
      .join('')}
  </div>`
}

function renderCta(cta: Cta, loc: Loc, base: string, index: number): string {
  const iconHtml = cta.icon ? icon(cta.icon, 'ico ico-sm') : ''
  return `<a href="${esc(cta.href)}" class="btn-${cta.kind} magnetic"${external(cta.href)}>${iconHtml}${loc.span(`${base}.cta${index}`, cta.label)}</a>`
}

export function renderProjectSwitch(
  loc: Loc,
  neighbours?: { prev?: { name: string; href: string }; next?: { name: string; href: string } },
): string {
  if (!neighbours?.prev && !neighbours?.next) return ''
  const prev = neighbours.prev
    ? `<a class="switch-card" href="${esc(neighbours.prev.href)}" data-transition-title="${esc(neighbours.prev.name)}">
        <span class="kicker">${icon('arrow-left', 'ico ico-xs')} ${loc.span('project.prev', COPY['project.prev'])}</span>
        <span class="switch-name">${esc(neighbours.prev.name)}</span>
      </a>`
    : '<span></span>'
  const next = neighbours.next
    ? `<a class="switch-card is-next" href="${esc(neighbours.next.href)}" data-transition-title="${esc(neighbours.next.name)}">
        <span class="kicker">${loc.span('project.next', COPY['project.next'])} ${icon('arrow-right', 'ico ico-xs')}</span>
        <span class="switch-name">${esc(neighbours.next.name)}</span>
      </a>`
    : '<span></span>'
  return `<nav class="project-switch wrap" aria-label="Project navigation">${prev}${next}</nav>`
}

export { githubIcon, icon }
export type { IconName }
