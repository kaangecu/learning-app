import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent } from 'react'

export interface GameProps {
  /** Reports a goal by its id. Reporting it again does nothing. */
  win: (goal: string) => void
}

/** Runs something later, unless the screen has closed or `stop` was called. */
export function useLater() {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>())
  const stop = useCallback(() => { timers.current.forEach(clearTimeout); timers.current.clear() }, [])
  const later = useCallback((ms: number, f: () => void) => {
    const t = setTimeout(() => { timers.current.delete(t); f() }, ms)
    timers.current.add(t)
  }, [])
  useEffect(() => stop, [stop])
  return { later, stop }
}

/** Moves less than this are a tap. */
const SLOP = 6
/**
 * Lets things be dragged onto anything with a `data-drop`. The thing follows the finger, and falls back when it is let go
 * elsewhere. Every game also works by tapping, so a drag is never the only way.
 */
export function useDrag<T>(drop: (what: T, on: string) => void) {
  const held = useRef<{ x: number; y: number; moved: boolean; over: Element | null } | null>(null)
  const dragged = useRef(false)
  const under = (e: PointerEvent) => document.elementsFromPoint?.(e.clientX, e.clientY).map((x) => x.closest('[data-drop]')).find(Boolean) ?? null
  const hover = (el: Element | null) => {
    const h = held.current
    if (!h || h.over === el) return
    h.over?.classList.remove('hot')
    el?.classList.add('hot')
    h.over = el
  }
  const end = (e: PointerEvent<HTMLElement>) => {
    const over = held.current?.over
    hover(null)
    held.current = null
    e.currentTarget.classList.remove('held')
    e.currentTarget.style.translate = ''
    return over
  }
  return {
    /** A click also comes after a drag. This tells it from a tap. */
    wasDrag: () => dragged.current,
    drag: (what: T) => ({
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        dragged.current = false
        held.current = { x: e.clientX, y: e.clientY, moved: false, over: null }
        e.currentTarget.setPointerCapture?.(e.pointerId)
      },
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        const h = held.current
        if (!h) return
        const [x, y] = [e.clientX - h.x, e.clientY - h.y]
        if (!h.moved && Math.hypot(x, y) < SLOP) return
        h.moved = dragged.current = true
        e.currentTarget.classList.add('held')
        e.currentTarget.style.translate = `${x}px ${y}px`
        hover(under(e))
      },
      onPointerUp: (e: PointerEvent<HTMLElement>) => {
        const on = end(e)?.getAttribute('data-drop')
        if (on != null) drop(what, on)
      },
      onPointerCancel: end,
    }),
  }
}

/** Four colours that stay apart, also for people who see fewer of them. Each box has a shape as well. */
export const SHAPES = ['●', '▲', '■', '◆']
export const hue = (i: number) => ({ '--c': `var(--box${i + 1})` }) as CSSProperties

export function mix<T>(list: readonly T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
