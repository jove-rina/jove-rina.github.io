const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Lang = 'zh' | 'en'

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  life: number
  maxLife: number
  bright: boolean
}

const LINES: Record<Lang, { line1: string[]; line2: string[]; period: string; italic: boolean }> = {
  zh: { line1: ['微', '光', '入', '夜'], line2: ['字', '句', '生', '星'], period: '。', italic: false },
  en: { line1: ['A ', 'glimmer ', 'enters ', 'the ', 'night.'], line2: ['Stars ', 'are ', 'born ', 'of ', 'words'], period: '.', italic: true },
}

function langNow(): Lang {
  return document.documentElement.lang === 'zh-CN' ? 'zh' : 'en'
}

function token(text: string, index: number, className: string): HTMLSpanElement {
  const span = document.createElement('span')
  span.className = className
  span.style.setProperty('--i', String(index))
  span.textContent = text.trim() || text
  if (text.endsWith(' ')) span.style.marginRight = '0.24em'
  return span
}

function paintLine(glimmer: HTMLElement, stellar: HTMLElement, lang: Lang): void {
  const copy = LINES[lang]
  glimmer.replaceChildren()
  copy.line1.forEach((piece, index) => glimmer.appendChild(token(piece, index, 'g-char')))
  const sweep = document.createElement('span')
  sweep.className = 'glimmer-sweep'
  sweep.setAttribute('aria-hidden', 'true')
  glimmer.appendChild(sweep)

  stellar.replaceChildren()
  stellar.classList.toggle('is-italic', copy.italic)
  copy.line2.forEach((piece, index) => stellar.appendChild(token(piece, index, 's-char')))
  const wrap = document.createElement('span')
  wrap.className = 'star-period-wrap'
  const period = token(copy.period, copy.line2.length, 's-char')
  period.id = 'star-period'
  const ring = document.createElement('span')
  ring.className = 'star-ring'
  ring.setAttribute('aria-hidden', 'true')
  wrap.append(period, ring)
  stellar.appendChild(wrap)
}

export function initPoetic(): void {
  const glimmer = document.querySelector<HTMLElement>('[data-poetic="glimmer"]')
  const stellar = document.querySelector<HTMLElement>('[data-poetic="stellar"]')
  const lead = document.querySelector<HTMLElement>('[data-poetic="lead"]')
  const hero = document.querySelector<HTMLElement>('.hero')
  if (!glimmer || !stellar || !lead || !hero) return

  const canvas = document.createElement('canvas')
  canvas.className = 'poetic-sparks'
  canvas.setAttribute('aria-hidden', 'true')
  hero.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  let sparks: Spark[] = []
  let raf = 0
  let sparkTimer = 0

  const resize = () => {
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8)
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    const nextW = Math.floor(width * dpr)
    const nextH = Math.floor(height * dpr)
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW
      canvas.height = nextH
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const draw = () => {
    if (!ctx) return
    resize()
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
    for (let index = sparks.length - 1; index >= 0; index -= 1) {
      const spark = sparks[index]
      spark.life += 1
      spark.x += spark.vx
      spark.y += spark.vy
      spark.vy *= 0.985
      if (spark.life >= spark.maxLife) {
        sparks.splice(index, 1)
        continue
      }
      const progress = spark.life / spark.maxLife
      const alpha = Math.sin(progress * Math.PI) * (spark.bright ? 0.95 : 0.65)
      ctx.beginPath()
      ctx.arc(spark.x, spark.y, spark.r * (1 - progress * 0.35), 0, Math.PI * 2)
      ctx.fillStyle = spark.bright ? `rgba(247, 212, 156, ${alpha})` : `rgba(232, 168, 85, ${alpha})`
      ctx.fill()
    }
    if (sparks.length) raf = window.requestAnimationFrame(draw)
    else raf = 0
  }

  const spawn = () => {
    if (REDUCE || !ctx) return
    const target = document.getElementById('star-period') || stellar
    const rect = target.getBoundingClientRect()
    const heroRect = hero.getBoundingClientRect()
    const originX = rect.left - heroRect.left + rect.width * 0.45
    const originY = rect.top - heroRect.top + rect.height * 0.45
    for (let index = 0; index < 16; index += 1) {
      const angle = -Math.PI * 0.95 + Math.random() * Math.PI * 0.9
      const speed = 0.55 + Math.random() * 1.4
      sparks.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed * 0.7,
        vy: -0.45 - Math.random() * 1.15,
        r: 1 + Math.random() * 1.8,
        life: 0,
        maxLife: 70 + Math.random() * 45,
        bright: index % 3 === 0,
      })
    }
    if (!raf) raf = window.requestAnimationFrame(draw)
  }

  const render = (lang: Lang) => {
    paintLine(glimmer, stellar, lang)
    lead.textContent = (lang === 'zh' ? lead.dataset.zh : lead.dataset.en) || ''
  }

  const replay = () => {
    document.body.classList.remove('text-instant')
    window.clearTimeout(sparkTimer)
    sparks = []
    if (REDUCE) {
      document.body.classList.add('text-play')
      return
    }
    document.body.classList.remove('text-play')
    void document.body.offsetWidth
    document.body.classList.add('text-play')
    sparkTimer = window.setTimeout(spawn, 840)
  }

  render(langNow())
  document.addEventListener('jove-lang', (event) => {
    const lang: Lang = (event as CustomEvent<string>).detail === 'zh' ? 'zh' : 'en'
    render(lang)
    if (document.body.classList.contains('text-play') || document.body.classList.contains('act-hero')) replay()
  })
  document.addEventListener('jove-intro-hero', () => {
    window.clearTimeout(sparkTimer)
    sparks = []
    if (REDUCE) return
    sparkTimer = window.setTimeout(spawn, 840)
  })
}
