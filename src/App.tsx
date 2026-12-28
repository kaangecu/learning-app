import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useWho } from './me'
import { People } from './screens/People'
import { Topics } from './screens/Topics'
import { useProgress } from './store'
import { begin, useCopy } from './sync'
import type { TopicId } from '../content/types'
import { lessons } from './content'
import { Practice, Quick } from './screens/Feed'
import { Home } from './screens/Home'
import { LessonScreen } from './screens/Lesson'
import { LivelyLesson, PlayScreen, Round } from './screens/Play'
import { Watch } from './screens/Watch'
import { Mock } from './screens/Mock'
import { WordList } from './screens/WordList'
import { showWord, WordSheet } from './ui/Words'

export type View = { at: 'home' } | { at: 'quick' } | { at: 'lesson'; id: string } | { at: 'practice'; topic: TopicId } | { at: 'words' } | { at: 'watch' } | { at: 'mock' } | { at: 'play'; id: string } | { at: 'round'; topic: TopicId } | { at: 'topics' } | { at: 'people' }

export function App() {
  const [view, setView] = useState<View>({ at: 'home' })
  const who = useWho()
  const { mine } = useProgress()
  const copy = useCopy()
  const place = useRef(0)
  useEffect(() => { void begin() }, [])
  // The browser would put the library back to its place only after it was painted at the top, which flickers.
  useEffect(() => { history.scrollRestoration = 'manual' }, [])
  useLayoutEffect(() => { scrollTo(0, view.at === 'home' ? place.current : 0) }, [view.at])
  // One history entry per open screen, so Android's back gesture closes it.
  useEffect(() => {
    const back = () => { showWord(null); setView((v) => (v.at === 'home' ? v : { at: 'home' })) }
    addEventListener('popstate', back)
    return () => removeEventListener('popstate', back)
  }, [])
  const go = (v: View) => {
    place.current = scrollY
    try { history.pushState({ open: true }, '') } catch { /* Not allowed in some embeds. */ }
    setView(v)
  }
  /** Replaces the open screen without adding a history entry. */
  const swap = (v: View) => setView(v)
  const close = () => {
    setView({ at: 'home' })
    if (history.state?.open) history.back()
  }
  // Asked only after the copy was read, because a second device already has the answer there.
  if (who.is === 'in' && !who.owner && !mine && copy === 'saved') return <Topics first close={() => setView({ at: 'home' })} />
  const lesson = view.at === 'lesson' && lessons.find((l) => l.id === view.id)!
  const screen =
    view.at === 'quick' ? <Quick close={close} go={swap} />
    : lesson ? (lesson.lively ? <LivelyLesson it={lesson} close={close} /> : <LessonScreen id={lesson.id} close={close} />)
    : view.at === 'practice' ? <Practice topic={view.topic} close={close} />
    : view.at === 'words' ? <WordList close={close} />
    : view.at === 'watch' ? <Watch close={close} />
    : view.at === 'mock' ? <Mock close={close} go={swap} />
    : view.at === 'play' ? <PlayScreen id={view.id} close={close} go={swap} />
    : view.at === 'round' ? <Round topic={view.topic} close={close} />
    : view.at === 'topics' ? <Topics close={close} />
    : view.at === 'people' ? <People close={close} />
    : <Home go={go} />
  return <>{screen}<WordSheet /></>
}
