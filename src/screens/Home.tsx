import type { TopicId } from '../../content/types'
import type { View } from '../App'
import { clips as every, focuses, lessons } from '../content'
import { level, repairable, repairLeft, streak } from '../engine'
import { mineOnly, myTopics, orderOf, todaysItems } from '../session'
import { setFocus, today, useProgress } from '../store'
import { KeyNote } from '../ui/KeyForm'
import { LessonItem, nextLesson } from '../ui/Lessons'
import { Scene } from '../ui/Scene'

/** Colour at the foot of each scene, so the art runs on under the button. */
export const ground: Record<TopicId, string> = { agents: '#5a1f4f', aws: '#184550', react: '#5a1f4f', saa: '#2a2352', aiuse: '#33265a', money: '#24483c', world: '#1f4560', lang: '#6a2440' }

/** Where the picture above a topic starts in its scene. */
export const top: Partial<Record<TopicId, number>> = { react: 60, saa: 130, aiuse: 150, money: 160, world: 100, lang: 120 }

const more = (n: number) => (n === 1 ? '1 more answer wins' : `${n} more answers win`)

function offer(s: ReturnType<typeof todaysItems>, started: number) {
  if (s.back === 0 && !s.reviews) return 'Enough for a first day back. More tomorrow'
  if (s.back === 0) return `Welcome back. ${s.reviews} short questions, nothing new`
  const parts = [s.reviews && `${s.reviews} to review`, s.fresh && `${s.fresh} new question${s.fresh > 1 ? 's' : ''}`].filter(Boolean)
  // Someone who is new to every topic has nothing to answer before the first lesson.
  if (!parts.length && started === 0) return 'Start with a short lesson'
  return parts.length ? parts.join(', ') : 'All reviewed for today. Read something short'
}

/** The first tab: one tap to start, one lesson and the clips. It should fit on a phone without much scrolling. */
export function Home({ go }: { go: (v: View) => void }) {
  const p = useProgress()
  const now = today()
  const days = streak(p, now)
  const missed = repairable(p, now)
  const topics = myTopics(p)
  const clips = mineOnly(p, every)
  // Ready-made orders are for all topics. With an own choice, each chosen topic can come first.
  const firsts = p.mine ? topics : focuses
  const order = orderOf(p)
  const lead = order[0]
  const next = nextLesson(order.flatMap((t) => lessons.filter((l) => l.topic === t)), p)
  const unseen = clips.filter((c) => !p.watched.includes(c.id)).length

  return (
    <main className="home">
      <header style={{ background: ground[lead] }}>
        <Scene topic={lead} />
        <div className="stats"><button onClick={() => go({ at: 'you' })}>{days ? `${days} day${days > 1 ? 's' : ''} in a row` : 'Start a streak today'}, level {level(p.points)}</button></div>
        <button className="quick" onClick={() => go({ at: 'quick' })}><b>Quick in</b><span>{offer(todaysItems(p, now, now), Object.keys(p.cards).length)}</span></button>
      </header>
      <section className="lib">
        <KeyNote />
        {missed.length > 0 && <p className="note">You missed {missed.length === 1 ? 'a day' : `${missed.length} days`}. {p.days[now] ? `${more(repairLeft(p, now))} ${missed.length === 1 ? 'it' : 'one'} back.` : 'One answer today, then five more, win one back.'}</p>}
        {next && <LessonItem it={next} go={go} topic />}
        {clips.length > 0 && <button className="item" onClick={() => go({ at: 'watch' })}><b>Watch<small>Short video clips</small></b><span>{unseen ? `${unseen} new clip${unseen > 1 ? 's' : ''}` : 'All watched'}</span></button>}
        {firsts.length > 1 && <>
          <h2 className="small" id="first">What comes first</h2>
          <div className="focus" role="radiogroup" aria-labelledby="first">
            {firsts.map((f) => <button key={f.id} role="radio" aria-checked={p.focus === f.id || (!!p.mine && lead === f.id)} onClick={() => setFocus(f.id)}>{f.name}</button>)}
          </div>
        </>}
      </section>
    </main>
  )
}
