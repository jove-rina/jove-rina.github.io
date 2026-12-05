import { NEBULA_REST, type NebulaHandle, type NebulaPose } from './nebula'

const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Mode = 'ignition' | 'transition' | 'hero'

type DustStar = {
  x: number
  y: number
  r: number
  amber: boolean
  phase: number
  depth: number
  speed: number
}

function damp(scene: NebulaPose, target: NebulaPose): void {
  scene.x += (target.x - scene.x) * 0.045
  scene.y += (target.y - scene.y) * 0.045
  scene.intensity += (target.intensity - scene.intensity) * 0.05
  scene.ridge += (target.ridge - scene.ridge) * 0.045
  scene.restX = target.restX
  scene.restY = target.restY
  scene.warp = target.warp
}

function viewportToCanvas(vx: number, vy: number): { x: number; y: number } {
  const canvas = document.getElementById('heroNebula')
  if (!(canvas instanceof HTMLElement)) return { x: vx, y: vy }
  const rect = canvas.getBoundingClientRect()
  if (rect.width < 2 || rect.height < 2) return { x: vx, y: vy }
  return {
    x: (vx * window.innerWidth - rect.left) / rect.width,
    y: (vy * window.innerHeight - rect.top) / rect.height,
  }
}

function poseAt(vx: number, vy: number, intensity: number, ridge: number, warp: number): NebulaPose {
  const focus = viewportToCanvas(vx, vy)
  const rest = viewportToCanvas(0.64, 0.36)
  return { x: focus.x, y: focus.y, restX: rest.x, restY: rest.y, intensity, ridge, warp }
}

export function initIntro(nebula: NebulaHandle | null): void {
  if (document.body.dataset.page !== 'home' || !document.querySelector('[data-intro]')) return

  const dust = document.querySelector<HTMLCanvasElement>('[data-hero-dust]')
  const ctx = dust?.getContext('2d') ?? null
  const brand = document.querySelector<HTMLElement>('.nav-brand')
  const stars: DustStar[] = Array.from({ length: 90 }, (_, index) => ({
    x: Math.random(),
    y: Math.random() * 0.84,
    r: 0.6 + Math.random() * 1.4,
    amber: index % 5 === 0,
    phase: Math.random() * Math.PI * 2,
    depth: 0.3 + Math.random() * 0.9,
    speed: 0.7 + Math.random() * 1.1,
  }))
  const pointer = { x: 0.64, y: 0.36 }
  let scene: NebulaPose = { ...NEBULA_REST }
  let target: NebulaPose = { ...NEBULA_REST }
  let mode: Mode = 'hero'
  let seqStart = 0
  let raf = 0
  const timers: number[] = []

  const clearTimers = () => {
    while (timers.length) window.clearTimeout(timers.pop())
    window.cancelAnimationFrame(raf)
    raf = 0
  }

  const apply = (pose: NebulaPose) => {
    nebula?.snap(pose)
    const canvas = document.getElementById('heroNebula')
    if (!(canvas instanceof HTMLCanvasElement)) return
    canvas.style.setProperty('--nebula-x', `${(pose.x * 100).toFixed(2)}%`)
    canvas.style.setProperty('--nebula-y', `${(pose.y * 100).toFixed(2)}%`)
  }

  const resizeDust = () => {
    if (!dust || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8)
    const width = Math.max(1, dust.clientWidth)
    const height = Math.max(1, dust.clientHeight)
    const nextW = Math.floor(width * dpr)
    const nextH = Math.floor(height * dpr)
    if (dust.width !== nextW || dust.height !== nextH) {
      dust.width = nextW
      dust.height = nextH
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const clearDust = () => {
    if (!dust || !ctx) return
    resizeDust()
    ctx.clearRect(0, 0, dust.clientWidth, dust.clientHeight)
  }

  const drawDust = (now: number, warp: number) => {
    if (!dust || !ctx) return
    resizeDust()
    const width = dust.clientWidth
    const height = dust.clientHeight
    ctx.clearRect(0, 0, width, height)
    if (warp <= 0.02) return
    const gx = width * scene.x
    const gy = height * scene.y
    stars.forEach((star) => {
      const baseX = star.x * width + (pointer.x - 0.5) * -26 * star.depth
      const baseY = star.y * height + (pointer.y - 0.5) * -16 * star.depth
      const px = baseX + (gx - baseX) * warp * star.speed
      const py = baseY + (gy - baseY) * warp * star.speed
      const alpha = 0.24 + 0.46 * (0.5 + 0.5 * Math.sin(now * 0.0012 + star.phase))
      const tail = Math.max(0, warp - 0.08)
      const tailX = baseX + (gx - baseX) * tail * star.speed
      const tailY = baseY + (gy - baseY) * tail * star.speed
      ctx.beginPath()
      ctx.moveTo(px, py)
      ctx.lineTo(tailX, tailY)
      ctx.strokeStyle = star.amber ? `rgba(232, 168, 85, ${alpha * 0.85})` : `rgba(244, 244, 246, ${alpha * 0.55})`
      ctx.lineWidth = star.amber ? 1.3 : 0.9
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(px, py, star.r, 0, Math.PI * 2)
      ctx.fillStyle = star.amber ? `rgba(232, 168, 85, ${alpha})` : `rgba(244, 244, 246, ${alpha * 0.72})`
      ctx.fill()
    })
  }

  const lock = (on: boolean) => {
    document.querySelector<HTMLElement>('.nav')?.toggleAttribute('inert', on)
    document.querySelector<HTMLElement>('.cmd-pill')?.toggleAttribute('inert', on)
    document.querySelector<HTMLElement>('.hero-inner')?.toggleAttribute('inert', on)
  }

  const syncTarget = (vx: number, vy: number, intensity: number, ridge: number, warp: number) => {
    const next = poseAt(vx, vy, intensity, ridge, warp)
    target.x = next.x
    target.y = next.y
    target.restX = next.restX
    target.restY = next.restY
    target.intensity = intensity
    target.ridge = ridge
    target.warp = warp
  }

  const frame = (now: number) => {
    const elapsed = now - seqStart
    const warp =
      mode === 'ignition' ? Math.sin(Math.min(1, Math.min(1, elapsed / 1450) / 0.65) * Math.PI) * 0.22 : 0
    const anchor = mode === 'ignition' ? { x: 0.5, y: 0.47, intensity: 0.3, ridge: 0 } : { x: 0.64, y: 0.36, intensity: mode === 'transition' ? 0.36 : 0.22, ridge: 1 }
    syncTarget(anchor.x, anchor.y, anchor.intensity, anchor.ridge, warp)
    damp(scene, target)
    apply(scene)
    drawDust(now, warp)
    raf = window.requestAnimationFrame(frame)
  }

  const rest = () => {
    clearTimers()
    mode = 'hero'
    brand?.classList.remove('catching')
    lock(false)
    document.body.classList.remove('act-hold', 'act-ignition', 'act-transition')
    document.body.classList.add('act-hero', 'act-settled', 'text-play')
    scene = poseAt(0.64, 0.36, 0.22, 1, 0)
    target = { ...scene }
    apply(scene)
    clearDust()
  }

  const settle = () => {
    rest()
    document.body.classList.add('text-instant')
  }

  const returnedHome = (): boolean => {
    if (document.documentElement.classList.contains('portal-arriving')) return true
    if (document.documentElement.hasAttribute('data-skip-intro')) return true
    const entry = performance.getEntriesByType('navigation')[0]
    return entry instanceof PerformanceNavigationTiming && entry.type === 'back_forward'
  }

  const play = () => {
    clearTimers()
    brand?.classList.remove('catching')
    if (REDUCE) {
      rest()
      return
    }
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    document.body.classList.remove('act-transition', 'act-hero', 'act-settled', 'act-ignition', 'text-play')
    document.body.classList.add('act-hold')
    void document.body.offsetWidth
    document.body.classList.add('act-ignition')
    document.body.classList.remove('act-hold')

    mode = 'ignition'
    seqStart = performance.now()
    scene = poseAt(0.5, 0.47, 0.28, 0, 0)
    target = poseAt(0.5, 0.47, 0.3, 0, 0)
    apply(scene)
    lock(true)
    document.dispatchEvent(new Event('jove-intro-start'))
    raf = window.requestAnimationFrame(frame)

    timers.push(
      window.setTimeout(() => {
        mode = 'transition'
        document.body.classList.add('act-transition')
        brand?.classList.add('catching')
        document.querySelector<HTMLElement>('.nav')?.removeAttribute('inert')
      }, 1650),
    )

    timers.push(
      window.setTimeout(() => {
        mode = 'hero'
        document.body.classList.remove('act-ignition')
        document.body.classList.add('act-hero', 'text-play')
        lock(false)
        document.dispatchEvent(new Event('jove-intro-hero'))
      }, 1980),
    )

    timers.push(
      window.setTimeout(() => {
        window.cancelAnimationFrame(raf)
        raf = 0
        scene = poseAt(0.64, 0.36, 0.22, 1, 0)
        target = { ...scene }
        apply(scene)
        clearDust()
        document.body.classList.add('act-settled')
      }, 4400),
    )
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      pointer.x = event.clientX / Math.max(1, window.innerWidth)
      pointer.y = event.clientY / Math.max(1, window.innerHeight)
    },
    { passive: true },
  )
  if (REDUCE) {
    rest()
    return
  }
  if (returnedHome()) {
    settle()
    return
  }
  play()
}
