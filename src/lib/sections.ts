import { solaris, solarisGyro, solarisMini, solarisSlingshot } from './brand'
import { icon, githubIcon, type IconName } from './icons'
import { Loc, esc } from './loc'
import type { CommandEntry } from './command-index'
import type {
  Cta,
  InstallBlock,
  InstallPart,
  L10n,
  LocalText,
  ProjectPage,
  Section,
  Stat,
  Step,
  Topology,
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
  'topo.kicker': { zh: '数据流', en: 'Data flow' },
  'install.copy': { zh: '复制', en: 'Copy' },
  'stage.sync': { zh: '同步中', en: 'SYNCING...' },
  'cmd.scan': { zh: '检索中', en: 'SCANNING' },
  'topo.derive': { zh: '推导中', en: 'DERIVING' },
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
    <a href="/" class="nav-brand">${solaris(26)}<span class="nav-word">Jove Rina</span></a>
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
      <a class="nav-chip" href="https://github.com/jove-rina" target="_blank" rel="noopener">${githubIcon('ico ico-xs')}<span>GitHub</span></a>
    </div>
  </div>
</nav>`
}

export function renderProjectNav(loc: Loc, name: string): string {
  return `<nav class="nav" id="nav">
  <div class="nav-progress" aria-hidden="true"></div>
  <div class="nav-inner">
    <a href="/" class="nav-brand">${solaris(26)}<span class="nav-word">Jove Rina</span><span class="nav-sep">/</span><span class="nav-project">${esc(name)}</span></a>
    <div class="nav-tools">
      <button type="button" class="nav-chip cmd-trigger" data-cmd-open aria-haspopup="dialog" aria-expanded="false" aria-controls="cmdDialog">
        ${loc.span('cmd.jump', COPY['cmd.jump'])}
      </button>
      ${langToggle()}
      <a class="nav-chip" href="/">${icon('arrow-left', 'ico ico-xs')} ${loc.span('nav.back', COPY['nav.back'])}</a>
    </div>
  </div>
</nav>`
}

export function renderMotionChrome(): string {
  return `<div class="transition-veil" data-transition-veil aria-hidden="true"></div>
<div class="transition-scanline" data-scanline aria-hidden="true"></div>`
}

export function renderFooter(loc: Loc, opts: { repo: string; license?: string }): string {
  const repoLabel = opts.repo.replace('https://github.com/', '')
  return `<footer class="footer">
  <div class="footer-inner wrap">
    <a class="footer-brand" href="/">${solaris(20)}<span>Jove Rina</span></a>
    <p class="footer-meta">
      <span ${loc.attr('footer.made', COPY['footer.made'])}>${COPY['footer.made'].zh}</span>
      ${opts.license ? `<span>${esc(opts.license)}</span>` : ''}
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

function installMark(install: ProjectPage['hero']['install']): string {
  if (install.mark) return install.mark
  const blob = [
    install.copy ?? '',
    ...(install.tabs ?? []).map((tab) => `${tab.label} ${tab.command}`),
    ...install.blocks.map((block) => (block.kind === 'code' ? block.text : block.kind === 'comment' ? block.text.en : '')),
  ].join(' ')
  if (/hermes skills/i.test(blob)) return 'HERMES SKILL'
  if (/marketplace\.visualstudio|\.vsix/i.test(blob)) return 'VSIX'
  if (/chrome:\/\/extensions|manifest v3/i.test(blob)) return 'EXTENSION'
  if (/\/releases/i.test(blob)) return 'RELEASE'
  if (/pnpm|npm|bun/.test(blob)) return 'PNPM'
  return 'TERMINAL'
}

function commandLines(command: string): string {
  const lines = command.split('\n').filter((line) => line.trim().length > 0)
  if (!lines.length) return ''
  return lines
    .map((line) => `<div class="install-line"><span class="prompt">$</span> <span class="install-command">${esc(line)}</span></div>`)
    .join('')
}

function attr(value: string): string {
  return esc(value).replace(/\r?\n/g, '&#10;')
}

export function renderInstall(loc: Loc, install: ProjectPage['hero']['install']): string {
  const tabs = install.tabs ?? []
  const active = tabs[0]
  const copyText = active?.copy || install.copy || ''
  const body = active ? commandLines(active.command) : install.blocks.map((block, i) => renderInstallBlock(block, loc, i)).join('')
  const tabsHtml = tabs.length
    ? `<div class="install-tabs" role="tablist" data-install-tabs>
        <span class="tab-thumb" aria-hidden="true"></span>
        ${tabs
          .map(
            (tab, i) =>
              `<button type="button" class="install-tab" role="tab" data-install-tab data-command="${attr(tab.command)}" data-copy="${attr(tab.copy)}" aria-selected="${i === 0 ? 'true' : 'false'}">${esc(tab.label)}</button>`,
          )
          .join('')}
      </div>`
    : `<span class="install-mark">${esc(installMark(install))}</span>`
  return `<div class="install-box" id="install" data-install>
    <div class="install-header">
      ${tabsHtml}
      <button class="copy-btn" type="button" data-copy data-state="idle"${copyText ? ` data-copy-text="${attr(copyText)}"` : ''}>
        ${solarisMini()}
        <span class="copy-label">${COPY['install.copy'].zh}</span>
      </button>
    </div>
    <div class="install-body" data-install-body>${body}</div>
  </div>`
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

function fallbackTopology(page: ProjectPage): Topology {
  const features = page.sections.find((section) => section.type === 'features')
  const cards = features && features.type === 'features' ? features.cards.slice(0, 3) : []
  const outputs = cards.length
    ? cards.map((card, index) => ({ title: card.title, subtitle: card.desc, active: index === 0 }))
    : page.hero.badges.slice(0, 3).map((badge, index) => ({ title: badge.text, active: index === 0 }))
  return {
    source: { tag: 'SOURCE', title: page.hero.badges[0]?.text || page.name },
    outputs: outputs.length ? outputs : [{ title: page.name, active: true }],
  }
}

function localPair(value: LocalText | undefined): { zh: string; en: string } {
  if (!value) return { zh: '', en: '' }
  if (typeof value === 'string') return { zh: value, en: value }
  return value
}

export function renderTopology(loc: Loc, page: ProjectPage): string {
  const topology = page.topology ?? fallbackTopology(page)
  const activeIndex = Math.max(0, topology.outputs.findIndex((output) => output.active))
  const pathOf = (index: number): string => {
    const y = topology.outputs.length === 1 ? 50 : 18 + (64 / Math.max(1, topology.outputs.length - 1)) * index
    return `M0,50 C38,50 62,${y} 100,${y}`
  }
  const paths = topology.outputs
    .map((_, index) => `<path data-topo-path="${index}" class="${index === activeIndex ? 'is-hot' : ''}" d="${pathOf(index)}" />`)
    .join('')
  const outputs = topology.outputs
    .map((output, index) => {
      const detail = localPair(output.subtitle ?? output.title)
      return `<button type="button" class="topo-node" data-topo-node="${index}" data-detail-zh="${esc(detail.zh)}" data-detail-en="${esc(detail.en)}" aria-pressed="${index === activeIndex ? 'true' : 'false'}">
        <span class="topo-tag">${String(index + 1).padStart(2, '0')}</span>
        ${renderLocal(loc, `topo.out${index}.title`, output.title, 'topo-title')}
        ${output.subtitle ? renderLocal(loc, `topo.out${index}.sub`, output.subtitle, 'topo-sub') : ''}
      </button>`
    })
    .join('')
  const activeDetail = localPair(topology.outputs[activeIndex]?.subtitle ?? topology.outputs[activeIndex]?.title)
  return `<aside class="topology specular-card" data-topology data-active="${activeIndex}">
    <div class="topo-bar">
      <span class="kicker">${loc.span('topo.kicker', COPY['topo.kicker'])}</span>
      <span class="topo-scan" data-topo-scan hidden>${solarisGyro(true)}<span ${loc.attr('topo.derive', COPY['topo.derive'])}>${COPY['topo.derive'].zh}</span></span>
      <span class="topo-count">${esc(topology.source.tag)} → ${String(topology.outputs.length).padStart(2, '0')}</span>
    </div>
    <div class="topology-stage">
      <button type="button" class="topo-node is-source" data-topo-node="source" tabindex="-1">
        <span class="topo-tag">${esc(topology.source.tag)}</span>
        ${renderLocal(loc, 'topo.source', topology.source.title, 'topo-title')}
      </button>
      <div class="topo-paths">
        <svg class="topo-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${paths}
          <circle r="2.2" fill="#E8A855">
            <animateMotion dur="1.9s" repeatCount="indefinite" data-topo-motion path="${pathOf(activeIndex)}" />
          </circle>
        </svg>
      </div>
      <div class="topo-outs">${outputs}</div>
    </div>
    <p class="topo-detail" data-topo-detail data-detail-zh="${esc(activeDetail.zh)}" data-detail-en="${esc(activeDetail.en)}">${esc(activeDetail.zh)}</p>
  </aside>`
}

export function renderSpatialHero(loc: Loc, page: ProjectPage): string {
  const badges = page.hero.badges
    .map((badge) => `<span class="meta-tag">${badge.icon ? icon(badge.icon, 'ico ico-xs') : ''}${esc(badge.text)}</span>`)
    .join('')
  const kicker = page.hero.badges.map((badge) => badge.text).join(' · ')
  const anchors = page.nav
    .map((link) => {
      const key = `anchor.${link.href.replace('#', '')}`
      return `<a href="${esc(link.href)}" ${loc.attr(key, link.label)}>${link.label.zh}</a>`
    })
    .join('')
  return `<header class="spatial-hero">
  <div class="wrap spatial-grid">
    <div class="spatial-copy">
      <p class="kicker"><span class="kicker-idx">${esc(kicker)}</span></p>
      <h1>${esc(page.hero.title)}</h1>
      ${loc.el('p', 'hero.sub', page.hero.sub, 'lead')}
      <div class="meta-tags">${badges}</div>
      <div class="hero-actions">
        <a class="btn-secondary magnetic" href="${esc(page.repo)}" target="_blank" rel="noopener">${githubIcon('ico ico-sm')}<span>GitHub</span></a>
      </div>
      ${anchors ? `<div class="page-anchors">${anchors}</div>` : ''}
      ${renderInstall(loc, page.hero.install)}
    </div>
    ${renderTopology(loc, page)}
  </div>
</header>`
}

function header(s: { label?: L10n; title: L10n; desc?: L10n }, loc: Loc, base: string, index: number): string {
  if (!s.title) return ''
  return sectionHead(loc, {
    index: String(index + 1).padStart(2, '0'),
    labelKey: `${base}.label`,
    label: s.label ?? { zh: '章节', en: 'SECTION' },
    titleKey: `${base}.title`,
    title: s.title,
    descKey: s.desc ? `${base}.desc` : undefined,
    desc: s.desc,
  })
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
      return `<section class="section" id="${base}">
  <div class="wrap">
    ${header(s, loc, base, index)}
    <figure class="stage specular-card reveal" data-stage>
      <div class="stage-bar">
        <span class="stage-file">${caption ? loc.span(`${base}.cap0`, caption) : esc(primary.alt)}</span>
        <div class="viewport-switch" role="group" aria-label="Viewport">
          <span class="vp-thumb" aria-hidden="true"></span>
          <button type="button" data-viewport-btn data-viewport="desktop" aria-pressed="true">${loc.span('stage.desktop', COPY['stage.desktop'])}</button>
          <button type="button" data-viewport-btn data-viewport="tablet" aria-pressed="false">${loc.span('stage.tablet', COPY['stage.tablet'])}</button>
          <button type="button" data-viewport-btn data-viewport="mobile" aria-pressed="false">${loc.span('stage.mobile', COPY['stage.mobile'])}</button>
        </div>
        <span class="stage-status"><i class="pulse-dot"></i>${loc.span('stage.live', COPY['stage.live'])}</span>
      </div>
      <div class="stage-frame" data-stage-frame data-viewport="desktop">
        <div class="stage-loader">${solarisSlingshot()}<span class="stage-loader-label" ${loc.attr('stage.sync', COPY['stage.sync'])}>${COPY['stage.sync'].zh}</span></div>
        <div class="stage-shot"><img src="${esc(primary.src)}" alt="${esc(primary.alt)}" /></div>
      </div>
    </figure>
    ${
      rest.length
        ? `<div class="shot-grid">${rest
            .map(
              (shot, i) => `<figure class="shot-card reveal">
          <img src="${esc(shot.src)}" alt="${esc(shot.alt)}" loading="lazy" />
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
    ? `<a class="switch-card" href="${esc(neighbours.prev.href)}">
        <span class="kicker">${icon('arrow-left', 'ico ico-xs')} ${loc.span('project.prev', COPY['project.prev'])}</span>
        <span class="switch-name">${esc(neighbours.prev.name)}</span>
      </a>`
    : '<span></span>'
  const next = neighbours.next
    ? `<a class="switch-card is-next" href="${esc(neighbours.next.href)}">
        <span class="kicker">${loc.span('project.next', COPY['project.next'])} ${icon('arrow-right', 'ico ico-xs')}</span>
        <span class="switch-name">${esc(neighbours.next.name)}</span>
      </a>`
    : '<span></span>'
  return `<nav class="project-switch wrap" aria-label="Project navigation">${prev}${next}</nav>`
}

export { githubIcon, icon }
export type { IconName }
