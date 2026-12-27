import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const vitals: Unit = {
  lesson: {
    id: 're-vitals', topic: 'react', title: 'Fast enough, in numbers', minutes: 5, checked: CHECKED, asksFirst: true,
    sources: [src.vitals, src.topCwv, src.optimizeLcp, src.optimizeInp],
    check: ['re-vi-numbers', 're-vi-lcp', 're-vi-inp', 're-vi-cls'],
    cards: [
      { kind: 'cover', title: '“It feels slow” is not a number', text: 'Three measurements describe how a page feels: when it is there, how fast it answers, and whether it stays in place. Four questions about them.', like: 'A doctor who asks where it hurts, and then takes your pulse.' },
      {
        kind: 'compare', for: 're-vi-numbers', title: 'The three numbers',
        sides: [
          { name: 'LCP', text: 'When the largest picture or block of text is visible.', example: 'Good: 2.5 seconds or less.' },
          { name: 'INP', text: 'How long the page takes to show a reaction to a click or key. The slowest one of a visit counts.', example: 'Good: 200 milliseconds or less.' },
          { name: 'CLS', text: 'How much things jump around while you read.', example: 'Good: 0.1 or less.' },
        ],
        text: 'A page passes when at least 75% of its visits are good, counted separately for phones and computers.',
        like: 'A restaurant: when does the food come, how fast does the waiter react, and does the table wobble?',
      },
      {
        kind: 'text', for: 're-vi-lcp', title: 'Let the browser find the big picture',
        text: [
          'The browser can only load early what it sees early. An img in the first HTML is found at once. One that is added by JavaScript or hidden in CSS is found late.',
          'loading="lazy" on the largest picture makes it wait until the layout is known. Use it only for pictures further down.',
          'fetchpriority="high" moves it to the front of the line. And a slow server delays everything, so measure that first.',
        ],
        like: 'The main dish. If it is not on the order, the kitchen cannot start it, however good the cook is.',
      },
      {
        kind: 'code', for: 're-vi-inp', title: 'Answer first, work later',
        lines: [[1, 'async function onFilter() {'], [2, '  showPressed();'], [3, '  await scheduler.yield();'], [4, '  for (const group of groups) {'], [4, '    filter(group);'], [4, '    await scheduler.yield();'], [4, '  }'], [1, '}']],
        steps: ['A click starts a lot of work.', 'First change something that the user can see.', 'Then step aside, so that the browser can draw it. In browsers without scheduler.yield, a setTimeout does a similar job.', 'Do the heavy work in pieces. A piece of more than 50 milliseconds counts as a long task and can block the next click.'],
        like: 'A good waiter says “I will be right with you” and then carries ten plates.',
      },
      {
        kind: 'text', for: 're-vi-cls', title: 'Keep the seat free',
        text: [
          'Things jump when something without a known size arrives late: a picture, an ad, a banner.',
          'Give images a width and height. The browser works out the proportions and keeps the space, also when CSS changes the size.',
          'For other late content use min-height or aspect-ratio. And move things with transform, not with top or margin.',
        ],
        like: 'You keep a chair free for the friend who comes later. Otherwise everyone has to stand up and move.',
      },
      { kind: 'recap', title: 'What to keep', points: ['LCP 2.5 s, INP 200 ms, CLS 0.1, for 75% of visits.', 'Never load the largest picture lazily.', 'React to the click first, then work in small pieces.', 'Reserve space for all that comes late.', 'Lighthouse tests one visit without clicks. For INP, look at real visits.'] },
    ],
  },
  questions: [
    {
      id: 're-vi-numbers', topic: 'react', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which of these results count as good? Select all.',
      options: [
        { text: 'LCP of 2.1 seconds', ok: true },
        { text: 'INP of 180 milliseconds', ok: true },
        { text: 'INP of 450 milliseconds', no: 'Up to 200 milliseconds is good.' },
        { text: 'CLS of 0.25', no: 'Up to 0.1 is good.' },
      ],
      hint: 'Compare the two INP values. Which one would you feel as a delay?',
      why: 'LCP up to 2.5 seconds, INP up to 200 milliseconds and CLS up to 0.1. Three quarters of the visits must reach this.',
      like: 'Fever. Everyone knows 37 degrees, so everyone knows what 39 means.',
      spoils: ['lcp', 'inp', 'cls'], source: src.vitals,
    },
    {
      id: 're-vi-lcp', topic: 'react', kind: 'bug', level: 3, know: 'new',
      prompt: 'The big picture at the top of the page appears late. Tap the line you would remove.',
      code: '<header>\n  <h1>Summer sale</h1>\n  <img\n    src="/hero.jpg"\n    alt="A beach at noon"\n    width="1200" height="600"\n    loading="lazy"\n  />\n</header>',
      lines: [6],
      hint: 'Which line tells the browser to take its time?',
      why: 'Lazy images start only when the browser knows that they are near the visible part. The largest picture at the top should start at once. Add fetchpriority="high" to it.',
      like: 'You tell the taxi to come “when there is time”, and wonder why you miss the train.',
      spoils: ['lazy', 'lcp'], source: src.optimizeLcp,
    },
    {
      id: 're-vi-inp', topic: 'react', kind: 'scenario', level: 4, know: 'new',
      prompt: 'After a click on “Filter”, your code works for 400 ms. Only then does something change on the screen. What helps most?',
      options: [
        { text: 'Put the work in a promise', no: 'Promise callbacks run before the browser may draw, so the click stays stuck.' },
        { text: 'Serve the page from a CDN', no: 'It loads sooner, but the click takes as long as before.' },
        { text: 'Show a reaction first, then work in small pieces', ok: true },
        { text: 'Compress the pictures on the page', no: 'That is about loading, and here the page is already loaded.' },
      ],
      hint: 'What does the browser need in order to draw?',
      why: 'The browser cannot draw while your code runs. Give it a break after the first visible change, and in between the pieces.',
      like: 'Someone at the door rings the bell. Shout “coming!” first, then look for your shoes.',
      spoils: ['inp', 'longtask', 'yield'], source: src.optimizeInp,
    },
    {
      id: 're-vi-cls', topic: 'react', kind: 'single', level: 1, know: 'new',
      prompt: 'You read an article, and the text jumps down whenever a picture arrives. What is the right fix?',
      options: [
        { text: 'Load all pictures lazily', no: 'They come even later, and the text still jumps.' },
        { text: 'Give each picture a width and height', ok: true },
        { text: 'Use a more modern picture format', no: 'Smaller files come sooner, but the jump remains.' },
        { text: 'Fade the pictures in slowly', no: 'It looks softer, but the space is still missing before.' },
      ],
      hint: 'What does the browser not know until the picture is there?',
      why: 'With both numbers the browser knows the proportions and keeps the space free from the start.',
      like: 'A photo album with empty frames. The page looks right before the last photo is glued in.',
      spoils: ['cls'], source: src.topCwv,
    },
    {
      id: 're-vi-field', topic: 'react', kind: 'scenario', level: 4, know: 'new',
      prompt: 'Lighthouse gives you 98 points on your laptop. Users say that clicks feel slow. What do you look at next?',
      options: [
        { text: 'Lighthouse again, because one run can be wrong', no: 'It loads the page and does not click, so it cannot measure INP.' },
        { text: 'INP from real visits, for phones and at 75%', ok: true },
        { text: 'The average loading time of all visits', no: 'They complain about clicks, and an average hides the slow ones.' },
        { text: 'Nothing, since 98 points are enough', no: 'The points describe one test on your computer.' },
      ],
      hint: 'Where do the real clicks happen?',
      why: 'A lab test runs on one device and without a user. Only measurements from real visits show what people experience.',
      like: 'A car that is quiet in the showroom. Ask the people who drive it to work.',
      spoils: ['inp', 'fielddata', 'lighthouse'], source: src.vitals,
    },
  ],
  facts: [
    { id: 'f-re-75', topic: 'react', title: 'Why 75% and not the average', text: 'If at least three of four visits are good, the page counts as good. An average would let a few very fast visits hide many slow ones.', like: 'One billionaire walks into a bar. On average, everyone is rich.', source: src.vitals },
    { id: 'f-re-50', topic: 'react', title: '50 milliseconds is long', text: 'A piece of work above that is called a long task. During it, a click has to wait.', like: 'A narrow bridge with one lane. One slow truck, and everyone stands.', source: src.topCwv },
  ],
}
