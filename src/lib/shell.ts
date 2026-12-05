import { solarisMini } from './brand'
import type { CommandEntry } from './command-index'
import { getLang, initLang, type Dict } from './i18n'
import { createNebula, type NebulaHandle } from './nebula'
import { initIntro } from './orbit'
import { initPoetic } from './poetic'

const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const MAC = /Mac|iPhone|iPad/.test(navigator.userAgent)

function readJson<T>(id: string): T | null {
  const el = document.getElementById(id)
  if (!el?.textContent) return null
  try {
    return JSON.parse(el.textContent) as T
  } catch {
    return null
  }
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function commandHtml(command: string): string {
  return command
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => `<div class="install-line"><span class="prompt">$</span> <span class="install-command">${escapeHtml(line)}</span></div>`)
    .join('')
}

function copyIdle(): string {
  return getLang() === 'zh' ? '复制' : 'Copy'
}

function copyBusy(): string {
  return getLang() === 'zh' ? '同步中' : 'Syncing…'
}

function copyDone(): string {
  return getLang() === 'zh' ? '已复制 ✓' : 'Copied ✓'
}

function copyError(): string {
  return getLang() === 'zh' ? '请按 ⌘C' : 'Press ⌘C'
}

function initReveal(): void {
  const targets = [...document.querySelectorAll<HTMLElement>('.reveal')]
  if (REDUCE) {
    targets.forEach((el) => el.classList.add('in'))
    return
  }
  const groups = new Map<Element, HTMLElement[]>()
  targets.forEach((el) => {
    const parent = el.parentElement
    if (!parent) return
    const list = groups.get(parent) ?? []
    list.push(el)
    groups.set(parent, list)
  })
  groups.forEach((list) => {
    list.forEach((el, index) => {
      const slot = index % 3
      const delay = slot === 1 ? 70 : slot === 2 ? 120 : 0
      if (delay) el.style.transitionDelay = `${delay}ms`
    })
  })
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.12 },
  )
  targets.forEach((el) => observer.observe(el))
}

function initAnchors(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return
      const target = document.querySelector(href)
      if (!target) return
      event.preventDefault()
      target.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' })
    })
  })
}

function initNavSpy(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')]
  if (!links.length) return
  const setActive = (id: string) => {
    links.forEach((link) => {
      const on = link.getAttribute('href') === `#${id}`
      link.classList.toggle('is-active', on)
      if (on) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
    })
  }
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    },
    { rootMargin: '-20% 0px -55% 0px', threshold: [0.12, 0.4] },
  )
  links.forEach((link) => {
    const id = link.getAttribute('href')?.slice(1)
    const section = id ? document.getElementById(id) : null
    if (section) observer.observe(section)
  })
}

function initFilters(): void {
  const bar = document.querySelector('[data-filters]')
  const grid = document.querySelector<HTMLElement>('[data-bento]')
  if (!bar || !grid) return
  const lead = document.querySelector<HTMLElement>('[data-i18n="projects.desc"]')
  const apply = (button: HTMLButtonElement) => {
    const filter = button.dataset.filter || 'all'
    bar.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((item) => {
      item.setAttribute('aria-pressed', item === button ? 'true' : 'false')
    })
    grid.classList.toggle('is-filtered', filter !== 'all')
    grid.querySelectorAll<HTMLElement>('[data-group]').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.group !== filter
    })
    if (!lead) return
    const text = getLang() === 'zh' ? button.dataset.descZh : button.dataset.descEn
    if (text) lead.textContent = text
  }
  bar.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-filter]')
    if (!button) return
    apply(button)
  })
  document.addEventListener('jove-lang', () => {
    const current = bar.querySelector<HTMLButtonElement>('[data-filter][aria-pressed="true"]')
    if (current) apply(current)
  })
}

function initInstall(): void {
  document.querySelectorAll<HTMLElement>('[data-install]').forEach((box) => {
    const tabs = [...box.querySelectorAll<HTMLButtonElement>('[data-install-tab]')]
    const body = box.querySelector<HTMLElement>('[data-install-body]')
    const copyButton = box.querySelector<HTMLButtonElement>('[data-copy]')
    const thumb = box.querySelector<HTMLElement>('.tab-thumb')
    if (tabs.length < 2) return
    const move = (index: number) => {
      if (!thumb) return
      thumb.style.transform = `translateX(${index * 60}px)`
    }
    move(0)
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => item.setAttribute('aria-selected', item === tab ? 'true' : 'false'))
        const next = () => {
          if (body) body.innerHTML = commandHtml(tab.dataset.command || '')
          if (copyButton) {
            copyButton.dataset.copyText = tab.dataset.copy || tab.dataset.command || ''
            copyButton.dataset.state = 'idle'
            copyButton.classList.remove('is-error')
            copyButton.setAttribute('aria-busy', 'false')
            const label = copyButton.querySelector('.copy-label')
            if (label) label.textContent = copyIdle()
          }
        }
        if (REDUCE || !body) next()
        else {
          body.classList.add('is-swap')
          window.setTimeout(() => {
            next()
            body.classList.remove('is-swap')
          }, 150)
        }
        move(index)
      })
    })
  })
}

function initStage(): void {
  document.querySelectorAll<HTMLElement>('[data-stage]').forEach((stage) => {
    const shot = stage.querySelector<HTMLImageElement>('.stage-shot img')
    if (shot && !shot.complete) {
      stage.classList.add('is-loading')
      stage.setAttribute('aria-busy', 'true')
      const ready = () => {
        stage.classList.remove('is-loading')
        stage.removeAttribute('aria-busy')
      }
      shot.addEventListener('load', ready, { once: true })
      shot.addEventListener('error', ready, { once: true })
    }
    const frame = stage.querySelector<HTMLElement>('[data-stage-frame]')
    const thumb = stage.querySelector<HTMLElement>('.vp-thumb')
    const buttons = [...stage.querySelectorAll<HTMLButtonElement>('[data-viewport-btn]')]
    const place = (button: HTMLButtonElement) => {
      if (!thumb) return
      thumb.style.width = `${button.offsetWidth}px`
      thumb.style.transform = `translateX(${button.offsetLeft - 2}px)`
    }
    const current = buttons.find((button) => button.getAttribute('aria-pressed') === 'true') ?? buttons[0]
    if (current) place(current)
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const viewport = button.dataset.viewport || 'desktop'
        if (frame) frame.dataset.viewport = viewport
        buttons.forEach((item) => item.setAttribute('aria-pressed', item === button ? 'true' : 'false'))
        place(button)
      })
    })
  })
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    /* fallback below */
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-1000px'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

function selectCommand(button: HTMLElement): void {
  const body = button.closest('[data-install]')?.querySelector('[data-install-body]')
  if (!body) return
  const selection = window.getSelection()
  if (!selection) return
  const range = document.createRange()
  range.selectNodeContents(body)
  selection.removeAllRanges()
  selection.addRange(range)
}

function announce(message: string): void {
  const live = document.querySelector('[data-copy-live]')
  if (live) live.textContent = message
}

function initCopy(): void {
  const timers = new WeakMap<HTMLElement, number>()
  const paint = (button: HTMLElement, state: 'idle' | 'loading' | 'copied' | 'error') => {
    button.dataset.state = state === 'copied' ? 'success' : state
    button.classList.toggle('is-error', state === 'error')
    button.setAttribute('aria-busy', state === 'loading' ? 'true' : 'false')
    const label = button.querySelector('.copy-label')
    const text = state === 'copied' ? copyDone() : state === 'error' ? copyError() : state === 'loading' ? copyBusy() : copyIdle()
    if (label) label.textContent = text
    if (button.dataset.copyIcon === 'true') button.setAttribute('aria-label', text)
    if (state === 'copied' || state === 'error') announce(text)
  }
  document.addEventListener('jove-lang', () => {
    document.querySelectorAll<HTMLElement>('[data-copy]').forEach((button) => {
      if (button.dataset.state === 'idle') paint(button, 'idle')
    })
  })
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach((button) => paint(button, 'idle'))
  document.addEventListener('click', async (event) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>('[data-copy]')
    if (!button || button.dataset.state === 'loading') return
    const box = button.closest('[data-install]')
    const body = box?.querySelector<HTMLElement>('[data-install-body]')
    const indexed = button.dataset.cmdIndex
    const indexedCopy = indexed != null ? (readJson<CommandEntry[]>('command-index') ?? [])[Number(indexed)]?.copy : undefined
    const text = indexedCopy || button.dataset.copyText || body?.innerText.replaceAll('$', '').trim() || ''
    if (!text) return
    paint(button, 'loading')
    const started = performance.now()
    const ok = await writeClipboard(text)
    const remain = 480 - (performance.now() - started)
    if (remain > 0) await new Promise((resolve) => window.setTimeout(resolve, remain))
    if (!ok) {
      selectCommand(button)
      paint(button, 'error')
      return
    }
    paint(button, 'copied')
    const previous = timers.get(button)
    if (previous) window.clearTimeout(previous)
    timers.set(
      button,
      window.setTimeout(() => paint(button, 'idle'), 1800),
    )
  })
}

function initTopology(): void {
  const langDetail = (node: HTMLElement): string => {
    const lang = getLang()
    return (lang === 'zh' ? node.dataset.detailZh : node.dataset.detailEn) || node.dataset.detailZh || ''
  }
  document.querySelectorAll<HTMLElement>('[data-topology]').forEach((root) => {
    const nodes = [...root.querySelectorAll<HTMLButtonElement>('[data-topo-node]')]
    const paths = [...root.querySelectorAll<SVGPathElement>('[data-topo-path]')]
    const motion = root.querySelector<SVGAnimateMotionElement>('[data-topo-motion]')
    const detail = root.querySelector<HTMLElement>('[data-topo-detail]')
    const svg = root.querySelector('svg')
    const setActive = (id: string) => {
      root.dataset.active = id
      const node = nodes.find((item) => item.dataset.topoNode === id)
      nodes.forEach((item) => {
        if (item.dataset.topoNode === 'source') return
        item.setAttribute('aria-pressed', item.dataset.topoNode === id ? 'true' : 'false')
      })
      paths.forEach((path) => path.classList.toggle('is-hot', path.dataset.topoPath === id))
      const hot = paths.find((path) => path.dataset.topoPath === id)
      if (motion && hot) motion.setAttribute('path', hot.getAttribute('d') || '')
      if (detail && node) detail.textContent = langDetail(node)
    }
    const deriveTimers = new WeakMap<HTMLElement, number>()
    const showDerive = () => {
      const scan = root.querySelector<HTMLElement>('[data-topo-scan]')
      if (!scan) return
      scan.hidden = false
      const previous = deriveTimers.get(root)
      if (previous) window.clearTimeout(previous)
      deriveTimers.set(
        root,
        window.setTimeout(() => {
          scan.hidden = true
        }, REDUCE ? 260 : 900),
      )
    }
    nodes.forEach((node) => {
      if (node.dataset.topoNode === 'source') return
      const activate = () => setActive(node.dataset.topoNode || '0')
      node.addEventListener('mouseenter', activate)
      node.addEventListener('focus', activate)
      node.addEventListener('click', () => {
        activate()
        showDerive()
      })
    })
    document.addEventListener('jove-lang', () => setActive(root.dataset.active || '0'))
    setActive(root.dataset.active || '0')
    if (REDUCE) {
      svg?.pauseAnimations()
      return
    }
    const sync = (on: boolean) => {
      if (!svg) return
      if (on) svg.unpauseAnimations()
      else svg.pauseAnimations()
    }
    const observer = new IntersectionObserver(
      (entries) => sync(entries.some((entry) => entry.isIntersecting) && !document.hidden),
      { threshold: 0.2 },
    )
    observer.observe(root)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) sync(false)
      else {
        const bounds = root.getBoundingClientRect()
        sync(bounds.bottom > 0 && bounds.top < window.innerHeight)
      }
    })
  })
}

function score(query: string, entry: CommandEntry): number {
  if (!query) return 1
  const name = entry.name.toLowerCase()
  const blob = `${entry.name} ${entry.zh} ${entry.en} ${entry.tags.join(' ')}`.toLowerCase()
  if (name.startsWith(query)) return 100
  if (name.includes(query)) return 80
  if (blob.includes(query)) return 50
  let index = 0
  for (const char of blob) {
    if (char === query[index]) index += 1
    if (index === query.length) return 20
  }
  return 0
}

function initCommand(): void {
  const entries = readJson<CommandEntry[]>('command-index') ?? []
  const layer = document.querySelector<HTMLElement>('[data-cmd-layer]')
  const dialog = document.getElementById('cmdDialog')
  const input = document.querySelector<HTMLInputElement>('[data-cmd-input]')
  const list = document.querySelector<HTMLElement>('[data-cmd-list]')
  const empty = document.querySelector<HTMLElement>('[data-cmd-empty]')
  const page = document.getElementById('page')
  const kbd = document.querySelector('[data-cmd-kbd]')
  if (!layer || !dialog || !input || !list || !empty) return
  if (kbd) kbd.textContent = MAC ? '⌘K' : 'Ctrl K'

  let active = 0
  let current: CommandEntry[] = []
  let previous: HTMLElement | null = null
  let query = ''

  const placeholder = () => document.querySelector('.cmd-placeholder')?.textContent?.trim() || ''
  const syncPlaceholder = () => {
    input.placeholder = placeholder()
  }
  syncPlaceholder()
  document.addEventListener('jove-lang', syncPlaceholder)

  const render = () => {
    const lang = getLang()
    const q = query.trim().toLowerCase()
    current = entries
      .map((entry) => ({ entry, rank: score(q, entry) }))
      .filter((item) => item.rank > 0)
      .sort((a, b) => b.rank - a.rank || a.entry.name.localeCompare(b.entry.name))
      .map((item) => item.entry)
    if (active >= current.length) active = 0
    empty.hidden = current.length > 0
    list.hidden = current.length === 0
    const copyLabel = lang === 'zh' ? '复制安装命令' : 'Copy install command'
    list.innerHTML = current
      .map((entry, index) => {
        const blurb = lang === 'zh' ? entry.zh : entry.en
        return `<li role="option" id="cmd-opt-${index}" aria-selected="${index === active ? 'true' : 'false'}">
          <a href="${escapeHtml(entry.href)}">${escapeHtml(entry.name)}<small>${escapeHtml(blurb)}</small></a>
          <button type="button" data-copy data-copy-icon="true" data-state="idle" data-cmd-index="${index}" aria-label="${escapeHtml(copyLabel)}">
            ${solarisMini()}
          </button>
        </li>`
      })
      .join('')
    input.setAttribute('aria-activedescendant', current.length ? `cmd-opt-${active}` : '')
    const scan = dialog.querySelector<HTMLElement>('[data-cmd-scan]')
    if (scan) scan.hidden = query.trim().length === 0
  }

  const open = () => {
    if (!layer.hidden || introBusy()) return
    previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    layer.hidden = false
    document.body.classList.add('cmd-open')
    if (page) page.inert = true
    document.querySelector<HTMLElement>('.cmd-dock')?.setAttribute('inert', '')
    document.querySelectorAll<HTMLElement>('[data-cmd-open]').forEach((button) => button.setAttribute('aria-expanded', 'true'))
    render()
    input.focus()
    if (REDUCE) layer.classList.add('is-open')
    else requestAnimationFrame(() => layer.classList.add('is-open'))
  }

  const close = () => {
    if (layer.hidden) return
    layer.classList.remove('is-open')
    layer.hidden = true
    document.body.classList.remove('cmd-open')
    if (page) page.inert = false
    document.querySelector('.cmd-dock')?.removeAttribute('inert')
    document.querySelectorAll<HTMLElement>('[data-cmd-open]').forEach((button) => button.setAttribute('aria-expanded', 'false'))
    previous?.focus()
  }

  document.querySelectorAll('[data-cmd-open]').forEach((button) => button.addEventListener('click', open))
  layer.querySelectorAll('[data-cmd-close]').forEach((button) => button.addEventListener('click', close))
  input.addEventListener('input', () => {
    query = input.value
    active = 0
    render()
  })
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      active = current.length ? (active + 1) % current.length : 0
      render()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      active = current.length ? (active - 1 + current.length) % current.length : 0
      render()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const entry = current[active]
      if (entry) window.location.assign(entry.href)
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'c' && input.selectionStart === input.selectionEnd) {
      const entry = current[active]
      if (!entry) return
      event.preventDefault()
      const button = list.querySelectorAll<HTMLButtonElement>('[data-copy]')[active]
      button?.click()
    }
  })
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key !== 'Tab') return
    const items = [...dialog.querySelectorAll<HTMLElement>('button, input, a[href]')].filter((el) => !el.closest('[hidden]'))
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  })
  window.addEventListener('keydown', (event) => {
    const typing = document.activeElement instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      if (introBusy()) return
      if (layer.hidden) open()
      else close()
      return
    }
    if (introBusy()) return
    if (event.key === '/' && !typing && layer.hidden) {
      event.preventDefault()
      open()
    }
  })
  render()
}

function introBusy(): boolean {
  return document.body.classList.contains('act-hold') || (document.body.classList.contains('act-ignition') && !document.body.classList.contains('act-hero'))
}

function initHeroNebula(): { nebula: NebulaHandle | null; start(): void } {
  const canvas = document.getElementById('heroNebula')
  if (!(canvas instanceof HTMLCanvasElement)) return { nebula: null, start() {} }
  const nebula = createNebula(canvas)
  if (!nebula) {
    canvas.classList.add('is-fallback')
    return { nebula: null, start() {} }
  }
  let visible = true
  const sync = (): void => {
    if (REDUCE) return
    if (visible && !document.hidden) nebula.start()
    else nebula.stop()
  }
  if (!REDUCE) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting
      })
      sync()
    }, { threshold: 0.02 })
    observer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
  }
  return {
    nebula,
    start() {
      if (REDUCE) nebula.render(6.5)
      else sync()
    },
  }
}

let countToken = 0

function zeroMetrics(): void {
  countToken += 1
  document.querySelectorAll<HTMLElement>('.metric-num[data-count]').forEach((el) => {
    const pad = Number(el.dataset.pad || 0)
    el.textContent = '0'.padStart(pad, '0')
  })
}

function initHeroMotion(): void {
  const hero = document.querySelector<HTMLElement>('.hero')
  let countDelay = 0
  document.addEventListener('jove-intro-start', () => {
    window.clearTimeout(countDelay)
    if (!REDUCE) zeroMetrics()
  })
  document.addEventListener('jove-intro-hero', () => {
    if (REDUCE) return
    countDelay = window.setTimeout(runCountUp, 880)
  })
  if (!REDUCE && hero && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('click', (event) => {
      if (introBusy()) return
      if ((event.target as Element | null)?.closest('a, button, input, textarea, select')) return
      const ring = document.createElement('span')
      ring.className = 'optical-ripple'
      const bounds = hero.getBoundingClientRect()
      ring.style.left = `${event.clientX - bounds.left}px`
      ring.style.top = `${event.clientY - bounds.top}px`
      hero.appendChild(ring)
      window.setTimeout(() => ring.remove(), 780)
    })
  }
}

function runCountUp(): void {
  const token = ++countToken
  document.querySelectorAll<HTMLElement>('.metric-num[data-count]').forEach((el) => {
    const target = Number(el.dataset.count)
    const pad = Number(el.dataset.pad || 0)
    if (!Number.isFinite(target)) return
    if (REDUCE) {
      el.textContent = String(target).padStart(pad, '0')
      return
    }
    const started = performance.now()
    const tick = (now: number) => {
      if (token !== countToken) return
      const progress = Math.min(1, (now - started) / 860)
      const eased = 1 - (1 - progress) ** 3
      el.textContent = String(Math.round(eased * target)).padStart(pad, '0')
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}

function initProgress(): void {
  const bar = document.querySelector<HTMLElement>('.nav-progress')
  if (!bar) return
  const update = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    bar.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
}

function initSpecular(): void {
  if (REDUCE) return
  document.addEventListener(
    'pointermove',
    (event) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('.specular-card')
      if (!card) return
      const bounds = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
      card.style.setProperty('--my', `${event.clientY - bounds.top}px`)
    },
    { passive: true },
  )
}

function initMagnetic(): void {
  if (REDUCE) return
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const bounds = button.getBoundingClientRect()
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 9
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6
      button.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`
    })
    button.addEventListener('pointerleave', () => {
      button.style.transform = ''
    })
  })
}

function supportsCrossDocumentViewTransition(): boolean {
  try {
    return typeof CSS !== 'undefined' && CSS.supports('@view-transition', 'navigation: auto')
  } catch {
    return false
  }
}

function playScanline(): void {
  if (REDUCE) return
  const line = document.querySelector<HTMLElement>('[data-scanline]')
  if (!line) return
  line.classList.remove('active')
  void line.offsetWidth
  line.classList.add('active')
  window.setTimeout(() => line.classList.remove('active'), 460)
}

function initPageTransition(): void {
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return
    document.querySelector('[data-transition-veil]')?.classList.remove('active')
    document.getElementById('main')?.classList.remove('leaving')
  })
  if (!introBusy()) playScanline()
  const native = supportsCrossDocumentViewTransition()
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]')
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return
    const url = new URL(link.href, window.location.href)
    if (url.origin !== window.location.origin) return
    if (url.pathname === window.location.pathname) return
    playScanline()
    if (REDUCE || native) return
    event.preventDefault()
    document.querySelector('[data-transition-veil]')?.classList.add('active')
    document.getElementById('main')?.classList.add('leaving')
    window.setTimeout(() => {
      window.location.href = url.href
    }, 220)
  })
}

export function boot(): void {
  const dict = readJson<Dict>('i18n-data') ?? {}
  initLang(dict)
  const heroFx = initHeroNebula()
  initHeroMotion()
  initPoetic()
  initIntro(heroFx.nebula)
  heroFx.start()
  initReveal()
  initAnchors()
  initNavSpy()
  initProgress()
  initSpecular()
  initMagnetic()
  initFilters()
  initInstall()
  initStage()
  initTopology()
  initCopy()
  initCommand()
  initPageTransition()
}
