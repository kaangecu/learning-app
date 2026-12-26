import { useCallback, useEffect, useRef } from 'react'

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
