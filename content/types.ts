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

/** The interactive lessons. Each one has a piece of the app of its own, listed in src/play/index.ts. */
export type PlayId = 'rush' | 'storm' | 'twice' | 'tick' | 'ripple' | 'rows' | 'desk' | 'near' | 'leak'

/** An interactive lesson: something to try, goals to reach in it, then questions about what happened. */
export interface Play {
  id: PlayId
  topic: TopicId
  title: string
  /** What it is about, in a few words for the library. */
  about: string
  intro: string
  like: string
  /** The game reports a goal by its id. */
  goals: { id: string; text: string }[]
  /** What there was to see, shown at the end. */
  learned: string[]
  /** Questions that someone who reached the goals can answer. */
  check: string[]
  /** The lesson that explains it in full. */
  lesson: string
  source: Source
}

/** Focus areas from the preferences, as an order of topics for Quick in. */
export interface Focus { id: string; name: string; order: TopicId[] }

export interface Term {
  id: string
  name: string
  /** Other spellings to find in the text. The name counts, and so does a plural s or es. */
  forms?: string[]
  /** Find only the forms, because the name is also an everyday word. */
  only?: true
  /** One or two plain sentences, with no unexplained word in them. */
  means: string
  /** The same idea from daily life or from another technology. */
  like: string
  source?: Source
}

/** Part of a YouTube video. The app stores only this text: the video itself always streams from YouTube. */
export interface Clip {
  id: string
  topic: TopicId
  /** Our name for the idea, not the name of the video. */
  title: string
  /** The part of the topic it belongs to. */
  area: string
  /** What the clip is and why it matters, without giving the answer away. */
  about: string
  video: string
  by: string
  from: string
  /** The whole video: `from` is 0:00 and this is left out. */
  to?: string
  /** Read before watching, so there is something to listen for. */
  ask: string
  /** The answer in our words. It also stands in for the clip when there is no connection. */
  gist: string
  /** Lesson that shows this clip: before the questions, or last where the lesson asks first. */
  lesson?: string
}
