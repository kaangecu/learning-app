/** Small bursts of colour on a canvas. */
export interface Spark { x: number; y: number; vx: number; vy: number; life: number; hue: number; size: number }

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const burst = (x: number, y: number, n: number, speed: number): Spark[] =>
  calm() ? [] : Array.from({ length: n }, () => {
    const a = Math.random() * Math.PI * 2
    const v = speed * (0.4 + Math.random() * 0.6)
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - speed * 0.5, life: 0.6 + Math.random() * 0.6, hue: [12, 38, 160, 190, 320][Math.floor(Math.random() * 5)], size: 3 + Math.random() * 5 }
  })

export const fly = (sparks: Spark[], dt: number) =>
  sparks.map((s) => ({ ...s, x: s.x + s.vx * dt, y: s.y + s.vy * dt, vy: s.vy + 620 * dt, life: s.life - dt })).filter((s) => s.life > 0)

export function paint(c: CanvasRenderingContext2D, sparks: Spark[]) {
  for (const s of sparks) {
    c.globalAlpha = Math.min(1, s.life * 2.5)
    c.fillStyle = `hsl(${s.hue} 80% 60%)`
    c.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size)
  }
  c.globalAlpha = 1
}

/** Matches the canvas to its size on the screen. Returns nothing where canvas is missing. */
export function fit(el: HTMLCanvasElement) {
  const c = el.getContext?.('2d')
  if (!c) return null
  const [w, h, d] = [el.clientWidth, el.clientHeight, devicePixelRatio || 1]
  if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) { el.width = Math.round(w * d); el.height = Math.round(h * d) }
  c.setTransform(d, 0, 0, d, 0, 0)
  c.clearRect(0, 0, w, h)
  return { c, w, h }
}
