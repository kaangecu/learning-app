import { src } from '../sources'
import type { Unit } from '../types'

export const suspense: Unit = {
  lesson: {
    id: 're-suspense', topic: 'react', title: 'How React waits', minutes: 6, checked: '2026-12-29',
    sources: [src.suspense, src.use, src.transition, src.deferred, src.react19Upgrade],
    check: ['re-su-notice', 're-su-nested', 're-su-tab', 're-su-forever', 're-su-waterfall'],
    cards: [
      { kind: 'cover', title: 'A component that says “not yet”', text: 'No loading flag, no if. A component asks for data that is not there, and a spinner appears somewhere above it. When the data arrives, the component is simply there. How does a function stop in the middle, and how does it go on?', like: 'A cook who finds no eggs. The order goes back on the hook, and the cook starts it again when the eggs are here.' },
      {
        kind: 'text', title: 'Stop, wait, start again',
        text: [
          'A component reads a promise with use(promise). If the promise is not finished, the component suspends: React drops this attempt.',
          'React then looks upwards for the closest Suspense boundary and shows its fallback, such as a spinner.',
          'When the promise is done, React calls the component again from its first line. This time use returns the value at once.',
          'JavaScript cannot pause a normal function. So use throws something that React catches. That is why use must not stand in a try/catch.',
        ],
        like: 'A fire drill in the middle of an exam. Afterwards you do not go on at question five. You get a new sheet.',
      },
      {
        kind: 'compare', title: 'What does Suspense notice?',
        sides: [
          { name: 'It notices', text: 'Everything that makes a component wait while it renders: a promise read with use, or code loaded with lazy().', example: 'const bio = use(loadBio(id));' },
          { name: 'It does not notice', text: 'Requests in an effect or a click handler. The component has long been rendered, with empty state.', example: 'useEffect(() => { loadBio(id).then(setBio) }, [id])' },
        ],
        text: 'And if the request fails? Then the closest error boundary shows its message. So waiting and failing each have a place above the component.',
        like: 'A waiter sees an empty table. Nobody sees that you are secretly waiting for a phone call.',
      },
      {
        kind: 'code', title: 'Who waits for whom?',
        lines: [
          [1, '<Suspense fallback={<Spinner />}>'],
          [1, '  <Bio id={id} />'],
          [2, '  <Suspense fallback={<Lines />}>'],
          [2, '    <Albums id={id} />'],
          [2, '  </Suspense>'],
          [1, '</Suspense>'],
        ],
        steps: [
          'Everything inside one boundary appears together. If Albums stood next to Bio here, the bio would wait for the albums.',
          'With a boundary of their own, the albums no longer hold up the bio. First you see the spinner, then the bio with grey lines below it, and then everything.',
        ],
        like: 'Courses in a restaurant. Whatever is on one tray comes together. The dessert has a tray of its own.',
      },
      {
        kind: 'text', title: 'It must be the same promise',
        text: [
          'React starts again from the first line. If that line creates a new promise, the component waits for that one, starts again, and so on. The spinner never goes away.',
          'State does not help here: before the component has appeared for the first time, React throws its state away with each attempt.',
          'So the promise has to come from outside: from a cache that returns the same promise for the same ID, from a Server Component, or from a library such as TanStack Query.',
        ],
        like: 'You call to ask about your parcel. If each call orders a new parcel, none will ever be “the one that arrived”.',
      },
      {
        kind: 'compare', title: 'Old page or spinner?',
        sides: [
          { name: 'Normal update', text: 'Something visible has to wait again, so the fallback takes its place.', example: 'setId(2)' },
          { name: 'In a transition', text: 'The old content stays until the new one is ready. isPending tells you that something is on its way.', example: 'startTransition(() => setId(2))' },
          { name: 'With a new key', text: 'React sees a different thing, so the fallback appears even in a transition. Good for another person’s profile.', example: '<Suspense key={id} fallback={…}>' },
        ],
        text: 'A transition protects only what is already on the screen. A boundary that is new shows its fallback, and nobody waits for it. If you have only the value and not the update, useDeferredValue does the same job.',
        like: 'A shop that changes its display. Either it covers the glass for a day, or it prepares everything behind and swaps it overnight.',
      },
      { kind: 'play', title: 'Break the waiting', text: 'This artist page waits well. Cause each fault with one change.', play: 'change-suspense', round: 'artist' },
      {
        kind: 'text', title: 'One after the other, by accident',
        text: [
          'Two lines with use, one below the other, and the first one waits. The second line has not run yet, so its request has not even started. This is called a waterfall.',
          'Start both requests first, and read them afterwards. Then the longest one decides, and not the sum.',
          'Better still, start before rendering: in the click handler, in the router, or when the pointer moves over the link.',
          'Follow-up you may hear: and two components next to each other? React 19 shows the fallback at once, and then still renders the others behind it, so that their requests start too.',
        ],
        like: 'Put the pasta water on before you chop the onions, not after.',
      },
      { kind: 'recap', title: 'The answer in five sentences', points: ['A component that reads an unfinished promise suspends, and the closest boundary above shows its fallback.', 'When the promise is done, React runs the component again from the start, so it must find the same promise.', 'Suspense does not see requests in effects or handlers.', 'One boundary means “appear together”, and nested ones mean “one after the other”.', 'A transition keeps the old content on the screen, and a new key asks for the fallback.'] },
    ],
  },
  questions: [
    {
      id: 're-su-notice', topic: 'react', after: 're-suspense', kind: 'multi', level: 3, know: 'deeper',
      prompt: 'Which of these make a Suspense boundary show its fallback? Select all.',
      options: [
        { text: 'A child reads a promise with use, and the promise is not finished', ok: true },
        { text: 'A component five levels below does the same', ok: true },
        { text: 'The code of a child is loaded with lazy()', ok: true },
        { text: 'A child starts a request in useEffect', no: 'By then the child has rendered. Its empty state is on the screen.' },
        { text: 'A click handler inside waits for an answer', no: 'That happens outside of rendering, so no component is held up.' },
      ],
      hint: 'In which cases can the component not finish rendering?',
      why: 'Suspense reacts when a component below it, at any depth, has to stop while it renders. What happens after the render is invisible to it.',
      like: 'A traffic light that sees cars at the line, but not the drivers who are still at breakfast.',
      spoils: ['suspense', 'suspend', 'fallback', 'boundary'], source: src.suspense,
    },
    {
      id: 're-su-nested', topic: 'react', after: 're-suspense', kind: 'output', level: 2, know: 'deeper',
      prompt: 'The bio takes one second and the albums take three. What do you see after two seconds?',
      code: '<Suspense fallback={<Spinner />}>\n  <Bio />\n  <Suspense fallback={<Lines />}>\n    <Albums />\n  </Suspense>\n</Suspense>',
      options: [
        { text: 'The spinner', no: 'It is there for the bio. After one second it has done its job.' },
        { text: 'The bio, and the lines below it', ok: true },
        { text: 'Only the bio, with nothing below it', no: 'The inner boundary has a fallback, and it stands where the albums will be.' },
        { text: 'The bio and the spinner', no: 'The spinner replaces everything in its boundary, so the two are never there together.' },
      ],
      hint: 'Which boundary is the closest one above the albums?',
      why: 'The albums have a boundary of their own, so only their place is still waiting. The outer one needs nothing but the bio.',
      like: 'The soup is on the table, and a small card says that the main dish is on its way.',
      spoils: ['boundary', 'fallback'], source: src.suspense,
    },
    {
      id: 're-su-tab', topic: 'react', after: 're-suspense', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'Interview question: you click on another artist, and the whole page turns into a spinner for a moment. You want the old page to stay until the new one is ready. What do you change?',
      options: [
        { text: 'Remove the Suspense boundary', no: 'Then the next one above takes over, and even more of the page disappears.' },
        { text: 'Put the state update into startTransition', ok: true },
        { text: 'Give the boundary the artist’s ID as its key', no: 'That does the opposite. A new key always starts with the fallback.' },
        { text: 'Wrap the page in memo', no: 'The page has to render, because the artist is a different one. memo cannot hold back the fallback.' },
      ],
      hint: 'How do you tell React that this update may wait?',
      why: 'In a transition, React does not hide what is already visible. It prepares the new page in the background, and isPending lets you dim the old one meanwhile.',
      like: 'The old bridge stays open until the new one is finished.',
      spoils: ['transition', 'fallback', 'key'], source: src.suspense,
    },
    {
      id: 're-su-forever', topic: 'react', after: 're-suspense', kind: 'bug', level: 4, know: 'deeper',
      prompt: 'The spinner never goes away, and the network tab shows one request after another. Tap the line that causes it.',
      code: 'function Profile({ id }) {\n  const request = loadUser(id); // calls fetch\n  const user = use(request);\n  return <h1>{user.name}</h1>;\n}\n\n<Suspense fallback={<Spinner />}>\n  <Profile id={7} />\n</Suspense>',
      lines: [1],
      hint: 'What happens to this function when the promise is done?',
      why: 'React runs Profile again from the start, and line two makes a new promise that is not finished either. Take the promise from a cache, or create it outside the component and pass it in.',
      like: 'Each time the bus comes, you walk back to the end of the line.',
      spoils: ['suspend', 'promisecache'], source: src.use,
    },
    {
      id: 're-su-waterfall', topic: 'react', after: 're-suspense', kind: 'output', level: 4, know: 'deeper', sure: true,
      prompt: 'load starts a request once, and then always returns the same promise. Each request takes one second. After how many seconds does the page appear?',
      code: 'function Page() {\n  const user = use(load("/user"));\n  const news = use(load("/news"));\n  return <Home user={user} news={news} />;\n}',
      options: [
        { text: 'One', no: 'It would be one if both requests started together. But the second line does not run while the first one waits.' },
        { text: 'Two', ok: true },
        { text: 'Never', no: 'load returns the same promise each time, so React finds the finished one when it starts again.' },
      ],
      hint: 'When does the request for the news start?',
      why: 'The first use stops the component, so the second request starts only after the first has finished. Call load for both first, then use both, and it takes one second.',
      like: 'You wait for the washing machine to finish before you switch on the dishwasher.',
      spoils: ['waterfall', 'suspend'], source: src.use,
    },
    {
      id: 're-su-reset', topic: 'react', after: 're-suspense', kind: 'blank', level: 4, know: 'deeper',
      prompt: 'The router changes pages in a transition, so Ann’s bio stays visible while Ben’s is loading. That is misleading. Show the spinner for each new person.',
      code: '<Suspense ____={person.id} fallback={<Spinner />}>\n  <Bio id={person.id} />\n</Suspense>',
      tiles: ['key', 'id', 'ref', 'name'], answer: 'key',
      hint: 'How do you tell React that this is not the same thing as before?',
      why: 'A transition keeps only what stays the same. With another key it is a new boundary, and a new boundary starts with its fallback.',
      like: 'A new patient gets a new file, and nobody keeps reading from the old one.',
      spoils: ['key', 'transition'], source: src.suspense,
    },
  ],
  facts: [
    { id: 'f-su-300', topic: 'react', title: 'No flicker, on purpose', text: 'React reveals waiting content at most once every 300 milliseconds. Parts that become ready shortly after each other appear together.', like: 'A lift that waits a moment at each floor, and does not leave with every single person.', source: src.suspense },
    { id: 'f-su-error', topic: 'react', title: 'An error that is none', text: 'If you catch what use throws, you read: “Suspense Exception: This is not a real error!” It is React’s way to leave your function in the middle.', like: 'A fire alarm that is only a drill. Everyone leaves the building all the same.', source: src.use },
    { id: 'f-su-hide', topic: 'react', title: 'Hidden, not gone', text: 'If visible content has to wait again, React hides it and puts the fallback next to it. The text in an input inside is still there afterwards.', like: 'A cloth over the painting while the wall is being repaired.', source: src.suspense },
  ],
}
