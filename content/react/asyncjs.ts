import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const asyncjs: Unit = {
  lesson: {
    id: 'js-async', topic: 'react', title: 'Waiting without wasting time', minutes: 4, checked: CHECKED, asksFirst: true,
    sources: [src.microtask, src.promiseAll, src.allSettled, src.forEach, src.await],
    check: ['js-loop', 'js-as-serial', 'js-as-foreach', 'js-as-all'],
    cards: [
      { kind: 'cover', title: 'What runs now, and what waits?', text: 'You use await every day. These four questions show whether you also know what happens in between.', like: 'You can drive for years without knowing what the clutch does. Until the day you stop on a hill.' },
      { kind: 'anim', for: 'js-loop', anim: 'events', title: 'The order of waiting', text: 'The current code runs to the end. Then all promise callbacks run, also those that are added meanwhile. Only then one timer gets its turn, and it starts over.', like: 'A post office. The person at the counter is served, then the ones who only have a quick question, then the next number is called.' },
      {
        kind: 'code', for: 'js-as-serial', title: 'Start first, wait later',
        lines: [[1, '// one after the other: 3 s'], [1, 'const user = await load("user");'], [1, 'const cart = await load("cart");'], [1, 'const news = await load("news");'], [2, ''], [2, '// all at once: 1 s'], [2, 'const [user2, cart2, news2] ='], [2, '  await Promise.all(['], [2, '    load("user"), load("cart"),'], [2, '    load("news"),'], [2, '  ]);']],
        steps: ['Each await stops the function. The second request starts when the first one is finished.', 'Here all three calls start at once, and then one await waits for all. The results keep the order of the list.'],
        like: 'Laundry, dishes and pasta. You do not watch the washing machine until it is done before you put the water on.',
      },
      {
        kind: 'text', for: 'js-as-foreach', title: 'forEach does not wait',
        text: [
          'forEach calls your function and throws away what it returns. An async function returns a promise, so nobody waits for it. If it fails, nobody catches the error either.',
          'One after the other: for (const x of list) await save(x).',
          'All at once: await Promise.all(list.map(save)). With thousands of items, work in groups, or you flood the server.',
        ],
        like: 'You hand out letters and shout “post them!”, then leave the room. You will never know if anyone did.',
      },
      {
        kind: 'compare', for: 'js-as-all', title: 'All, or as much as possible',
        sides: [
          { name: 'Promise.all', text: 'Fails with the first error, at once. The others keep running, but you do not see their results.', example: 'User and permissions: you need both.' },
          { name: 'Promise.allSettled', text: 'Never fails. It waits for all and tells you how each one ended.', example: 'Six boxes on a dashboard: show the five that work.' },
        ],
        text: 'Neither of them stops a request. For this you need an AbortController.',
        like: 'A team race and a marathon. In one, a single fall ends it for the team. In the other, everyone gets their own time.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Promise callbacks run before timers.', 'Two awaits in a row? Ask if the second one needs the first.', 'Never give forEach an async function.', 'Promise.all for “all or nothing”, allSettled for “what I can get”.', 'Debounce waits for a pause. Throttle runs at most once in a fixed time.'] },
    ],
  },
  questions: [
    {
      id: 'js-as-debounce', topic: 'react', kind: 'scenario', level: 2, know: 'known',
      prompt: 'A search field sends a request for each letter. You want one request, once the user has stopped typing. What do you use?',
      options: [
        { text: 'Throttle', no: 'It also sends requests while the user is typing, only fewer.' },
        { text: 'Debounce', ok: true },
        { text: 'useMemo', no: 'It keeps a result. It does not wait for anything.' },
        { text: 'A longer timeout for the request', no: 'Each letter still sends its own request.' },
      ],
      hint: 'Which one waits for silence?',
      why: 'Debounce starts its wait again with every letter, so it runs once, after the last one.',
      like: 'A lift door. It closes only when nobody has come for a while.',
      spoils: ['debounce', 'throttle'], source: src.debounce,
    },
    {
      id: 'js-as-throttle', topic: 'react', kind: 'output', level: 3, know: 'known', sure: true,
      prompt: 'Someone scrolls for 3 seconds without a pause. Both helpers use 500 ms. How often do they run during the scrolling?',
      code: 'onScroll = () => {\n  debounced();\n  throttled();\n};',
      options: [
        { text: 'Both about 6 times', no: 'Debounce needs a pause of 500 ms, and there is none.' },
        { text: 'debounced never, throttled about 6 times', ok: true },
        { text: 'debounced once, throttled never', no: 'Throttle runs while things happen. That is what it is for.' },
        { text: 'Both once, at the end', no: 'Only debounce waits for the end.' },
      ],
      hint: 'One of them needs silence, and there is none.',
      why: 'Each scroll event starts the wait of debounce again, so it runs only after the end. Throttle lets one call through every half second.',
      like: 'Drumming on a table. The lift door never closes, but the subway keeps leaving.',
      spoils: ['debounce', 'throttle'], source: src.throttle,
    },
    {
      id: 'js-as-serial', topic: 'react', kind: 'output', level: 2, know: 'known',
      prompt: 'Each load takes one second. How long does this take?',
      code: 'const user = await load("user");\nconst cart = await load("cart");\nconst news = await load("news");',
      options: [
        { text: 'About 1 second', no: 'Only if all three are started before the first await.' },
        { text: 'About 2 seconds', no: 'There are three waits in a row.' },
        { text: 'About 3 seconds', ok: true },
      ],
      hint: 'When does the second request start?',
      why: 'Each await stops the function until its answer is there. None of these needs the one before, so use Promise.all and wait one second.',
      like: 'Three pizzas in three ovens, but you switch on the next oven only when the last pizza is eaten.',
      spoils: ['await'], source: src.await,
    },
    {
      id: 'js-as-foreach', topic: 'react', kind: 'output', level: 3, know: 'known', sure: true,
      prompt: 'save takes a moment and never fails. What is printed?',
      code: 'const done = [];\n\n[1, 2, 3].forEach(async (n) => {\n  await save(n);\n  done.push(n);\n});\n\nconsole.log(done.length);',
      options: [
        { text: '0', ok: true },
        { text: '1', no: 'Not even the first save is finished at this point.' },
        { text: '3', no: 'That needs for…of with await, or Promise.all with map.' },
      ],
      hint: 'Who waits for the three promises?',
      why: 'forEach starts three async functions and ignores their promises. The log runs before the first save is finished.',
      like: 'You send three children to brush their teeth and shout “all done!” in the same breath.',
      spoils: ['await', 'promise'], source: src.forEach,
    },
    {
      id: 'js-as-all', topic: 'react', kind: 'multi', level: 3, know: 'known',
      prompt: 'Three requests run in Promise.all, and one fails. What is true? Select all.',
      options: [
        { text: 'The await throws the error', ok: true },
        { text: 'The other two requests keep running', ok: true },
        { text: 'You do not get the other two results', ok: true },
        { text: 'The other two requests are cancelled', no: 'A promise cannot be stopped from outside. Use an AbortController for that.' },
        { text: 'You get two results and one error in a list', no: 'That is what Promise.allSettled does.' },
      ],
      hint: 'Promise.all only watches. Can it do more?',
      why: 'It rejects with the first error and does not wait for the rest. The rest still arrives, but nobody looks at it. If you want every result, use Promise.allSettled.',
      like: 'You cancel the picnic because one friend is ill. The others are on their way all the same.',
      spoils: ['promise'], source: src.promiseAll,
    },
    {
      id: 'js-as-order', topic: 'react', kind: 'output', level: 3, know: 'known', sure: true,
      prompt: 'In what order do the letters print?',
      code: 'async function go() {\n  console.log("A");\n  await null;\n  console.log("B");\n}\n\ngo();\nconsole.log("C");',
      options: [
        { text: 'A B C', no: 'await pauses, even when there is nothing to wait for.' },
        { text: 'A C B', ok: true },
        { text: 'C A B', no: 'An async function starts at once. It pauses only at the first await.' },
      ],
      hint: 'What happens to the caller when go reaches await?',
      why: 'Up to the first await, the function runs like any other. Then the caller goes on, and the rest of go follows as a microtask.',
      like: 'You read to someone until the kettle whistles. They go on with their knitting, and you read on afterwards.',
      spoils: ['await', 'microtask'], source: src.await,
    },
  ],
  facts: [
    { id: 'f-js-order', topic: 'react', title: 'The order of the list, not of the finish', text: 'Promise.all returns its results in the order you put them in, even if the last one is ready first.', like: 'Numbered seats. Whoever arrives late still sits on seat 1.', source: src.promiseAll },
    { id: 'f-js-freeze', topic: 'react', title: 'Promises can freeze a page', text: 'All waiting promise callbacks run before the browser may draw. Heavy work inside .then() blocks a click just as much as before.', like: '“Only one quick question”, two hundred times. The line behind does not move.', source: src.microtask },
  ],
}
