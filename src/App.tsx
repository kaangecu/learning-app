import { useEffect, useState } from 'react'
import type { TopicId } from './content/types'
import { Practice, Quick } from './screens/Feed'
import { Home } from './screens/Home'
import { LessonScreen } from './screens/Lesson'

export type View = { at: 'home' } | { at: 'quick' } | { at: 'lesson'; id: string } | { at: 'practice'; topic: TopicId }

export function App() {
  const [view, setView] = useState<View>({ at: 'home' })
  // One history entry per open screen, so Android's back gesture closes it.
  useEffect(() => {
    const back = () => setView({ at: 'home' })
    addEventListener('popstate', back)
    return () => removeEventListener('popstate', back)
  }, [])
  const go = (v: View) => {
    try { history.pushState({ open: true }, '') } catch { /* Not allowed in some embeds. */ }
    setView(v)
  }
  /** Replaces the open screen without adding a history entry. */
  const swap = (v: View) => setView(v)
  const close = () => {
    setView({ at: 'home' })
    if (history.state?.open) history.back()
  }
  if (view.at === 'quick') return <Quick close={close} go={swap} />
  if (view.at === 'lesson') return <LessonScreen id={view.id} close={close} />
  if (view.at === 'practice') return <Practice topic={view.topic} close={close} />
  return <Home go={go} />
}
