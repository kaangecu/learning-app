import type { View } from '../App'
import { facts, lessons, plays } from '../content'
import { useWho } from '../me'
import { mineOnly, myTerms, myTopics, strengthOf } from '../session'
import { today, useProgress } from '../store'
import { LessonItem } from '../ui/Lessons'
import { PlayItem } from '../ui/Plays'
import { Scene } from '../ui/Scene'
import { showWord } from '../ui/Words'
import { top } from './Home'
import { offered } from './Topics'

/** Screens that a search should find too, with the words someone may type. */
const places: { name: string; words: string; to: View }[] = [
  { name: 'Mock test', words: 'mock test exam', to: { at: 'mock' } },
  { name: 'Practice', words: 'practice quiz questions games playground interactive motion sound', to: { at: 'train' } },
  { name: 'Watch', words: 'watch video clips', to: { at: 'watch' } },
  { name: 'Reminder', words: 'reminder calendar', to: { at: 'reminder' } },
  { name: 'Question labels', words: 'question labels level', to: { at: 'labels' } },
  { name: 'Your progress', words: 'progress backup points streak', to: { at: 'you' } },
]

/** The second tab: the chosen topics, one row each, and a search over everything in them. */
export function Learn({ find, setFind, go }: { find: string; setFind: (s: string) => void; go: (v: View) => void }) {
  const p = useProgress()
  const who = useWho()
  const topics = myTopics(p)
  const terms = myTerms(p)
  const want = find.trim().toLowerCase()
  return (
    <main className="home tab">
      <h1>Learn</h1>
      <label className="search"><span className="sr">Search the library</span><input id="find" type="search" placeholder="Search lessons and words" value={find} onChange={(e) => setFind(e.target.value)} /></label>
      {want ? <Found want={want} find={find} go={go} /> : <>
        {topics.map((t) => {
          const own = lessons.filter((l) => l.topic === t.id)
          const solid = strengthOf(t.id, p, today())
          return (
            <button key={t.id} className="item shelf-topic" onClick={() => go({ at: 'topic', id: t.id })}>
              <span className="thumb"><Scene topic={t.id} y={top[t.id] ?? 180} h={250} /></span>
              <b>{t.name}<small>{own.filter((l) => p.lessons.includes(l.id)).length} of {own.length} lessons, {solid}% strength</small></b>
            </button>
          )
        })}
        {(who.is === 'in' || topics.length < offered.length) && <button className="item" onClick={() => go({ at: 'topics' })}><b>Add a topic</b><span>{topics.length} chosen</span></button>}
        <button className="item" onClick={() => go({ at: 'words' })}><b>Word list</b><span>{terms.length} words</span></button>
      </>}
    </main>
  )
}

function Found({ want, find, go }: { want: string; find: string; go: (v: View) => void }) {
  const p = useProgress()
  const hit = (...text: string[]) => text.some((t) => t.toLowerCase().includes(want))
  const topics = myTopics(p).filter((t) => hit(t.name, ...t.planned))
  const read = mineOnly(p, lessons).filter((l) => hit(l.title))
  const play = mineOnly(p, plays).filter((x) => hit(x.title, x.about))
  const words = myTerms(p).filter((t) => hit(t.name, ...(t.forms ?? [])))
  const told = mineOnly(p, facts).filter((f) => hit(f.title, f.text))
  const screens = places.filter((x) => hit(x.words))
  if (![topics, read, play, words, told, screens].some((x) => x.length)) return <p className="none">Nothing matches “{find}” in your topics yet.</p>
  return (
    <>
      {screens.map((x) => <button key={x.name} className="item" onClick={() => go(x.to)}><b>{x.name}</b></button>)}
      {topics.map((t) => <button key={t.id} className="item" onClick={() => go({ at: 'topic', id: t.id })}><b>{t.name}<small>{t.planned.some((x) => hit(x)) ? `Planned: ${t.planned.filter((x) => hit(x)).join(', ')}` : 'Topic'}</small></b></button>)}
      {read.map((l) => <LessonItem key={l.id} it={l} go={go} topic />)}
      {play.map((x) => <PlayItem key={x.id} it={x} go={go} />)}
      {words.length > 0 && <div className="words">{words.map((t) => <button key={t.id} onClick={() => showWord(t.id)}><b>{t.name}</b><span>{t.means}</span></button>)}</div>}
      {told.map((f) => <p key={f.id} className="fact"><b>{f.title}</b> {f.text}</p>)}
    </>
  )
}
