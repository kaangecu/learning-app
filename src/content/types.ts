import type { AnimId } from './anims'

export type TopicId = 'agents' | 'aws' | 'react'

export interface Source { label: string; url: string }

/** From one basic idea (1) to a rare detail or a senior interview question (5). README.md has the scale. */
export type Level = 1 | 2 | 3 | 4 | 5
/** Whether someone with a few years of full-stack work meets the idea for the first time here. */
export type Know = 'new' | 'deeper' | 'known'

interface QuestionBase {
  id: string
  topic: TopicId
  level: Level
  know: Know
  prompt: string
  code?: string
  hint: string
  /** Shown after answering: why the right answer is right. */
  why: string
  /** Shown after answering: the same idea from daily life or another technology. */
  like: string
  /** Ids of terms whose meaning gives the answer away. They stay hidden until it is answered. */
  spoils?: string[]
  source: Source
  /** Lesson to finish before Quick in may introduce this. For topics that teach before they ask. */
  after?: string
}

export interface Choice { text: string; ok?: boolean; /** Why this wrong option is wrong. */ no?: string }

export type Question = QuestionBase &
  (
    | { kind: 'single' | 'output' | 'scenario'; options: Choice[] }
    | { kind: 'multi'; options: Choice[] }
    /** `lines` holds the 0-based lines that count as the bug. */
    | { kind: 'bug'; code: string; lines: number[] }
    /** `code` holds one ____ gap. */
    | { kind: 'blank'; code: string; tiles: string[]; answer: string }
    /** `steps` is in the right order. */
    | { kind: 'order'; steps: string[] }
  )

/** One line of code and the step at which it appears. */
export type CodeLine = [step: number, text: string]

export type Card = {
  /** The idea from daily life or another technology. */
  like?: string
  /** In a lesson that asks first: the question this card explains. Whoever gets it right does not see the card. */
  for?: string
} & (
  | { kind: 'cover'; title: string; text: string }
  | { kind: 'text'; title: string; text: string[] }
  | { kind: 'compare'; title: string; sides: { name: string; text: string; example: string }[]; text: string }
  | { kind: 'anim'; anim: AnimId; title: string; text: string }
  | { kind: 'run'; title: string; text: string }
  | { kind: 'code'; title: string; lines: CodeLine[]; steps: string[] }
  | { kind: 'recap'; title: string; points: string[] }
)

export interface Lesson {
  id: string
  topic: TopicId
  title: string
  minutes: number
  /** For topics that are known already: the questions come first, then only the cards for the ones that were missed. */
  asksFirst?: true
  cards: Card[]
  check: string[]
  sources: Source[]
  checked: string
}

export interface Fact { id: string; topic: TopicId; title: string; text: string; like: string; anim?: AnimId; source: Source }

export interface Topic { id: TopicId; name: string; blurb: string; planned: string[] }

/** A lesson with its questions and quick cards, kept in one file so they are written and checked together. */
export interface Unit { lesson: Lesson; questions: Question[]; facts: Fact[] }
