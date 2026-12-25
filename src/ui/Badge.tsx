import type { Know, Level } from '../../content/types'
import type { Memory } from '../engine'

export const levels: Record<Level, string> = {
  1: 'One basic idea', 2: 'One idea, put to use', 3: 'An everyday work situation', 4: 'A trap, or several ideas at once', 5: 'A rare detail, or a senior interview',
}
export const knows: Record<Know, [name: string, means: string]> = {
  new: ['New concept', 'You are not expected to know it yet'],
  deeper: ['Goes deeper', 'You may have used it. This asks how it works'],
  known: ['Should know', 'Part of everyday work, so a miss is worth a second look'],
}

/** What the question is to this person: their own answers say more than the label it was written with. */
export function standing(know: Know, m?: Memory) {
  if (!m) return knows[know][0]
  return m.last === 'wrong' ? 'Missed last time' : m.kept ? 'Remembered before' : 'Seen before'
}

export const LevelMark = ({ n }: { n: Level }) => (
  <span className={`lvl l${n}`}><i aria-hidden="true">{[1, 2, 3, 4, 5].map((x) => <b key={x} className={x <= n ? 'full' : ''} />)}</i>Level {n} of 5</span>
)

export function Badge({ level, know, memory }: { level: Level; know: Know; memory?: Memory }) {
  return <p className="badge"><LevelMark n={level} /><span>{standing(know, memory)}</span></p>
}

export function BadgeHelp() {
  return (
    <article id="labels">
      <h2>Question labels</h2>
      <ul className="labels">{([1, 2, 3, 4, 5] as Level[]).map((n) => <li key={n}><LevelMark n={n} /><span>{levels[n]}</span></li>)}</ul>
      <ul className="labels">{Object.values(knows).map(([name, means]) => <li key={name}><b>{name}</b><span>{means}</span></li>)}</ul>
      <p className="sub after">Once you have answered a question, the label shows how it went instead.</p>
    </article>
  )
}
