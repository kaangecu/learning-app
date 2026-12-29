import type { Unit } from '../types'
import { accounts } from './accounts'
import { ask } from './ask'
import { base } from './base'
import { borrow } from './borrow'
import { copies } from './copies'
import { disaster } from './disaster'
import { doors } from './doors'
import { grow } from './grow'
import { guards } from './guards'
import { home } from './home'
import { inside } from './inside'
import { locks } from './locks'
import { names } from './names'
import { net } from './net'
import { packet } from './packet'
import { same } from './same'
import { share } from './share'
import { standby } from './standby'
import { survive } from './survive'
import { walls } from './walls'
import { watch } from './watch'
import { who } from './who'
import { zones } from './zones'

/**
 * The exam path in teaching order. `topics` in content/index.ts says which lessons belong to which part of the exam.
 * First the ideas, then the services. Each part ends with a design case about the same ticket shop, and exam technique comes last.
 */
export const saa: Unit[] = [base, who, borrow, accounts, packet, net, walls, inside, guards, watch, locks, home, zones, share, grow, standby, names, disaster, copies, doors, same, survive, ask]
