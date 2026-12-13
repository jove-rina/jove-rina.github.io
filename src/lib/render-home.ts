import { icon } from './icons'
import { Loc, dictScript, esc } from './loc'
import { schematic } from './schematics'
import { introCelestial } from './brand'
import { renderCommandDock, renderFooter, renderHomeNav, renderMotionChrome, sectionHead, sharedDict } from './sections'
import type { CommandEntry } from './command-index'
import type { HomeData, HomeProject, LocalText, ProjectTier } from './types'

const RANK = [
  'rinova-devtools',
  'rinova-playground',
  'rina-hermes-acp',
  'rinova-void',
  'rinova-skills',
  'hermes-windows-migration',
  'hermes-wechat-integration',
  'axure-utilities',
]

function filterId(groupId: string): string {
  if (groupId === 'ide' || groupId === 'extensions') return 'ide'
  return groupId
}

function tierOf(item: HomeProject, index: number): ProjectTier {
  if (item.tier) return item.tier
  if (index < 2) return 'flagship'
  if (index < 4) return 'featured'
  return 'compact'
}

function formatDate(date: string): string {
  return date.replace(/^(\d{4})-(\d{2})$/, '$1.$2')
}

function metaText(loc: Loc, key: string, value: LocalText): string {
  return typeof value === 'string' ? esc(value) : loc.span(key, value)
}

function chipText(loc: Loc, key: string, value: LocalText): string {
  return typeof value === 'string' ? `<span class="chip">${esc(value)}</span>` : loc.span(key, value, 'chip')
}

export function renderHome(
  data: HomeData,
  commands: CommandEntry[] = [],
): { markup: string; dict: Record<string, { zh: string; en: string }> } {
  const loc = new Loc()
  const accent = data.titleAccent ?? { zh: data.brand, en: data.brand }
  loc.add('hero.title1', data.title1)
  loc.add('hero.accent', accent)
  loc.add('hero.sub', data.sub)

  const metrics = `<div class="metric-strip">
    ${data.stats
      .map((stat, i) => {
        const numeric = /^\d+$/.test(stat.num)
        const count = numeric ? ` data-count="${Number(stat.num)}" data-pad="${stat.num.length}"` : ''
        return `<article class="metric">
        <div class="metric-num${stat.highlight ? ' is-amber' : ''}"${count}>${esc(stat.num)}</div>
        <div>
          ${loc.el('div', `hero.stat${i + 1}`, stat.label, 'metric-label')}
          ${stat.sub ? loc.el('div', `hero.stat${i + 1}.sub`, stat.sub, 'metric-sub') : ''}
        </div>
      </article>`
      })
      .join('')}
  </div>`

  const hero = `<section class="hero" id="hero">
  <div class="hero-media" aria-hidden="true">
    <canvas class="hero-nebula" id="heroNebula"></canvas>
    <canvas class="hero-dust" data-hero-dust></canvas>
    <div class="hero-media-veil"></div>
  </div>
  ${introCelestial()}
  <div class="hero-inner wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker"><span class="pulse-dot"></span>${loc.span('hero.badge', data.badge)}</p>
        <h1 class="hero-title">
          <span class="line-glimmer" data-poetic="glimmer" data-zh="${esc(data.title1.zh)}" data-en="${esc(data.title1.en)}">${esc(data.title1.zh)}</span>
          <span class="line-stellar" data-poetic="stellar" data-zh="${esc(accent.zh)}" data-en="${esc(accent.en)}">${esc(accent.zh)}</span>
        </h1>
        <div class="hero-lead-wrap">
          <span class="grow-seed" aria-hidden="true"></span>
          <p class="lead hero-lead" data-poetic="lead" data-zh="${esc(data.sub.zh)}" data-en="${esc(data.sub.en)}">${esc(data.sub.zh)}</p>
        </div>
        <div class="hero-cta">
          <a href="${esc(data.ctas[0].href)}" class="btn-primary magnetic">${loc.span('hero.cta0', data.ctas[0].label)} ${icon('arrow-right', 'ico ico-sm')}</a>
          <a href="${esc(data.ctas[1].href)}" target="_blank" rel="noopener" class="btn-secondary magnetic">${icon('arrow-up-right', 'ico ico-sm')} ${loc.span('hero.cta1', data.ctas[1].label)}</a>
        </div>
      </div>
      <aside class="ledger specular-card" aria-label="Latest releases">
        <div class="ledger-head">
          <span class="ledger-live"><i class="pulse-dot"></i>${loc.span('hero.panel.label', data.heroPanel.label)}</span>
          <span class="ledger-count">${esc(data.heroPanel.count)} ${loc.span('ledger.active', { zh: '进行中', en: 'Active' })}</span>
        </div>
        <ul class="ledger-list">
          ${data.heroPanel.items
            .map(
              (item, i) => `<li>
            <a class="ledger-row" href="${esc(item.href)}" data-transition-title="${esc(item.name)}">
              <span class="ledger-idx">${String(i + 1).padStart(2, '0')}</span>
              <span class="ledger-name">${esc(item.name)}</span>
              <span class="ledger-meta">${metaText(loc, `hero.panel.meta${i}`, item.meta)}</span>
              ${icon('arrow-up-right', 'ico ico-xs ledger-arrow')}
            </a>
          </li>`,
            )
            .join('')}
        </ul>
        <p class="ledger-note">${loc.span('hero.panel.note', data.heroPanel.note)}</p>
      </aside>
    </div>
    ${metrics}
  </div>
</section>`

  const flat = data.projects.groups.flatMap((group) => group.items.map((item) => ({ item, group: filterId(group.id) })))
  const ranked = flat
    .map((row, index) => ({ ...row, tier: tierOf(row.item, index) }))
    .sort((a, b) => {
      const ar = RANK.indexOf(a.item.slug)
      const br = RANK.indexOf(b.item.slug)
      return (ar === -1 ? 99 : ar) - (br === -1 ? 99 : br)
    })
  const seen: Record<ProjectTier, number> = { flagship: 0, featured: 0, compact: 0, banner: 0 }
  const cards = ranked
    .map((row) => {
      const place = seen[row.tier]
      seen[row.tier] += 1
      const span =
        row.item.span != null
          ? `span-${row.item.span}`
          : row.tier === 'banner'
            ? 'span-12'
            : row.tier === 'flagship'
              ? place === 0
                ? 'span-7'
                : 'span-5'
              : row.tier === 'featured'
                ? 'span-6'
                : 'span-4'
      const kicker = row.item.kicker
        ? metaText(loc, `projects.card.${row.item.slug}.kicker`, row.item.kicker)
        : row.item.meta.map((meta, mi) => metaText(loc, `projects.card.${row.item.slug}.meta${mi}`, meta)).join(' · ')
      if (row.tier === 'banner') {
        const map = row.item.map
        return `<a class="bento-card specular-card tier-banner ${span} reveal" href="/projects/${esc(row.item.slug)}/" data-group="${esc(row.group)}" data-transition-title="${esc(row.item.name)}">
        <div class="banner-main">
          <div>
            <div class="bento-top">
              <span class="bento-icon banner-icon">${icon(row.item.icon)}</span>
              <span class="bento-kicker">${kicker}</span>
              ${icon('arrow-up-right', 'ico ico-xs bento-arrow')}
            </div>
            <h3>${esc(row.item.name)}</h3>
            ${loc.el('p', `projects.card.${row.item.slug}`, row.item.desc)}
            <div class="banner-meta">${row.item.meta.map((meta, mi) => chipText(loc, `projects.card.${row.item.slug}.chip${mi}`, meta)).join('')}</div>
          </div>
        </div>
        ${
          map
            ? `<div class="project-map" aria-hidden="true">
          <div class="map-caption">${esc(map.caption)}</div>
          <div class="map-list">${map.items
            .map(
              (item, mi) => `<div class="map-item">
            <span class="map-idx">${esc(item.index)}</span>
            <div>${loc.span(`projects.card.${row.item.slug}.map${mi}`, item.title, 'map-title')}<small>${esc(item.sub)}</small></div>
          </div>`,
            )
            .join('')}</div>
          <div class="map-base">${esc(map.base)}</div>
        </div>`
            : ''
        }
      </a>`
      }
      const preview =
        row.tier === 'flagship'
          ? row.item.banner
            ? `<div class="schematic is-banner"><img class="schematic-banner" src="${esc(row.item.banner)}" alt="" loading="lazy" /></div>`
            : row.item.schematic
              ? `<div class="schematic">${schematic(row.item.schematic)}</div>`
              : ''
          : ''
      const iconSlot = row.tier === 'flagship' ? '' : `<span class="bento-icon">${icon(row.item.icon)}</span>`
      return `<a class="bento-card specular-card tier-${row.tier} ${span} reveal" href="/projects/${esc(row.item.slug)}/" data-group="${esc(row.group)}" data-transition-title="${esc(row.item.name)}">
        ${preview}
        <div class="bento-body">
          <div class="bento-top">
            ${iconSlot}
            <span class="bento-kicker">${kicker}</span>
            ${icon('arrow-up-right', 'ico ico-xs bento-arrow')}
          </div>
          <h3>${esc(row.item.name)}</h3>
          ${loc.el('p', `projects.card.${row.item.slug}`, row.item.desc)}
        </div>
      </a>`
    })
    .join('')

  const groups = Object.fromEntries(data.projects.groups.map((group) => [group.id, group]))
  const line = (id: string): { zh: string; en: string } => {
    const group = groups[id]
    return { zh: `${group.title.zh} · ${group.count.zh}`, en: `${group.title.en} · ${group.count.en}` }
  }
  const filterDesc = {
    all: data.projects.desc,
    rinova: line('rinova'),
    skills: line('skills'),
    ide: {
      zh: `${groups.ide.title.zh} · ${groups.ide.count.zh} / ${groups.extensions.title.zh} · ${groups.extensions.count.zh}`,
      en: `${groups.ide.title.en} · ${groups.ide.count.en} / ${groups.extensions.title.en} · ${groups.extensions.count.en}`,
    },
  }
  const filterButton = (id: keyof typeof filterDesc, key: string, label: { zh: string; en: string }, pressed = false) => {
    const desc = filterDesc[id]
    return `<button type="button" data-filter="${id}" data-desc-zh="${esc(desc.zh)}" data-desc-en="${esc(desc.en)}" aria-pressed="${pressed ? 'true' : 'false'}">${loc.span(key, label)}</button>`
  }

  const filters = `<div class="filters" role="group" aria-label="Project filters" data-filters>
    ${filterButton('all', 'filter.all', { zh: '全部', en: 'All' }, true)}
    ${filterButton('rinova', 'filter.rinova', { zh: 'Rinova', en: 'Rinova' })}
    ${filterButton('skills', 'filter.skills', { zh: 'Hermes 技能', en: 'Hermes Skills' })}
    ${filterButton('ide', 'filter.ide', { zh: 'IDE 与扩展', en: 'IDE & Ext' })}
  </div>`

  const projects = `<section class="section" id="projects">
  <div class="wrap">
    ${sectionHead(loc, {
      index: '01',
      labelKey: 'projects.label',
      label: data.projects.label,
      titleKey: 'projects.title',
      title: data.projects.title,
      descKey: 'projects.desc',
      desc: data.projects.desc,
      aside: filters,
    })}
    <div class="bento" data-bento>${cards}</div>
  </div>
</section>`

  const updates = `<section class="section" id="updates">
  <div class="wrap">
    ${sectionHead(loc, {
      index: '02',
      labelKey: 'updates.label',
      label: data.updates.label,
      titleKey: 'updates.title',
      title: data.updates.title,
      descKey: 'updates.desc',
      desc: data.updates.desc,
    })}
    <div class="updates">
      ${data.updates.items
        .map(
          (item, i) => `<a class="update-row reveal" href="${esc(item.href)}">
        <span class="update-date">${esc(formatDate(item.date))}</span>
        <span class="update-project${item.new ? ' is-new' : ''}">${esc(item.project)}</span>
        ${loc.el('span', `updates.item${i}`, item.text, 'update-text')}
        ${icon('arrow-up-right', 'ico ico-xs update-arrow')}
      </a>`,
        )
        .join('')}
    </div>
  </div>
</section>`

  const focus = `<section class="section" id="focus">
  <div class="wrap">
    ${sectionHead(loc, {
      index: '03',
      labelKey: 'focus.label',
      label: data.focus.label,
      titleKey: 'focus.title',
      title: data.focus.title,
      descKey: 'focus.desc',
      desc: data.focus.desc,
    })}
    <div class="focus-matrix">
      ${data.focus.items
        .map(
          (item, i) => `<article class="focus-cell reveal">
        <span class="focus-idx">${String(i + 1).padStart(2, '0')}</span>
        ${loc.el('h3', `focus.item${i + 1}.title`, item.title)}
        ${loc.el('p', `focus.item${i + 1}.desc`, item.desc)}
      </article>`,
        )
        .join('')}
    </div>
  </div>
</section>`

  const about = `<section class="section" id="about">
  <div class="wrap">
    ${sectionHead(loc, {
      index: '04',
      labelKey: 'about.label',
      label: data.about.label,
      titleKey: 'about.title',
      title: data.about.title,
      descKey: 'about.desc',
      desc: data.about.desc,
    })}
    <div class="about-layout">
      <div class="about-main">
        ${data.about.cards
          .map(
            (card, i) => `<article class="about-card reveal">
          <div class="about-card-top">
            <span class="bento-icon">${icon(card.icon)}</span>
            <span class="meta-tag">${esc(card.tag)}</span>
          </div>
          ${loc.el('h3', `about.card${i + 1}.title`, card.title)}
          ${loc.el('p', `about.card${i + 1}.desc`, card.desc)}
        </article>`,
          )
          .join('')}
      </div>
      <aside class="about-side" id="contact">
        <div class="kicker">${loc.span('contact.label', data.contact.label)}</div>
        ${loc.el('h3', 'contact.title', data.contact.title)}
        <div class="contact-list">
          ${data.contact.links
            .map(
              (link, i) => `<a class="contact-row" href="${esc(link.href)}"${link.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>
            ${icon(link.icon, 'ico ico-sm')}
            ${loc.span(`contact.link${i}`, link.text)}
            ${icon('arrow-up-right', 'ico ico-xs')}
          </a>`,
            )
            .join('')}
        </div>
        <div class="stack-row">
          ${data.stack.map((item) => `<span class="chip">${esc(item)}</span>`).join('')}
        </div>
      </aside>
    </div>
  </div>
</section>`

  const markup = `${renderMotionChrome()}
<div class="page" id="page">
${renderHomeNav(loc)}
<main id="main" class="page-main">
${hero}
${projects}
${updates}
${focus}
${about}
${renderFooter(loc, { repo: 'https://github.com/jove-rina' })}
</main>
</div>
${renderCommandDock(loc, commands)}
${dictScript({ ...sharedDict(), ...loc.dict })}`

  return { markup, dict: { ...sharedDict(), ...loc.dict } }
}
