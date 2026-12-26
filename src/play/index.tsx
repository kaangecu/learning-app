import { useState, type ComponentType } from 'react'
import type { GameData, OwnGame, Play } from '../../content/types'
import { Picks } from '../ui/Picks'
import { RushGame } from '../ui/Rush'
import { Brew } from './Brew'
import { Change } from './Change'
import { Desk } from './Desk'
import { Door } from './Door'
import { Drum } from './Drum'
import { Fix } from './Fix'
import { Group } from './Group'
import type { GameProps } from './kit'
import { Leak } from './Leak'
import { Near } from './Near'
import { Ripple } from './Ripple'
import { Rows } from './Rows'
import { Shape } from './Shape'
import { Sort } from './Sort'
import { Storm } from './Storm'
import { Tick } from './Tick'
import { Twice } from './Twice'
import { Wish } from './Wish'

/** Games with a component of their own. */
export const games: Record<OwnGame, ComponentType<GameProps>> = { rush: RushGame, storm: Storm, twice: Twice, tick: Tick, ripple: Ripple, rows: Rows, desk: Desk, near: Near, leak: Leak, drum: Drum }

/** One round of a shared game. */
export function Round({ game, id, done }: { game: GameData; id: string; done: () => void }) {
  switch (game.kind) {
    case 'sort': return <Sort key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'door': return <Door key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'wish': return <Wish key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'change': return <Change key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'group': return <Group key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'fix': return <Fix key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'shape': return <Shape key={id} round={game.rounds.find((r) => r.id === id)!} done={done} />
    case 'brew': return <Brew key={id} round={game.rounds.find((r) => r.id === id)!} things={game.things} done={done} />
  }
}

/** A shared game with all its rounds. */
function Rounds({ game, win, onRound }: { game: GameData; onRound?: (id: string) => void } & GameProps) {
  const [id, setId] = useState(game.rounds[0].id)
  const [over, setOver] = useState<string[]>([])
  const to = (round: string) => { setId(round); onRound?.(round) }
  const next = over.includes(id) ? game.rounds.find((r) => !over.includes(r.id)) : undefined
  return (
    <>
      {game.rounds.length > 1 && <Picks label="Round" value={id} options={Object.fromEntries(game.rounds.map((r) => [r.id, r.name + (over.includes(r.id) ? ' ✓' : '')]))} onPick={to} />}
      <Round game={game} id={id} done={() => { setOver((o) => [...new Set([...o, id])]); win(id) }} />
      {next && <button className="btn" onClick={() => to(next.id)}>Next round: {next.name}</button>}
    </>
  )
}

export function Body({ it, win, onRound }: { it: Play; onRound?: (id: string) => void } & GameProps) {
  if (it.game) return <Rounds game={it.game} win={win} onRound={onRound} />
  const Own = games[it.id as OwnGame]
  return <Own win={win} />
}
