import { useEffect, useState } from 'react'
import type { PlayId, TopicId } from '../content/types'
import { Practice, Quick } from './screens/Feed'
import { Home } from './screens/Home'
import { LessonScreen } from './screens/Lesson'
import { PlayScreen, Round } from './screens/Play'
import { Watch } from './screens/Watch'
import { Mock } from './screens/Mock'
import { WordList } from './screens/WordList'
import { showWord, WordSheet } from './ui/Words'

export type View = { at: 'home' } | { at: 'quick' } | { at: 'lesson'; id: string } | { at: 'practice'; topic: TopicId } | { at: 'words' } | { at: 'watch' } | { at: 'mock' } | { at: 'play'; id: PlayId } | { at: 'round'; topic: TopicId }

export function App() {
  const [view, setView] = useState<View>({ at: 'home' })
  // One history entry per open screen, so Android's back gesture closes it.
  useEffect(() => {
    const back = () => { showWord(null); setView({ at: 'home' }) }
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
  const screen =
    view.at === 'quick' ? <Quick close={close} go={swap} />
    : view.at === 'lesson' ? <LessonScreen id={view.id} close={close} />
    : view.at === 'practice' ? <Practice topic={view.topic} close={close} />
    : view.at === 'words' ? <WordList close={close} />
    : view.at === 'watch' ? <Watch close={close} />
    : view.at === 'mock' ? <Mock close={close} go={swap} />
    : view.at === 'play' ? <PlayScreen id={view.id} close={close} go={swap} />
    : view.at === 'round' ? <Round topic={view.topic} close={close} />
    : <Home go={go} />
  return <>{screen}<WordSheet /></>
}
