import { src } from '../sources'
import type { Unit } from '../types'

export const hydration: Unit = {
  lesson: {
    id: 're-hydration', topic: 'react', title: 'Waking up the page', minutes: 6, checked: '2026-12-31',
    sources: [src.hydrate, src.nextHydration, src.selective, src.use, src.useId],
    check: ['re-hy-does', 're-hy-typed', 're-hy-class', 're-hy-width', 're-hy-tap'],
    cards: [
      { kind: 'cover', title: 'The button that ignored you', text: 'You open a shop on a slow phone. Everything is there. You tap “Buy”, and nothing happens. Two seconds later it works. Between the two lies hydration, and interviewers like to ask what exactly happens there.', like: 'A shop at night with the lights on. You see everything, but nobody is there to sell it to you yet.' },
      {
        kind: 'text', title: 'React moves in, it does not build',
        text: [
          'The HTML from the server is already on the page. React now renders your components in the browser and walks along the existing elements: here is my h1, here is my button.',
          'If all fits, it creates nothing new. It takes over the elements and adds what HTML cannot hold: state, click handlers and effects.',
          'Before that, only what the browser can do alone works: links, scrolling, typing into a field. A tap on a React button is lost, and nobody repeats it later.',
        ],
        like: 'You move into a furnished flat. You carry no furniture, you only check the list and take the keys.',
      },
      {
        kind: 'code', title: 'What one wrong word costs',
        lines: [
          [1, '<main>'],
          [1, '  <h1>Contact</h1>'],
          [1, '  <input name="email" />'],
          [2, '  <p>{isServer ? "a" : "b"}</p>'],
          [1, '</main>'],
          [3, ''],
          [3, '<Suspense fallback={null}>'],
          [3, '  <p>{isServer ? "a" : "b"}</p>'],
          [3, '</Suspense>'],
        ],
        steps: [
          'A small page from the server. You start typing your email before React is there.',
          'The server wrote “a”, and the browser wants “b”. React does not swap one letter. It throws away the HTML of the whole page and builds it again, and your half-typed email is gone.',
          'With Suspense around the difference, only this part is built again. The rest keeps its elements, and your text stays. It limits the damage, but the bug is still there.',
        ],
        like: 'One wrong brick, and the whole wall comes down, unless there is a joint that stops the crack.',
      },
      {
        kind: 'compare', title: 'Text is repaired, attributes are not',
        sides: [
          { name: 'Text or elements differ', text: 'React builds the part again, up to the nearest Suspense. The page is right in the end, but slower.', example: '<p>Hello</p> and <p>Hallo</p>' },
          { name: 'An attribute differs', text: 'React leaves what the server wrote. In development you get a warning, and in production you hear nothing.', example: 'class="light" and class="dark"' },
        ],
        text: 'So the second kind is the sneaky one: the page stays wrong, and no error tells you. React skips this repair on purpose, because comparing and fixing every attribute would slow down every page.',
        like: 'The removal firm counts the boxes. It does not check the colour of each cup.',
      },
      {
        kind: 'text', title: 'Where the differences come from',
        text: [
          'The browser knows more: typeof window, localStorage, the width of the screen. Ask for them while rendering, and the two results differ. That is a hydration mismatch.',
          'The place differs: the clock, the time zone, the language. toLocaleString() without a language takes the one of the machine.',
          'The HTML is not allowed: a div inside a p. The browser closes the p early, so React finds other elements than it wrote.',
          'Somebody else was there: a browser extension, or a service in between that “tidies” the HTML.',
        ],
        like: 'Two people bake from the same recipe. If it says “a cup”, the two cakes depend on the cups.',
      },
      { kind: 'play', title: 'Same on both sides?', text: 'Check eight components. Let in only those whose first render is the same on the server and in the browser.', play: 'door-hydrate', round: 'twice' },
      {
        kind: 'text', title: 'Four ways out',
        text: [
          'Decide once: the server works out the value and passes it on as a prop. Then both sides use the same one. Try this first.',
          'Show it later: start with a neutral value and set the real one in an effect. The component renders twice, and the change can be seen.',
          'Only in the browser: since React 19.3, use(browser()) inside Suspense. The HTML holds the fallback, and the component runs only in the browser.',
          'Accept it: suppressHydrationWarning on one element. It only silences the warning, and the text from the server stays.',
        ],
        like: 'Two clocks show different times. Use one clock, set the second later, hang up only one, or live with it.',
      },
      {
        kind: 'text', title: 'Not everything at once',
        text: [
          'Without Suspense, hydration is one long piece of work. Nothing answers until all of it is done.',
          'Each Suspense boundary makes a part of its own. React wakes up one after the other, from top to bottom, and the browser can breathe in between.',
          'If you tap a part that is still asleep, it goes first. React wakes it up during the tap and then handles the tap. This is selective hydration.',
          'It has a limit: the code of that part must have arrived. If not, the tap is lost here too. So sending less JavaScript helps most.',
        ],
        like: 'A hotel wakes its guests floor by floor. If you ring from the fifth floor, someone comes to you first.',
      },
      { kind: 'recap', title: 'The answer in five sentences', points: ['Hydration means that React renders again in the browser and takes over the HTML that is there.', 'The first render must be the same on both sides.', 'If text or elements differ, React builds everything again up to the nearest Suspense, or the whole page.', 'If an attribute differs, it stays wrong, and in production nobody says so.', 'Suspense splits the work, and the part that you tap goes first.'] },
    ],
  },
  questions: [
    {
      id: 're-hy-does', topic: 'react', after: 're-hydration', kind: 'single', level: 3, know: 'deeper',
      prompt: 'Interview question: the HTML is already on the page. What does React do with it during hydration, if everything matches?',
      options: [
        { text: 'It replaces the HTML with new elements that look the same', no: 'That happens only when something does not match, or with createRoot.' },
        { text: 'It keeps the elements and connects its components to them', ok: true },
        { text: 'It connects the clicks without running the components', no: 'It has to run them, or it would not know which click belongs where.' },
      ],
      hint: 'You were typing into a field. Is your text still there afterwards?',
      why: 'React renders the components, compares the result with the elements on the page and takes them over. Nothing is created, but every component does run.',
      like: 'New owners of a café keep the tables and chairs. They only learn which table is which.',
      spoils: ['hydration'], source: src.hydrate,
    },
    {
      id: 're-hy-typed', topic: 'react', after: 're-hydration', kind: 'output', level: 4, know: 'new', sure: true,
      prompt: 'This page has no Suspense. You type “Ada” before the JavaScript has loaded. Then React hydrates the page. What is in the field?',
      code: 'function Page() {\n  const place = typeof window === "undefined"\n    ? "server" : "browser";\n  return <main>\n    <input name="first" />\n    <p>{place}</p>\n  </main>;\n}',
      options: [
        { text: 'Ada', no: 'It would be so if the text in the p were the same on both sides.' },
        { text: 'Nothing', ok: true },
        { text: 'Ada, but the p still says “server”', no: 'Different text is repaired. It is attributes that stay as they were.' },
      ],
      hint: 'How much does React build again when one text differs?',
      why: 'The text differs, and no Suspense limits the damage. So React builds the whole page again, with a new and empty field.',
      like: 'One typing error on the form, and you are given a blank one to fill in again.',
      spoils: ['hydration', 'mismatch'], source: src.hydrate,
    },
    {
      id: 're-hy-class', topic: 'react', after: 're-hydration', kind: 'scenario', level: 4, know: 'new',
      prompt: 'A component reads the theme from localStorage while it renders. The server writes class="light", and the browser’s first render says “dark”. What do visitors see in production?',
      options: [
        { text: 'It turns dark as soon as React has loaded', no: 'It would need a change after hydration, for example from an effect.' },
        { text: 'It stays light, and there is no error', ok: true },
        { text: 'React builds the page again, and then it is dark', no: 'That happens when text or elements differ.' },
        { text: 'An error page', no: 'A hydration mismatch does not stop the page.' },
      ],
      hint: 'Is this difference in the text or in an attribute?',
      why: 'React does not repair attributes during hydration. It believes that the page is dark, while the page is light. Only development shows a warning.',
      like: 'The list says “blue sofa”, and the sofa is red. Nobody looks again, because there is a sofa.',
      spoils: ['hydration', 'mismatch'], source: src.hydrate,
    },
    {
      id: 're-hy-width', topic: 'react', after: 're-hydration', kind: 'multi', level: 3, know: 'deeper',
      prompt: 'A component should show the width of the browser window. The page is rendered on the server first. What works without a hydration mismatch and shows the right number? Select all.',
      options: [
        { text: 'Start with null and set the width in an effect', ok: true },
        { text: 'Call use(browser()) in the component and put Suspense around it', ok: true },
        { text: 'Test for typeof window while rendering', no: 'It prevents a crash on the server. But the two results differ.' },
        { text: 'Read the width inside useMemo', no: 'useMemo runs while rendering, on the server too, where there is no window.' },
        { text: 'Read it while rendering and add suppressHydrationWarning', no: 'It is quiet then, but the text from the server stays.' },
      ],
      hint: 'The server can never know this number. So the first render must do without it.',
      why: 'Both ways leave the number out at first. The effect runs after hydration, and use(browser()) keeps the component out of the server’s HTML.',
      like: 'You cannot write the guest’s shoe size on the invitation. Leave a gap and ask at the door.',
      spoils: ['hydration', 'mismatch', 'usebrowser'], source: src.use,
    },
    {
      id: 're-hy-tap', topic: 'react', after: 're-hydration', kind: 'scenario', level: 4, know: 'new',
      prompt: 'Menu, article and comments each sit in their own Suspense, and all code has arrived. React is just waking up the menu when you tap “Reply” in the comments. What happens?',
      options: [
        { text: 'The tap is lost', no: 'It would be if the code of the comments were still missing.' },
        { text: 'The comments go next, and the tap is handled', ok: true },
        { text: 'The tap waits until menu, article and comments are done', no: 'It would be so without Suspense, where all is one piece of work.' },
      ],
      hint: 'What would you do if a guest rings while you go from door to door?',
      why: 'React wakes up the part that you tapped first, during the tap itself. So its click handler is there in time. The article follows later.',
      like: 'In the emergency room, the order is not that of arrival.',
      spoils: ['hydration', 'selective'], source: src.selective,
    },
    {
      id: 're-hy-nest', topic: 'react', after: 're-hydration', kind: 'bug', level: 3, know: 'deeper',
      prompt: 'This component uses no clock, no window and no random number. Still, hydration fails each time. Tap the line that causes it.',
      code: 'export function Note({ title, text }) {\n  return <section>\n    <h2>{title}</h2>\n    <p>\n      {text}\n      <div className="line" />\n    </p>\n  </section>;\n}',
      lines: [5],
      hint: 'Read it as the browser reads HTML. Which element may not be where it is?',
      why: 'A p cannot hold a div. When the browser reads the HTML, it closes the p before the div. React then finds other elements than it expects. A span in its place works.',
      like: 'You post a parcel that is too big for the box. The postman puts it next to it, and you search inside.',
      spoils: ['hydration', 'mismatch'], source: src.nextHydration,
    },
  ],
  facts: [
    { id: 'f-hy-id', topic: 'react', title: 'An id that both sides agree on', text: 'A random id differs between server and browser. useId makes one from the place of the component in the tree, so it is the same on both sides.', like: 'Seat 12B is seat 12B on the ticket and in the plane.', source: src.useId },
    { id: 'f-hy-phone', topic: 'react', title: 'When the iPhone helps too much', text: 'iOS can turn phone numbers and dates in a page into links before React arrives. Then the HTML no longer matches. A meta tag called format-detection switches it off.', like: 'A friendly neighbour tidies your desk, and now you find nothing.', source: src.nextHydration },
    { id: 'f-hy-report', topic: 'react', title: 'Hear about it in production', text: 'hydrateRoot takes a function called onRecoverableError. React calls it when it had to build a part again, so you can count how often real visitors meet this.', like: 'A guest book for small accidents.', source: src.hydrate },
  ],
}
