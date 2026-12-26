/** Short sounds made on the phone, so there are no files to load. Used only in the playgrounds. */
let ctx: AudioContext | null = null
const KEY = 'learning-sound'
let on = true
try { on = localStorage.getItem(KEY) !== 'off' } catch { /* Nothing saved. */ }

export const soundOn = () => on
export function setSound(next: boolean) {
  on = next
  try { localStorage.setItem(KEY, next ? 'on' : 'off') } catch { /* Lasts until the app closes. */ }
}

/** Browsers allow sound only after a tap, so call this from one. */
export function wake() {
  if (!on || typeof AudioContext === 'undefined') return
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
}
/** Silence when the screen closes. */
export const sleep = () => { if (ctx?.state === 'running') void ctx.suspend() }

function tone(hz: number, seconds: number, { type = 'sine', volume = 0.12, after = 0, to = hz }: { type?: OscillatorType; volume?: number; after?: number; to?: number } = {}) {
  if (!on || !ctx || ctx.state !== 'running') return
  const t = ctx.currentTime + after
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(hz, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + seconds)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + seconds + 0.02)
}

/** Five notes that sound good in any order. */
const scale = [0, 2, 4, 7, 9]
export const note = (n: number) => 392 * 2 ** ((scale[n % 5] + 12 * Math.floor((n % 15) / 5)) / 12)

export const play = {
  wait: (n: number) => tone(note(n) / 2, 0.09, { type: 'triangle', volume: 0.07 }),
  done: (n: number) => { tone(note(n), 0.35); tone(note(n) * 2, 0.2, { volume: 0.04 }) },
  lost: () => tone(170, 0.22, { type: 'triangle', to: 70, volume: 0.14 }),
  /** Climbs with every right answer in a row. */
  right: (row: number) => [0, 2, 4].forEach((x, i) => tone(note(x + row - 1), 0.45, { after: i * 0.08 })),
  wrong: () => { tone(262, 0.22, { type: 'triangle' }); tone(208, 0.35, { type: 'triangle', after: 0.14 }) },
  end: () => [0, 2, 3, 5, 7].forEach((x, i) => tone(note(x), 0.5, { after: i * 0.1 })),
}
