import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const server: Unit = {
  lesson: {
    id: 're-server', topic: 'react', title: 'Server or browser?', minutes: 5, checked: CHECKED, asksFirst: true,
    sources: [src.useClient, src.hydrate, src.useServer, src.nextSecurity, src.suspense],
    check: ['re-sv-boundary', 're-sv-props', 're-sv-hydrate', 're-sv-action'],
    cards: [
      { kind: 'cover', title: 'One app that runs in two places', text: 'In Next.js, some components run only on the server, and some also in the browser. Most surprises happen at the line between them. Four questions about that line.', like: 'A restaurant kitchen and the dining room. There is a door, and not everything may pass through it.' },
      {
        kind: 'text', for: 're-sv-boundary', title: '“use client” marks a door, not a file',
        text: [
          'From this file on, everything it imports belongs to the browser too, and so does everything those files import.',
          'So put it as low as you can: on the button, not on the page.',
          'What a Client Component receives as children is not imported by it. A Server Component can be passed in there and stays on the server.',
        ],
        like: 'A wet umbrella in a bag. Whatever lies in the same bag gets wet as well, so give it a small one.',
      },
      {
        kind: 'compare', for: 're-sv-props', title: 'What fits through the door',
        sides: [
          { name: 'Can be sent', text: 'Text, numbers, dates, arrays, maps, plain objects, promises and JSX.', example: '<Chart from={new Date()} />' },
          { name: 'Cannot be sent', text: 'Ordinary functions, and objects made from your own classes.', example: '<Form onSave={() => save()} />' },
        ],
        text: 'The word for this is serializable. The exception is a function marked with "use server". The browser gets a reference to it, and calling it sends a request.',
        like: 'A letter. You can put in a recipe or a photo, but not the cook.',
      },
      { kind: 'anim', for: 're-sv-hydrate', anim: 'hydrate', title: 'Two drawings that must match', text: 'The server draws the page as HTML. Then the browser draws it again and expects the same result. This step is called hydration. The time, a random number, the user’s language or the width of the screen can differ. Show such values after the first render, in an effect. If one text cannot be equal, suppressHydrationWarning on that element is allowed.', like: 'Two copies of a contract. Before you sign, both sides check that they say the same.' },
      {
        kind: 'code', for: 're-sv-action', title: 'A Server Function is a public address',
        lines: [[1, '"use server";'], [1, ''], [1, 'export async function removeUser(id) {'], [2, '  const me = await currentUser();'], [2, '  if (!me?.isAdmin)'], [2, '    throw new Error("Not allowed");'], [3, '  if (typeof id !== "string")'], [3, '    throw new Error("Bad id");'], [4, '  await db.user.delete({ where: { id } });'], [1, '}']],
        steps: ['It looks like a function call, but the browser sends a request. Anyone can send the same one, with any content.', 'So check inside who is asking, every time. A hidden button protects nothing.', 'And check what comes in. Your TypeScript types do not exist at this point.', 'Only now touch the data.'],
        like: 'A side door of a shop. It needs a lock too, even if only the staff know where it is.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Keep “use client” small and low in the tree.', 'Only data passes from server to browser, no ordinary functions.', 'The first render must look the same in both places.', 'Check permission inside every Server Function.', 'Put a slow part inside Suspense, and the rest of the page does not wait for it.'] },
    ],
  },
  questions: [
    {
      id: 're-sv-boundary', topic: 'react', kind: 'single', level: 3, know: 'known',
      prompt: 'You write “use client” at the top of Page.tsx. What else is now sent to the browser?',
      options: [
        { text: 'Nothing, it is only about Page.tsx', no: 'Page cannot run in the browser without the files it uses.' },
        { text: 'All that Page.tsx imports, directly or not', ok: true },
        { text: 'The layout that shows the page', no: 'It is above the page, and the mark works only downwards.' },
        { text: 'Whatever is passed to it as children', no: 'Children are created outside and can stay on the server.' },
      ],
      hint: 'Follow the import lines.',
      why: 'The mark works along the imports. One chart library in Page.tsx, and every visitor downloads it.',
      like: 'You invite one friend. That friend brings others, and they bring theirs.',
      spoils: ['clientcomp', 'children'], source: src.useClient,
    },
    {
      id: 're-sv-props', topic: 'react', kind: 'multi', level: 4, know: 'known',
      prompt: 'A Server Component passes props to a Client Component. Which ones work? Select all.',
      options: [
        { text: 'A Date', ok: true },
        { text: 'A promise', ok: true },
        { text: 'A plain object with an array in it', ok: true },
        { text: 'An ordinary function such as onSave', no: 'A function cannot be sent as data. Only Server Functions can.' },
        { text: 'An instance of your own Money class', no: 'Its methods would be lost on the way, so React refuses it.' },
      ],
      hint: 'What can be written down and built up again on the other side?',
      why: 'Props travel from the server to the browser as data. React knows how to write down more types than JSON, but not code or your own classes.',
      like: 'Moving with a van. The furniture fits, the garden does not.',
      spoils: ['serialize', 'servercomp', 'clientcomp'], source: src.useClient,
    },
    {
      id: 're-sv-hydrate', topic: 'react', kind: 'bug', level: 3, know: 'known',
      prompt: 'React warns that the HTML from the server does not match. Tap the line that causes it.',
      code: '"use client";\n\nexport function Price({ price }) {\n  const now = new Date()\n    .toLocaleTimeString();\n  const text = price.toFixed(2);\n  return <p>{text} at {now}</p>;\n}',
      lines: [3, 4],
      hint: 'This component runs twice, in two places. What differs?',
      why: 'The server formats its time, and a moment later the browser formats another one, maybe in another language. Set the time in an effect after the first render.',
      like: 'Two people describe the same photo, but each looks at their own watch to say when.',
      spoils: ['hydration', 'clientcomp'], source: src.hydrate,
    },
    {
      id: 're-sv-action', topic: 'react', kind: 'scenario', level: 3, know: 'known',
      prompt: 'Only admins see the “Delete user” button. It calls the Server Function removeUser(id). What is missing?',
      options: [
        { text: 'Nothing, since other users never see the button', no: 'The request can be sent without the button.' },
        { text: 'A permission check in the page with the button', no: 'It protects the page. The function has its own address.' },
        { text: 'A permission check inside removeUser', ok: true },
        { text: 'A name for the function that is hard to guess', no: 'A secret name is not a lock, and requests can be read.' },
      ],
      hint: 'What does somebody need to call it without your page?',
      why: 'A Server Function can be reached with a direct POST request. Treat it like any public API: check who asks and what they send.',
      like: 'The staff door behind the shop. A sign “staff only” is nice, and a lock is better.',
      spoils: ['serverfn'], source: src.nextSecurity,
    },
    {
      id: 're-sv-stream', topic: 'react', kind: 'scenario', level: 3, know: 'known',
      prompt: 'A product page appears only when the slow reviews are loaded. Name and price would be ready at once. What do you do?',
      options: [
        { text: 'Load everything with one Promise.all', no: 'It waits for the slowest one, so nothing is won here.' },
        { text: 'Load the reviews in their own component inside Suspense', ok: true },
        { text: 'Load the reviews in an effect in the browser', no: 'They would start only after the page’s JavaScript has arrived.' },
        { text: 'Mark the whole page with “use client” so that it shows sooner', no: 'More JavaScript to download, and the data still has to come.' },
      ],
      hint: 'Can the page be sent in two parts?',
      why: 'The server sends name, price and a placeholder at once. The reviews follow in the same response when they are ready.',
      like: 'Drinks come first. Nobody at the table waits for the roast without a glass of water.',
      spoils: ['suspense'], source: src.suspense,
    },
  ],
  facts: [
    { id: 'f-re-types', topic: 'react', title: 'Types end at the network', text: 'A Server Function with (id: string) can receive an object or nothing at all. TypeScript checked your calls, not those of a stranger.', like: 'A sign that says “for bikes only” does not stop a car. A post in the middle does.', source: src.useServer },
    { id: 'f-re-hydrate', topic: 'react', anim: 'hydrate', title: 'It looks ready before it is', text: 'HTML from the server is visible first. Buttons made by React work only when the JavaScript has loaded and React has taken over.', like: 'A shop with the lights on, while the door is still locked.', source: src.hydrate },
  ],
}
