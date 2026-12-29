import type { Play } from '../../content/types'
import type { View } from '../App'
import { useProgress } from '../store'
import { wake } from './sound'

/** A game as a button. The tap that opens it also allows sound, so the first one is not lost. */
export function PlayItem({ it, go }: { it: Play; go: (v: View) => void }) {
  const p = useProgress()
  return <button className="item" onClick={() => { wake(); go({ at: 'play', id: it.id }) }}><b>{it.title}<small>{it.about}</small></b><span>{p.played.includes(it.id) ? 'Played' : 'New'}</span></button>
}
