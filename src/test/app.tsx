import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { vi } from 'vitest'
import { questions } from '../content'
import type { Question } from '../../content/types'
import type { Progress } from '../engine'

const KEY = 'learning-progress'
export const saved = (): Progress => JSON.parse(localStorage.getItem(KEY)!)

/** Sets the clock. Timers keep running, so only the date is false. */
export function setDay(day: string, time = '20:00:00') {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(`${day}T${time}`))
}

/** Opens the app as after a full restart: only what was saved on the phone is left. */
export async function openApp(before?: unknown) {
  cleanup()
  if (before !== undefined) localStorage.setItem(KEY, typeof before === 'string' ? before : JSON.stringify(before))
  vi.resetModules()
  const { App } = await import('../App')
  return render(<App />)
}

/** The button whose text holds these words. Fails when there is none, like a person who cannot find it. */
export function button(words: string, root: ParentNode = document) {
  const found = [...root.querySelectorAll('button')].find((b) => b.textContent!.includes(words) || b.getAttribute('aria-label') === words)
  if (!found) throw new Error(`No button “${words}” on this screen`)
  return found
}
export const tap = (words: string, root?: ParentNode) => fireEvent.click(button(words, root))

/** Opens one of the four main screens from the bar at the bottom. */
export const tab = (name: 'Today' | 'Learn' | 'Practice' | 'You') => tap(name, document.querySelector('.tabs')!)
/** Finds something in the library. */
export function search(words: string) {
  tab('Learn')
  fireEvent.change(document.querySelector('#find')!, { target: { value: words } })
}

/** Swipes to a page. The test browser has no layout, so the sizes are given. */
export function swipeTo(box: Element, page: number) {
  for (const [name, value] of Object.entries({ clientWidth: 400, clientHeight: 400, scrollLeft: page * 400, scrollTop: page * 400 }))
    Object.defineProperty(box, name, { value, configurable: true })
  fireEvent.scroll(box)
}

/**
 * Answers a question by tapping, reading the answer from the content and never from the marking code.
 * A mock test has no Check button.
 */
export function answerQuestion(q: Question, right: boolean, root: ParentNode, inTest = false) {
  choose(q, right, root, inTest)
  if (q.sure && !inTest) tap('Fairly sure', root)
}
/** Taps the answer, and stops where the app asks how sure one is. */
export function choose(q: Question, right: boolean, root: ParentNode, inTest = false) {
  const check = () => { if (!inTest && !q.sure) tap('Check', root) }
  const press = (selector: string, text: string) => {
    const el = [...root.querySelectorAll<HTMLButtonElement>(selector)].find((b) => (b.querySelector('span') ?? b).textContent === text)
    if (!el) throw new Error(`${q.id}: nothing to tap for “${text}”`)
    fireEvent.click(el)
  }
  switch (q.kind) {
    case 'single': case 'output': case 'scenario':
      return press('.opt', q.options.find((o) => !!o.ok === right)!.text)
    case 'multi': {
      const good = q.options.filter((o) => o.ok)
      // Wrong on purpose: everything when that is a mistake, otherwise all but one.
      const wrong = good.length < q.options.length ? q.options : good.slice(1)
      for (const o of right ? good : wrong) press('.opt', o.text)
      return check()
    }
    case 'bug': {
      const lines = [...root.querySelectorAll<HTMLButtonElement>('.code.tap .ln')]
      return fireEvent.click(lines.find((b, i) => !b.disabled && q.lines.includes(i) === right)!)
    }
    case 'blank':
      return press('.tile', right ? q.answer : q.tiles.find((t) => t !== q.answer)!)
    case 'order':
      for (const s of right ? q.steps : [...q.steps].reverse()) press('.opt', s)
      return check()
  }
}

/** The question shown in this part of the screen. Some share a prompt, so the code counts too. */
export function questionIn(root: Element) {
  const plain = (s: string) => s.replace(/\s/g, '')
  const all = plain(root.textContent!)
  const title = root.querySelector('.quiz h2')?.textContent
  return questions.find((q) => q.prompt === title && (!q.code || q.kind === 'blank' || all.includes(plain(q.code))))
}

export const settle = () => act(async () => { await new Promise((r) => setTimeout(r, 0)) })
