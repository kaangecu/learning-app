import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const effects: Unit = {
  lesson: {
    id: 're-effects', topic: 'react', title: 'The effect you do not need', minutes: 5, checked: CHECKED, asksFirst: true,
    sources: [src.noEffect, src.sync, src.effect],
    check: ['re-timer', 're-ef-derived', 're-ef-race', 're-ef-twice'],
    cards: [
      { kind: 'cover', title: 'useEffect is not “when this changes, do that”', text: 'It connects a component with something outside React. Much of what people put there belongs somewhere else. Four questions show how sure you are.', like: 'An adapter plug. Useful in a foreign country, and strange in your own kitchen.' },
      {
        kind: 'code', for: 're-timer', title: 'A timer that counts on',
        lines: [[1, 'useEffect(() => {'], [2, '  const id = setInterval(() => {'], [3, '    setS(x => x + 1);'], [2, '  }, 1000);'], [4, '  return () => clearInterval(id);'], [1, '}, []);']],
        steps: ['An empty list: the effect belongs to the first render and never runs again.', 'The function inside sees the values of that first render for ever. There, s is 0.', 'So do not read s at all. Give React the instruction “add one”.', 'The cleanup stops the timer when the component leaves the page.'],
        like: 'A postcard with your old address. Whoever uses it will always write to the old flat.',
      },
      {
        kind: 'compare', for: 're-ef-derived', title: 'What you can work out is not state',
        sides: [
          { name: 'With an effect', text: 'React draws the old value, runs the effect, and draws again.', example: 'useEffect(() => setFull(a + b), [a, b])' },
          { name: 'While rendering', text: 'One render, and the value can never be out of date.', example: 'const full = a + b' },
        ],
        text: 'If the calculation is slow, wrap it in useMemo. It still does not belong in state.',
        like: 'Database design. You do not store the total of an invoice next to its lines, because one day they will disagree.',
      },
      { kind: 'anim', for: 're-ef-race', anim: 'race', title: 'The slow answer wins', text: 'Two requests are on their way, and nobody promises the order of the answers. The cleanup runs before the next effect, so it is the place to say “the old answer no longer counts”. An AbortController can also stop the old request. A library such as TanStack Query does both for you.', like: 'You change your order at the counter. The kitchen must hear about it, or you get the first dish last.' },
      {
        kind: 'text', for: 're-ef-twice', title: 'Why it runs twice at your desk',
        text: [
          'In development, Strict Mode sets up each new component, cleans it up, and sets it up again. In production this happens once.',
          'It asks one question: does your cleanup undo everything? If the user notices a difference, something is missing.',
          'A ref that blocks the second run hides the question. The leak is still there when a user leaves the page and comes back.',
        ],
        like: 'A fire drill. It is annoying, and it shows which door does not open.',
      },
      { kind: 'play', for: 're-ef-twice', title: 'Which hook is it?', text: 'Not everything needs an effect. Put each wish to the hook that fits.', play: 'sort-react', round: 'hooks' },
      { kind: 'recap', title: 'What to keep', points: ['Can you work it out? Do it while rendering.', 'Did the user do something? Put it in the event handler.', 'Is something outside React involved? Then it is an effect, with a cleanup.', 'Every request in an effect needs an answer to “what if it comes late?”.'] },
    ],
  },
  questions: [
    {
      id: 're-ef-derived', topic: 'react', kind: 'single', level: 1, know: 'known',
      prompt: 'first and last are in state. You also need the full name. How do you get it?',
      options: [
        { text: 'A third state that an effect keeps up to date', no: 'React draws the old name first, then runs the effect and draws again.' },
        { text: 'A third state that you set in both handlers', no: 'It works until someone adds a third place and forgets it.' },
        { text: 'A plain variable, worked out while rendering', ok: true },
        { text: 'A ref that is filled after each change', no: 'A change in a ref does not make React draw again.' },
      ],
      hint: 'Is it new information, or does it follow from what you have?',
      why: 'const full = first + " " + last runs on every render, so it can never be out of date.',
      like: 'Your age. You do not write it down and correct it every year. You work it out from your birthday.',
      spoils: ['effect', 'state', 'ref'], source: src.noEffect,
    },
    {
      id: 're-ef-race', topic: 'react', kind: 'blank', level: 4, know: 'known',
      prompt: 'You type fast, and sometimes the results for an earlier word stay on the screen. Complete the cleanup.',
      code: 'useEffect(() => {\n  let ignore = false;\n  search(word).then(list => {\n    if (!ignore) setResults(list);\n  });\n  return () => { ____ };\n}, [word]);',
      tiles: ['ignore = true', 'ignore = false', 'setResults([])', 'search(word)'], answer: 'ignore = true',
      hint: 'The cleanup runs before the effect for the next word.',
      why: 'Each run has its own ignore. When the word changes, the old run is told to drop its answer, however late it comes.',
      like: 'You have moved house and tell the old address: “If something still arrives, throw it away”.',
      spoils: ['cleanup'], source: src.noEffect,
    },
    {
      id: 're-ef-twice', topic: 'react', kind: 'single', level: 2, know: 'known',
      prompt: 'On your computer the chat connects, disconnects and connects again when the page opens. In production it connects once. What is going on?',
      options: [
        { text: 'The dependency list is wrong', no: 'Then it would also happen in production.' },
        { text: 'Strict Mode checks that your cleanup works', ok: true },
        { text: 'The server refuses the first connection', no: 'The order is always the same, and only in development.' },
        { text: 'A React bug that you should block with a ref', no: 'That hides a missing cleanup and does not repair it.' },
      ],
      hint: 'What runs in development only and looks for mistakes?',
      why: 'React sets up, cleans up and sets up again, as if the user had left and come back. If that causes no harm, your effect is correct.',
      like: 'A shop assistant opens and closes the umbrella once before you buy it.',
      spoils: ['strictmode', 'cleanup'], source: src.sync,
    },
    {
      id: 're-ef-event', topic: 'react', kind: 'scenario', level: 2, know: 'known',
      prompt: 'After a click on “Buy” you want to send one request and show a message. Where does this code go?',
      options: [
        { text: 'In an effect that watches a state called bought', no: 'It may also run when the page opens with bought already set, and buy again.' },
        { text: 'In an effect with an empty dependency list', no: 'That runs when the page opens, not after the click.' },
        { text: 'In the body of the component', no: 'Then every render sends a request.' },
        { text: 'In the function that handles the click', ok: true },
      ],
      hint: 'Does it happen because the user did something, or because the page is visible?',
      why: 'In the click handler you know exactly what the user did. An effect only knows that something is on the screen.',
      like: 'A till prints the receipt when you pay, and not whenever someone looks at the till.',
      spoils: ['effect', 'eventhandler'], source: src.noEffect,
    },
  ],
  facts: [
    { id: 'f-re-late', topic: 'react', anim: 'race', title: 'The first question, the last answer', text: 'Requests can overtake each other. Whoever comes last writes to the screen, unless you tell the old one to be quiet.', like: 'Two letters sent on Monday and Tuesday. The one from Monday may arrive on Thursday.', source: src.noEffect },
    { id: 'f-re-query', topic: 'react', title: 'What a data library does for you', text: 'Loading in an effect also means no caching, no loading on the server and one request after another. Frameworks and query libraries solve this. That is why the React docs recommend them.', like: 'You can bake your own bread. For a restaurant you call the bakery.', source: src.noEffect },
  ],
}
