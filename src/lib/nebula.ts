import { FRAG, VERT } from './nebula-shader'

export interface NebulaPose {
  x: number
  y: number
  restX: number
  restY: number
  intensity: number
  ridge: number
  warp: number
}

export const NEBULA_REST: NebulaPose = {
  x: 0.64,
  y: 0.36,
  restX: 0.64,
  restY: 0.36,
  intensity: 0.22,
  ridge: 1,
  warp: 0,
}

export interface NebulaHandle {
  start(): void
  stop(): void
  render(time: number): void
  destroy(): void
  snap(pose: NebulaPose): void
}

const MAX_WIDTH = 1280
const QUALITY_DESKTOP = 0.5
const QUALITY_MOBILE = 0.42

export function createNebula(canvas: HTMLCanvasElement): NebulaHandle | null {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
  })
  if (!gl) return null

  const compile = (type: number, source: string): WebGLShader | null => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('[nebula]', gl.getShaderInfoLog(shader))
      return null
    }
    return shader
  }

  const vs = compile(gl.VERTEX_SHADER, VERT)
  const fs = compile(gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return null

  const program = gl.createProgram()
  if (!program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('[nebula]', gl.getProgramInfoLog(program))
    return null
  }
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

  const uRes = gl.getUniformLocation(program, 'uRes')
  const uTime = gl.getUniformLocation(program, 'uTime')
  const uMouse = gl.getUniformLocation(program, 'uMouse')
  const uScroll = gl.getUniformLocation(program, 'uScroll')
  const uCore = gl.getUniformLocation(program, 'uCore')
  const uRest = gl.getUniformLocation(program, 'uRest')
  const uIntensity = gl.getUniformLocation(program, 'uIntensity')
  const uRidgeShift = gl.getUniformLocation(program, 'uRidgeShift')
  const uWarp = gl.getUniformLocation(program, 'uWarp')
  const pose: NebulaPose = { ...NEBULA_REST }

  let raf = 0
  let running = false
  const dprCap = window.innerWidth < 768 ? Math.min(window.devicePixelRatio || 1, 1.5) : window.devicePixelRatio || 1
  let quality = Math.min(window.innerWidth < 768 ? QUALITY_MOBILE : QUALITY_DESKTOP, dprCap)
  let frames = 0
  let frameTime = 0
  let lastFrame = performance.now()
  const start = performance.now()
  const pointer = { x: 0.65, y: 0.4 }
  const target = { x: 0.65, y: 0.4 }
  const scroll = { v: 0 }

  const resize = (): void => {
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(320, Math.min(MAX_WIDTH, Math.round(rect.width * quality)))
    const h = Math.max(180, Math.round(rect.height * quality))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
  }

  const draw = (time: number): void => {
    resize()
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(program)
    const height = Math.max(1, canvas.getBoundingClientRect().height)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uTime, time)
    gl.uniform2f(uMouse, pointer.x, pointer.y)
    gl.uniform1f(uScroll, scroll.v)
    gl.uniform2f(uCore, pose.x, pose.y)
    gl.uniform2f(uRest, pose.restX, pose.restY)
    gl.uniform1f(uIntensity, pose.intensity)
    gl.uniform1f(uRidgeShift, (1 - pose.ridge) * (110 / height))
    gl.uniform1f(uWarp, pose.warp)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const frame = (): void => {
    if (!running) return
    const now = performance.now()
    const t = (now - start) / 1000
    pointer.x += (target.x - pointer.x) * 0.045
    pointer.y += (target.y - pointer.y) * 0.045
    const height = Math.max(1, canvas.getBoundingClientRect().height)
    scroll.v = Math.max(-1, Math.min(1, -window.scrollY / height))
    draw(t)

    frameTime += now - lastFrame
    lastFrame = now
    frames += 1
    if (frames >= 90) {
      if (frameTime / frames > 26 && quality > 0.42) {
        quality *= 0.82
        resize()
      }
      frames = 0
      frameTime = 0
    }

    raf = requestAnimationFrame(frame)
  }

  const onPointerMove = (event: PointerEvent): void => {
    target.x = event.clientX / Math.max(1, window.innerWidth)
    target.y = event.clientY / Math.max(1, window.innerHeight)
  }

  const onResize = (): void => {
    if (!running) draw(0)
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', onResize)

  return {
    start(): void {
      if (running) return
      running = true
      raf = requestAnimationFrame(frame)
    },
    stop(): void {
      running = false
      cancelAnimationFrame(raf)
    },
    render(time: number): void {
      draw(time)
    },
    snap(next: NebulaPose): void {
      pose.x = next.x
      pose.y = next.y
      pose.restX = next.restX
      pose.restY = next.restY
      pose.intensity = next.intensity
      pose.ridge = next.ridge
      pose.warp = next.warp
    },
    destroy(): void {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
    },
  }
}
