import { createContext, useContext, useEffect, useRef, useSyncExternalStore } from 'react'
import type { TopicId } from '../../content/types'
import { split, term } from '../words'

let open: string | null = null
const subs = new Set<() => void>()
export function showWord(id: string | null) {
  open = id
  subs.forEach((f) => f())
}

/** The topic of the screen, for games and cards that do not know it themselves. */
export const InTopic = createContext<TopicId | undefined>(undefined)

/** Text whose terms can be tapped for an explanation. The topic decides which words are terms. */
export const Words = ({ text, skip, topic }: { text: string; skip?: string[]; topic?: TopicId }) => {
  const around = useContext(InTopic)
  return <>{split(text, skip, topic ?? around).map((p, i) => (typeof p === 'string' ? p : <button key={i} type="button" className="word" aria-haspopup="dialog" onClick={() => showWord(p.term.id)}>{p.text}</button>))}</>
}

export const WordChips = ({ ids }: { ids: string[] }) =>
  ids.length ? <div className="chips"><span>Words here</span>{ids.map((id) => <button key={id} type="button" aria-haspopup="dialog" onClick={() => showWord(id)}>{term(id).name}</button>)}</div> : null

/** Plain text: in a comparison a word such as “gate” has its everyday meaning. */
export const Like = ({ text }: { text: string }) => <p className="like"><b>Think of it like this</b> {text}</p>

/** The sheet that slides up with a meaning. A native dialog, so Android's back gesture closes it. */
export function WordSheet() {
  const id = useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => open)
  const ref = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!id) return ref.current?.close()
    if (!ref.current?.open) ref.current?.showModal()
    // The browser would focus the first word in the text and draw a ring around it.
    title.current?.focus()
  }, [id])
  const t = id ? term(id) : null
  return (
    <dialog ref={ref} className="sheet plain" aria-labelledby="word" onClose={() => showWord(null)} onClick={(e) => e.target === e.currentTarget && showWord(null)}>
      {t && (
        <div>
          <h2 id="word" ref={title} tabIndex={-1}>{t.name}</h2>
          <p><Words text={t.means} skip={[t.id]} topic={t.in} /></p>
          <Like text={t.like} />
          {t.source && <a href={t.source.url} target="_blank" rel="noreferrer">{t.source.label}</a>}
          <button className="btn" onClick={() => showWord(null)}>Got it</button>
        </div>
      )}
    </dialog>
  )
}
