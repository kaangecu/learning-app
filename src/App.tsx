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
import { Learn } from './screens/Learn'
import { LessonScreen } from './screens/Lesson'
import { LivelyLesson, PlayScreen, Round } from './screens/Play'
import { Watch } from './screens/Watch'
import { Mock } from './screens/Mock'
import { TopicScreen } from './screens/Topic'
import { Train } from './screens/Train'
import { WordList } from './screens/WordList'
import { Page, You } from './screens/You'
import { BadgeHelp } from './ui/Badge'
import { Reminder } from './ui/Reminder'
import { Tabs } from './ui/Tabs'
import { showWord, WordSheet } from './ui/Words'

export type Tab = 'home' | 'learn' | 'train' | 'you'
export type View =
  | { at: 'home' } | { at: 'learn'; find?: string } | { at: 'train'; topic?: TopicId } | { at: 'you' }
  | { at: 'topic'; id: TopicId; all?: boolean }
  | { at: 'quick' } | { at: 'lesson'; id: string } | { at: 'practice'; topic: TopicId } | { at: 'words' } | { at: 'watch' } | { at: 'mock' } | { at: 'play'; id: string } | { at: 'round'; topic: TopicId }
  | { at: 'topics' } | { at: 'people' } | { at: 'reminder' } | { at: 'labels' }

const tabs: string[] = ['home', 'learn', 'train', 'you'] satisfies Tab[]
const isTab = (v: View): v is View & { at: Tab } => tabs.includes(v.at)
/** Marks the history entries of this start. Entries from before a reload mean nothing any more. */
const run = String(Math.random())
const depthNow = () => (history.state?.run === run ? (history.state.depth as number) : 0)

export function App() {
  // What is open on top of Today, the last one visible. There is one history entry for each, so Android's back gesture closes one at a time.
  const [open, setOpen] = useState<View[]>([])
  const view = open.at(-1) ?? { at: 'home' }
  const who = useWho()
  const { mine } = useProgress()
  const copy = useCopy()
  /** How far each open screen was scrolled. */
  const place = useRef<number[]>([])
  useEffect(() => { void begin() }, [])
  // The browser would put the page back to its place only after it was painted at the top, which flickers.
  useEffect(() => { history.scrollRestoration = 'manual' }, [])
  useLayoutEffect(() => { scrollTo(0, place.current[open.length] ?? 0) }, [open.length, view.at])
  useEffect(() => {
    const back = () => { showWord(null); setOpen((o) => o.slice(0, depthNow())) }
    addEventListener('popstate', back)
    return () => removeEventListener('popstate', back)
  }, [])
  const go = (v: View) => {
    place.current = [...place.current.slice(0, open.length), scrollY]
    try { history.pushState({ run, depth: open.length + 1 }, '') } catch { /* Not allowed in some embeds. */ }
    setOpen([...open, v])
  }
  /** Changes the open screen without adding a history entry. */
  const swap = (v: View) => { if (v.at !== view.at) place.current[open.length] = 0; setOpen([...open.slice(0, -1), v]) }
  /** Closes screens until `depth` are left. */
  const keep = (depth: number, left = open.slice(0, depth)) => {
    setOpen(left)
    const back = depthNow() - depth
    if (back > 0) history.go(-back)
  }
  const close = () => keep(Math.max(0, open.length - 1))
  // Today stays under the other tabs, so going back leads there before it leaves the app.
  const pick = (t: Tab) => {
    if (t === view.at) return scrollTo({ top: 0, behavior: 'smooth' })
    if (t !== 'home' && !open.length) return go({ at: t })
    place.current = t === 'home' ? [] : [place.current[0]]
    if (t === 'home') keep(0)
    else keep(1, [{ at: t }])
  }
  // Asked only after the copy was read, because a second device already has the answer there.
  if (who.is === 'in' && !who.owner && !mine && copy === 'saved') return <Topics first close={() => setOpen([])} />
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
    : view.at === 'reminder' ? <Page name="Reminder" close={close}><Reminder /></Page>
    : view.at === 'labels' ? <Page name="Question labels" close={close}><BadgeHelp /></Page>
    : view.at === 'topic' ? <TopicScreen id={view.id} all={!!view.all} setAll={(all) => swap({ ...view, all })} close={close} go={go} />
    : view.at === 'learn' ? <Learn find={view.find ?? ''} setFind={(find) => swap({ at: 'learn', find })} go={go} />
    : view.at === 'train' ? <Train topic={view.topic} setTopic={(topic) => swap({ at: 'train', topic })} go={go} />
    : view.at === 'you' ? <You go={go} />
    : <Home go={go} />
  // The tab that a topic was opened from stays marked.
  const tab = open.findLast(isTab)?.at ?? 'home'
  return <>{screen}{(isTab(view) || view.at === 'topic') && <Tabs at={tab} pick={pick} />}<WordSheet /></>
}
