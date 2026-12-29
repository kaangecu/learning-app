import type { AnimId } from './anims'

export type TopicId = 'agents' | 'aws' | 'react' | 'saa' | 'aiuse' | 'money' | 'world' | 'lang'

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
  /** The obvious answer is often wrong here, so the app also asks how sure you are. */
  sure?: true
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
  /** In a lesson that asks first, and in a lively one: the question this card explains. Whoever is asked first and gets it right does not see the card. */
  for?: string
} & (
  | { kind: 'cover'; title: string; text: string }
  | { kind: 'text'; title: string; text: string[] }
  | { kind: 'compare'; title: string; sides: { name: string; text: string; example: string }[]; text: string }
  | { kind: 'anim'; anim: AnimId; title: string; text: string }
  | { kind: 'run'; title: string; text: string }
  /** One round of a game from the playground, to use what the lesson just explained. */
  | { kind: 'play'; title: string; text: string; play: string; round: string }
  | { kind: 'code'; title: string; lines: CodeLine[]; steps: string[] }
  /** A question to answer in one's own words. `answer` opens with a tap, to compare. */
  | { kind: 'explain'; title: string; ask: string; answer: string }
  | { kind: 'recap'; title: string; points: string[] }
)

export interface Lesson {
  id: string
  topic: TopicId
  title: string
  minutes: number
  /** For topics that are known already: the questions come first, then only the cards for the ones that were missed. */
  asksFirst?: true
  /** Short cards and questions in turn, with motion and sound. Each question has its card, linked with `for`. */
  lively?: true
  cards: Card[]
  check: string[]
  sources: Source[]
  checked: string
}

export interface Fact { id: string; topic: TopicId; title: string; text: string; like: string; anim?: AnimId; source: Source }

export interface Topic {
  id: TopicId
  name: string
  blurb: string
  planned: string[]
  /** Not about software. It has its own words, and whoever has not chosen topics sees it only behind “Add a topic”. */
  everyday?: true
  /** The topic prepares for a real exam, and its mock test copies that exam. */
  exam?: Exam
}

export interface Exam {
  /** What the real one is called. */
  name: string
  /** Questions and minutes of the real exam. */
  size: number
  minutes: number
  parts: ExamPart[]
}
export interface ExamPart {
  name: string
  /** Its share of the score, in percent. */
  weight: number
  /** Lessons that prepare for it. They can belong to another topic. */
  lessons: string[]
}

/** A lesson with its questions and quick cards, kept in one file so they are written and checked together. */
export interface Unit { lesson: Lesson; questions: Question[]; facts: Fact[] }

/** Interactive lessons with a piece of the app of their own, listed in src/play/index.ts. */
export type OwnGame = 'rush' | 'storm' | 'twice' | 'tick' | 'ripple' | 'rows' | 'desk' | 'near' | 'leak' | 'drum'

/** What every round of a shared game has. The id of a round is the id of its goal. */
interface RoundBase { id: string; name: string }

/** Cards go into the box that fits. */
export interface SortRound extends RoundBase {
  /** Two to four boxes that are easily mixed up, each with what it is for. */
  bins: { name: string; is: string }[]
  /** `*stars*` stand around the words that decide. They light up after a mistake. With `code`, the text explains the snippet instead. */
  cards: { text: string; bin: number; code?: string }[]
}
/** Several parts go to one problem, and only the right combination solves it. */
export interface FixRound extends RoundBase {
  parts: { id: string; name: string; is: string; code?: string }[]
  problems: {
    text: string
    code?: string
    needs: string[]
    /** What is still wrong while a needed part is missing, by part. */
    still: Record<string, string>
    done: string
  }[]
}
/** One piece can fit several holes, and all of them have to be found. */
export interface ShapeRound extends RoundBase {
  holes: { name: string; is: string }[]
  /** `why` has one line per hole, in the same order: why it fits or does not. */
  pieces: { text: string; code?: true; fits: number[]; why: string[] }[]
}
/** Two things make a new one. An order says what is needed, so there is nothing to gain from trying everything. */
export interface BrewRound extends RoundBase {
  /** Things on the shelf from the start. What is made joins them. */
  shelf: string[]
  orders: { need: string; mix: [string, string]; makes: string; why: string }[]
}
/** One rule at the door, and guests who may come in or not. */
export interface DoorRound extends RoundBase {
  rule: string
  /** What the rule says in one plain sentence. */
  says: string
  /** Plain sentences and no code. */
  plain?: true
  guests: { code: string; ok: boolean; why: string }[]
}
/** A wish with gaps. Each trick uses one, and one of the sentences closes it. */
export interface WishRound extends RoundBase {
  wish: string
  tricks: { did: string; add: { text: string; ok?: true; /** What the genie makes of a sentence that does not help. */ no?: string }[] }[]
}
/** Something with parts of which exactly one is changed, to get a wanted result. */
export interface ChangeRound extends RoundBase {
  /** The parts are lines of code. */
  code?: true
  /** What it does before any change. */
  start: string
  /** `gives` is what happens once this part reads `to`. */
  parts: { text: string; to?: string; gives?: string }[]
  /** What to reach, one after the other, and the part that does it. */
  wants: { text: string; part: number }[]
}
/** Four times four words, mixed up. */
export interface GroupRound extends RoundBase {
  groups: { name: string; why: string; items: string[] }[]
}
export type GameData =
  | { kind: 'door'; rounds: DoorRound[] }
  | { kind: 'wish'; rounds: WishRound[] }
  | { kind: 'change'; rounds: ChangeRound[] }
  | { kind: 'group'; rounds: GroupRound[] }
  | { kind: 'sort'; rounds: SortRound[] }
  | { kind: 'fix'; rounds: FixRound[] }
  | { kind: 'shape'; rounds: ShapeRound[] }
  | { kind: 'brew'; things: { id: string; name: string; icon: string; is: string }[]; rounds: BrewRound[] }

/** An interactive lesson: something to try, goals to reach in it, then questions about what happened. */
export interface Play {
  id: string
  /** The rounds of a shared game. Left out when the game has a component of its own. */
  game?: GameData
  topic: TopicId
  title: string
  /** What it is about, in a few words for the library. */
  about: string
  intro: string
  like: string
  /** The game reports a goal by its id. In a shared game each round is one goal. */
  goals: { id: string; text: string }[]
  /** What there was to see, shown at the end. */
  learned: string[]
  /** Questions that someone who reached the goals can answer. */
  check: string[]
  /** The lesson that explains it in full. */
  lesson: string
  source: Source
}

/** Focus areas from the preferences, as an order of the software topics for Quick in. */
export interface Focus { id: string; name: string; order: TopicId[] }

export interface Term {
  id: string
  name: string
  /** The everyday topic that the word belongs to. It opens only there, because “interest” or “state” mean something else in a text about code. */
  in?: TopicId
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
