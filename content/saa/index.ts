import type { Unit } from '../types'
import { accounts } from './accounts'
import { ask } from './ask'
import { base } from './base'
import { borrow } from './borrow'
import { guards } from './guards'
import { home } from './home'
import { inside } from './inside'
import { locks } from './locks'
import { net } from './net'
import { packet } from './packet'
import { walls } from './walls'
import { watch } from './watch'
import { who } from './who'

/**
 * The exam path in teaching order. `topics` in content/index.ts says which lessons belong to which part of the exam.
 * First the ideas, then the services. Each part ends with a design case about the same ticket shop, and exam technique comes last.
 */
export const saa: Unit[] = [base, who, borrow, accounts, packet, net, walls, inside, guards, watch, locks, home, ask]
