import type { ComponentType } from 'react'
import type { PlayId } from '../../content/types'
import { RushGame } from '../ui/Rush'
import { Desk } from './Desk'
import type { GameProps } from './kit'
import { Leak } from './Leak'
import { Near } from './Near'
import { Ripple } from './Ripple'
import { Rows } from './Rows'
import { Storm } from './Storm'
import { Tick } from './Tick'
import { Twice } from './Twice'

/** The game of each interactive lesson. Its texts and goals are in content/plays.ts. */
export const games: Record<PlayId, ComponentType<GameProps>> = { rush: RushGame, storm: Storm, twice: Twice, tick: Tick, ripple: Ripple, rows: Rows, desk: Desk, near: Near, leak: Leak }
