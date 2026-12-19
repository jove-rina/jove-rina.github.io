export type Lang = 'zh' | 'en'
export type Dict = Record<string, { zh: string; en: string }>

const LANG_KEY = 'jove-lang'

export function getLang(): Lang {
  return localStorage.getItem(LANG_KEY) === 'zh' ? 'zh' : 'en'
}

function writeLangText(dict: Dict, lang: Lang): void {
  document.head.querySelectorAll<HTMLElement>('[data-meta-zh]').forEach((el) => {
    const value = lang === 'zh' ? el.dataset.metaZh : el.dataset.metaEn
    if (!value) return
    if (el instanceof HTMLMetaElement) el.content = value
    else el.textContent = value
  })
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n
    if (!key) return
    const value = dict[key]?.[lang]
    if (value != null) el.innerHTML = value
  })
  document.dispatchEvent(new CustomEvent('jove-lang', { detail: lang }))
}

export function applyLang(dict: Dict, lang: Lang, animate = false): void {
  localStorage.setItem(LANG_KEY, lang)
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  document.querySelectorAll<HTMLElement>('.lang-toggle').forEach((group) => {
    group.dataset.current = lang
  })
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false')
  })
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!animate || reduce) {
    writeLangText(dict, lang)
    return
  }
  document.body.classList.add('lang-switching')
  window.setTimeout(() => {
    writeLangText(dict, lang)
    document.body.classList.remove('lang-switching')
  }, 140)
}

export function initLang(dict: Dict): void {
  applyLang(dict, getLang())
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang: Lang = btn.dataset.lang === 'zh' ? 'zh' : 'en'
      if (document.documentElement.lang === (lang === 'zh' ? 'zh-CN' : 'en') && btn.getAttribute('aria-pressed') === 'true') return
      applyLang(dict, lang, true)
    })
  })
}
