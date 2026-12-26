import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const speed: Unit = {
  lesson: {
    id: 're-speed', topic: 'react', title: 'Why did that render again?', minutes: 5, checked: CHECKED, asksFirst: true,
    sources: [src.memo, src.context, src.transition, src.compiler],
    check: ['re-sp-memo', 're-sp-children', 're-sp-context', 're-sp-typing'],
    cards: [
      { kind: 'cover', title: 'memo is there, and it still renders', text: 'A render is not a problem in itself. A slow one that happens on each keystroke is. Four questions about finding out why.', like: 'A light that is on all night. First find out who switches it on, then buy a timer.' },
      {
        kind: 'text', for: 're-sp-memo', title: 'memo compares each prop',
        text: [
          'memo skips a render when every prop is the same as last time, by Object.is.',
          'An object, array or function written directly in the JSX is new on every render. One of them is enough, and memo does nothing.',
          'Move it out of the component if it never changes. If it depends on props or state, use useMemo or useCallback.',
        ],
        like: 'A doorman who knows your face. If you come in a new mask every day, you must show your ticket every day.',
      },
      {
        kind: 'code', for: 're-sp-children', title: 'Pass it in, and it stays quiet',
        lines: [[1, 'function Box({ children }) {'], [1, '  const [n, setN] = useState(0);'], [1, '  return <div onClick={() => setN(n + 1)}>'], [1, '    {n}{children}'], [1, '  </div>;'], [1, '}'], [2, ''], [2, 'function Page() {'], [2, '  return <Box><Slow /></Box>;'], [2, '}']],
        steps: ['Box has state. Each click renders Box again.', 'But <Slow /> was created by Page, and Page did not run. Box passes on the same element as before, so React leaves Slow alone. No memo needed.'],
        like: 'A picture frame that changes its colour. The painting inside was made by somebody else and does not change.',
      },
      {
        kind: 'text', for: 're-sp-context', title: 'Context goes through memo',
        text: [
          'When the value of a provider changes, every component that reads this context renders. memo in between does not stop it.',
          'value={{ user, login }} is a new object whenever the provider’s parent component renders. So all readers render, even if the user is the same.',
          'Keep the value stable with useMemo, or split it: one context for data that changes often and one for the rest.',
        ],
        like: 'A loudspeaker in a station. Everyone hears each message, also those who wait for another train.',
      },
      {
        kind: 'text', for: 're-sp-typing', title: 'Urgent and not so urgent',
        text: [
          'A transition tells React: this update may wait, and may be interrupted. Typing goes first, and the list follows.',
          'The list does not get faster. The field just stops waiting for it.',
          'React can take a break only between two components. One component that needs 300 ms by itself still blocks the page.',
          'Never put the text field’s own state in a transition. useDeferredValue does the same job when you only have the value.',
        ],
        like: 'A waiter takes your order at once and brings the food later. Nobody wants it the other way round.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Measure first, with the Profiler in React DevTools.', 'Move state down, or pass children in, before you reach for memo.', 'One new object in the props makes memo useless.', 'React Compiler does most of this by itself, if your components follow the rules of React.'] },
    ],
  },
  questions: [
    {
      id: 're-sp-memo', topic: 'react', kind: 'bug', level: 3, know: 'known',
      prompt: 'Chart is wrapped in memo and still renders on every keystroke. Tap the line that causes it.',
      code: 'const Chart = memo(ChartView);\n\nfunction Page({ data }) {\n  const [text, setText] = useState("");\n  return <>\n    <Search text={text} onText={setText} />\n    <Chart\n      data={data}\n      options={{ color: "teal" }}\n    />\n  </>;\n}',
      lines: [8],
      hint: 'Which prop is new each time, although it looks the same?',
      why: 'The object is created anew on each render, so memo sees a changed prop. Move it above the component: const OPTIONS = { color: "teal" }.',
      like: 'An alarm that reacts to every new face. Your twin sets it off, although you look the same.',
      spoils: ['memo', 'render', 'objectis'], source: src.memo,
    },
    {
      id: 're-sp-children', topic: 'react', kind: 'output', level: 4, know: 'deeper', sure: true,
      prompt: 'The page is <Box><Slow /></Box>, without Strict Mode. How often is “slow” printed after the first render and one click?',
      code: 'function Box({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>\n    {n}{children}\n  </div>;\n}\n\nfunction Slow() {\n  console.log("slow");\n  return null;\n}',
      options: [
        { text: 'Once', ok: true },
        { text: 'Twice', no: 'That happens if Box itself writes <Slow /> in its JSX.' },
        { text: 'Never', no: 'The first render calls every component once.' },
      ],
      hint: 'Who created the element <Slow />?',
      why: 'The click renders Box, but children is the same element as before. React sees that and skips Slow.',
      like: 'You repaint the shelf. The books on it do not have to be printed again.',
      spoils: ['render', 'children'], source: src.memo,
    },
    {
      id: 're-sp-context', topic: 'react', kind: 'multi', level: 4, know: 'known',
      prompt: 'When do the components that read a context render again because of it? Select all.',
      options: [
        { text: 'The value changes from "light" to "dark"', ok: true },
        { text: 'The provider’s parent renders and passes value={{ user }}', ok: true },
        { text: 'The value changes, but the reader is wrapped in memo', ok: true },
        { text: 'The provider gets the same string as before', no: 'Object.is says it is equal, so there is no news.' },
        { text: 'The value of another context changes', no: 'A component hears only from the contexts it reads.' },
      ],
      hint: 'React compares the old and the new value, and memo looks only at props.',
      why: 'A new value reaches every reader. {{ user }} is a new object each time, even with the same user in it.',
      like: 'A group chat. Every message makes all phones ring, whoever it is for.',
      spoils: ['reactcontext', 'memo', 'objectis', 'render'], source: src.context,
    },
    {
      id: 're-sp-typing', topic: 'react', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'Each letter in a search field also redraws a chart of 300 small components. That takes 300 ms, so typing feels stuck. You cannot make the chart faster today. What helps?',
      options: [
        { text: 'Put the update of the text field in a transition', no: 'A text field needs its value at once. React does not support this.' },
        { text: 'Put the update of the chart in a transition', ok: true },
        { text: 'Update the chart in an effect', no: 'It still takes 300 ms in one piece, and blocks the next letter.' },
        { text: 'Wrap the text field in memo', no: 'The field is not the slow part.' },
      ],
      hint: 'Which of the two may be a little late?',
      why: 'React draws the letter first and works on the chart in between. If another letter comes, it starts the chart again.',
      like: 'An ambulance and a truck on one road. The truck still gets there, but it makes room.',
      spoils: ['transition'], source: src.transition,
    },
    {
      id: 're-sp-compiler', topic: 'react', kind: 'single', level: 2, know: 'deeper',
      prompt: 'What does React Compiler do for you?',
      options: [
        { text: 'It adds memoization while your app is built', ok: true },
        { text: 'It runs your renders on a second thread', no: 'Your code still runs on the main thread. It just runs less often.' },
        { text: 'It makes all your components Server Components', no: 'Where a component runs is still your decision.' },
        { text: 'It repairs components that change state in place', no: 'It expects components that follow the rules of React.' },
      ],
      hint: 'Which work do you do by hand with useMemo and useCallback?',
      why: 'It finds out which values can be kept from one render to the next, also in places where hooks are not allowed. Most memo code by hand is then not needed.',
      like: 'An automatic gearbox. You can still learn to shift, but you no longer have to do it at each traffic light.',
      spoils: ['compiler', 'memo'], source: src.compiler,
    },
  ],
  facts: [
    { id: 'f-re-guarantee', topic: 'react', title: 'memo is not a promise', text: 'React may render a memoized component anyway. If your code is wrong without memo, it is wrong with it too.', like: 'A shortcut through the park. Take it when it is open, but do not plan your train around it.', source: src.memo },
    { id: 'f-re-interrupt', topic: 'react', title: 'Work that can be stopped', text: 'If you type while React draws a transition, it drops the unfinished work, handles the letter, and starts again.', like: 'You read a book and the phone rings. You take the call, then start the paragraph from the top.', source: src.transition },
  ],
}
