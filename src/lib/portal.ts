import type { CommandEntry } from './command-index'

const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches
/** 与各 HTML 入口 `<head>` 脚本里的 30000 保持一致。 */
const STALE_MS = 30_000
const TOTAL_MS = 720
const SWAP_MS = 340
const EXIT_MS = 420
const KEY = 'jr_transition_target'
const AT = 'jr_transition_at'
const HOME = 'Rinova Studio'

let busy = false
let committing = false
let raf = 0
let token = 0
const timers: number[] = []

function later(fn: () => void, ms: number): void {
  timers.push(window.setTimeout(fn, ms))
}

function clearTimers(): void {
  token += 1
  while (timers.length) window.clearTimeout(timers.pop())
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

function clearKeys(): void {
  try {
    sessionStorage.removeItem(KEY)
    sessionStorage.removeItem(AT)
  } catch {
    /* 隐私模式等无法使用 sessionStorage 时，转场仍直接跳转。 */
  }
}

function normalizePath(pathname: string): string {
  let path = pathname
  if (path.endsWith('/index.html')) path = path.slice(0, -'/index.html'.length) || '/'
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  return path || '/'
}

function isHistoryTraversal(): boolean {
  const entry = performance.getEntriesByType('navigation')[0]
  return entry instanceof PerformanceNavigationTiming && entry.type === 'back_forward'
}

function veilOf(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-portal-veil]')
}

function ease(progress: number): number {
  return 1 - (1 - progress) ** 2.2
}

function trackFill(fill: HTMLElement, elapsedMs: number): void {
  const id = ++token
  const origin = performance.now() - Math.max(0, elapsedMs)
  const tick = (now: number): void => {
    if (id !== token) return
    const progress = Math.max(0, Math.min(1, (now - origin) / TOTAL_MS))
    fill.style.transform = `scaleX(${ease(progress).toFixed(4)})`
    if (progress < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

function pinScroll(): void {
  const hash = window.location.hash
  if (hash.length > 1) {
    try {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      return
    } catch {
      /* 非法 hash 时回到顶部。 */
    }
  }
  window.scrollTo(0, 0)
}

function releasePortal(): void {
  const waiting = document.documentElement.classList.contains('portal-arriving')
  clearTimers()
  busy = false
  clearKeys()
  document.documentElement.classList.remove('portal-arriving', 'portal-reveal', 'portal-out')
  const veil = veilOf()
  veil?.classList.remove('active', 'closing')
  veil?.setAttribute('aria-hidden', 'true')
  if (waiting) document.dispatchEvent(new Event('jove-portal-done'))
}

function readIndex(): CommandEntry[] {
  const el = document.getElementById('command-index')
  if (!el?.textContent) return []
  try {
    const parsed = JSON.parse(el.textContent) as CommandEntry[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function titleFor(link: HTMLAnchorElement, url: URL): string {
  const explicit = link.dataset.transitionTitle?.trim()
  if (explicit) return explicit
  const path = normalizePath(url.pathname)
  const known = readIndex().find((entry) => normalizePath(new URL(entry.href, window.location.origin).pathname) === path)
  if (known) return known.name
  const named = link.querySelector('h3, .switch-name, .ledger-name')
  const text = named?.textContent?.replace(/\s+/g, ' ').trim()
  if (text) return text
  if (path === '/') return HOME
  return link.textContent?.replace(/\s+/g, ' ').trim() || HOME
}

function isCrossDocument(url: URL): boolean {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
  if (url.origin !== window.location.origin) return false
  const here = new URL(window.location.href)
  return normalizePath(url.pathname) !== normalizePath(here.pathname) || url.search !== here.search
}

function openOutgoing(title: string): void {
  const veil = veilOf()
  const name = veil?.querySelector<HTMLElement>('[data-portal-name]')
  const fill = veil?.querySelector<HTMLElement>('[data-portal-fill]')
  if (!veil || !name || !fill) return
  name.textContent = title
  fill.style.transform = 'scaleX(0)'
  veil.classList.remove('closing')
  veil.setAttribute('aria-hidden', 'false')
  void veil.offsetWidth
  veil.classList.add('active')
  trackFill(fill, 0)
}

function storedStart(): number | null {
  try {
    const at = Number(sessionStorage.getItem(AT) || 0)
    if (!Number.isFinite(at) || at <= 0 || Date.now() - at > STALE_MS) return null
    return at
  } catch {
    return null
  }
}

function adoptArrival(): void {
  const root = document.documentElement
  const started = storedStart()
  if (started == null) {
    releasePortal()
    return
  }
  const title = root.dataset.portalTitle?.trim() || HOME
  clearKeys()
  const veil = veilOf()
  const name = veil?.querySelector<HTMLElement>('[data-portal-name]')
  const fill = veil?.querySelector<HTMLElement>('[data-portal-fill]')
  if (veil && name) {
    name.textContent = title
    veil.classList.add('active')
    veil.setAttribute('aria-hidden', 'false')
  }
  if (fill) trackFill(fill, Date.now() - started)
  pinScroll()
  window.addEventListener('load', pinScroll, { once: true })
  busy = true
  const beginExit = (): void => {
    if (!root.classList.contains('portal-arriving')) return
    const wait = Math.max(0, TOTAL_MS - (Date.now() - started))
    later(() => {
      if (!root.classList.contains('portal-arriving')) return
      veil?.classList.add('closing')
      veil?.setAttribute('aria-hidden', 'true')
      root.classList.add('portal-reveal')
      later(() => {
        const stillWaiting = root.classList.contains('portal-arriving')
        root.classList.remove('portal-arriving', 'portal-reveal', 'portal-out')
        veil?.classList.remove('active', 'closing')
        veil?.setAttribute('aria-hidden', 'true')
        clearKeys()
        busy = false
        if (stillWaiting) document.dispatchEvent(new Event('jove-portal-done'))
      }, EXIT_MS)
    }, wait)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', beginExit, { once: true })
  else beginExit()
  later(() => {
    if (!root.classList.contains('portal-arriving') || root.classList.contains('portal-reveal')) return
    releasePortal()
  }, 8000)
}

function onClick(event: MouseEvent): void {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]')
  if (!link || link.hasAttribute('download')) return
  if (link.target && link.target !== '_self') return
  let url: URL
  try {
    url = new URL(link.href, window.location.href)
  } catch {
    return
  }
  if (!isCrossDocument(url)) return
  if (REDUCE) return
  event.preventDefault()
  navigateWithPortal(url.href, titleFor(link, url))
}

export function navigateWithPortal(href: string, title: string): void {
  let url: URL
  try {
    url = new URL(href, window.location.href)
  } catch {
    window.location.assign(href)
    return
  }
  if (!isCrossDocument(url)) {
    window.location.assign(url.href)
    return
  }
  if (REDUCE) {
    clearKeys()
    window.location.assign(url.href)
    return
  }
  if (busy) return
  busy = true
  const started = Date.now()
  try {
    sessionStorage.setItem(KEY, title)
    sessionStorage.setItem(AT, String(started))
  } catch {
    /* 写不进会话存储时仍然播本页幕布并跳转，下一页不再承接。 */
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  document.documentElement.classList.add('portal-out')
  openOutgoing(title)
  later(() => {
    committing = true
    window.location.assign(url.href)
  }, SWAP_MS)
}

function onPageHide(): void {
  clearTimers()
  busy = false
  if (!committing) clearKeys()
  if (document.documentElement.classList.contains('portal-arriving')) return
  document.documentElement.classList.remove('portal-out')
  const veil = veilOf()
  veil?.classList.remove('active', 'closing')
  veil?.setAttribute('aria-hidden', 'true')
}

export function initPortal(): void {
  window.addEventListener('pageshow', (event) => {
    if (event.persisted || isHistoryTraversal()) releasePortal()
  })
  window.addEventListener('pagehide', onPageHide)
  if (isHistoryTraversal()) releasePortal()
  else if (document.documentElement.classList.contains('portal-arriving') && !REDUCE) adoptArrival()
  document.addEventListener('click', onClick)
}
