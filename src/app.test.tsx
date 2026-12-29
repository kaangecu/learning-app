// @vitest-environment happy-dom
import { cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { lessons, plays, questions, topics } from './content'
import { clips } from './content'
import { addDays, answer, empty, type Progress } from './engine'
import { LessonScreen } from './screens/Lesson'
import { LivelyLesson } from './screens/Play'
import { answerQuestion, button, choose, openApp, questionIn, saved, search, setDay, settle, swipeTo, tab, tap } from './test/app'
import { ClipView } from './ui/Clip'
import { Quiz } from './ui/Quiz'

const D = '2027-03-26' // two days before the clocks change in Europe
const page = () => document.body.textContent!
/** A week of real use: a finished lesson, answered questions, a watched clip. */
function used(): Progress {
  let p: Progress = { ...empty, lessons: ['agent-loop'], watched: [clips[0].id], focus: 'work' }
  for (const q of questions.slice(0, 6)) [p] = answer(p, q.id, true, false, new Date(`${addDays(D, -1)}T20:00:00`))
  return p
}

beforeEach(() => {
  localStorage.clear()
  setDay(D)
  Element.prototype.scrollIntoView = vi.fn()
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} })
  // React reports a crash and most mistakes here.
  vi.spyOn(console, 'error').mockImplementation((...args) => { throw new Error(args.join(' ')) })
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('progress on the phone', () => {
  it('survives closing the app', async () => {
    const before = used()
    await openApp(before)
    expect(page()).toContain('1 day in a row')
    tap('Quick in')
    const slide = document.querySelector('.slide')!
    const q = questionIn(slide)!
    expect(Object.keys(before.cards), 'reviews come first').toContain(q.id)
    answerQuestion(q, true, slide)
    expect(slide.textContent).toContain('Remembered after 1 day')
    const after = saved()
    expect(after.points).toBeGreaterThan(before.points)
    expect(after).toMatchObject({ lessons: before.lessons, watched: before.watched, focus: 'work' })

    await openApp()
    expect(page()).toContain('2 days in a row')
    tab('You')
    expect(page()).toContain(`with ${after.points} points`)
    expect(saved()).toEqual(after)
  })
  it.each([['damaged text', '{"v":2,"cards"'], ['something else', '[1,2]'], ['nothing', 'null']])('opens with %s in storage', async (_, text) => {
    await openApp(text)
    expect(page()).toContain('Start a streak today')
  })
  it('works when the phone refuses to save', async () => {
    await openApp()
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('full') })
    tap('Interview')
    expect(button('Interview').getAttribute('aria-checked')).toBe('true')
  })
})

describe('how sure', () => {
  const asked = questions.filter((q) => q.sure)
  it('asks on some questions only, and counts how often the feeling was right', async () => {
    expect(asked.length).toBeGreaterThan(9)
    expect(asked.length).toBeLessThan(questions.length / 5)
    await openApp()
    const { Quiz } = await import('./ui/Quiz')
    const say = (q: (typeof asked)[number], right: boolean, how: string) => {
      const { container, unmount } = render(<Quiz q={q} />)
      choose(q, right, container)
      expect(container.querySelector('.why'), 'the answer waits').toBe(null)
      tap(how, container)
      expect(container.querySelector('.why')).not.toBe(null)
      unmount()
    }
    const one = asked.filter((q) => q.kind === 'output' || q.kind === 'single')
    say(one[0], true, 'Certain'); say(one[1], false, 'Certain'); say(one[2], true, 'A guess')
    expect(saved().sure).toEqual([[1, 1], [0, 0], [1, 2]])
    say(one[3], true, 'Fairly sure'); say(one[4], true, 'Fairly sure')
    await openApp()
    tab('You')
    expect(page()).toContain('certain was right 1 of 2 times')
  })
})

describe('playgrounds', () => {
  const finish = (count: number) => {
    for (let i = 0; i < count; i++) {
      const box = document.querySelector('.page')!
      answerQuestion(questionIn(box)!, i !== 1, box)
      tap(i < count - 1 ? 'Next question' : 'See the result')
    }
  }
  const name = (topic: string) => topics.find((t) => t.id === topic)!.name
  /** Finds a game under its topic, also when it is not among the first ones. */
  const game = (title: string, topic: string) => {
    tab('Practice')
    if (document.querySelector('.focus')) tap(name(topic), document.querySelector('.focus')!)
    if (!page().includes(title)) tap('games')
    return button(title)
  }
  it.each(plays)('$id opens under its topic, asks its questions and is remembered', async ({ title, topic, check, learned, goals, game: shared }) => {
    await openApp(topics.find((x) => x.id === topic)!.everyday ? { ...empty, mine: { [topic]: 'new' } } : undefined)
    fireEvent.click(game(title, topic))
    expect(page()).toContain(shared ? goals[0].text : 'Goal 1 of')
    tap(`Next: ${check.length} questions`)
    finish(check.length)
    expect(page()).toContain(`${check.length - 1} of ${check.length} right`)
    expect(page()).toContain(learned[0])
    tap('Done')
    await openApp()
    expect(page()).toContain('1 day in a row')
    expect(game(title, topic).textContent).toContain('Played')
  })
  it('puts nobody’s finger on another word when a meaning opens', async () => {
    await openApp()
    tab('Learn')
    tap(topics[0].name)
    fireEvent.click(document.querySelector('.plan .word')!)
    expect(document.activeElement?.id).toBe('word')
  })
  it('comes back to the same place', async () => {
    const to = vi.fn()
    vi.stubGlobal('scrollTo', to)
    vi.stubGlobal('scrollY', 900)
    await openApp()
    fireEvent.click(game('Rush hour', 'aws'))
    expect(to).toHaveBeenLastCalledWith(0, 0)
    tap('✕')
    expect(to).toHaveBeenLastCalledWith(0, 900)
  })
  it('leads on to the lesson', async () => {
    await openApp()
    fireEvent.click(game('Stop the leak', 'agents'))
    tap('Next: 2')
    finish(2)
    tap('Read the lesson')
    expect(document.querySelector('.swipe')).not.toBe(null)
  })
  it('has a lively round per topic, with questions of that topic only', async () => {
    await openApp()
    tab('Practice')
    tap(name('react'))
    tap('Lively round')
    finish(5)
    expect(page()).toContain('4 of 5 right')
    expect(Object.keys(saved().cards).map((id) => questions.find((q) => q.id === id)!.topic)).toEqual(Array(5).fill('react'))
  })
  it('remembers that sound is off', async () => {
    await openApp()
    fireEvent.click(game('Rush hour', 'aws'))
    fireEvent.click(document.querySelector('.bar input')!)
    await openApp()
    fireEvent.click(game('Rush hour', 'aws'))
    expect(document.querySelector<HTMLInputElement>('.bar input')!.checked).toBe(false)
  })
})

describe('backup', () => {
  /** Saves a backup and catches the file that would be downloaded. */
  async function backUp(): Promise<File> {
    let file: File | undefined
    vi.spyOn(URL, 'createObjectURL').mockImplementation((f) => { file = f as File; return 'blob:x' })
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    tab('You')
    tap('Save a backup')
    await settle()
    return file!
  }
  async function choose(file: File) {
    fireEvent.change(document.querySelector('input[type=file]')!, { target: { files: [file] } })
    await settle()
  }

  it('brings everything back on an empty phone', async () => {
    const before = used()
    await openApp(before)
    const file = await backUp()
    expect(page()).toContain('Backup made')

    localStorage.clear()
    await openApp()
    tab('You')
    await choose(file)
    expect(page()).toContain('This backup has 6 questions')
    expect(localStorage.getItem('learning-progress'), 'nothing changes before they agree').toBe(null)
    tap('Replace')
    expect(saved()).toEqual({ ...JSON.parse(JSON.stringify(before)), backup: D })
    tab('Today')
    expect(page()).toContain('1 day in a row')
  })
  it('changes nothing after Cancel or with a wrong file', async () => {
    await openApp(used())
    tab('You')
    const file = new File([JSON.stringify(empty)], 'b.txt')
    const before = localStorage.getItem('learning-progress')
    await choose(file)
    tap('Cancel')
    await choose(new File(['holiday notes'], 'notes.txt'))
    expect(page()).toContain('not a backup from this app')
    expect(localStorage.getItem('learning-progress')).toBe(before)
  })
})

describe('questions', () => {
  it.each(questions)('$id marks a right and a wrong answer', (q) => {
    for (const right of [true, false]) {
      const done = vi.fn()
      const { container, unmount } = render(<Quiz q={q} salt={String(right)} onDone={done} />)
      answerQuestion(q, right, container)
      expect(done.mock.calls).toEqual([[right, expect.any(Array)]])
      expect(container.querySelector('.why')!.textContent).toContain(right ? 'Right' : 'Not quite')
      expect(container.querySelector('.why')!.textContent).toContain(q.source.label)
      unmount()
    }
  })
})

describe('lessons', () => {
  it.each(lessons.filter((l) => l.lively))('$id explains, asks, and is saved as finished', (lesson) => {
    render(<LivelyLesson it={lesson} close={() => {}} />)
    const box = () => document.querySelector('.page')!
    const cards = lesson.cards.filter((c) => c.for)
    expect(page()).toContain(lesson.cards[0].title)
    tap('Let’s go')
    lesson.check.forEach((id, i) => {
      for (const c of cards.filter((c) => c.for === id)) expect(page()).toContain(c.title)
      tap('Ask me')
      expect(questionIn(box())!.id).toBe(id)
      answerQuestion(questionIn(box())!, i !== 1, box())
      tap(i < lesson.check.length - 1 ? 'Next question' : 'See the result')
    })
    expect(page()).toContain(`${lesson.check.length - 1} of ${lesson.check.length} right`)
    expect(saved().lessons).toContain(lesson.id)
  })
  it('a lively lesson asks first when the topic is known well, and explains what was missed', async () => {
    const lesson = lessons.find((l) => l.lively)!
    await openApp({ ...empty, mine: { [lesson.topic]: 'well' } })
    search(lesson.title)
    tap(lesson.title)
    tap('Let’s go')
    const card = (i: number) => lesson.cards.find((c) => c.for === lesson.check[i])!.title
    const box = () => document.querySelector('.page')!
    answerQuestion(questionIn(box())!, true, box())
    tap('Next question')
    expect(page()).not.toContain(card(0))
    answerQuestion(questionIn(box())!, false, box())
    tap('Next question')
    expect(box().querySelector('h1')!.textContent).toBe(card(1))
    tap('Next question')
    expect(questionIn(box())!.id).toBe(lesson.check[2])
  })
  it.each(lessons.filter((l) => !l.lively))('$id can be read to the end and is saved as finished', (lesson) => {
    const { container } = render(<LessonScreen id={lesson.id} close={() => {}} />)
    const box = container.querySelector('.swipe')!
    const asked = [...box.children].filter((s) => s.querySelector('.quiz'))
    expect(asked.map((s) => questionIn(s)?.id)).toEqual(lesson.check)
    for (const s of asked) answerQuestion(questionIn(s)!, false, s)
    // After wrong answers every card shows, also in a lesson that asks first.
    const titles = [...box.querySelectorAll('h1')].map((h) => h.textContent)
    expect(titles).toEqual(expect.arrayContaining(lesson.cards.map((c) => c.title)))
    for (const c of box.querySelectorAll('.page:has(.steps)')) while (!c.textContent!.includes('Start over')) tap('Add next', c)

    const finished = () => JSON.parse(localStorage.getItem('learning-progress')!).lessons
    swipeTo(box, box.children.length - 2)
    expect(finished()).not.toContain(lesson.id)
    swipeTo(box, box.children.length - 1)
    expect(finished()).toContain(lesson.id)
  })
})

describe('a lesson left halfway', () => {
  const box = () => document.querySelector('.swipe')!
  const place = () => document.querySelector('.bar span')!.textContent
  const open = (title: string) => { tap(title); return box() }
  it.each([['cards first', false], ['questions first', true]])('goes on at the same page after Android closes the app: %s', async (_, asksFirst) => {
    const lesson = lessons.find((l) => !!l.asksFirst === asksFirst)!
    await openApp()
    search(lesson.title)
    const pages = [...open(lesson.title).children]
    const first = pages.findIndex((s) => s.querySelector('.quiz'))
    // A right answer in a lesson that asks first also takes away cards.
    answerQuestion(questionIn(pages[first])!, true, pages[first])
    swipeTo(box(), first + 2)
    const here = place()
    const text = box().children[first + 2].textContent
    const cards = saved().cards

    await openApp()
    search(lesson.title)
    expect(page()).toContain(`Go on at ${here!.replace('/', ' of ')}`)
    open(lesson.title)
    expect(place()).toBe(here)
    expect(vi.mocked(Element.prototype.scrollIntoView).mock.contexts.at(-1)).toBe(box().children[first + 2])
    expect(box().children[first + 2].textContent).toBe(text)
    expect(box().children[first].querySelector('.why')!.textContent, 'the answer is still there').toContain('Right')
    expect(saved().cards, 'and is not counted twice').toEqual(cards)

    swipeTo(box(), box().children.length - 1)
    expect(page()).toContain('You got 1 of 1 answered questions right')
    tap('Done')
    await openApp()
    search(lesson.title)
    open(lesson.title)
    expect(place(), 'a finished lesson starts over').toMatch(/^1\//)
  })
  it('starts at the beginning when the page no longer exists or the place is damaged', async () => {
    const { id, title } = lessons[0]
    for (const text of [JSON.stringify({ [id]: { page: 'gone', n: 8, of: 13, picks: {}, all: false } }), JSON.stringify({ [id]: null }), '{"x']) {
      localStorage.setItem('learning-places', text)
      await openApp()
      search(title)
      open(title)
      expect(place()).toMatch(/^1\//)
    }
  })
})

describe('a first day', () => {
  /** The test browser does not move through its history, so the entry that Android goes back to is given. */
  const back = (depth: number) => { history.replaceState({ ...history.state, depth }, ''); fireEvent.popState(window) }
  it('offers new questions, counts the day and brings them back tomorrow', async () => {
    await openApp()
    expect(page()).toContain('Start a streak today')
    tap('Quick in')
    const asked = [...document.querySelectorAll('.slide:has(.quiz)')]
    expect(asked.length).toBeGreaterThan(0)
    expect(asked.map((s) => questionIn(s)!).filter((q) => q.after), 'asked before their lesson').toEqual([])
    for (const s of asked) answerQuestion(questionIn(s)!, true, s)
    tap('Close Quick in')
    expect(page()).toContain('1 day in a row')

    setDay(addDays(D, 1), '07:00:00')
    await openApp()
    expect(page()).toContain(`${asked.length} to review`)
  })
  it('closes one screen at a time with the back gesture, and ends on Today', async () => {
    await openApp()
    tab('Learn')
    tap(topics[0].name)
    tap(lessons.find((l) => l.topic === topics[0].id)!.title)
    expect(document.querySelector('.tabs'), 'a lesson has the whole screen').toBe(null)
    back(2)
    expect(document.querySelector('.tabs [aria-current]')!.textContent).toBe('Learn')
    expect(document.querySelector('h1')!.textContent).toBe(topics[0].name)
    back(1)
    expect(document.querySelector('#find')).not.toBe(null)
    tab('Practice')
    back(0)
    expect(document.querySelector('.quick')).not.toBe(null)
  })
  it('finds lessons, games, words and settings, and keeps the search', async () => {
    await openApp()
    for (const [words, found] of [['How an agent works', 'Lesson, 5 min'], ['Rush hour', 'New'], ['calendar', 'Reminder']]) {
      if (words !== 'How an agent works') tab('Today')
      search(words)
      expect(page()).toContain(found)
    }
    tap('Reminder')
    tap('Close Reminder')
    expect(document.querySelector<HTMLInputElement>('#find')!.value).toBe('calendar')
  })
  it('goes home with Android’s back gesture', async () => {
    await openApp()
    for (const name of ['Quick in', 'Watch']) {
      tap(name)
      expect(document.querySelector('.home')).toBe(null)
      back(0)
      expect(document.querySelector('.home')).not.toBe(null)
    }
  })
})

describe('mock test', () => {
  const quiz = () => document.querySelector('.player')!
  const begin = async () => {
    await openApp({ ...used(), lessons: lessons.map((l) => l.id) })
    tab('Practice')
    tap('Mock test')
    tap('Start the test')
  }
  it('goes on after Android closes the app, then saves the score', async () => {
    await begin()
    for (let i = 0; i < 4; i++) {
      answerQuestion(questionIn(quiz())!, true, quiz(), true)
      expect(quiz().querySelector('.why'), 'no answers before the end').toBe(null)
      tap('Next')
    }
    const here = questionIn(quiz())!.id
    await openApp()
    tab('Practice')
    tap('Mock test')
    expect(questionIn(quiz())!.id).toBe(here)
    for (let i = 4; i < 10; i++) {
      answerQuestion(questionIn(quiz())!, i < 8, quiz(), true)
      tap(i < 9 ? 'Next' : 'Check and finish')
    }
    tap('Finish the test')
    expect(page()).toContain('80% right')
    expect(page()).toContain('8 of 10 questions')
    expect(saved().tests).toEqual([{ day: D, scope: 'all', right: 8, total: 10 }])
    expect(saved().days[D]).toBe(10)

    await openApp()
    tab('Practice')
    expect(page()).toContain('Last time 80%')
  })
  it('ends when time ran out while the app was closed', async () => {
    await begin()
    answerQuestion(questionIn(quiz())!, true, quiz(), true)
    setDay(D, '21:00:00')
    await openApp()
    tab('Practice')
    tap('Mock test')
    expect(page()).toContain('Time is up')
    expect(saved().tests).toMatchObject([{ right: 1, total: 10 }])
  })
})

describe('video clips', () => {
  const clip = clips[0]
  it('asks YouTube for nothing until Play is tapped, and nothing while offline', () => {
    const { container } = render(<ClipView clip={clip} />)
    expect(container.querySelector('iframe')).toBe(null)
    // The test browser never loads frames, and prints a notice about this one.
    tap('Play')
    expect(container.querySelector('iframe')!.src).toContain(`/embed/${clip.video}`)
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    fireEvent(window, new Event('offline'))
    expect(container.querySelector('iframe')).toBe(null)
    expect(container.textContent).toContain('You are offline')
  })
  it('remembers what was watched', async () => {
    await openApp({ ...empty, watched: clips.slice(1).map((c) => c.id) })
    expect(page()).toContain('1 new clip')
    tap('Watch')
    tap('Mark as watched')
    await openApp()
    expect(page()).toContain('All watched')
  })
})
