import { src } from '../sources'
import type { Play } from '../types'

export const reactGames: Play[] = [
  {
    id: 'sort-react', topic: 'react', title: 'The Sorting Office', about: 'Hooks, data structures and code', lesson: 're-effects', source: src.hooks,
    intro: 'Drag each card into its box, or tap the box. The card waits for you.',
    like: 'Tidying a kitchen. Each thing has one drawer where you will look for it later.',
    goals: [
      { id: 'hooks', text: 'Sort the wishes: which hook does each need?' },
      { id: 'data', text: 'Sort the jobs: which data structure fits?' },
      { id: 'code', text: 'Sort the code: what is wrong with it, if anything?' },
    ],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'hooks', name: 'Hooks',
          bins: [
            { name: 'useState', is: 'A value that the screen shows.' },
            { name: 'useRef', is: 'A value that the screen does not show.' },
            { name: 'useMemo', is: 'Keeps a result until its inputs change.' },
            { name: 'useEffect', is: 'Stays in step with something outside React.' },
          ],
          cards: [
            { text: 'The text in a search field, *shown as you type*', bin: 0 },
            { text: 'Is the menu *open or closed on the screen*?', bin: 0 },
            { text: 'Remember a timer’s ID *without rendering again*', bin: 1 },
            { text: 'Get hold of an input, to *put the cursor into it*', bin: 1 },
            { text: 'A slow filter over 10,000 rows, *redone only when they change*', bin: 2 },
            { text: 'Give a chart *the very same object* while its data is the same', bin: 2 },
            { text: '*Connect* to a chat room, and leave when it closes', bin: 3 },
            { text: 'Keep a map *that is not made with React* in step', bin: 3 },
          ],
        },
        {
          id: 'data', name: 'Structures',
          bins: [
            { name: 'Array', is: 'A row of things, in order.' },
            { name: 'Set', is: 'Each thing only once.' },
            { name: 'Map', is: 'Looks something up by its key.' },
            { name: 'Stack', is: 'The last one in is the first one out.' },
          ],
          cards: [
            { text: 'Show *the third* photo', bin: 0 },
            { text: 'Search results, *best first*', bin: 0 },
            { text: 'Has this user *already voted*?', bin: 1 },
            { text: 'Remove *duplicates* from a list of tags', bin: 1 },
            { text: 'Find a price *by product code*', bin: 2 },
            { text: '*Count how often* each word appears', bin: 2 },
            { text: '*Undo* the last change, then the one before', bin: 3 },
            { text: 'Does every opening bracket *close in the right order*?', bin: 3 },
          ],
        },
        {
          id: 'code', name: 'Code',
          bins: [
            { name: 'Changed in place', is: 'React sees the same object and does nothing.' },
            { name: 'Old value', is: 'The code uses a value from an earlier render.' },
            { name: 'Not waited for', is: 'The code goes on before the work is done.' },
            { name: 'All good', is: 'Nothing to repair here.' },
          ],
          cards: [
            { code: 'todos.push(next);\nsetTodos(todos);', text: 'It is still the same array, so React sees no change.', bin: 0 },
            { code: 'user.name = "Ada";\nsetUser(user);', text: 'The object is the same one as before, whatever is in it.', bin: 0 },
            { code: 'setN(n + 1);\nsetN(n + 1);', text: 'Both lines see the same n, so it goes up by one and not by two.', bin: 1 },
            { code: 'useEffect(() => {\n  const id = setInterval(\n    () => setS(s + 1), 1000);\n  return () => clearInterval(id);\n}, []);', text: 'The timer remembers the first s forever, so it stops at 1.', bin: 1 },
            { code: 'const user = loadUser();\nshow(user.name);\n// loadUser is async', text: 'Without await, user is a promise and has no name.', bin: 2 },
            { code: 'files.forEach(async (f) => {\n  await save(f);\n});\nshow("All saved");', text: 'forEach does not wait, so the message comes too early.', bin: 2 },
            { code: 'setTodos([...todos, next]);', text: 'A new array, so React sees the change.', bin: 3 },
            { code: 'setN((x) => x + 1);\nsetN((x) => x + 1);', text: 'Each function gets the newest value, so it goes up by two.', bin: 3 },
          ],
        },
      ],
    },
    learned: ['Does the screen show it? State. Does it not? A ref. Can you work it out? Neither.', 'Ask what you do most: go in order, check, look up or undo.', 'Three bugs behind much strange behaviour: changed in place, an old value, a missing wait.'],
    check: ['re-ef-derived', 're-st-mutate'],
  },
  {
    id: 'fix-react', topic: 'react', title: 'The Repair Desk', about: 'Broken code that needs several repairs', lesson: 're-state', source: src.updateObjects,
    intro: 'The broken code is below. Drag repairs onto it, or tap a repair and then the code. Most need more than one.',
    like: 'A car that does not start. New fuel does not help while the battery is empty too.',
    goals: [
      { id: 'state', text: 'Repair three components that show the wrong thing.' },
      { id: 'async', text: 'Repair three pieces of code that wait badly.' },
    ],
    game: {
      kind: 'fix',
      rounds: [
        {
          id: 'state', name: 'State',
          parts: [
            { id: 'copy', name: 'Copy it first', is: 'Makes a new array or object, so React sees a change.', code: '[...list]' },
            { id: 'updater', name: 'Updater form', is: 'Uses the newest value, and not the one from this render.', code: 'set(x => …)' },
            { id: 'cleanup', name: 'Cleanup', is: 'Stops what the effect started.', code: 'return () => …' },
            { id: 'id', name: 'ID as the key', is: 'Lets state travel with its row.', code: 'key={t.id}' },
            { id: 'memo', name: 'useMemo', is: 'Keeps a slow result.', code: 'useMemo(…)' },
          ],
          problems: [
            {
              text: 'The timer stops at 1. And after you leave the page, it goes on in the background.', code: 'useEffect(() => {\n  setInterval(\n    () => setS(s + 1), 1000);\n}, []);', needs: ['updater', 'cleanup'],
              still: { updater: 'It stops when you leave now. But it still shows 1, because it remembers the first s.', cleanup: 'It counts on now. But every visit to the page starts one more timer.' },
              done: 'setS(x => x + 1) counts on, and the cleanup calls clearInterval.',
            },
            {
              text: 'You add a row on top: nothing changes. Once it does, the typed text sits next to the wrong names.', code: 'list.unshift(next);\nsetList(list);\n// list.map((t, i) => <Row key={i} />)', needs: ['copy', 'id'],
              still: { copy: 'The keys are right now. But React still gets the same array and does not render.', id: 'The new row shows up now. But row 0 is still row 0 for React, so its text stays there.' },
              done: 'setList([next, ...list]) shows the row, and each text stays with its person.',
            },
            {
              text: 'Two quick clicks should add two tags. First you see none of them, and later only one.', code: 'tags.push(tag);\nsetTags(tags);', needs: ['copy', 'updater'],
              still: { copy: 'It gets the newest list now. But it changes that list in place, so React sees no change.', updater: 'The tag appears now. But two fast clicks start from the same old list, and one tag is lost.' },
              done: 'setTags(old => [...old, tag]) copies, and starts from the newest list.',
            },
            {
              text: 'Each visit to this page adds one more resize listener. After an hour, resizing is slow.', code: 'useEffect(() => {\n  window.addEventListener(\n    "resize", measure);\n}, []);', needs: ['cleanup'],
              still: { cleanup: 'Old listeners still stay behind when you leave the page.' },
              done: 'The cleanup calls removeEventListener, so the old listener goes when you leave.',
            },
          ],
        },
        {
          id: 'async', name: 'Waiting',
          parts: [
            { id: 'all', name: 'Start together', is: 'Several requests run side by side.', code: 'Promise.all([…])' },
            { id: 'await', name: 'await', is: 'Waits for the result before going on.', code: 'await …' },
            { id: 'catch', name: 'Handle errors', is: 'Says what happens when a request fails.', code: 'try { … } catch' },
            { id: 'abort', name: 'Cancel the old one', is: 'An answer that is out of date is ignored.', code: 'controller.abort()' },
            { id: 'for', name: 'Loop that can wait', is: 'forEach does not wait for its callbacks. This does.', code: 'for (const f of files)' },
          ],
          problems: [
            {
              text: 'Two requests of one second each take two seconds. And if one fails, the spinner never stops.', code: 'const user = await loadUser();\nconst cart = await loadCart();\nsetLoading(false);', needs: ['all', 'catch'],
              still: { all: 'An error shows a message now. But the page still takes two seconds.', catch: 'One second now. But after an error the last line never runs, and the spinner stays.' },
              done: 'Both start at once, and an error ends the spinner too.',
            },
            {
              text: 'The files must be saved one after the other. But “All saved” appears before the first is done.', code: 'files.forEach((f) => {\n  save(f);\n});\nshow("All saved");', needs: ['for', 'await'],
              still: { for: 'Each callback waits now. But forEach itself does not, so the message is still too early.', await: 'The loop could wait now. But nothing in it tells it to.' },
              done: 'for (const f of files) await save(f); saves one after the other, then shows the message.',
            },
            {
              text: 'You type fast, and results for an earlier word appear last. Without a connection you see an empty list and no word about why.', code: 'useEffect(() => {\n  search(word).then(setList);\n}, [word]);', needs: ['abort', 'catch'],
              still: { abort: 'A failed search shows a message now. But an old answer can still win over a new one.', catch: 'Only the newest search counts now. But when that one fails, the user still learns nothing.' },
              done: 'The cleanup cancels the old search, and the catch says what went wrong. A cancelled search also ends in the catch, as an AbortError. Ignore that one.',
            },
            {
              text: 'You switch quickly between people, and sometimes see the wrong one. Each switch takes two seconds for two requests of one second. Without a connection, nothing is shown at all.', code: 'const p = await loadPerson(id);\nconst o = await loadOrders(id);\nshow(p, o);', needs: ['abort', 'all', 'catch'],
              still: { abort: 'A slow answer for the last person can still replace the new one.', all: 'The two requests still run one after the other and take two seconds.', catch: 'Without a connection the page still says nothing.' },
              done: 'Start both together, cancel them when the person changes, and say what went wrong. Ignore the AbortError here too.',
            },
          ],
        },
      ],
    },
    learned: ['One symptom can hide another. Repair one, then look again.', 'State needs a new object and the newest value. These are two different repairs.', 'Waiting has three questions: together or in turn, what if it fails, and what if it is too late?'],
    check: ['re-timer', 'js-as-foreach'],
  },
  {
    id: 'shape-react', topic: 'react', title: 'Shape Sorter: what fits?', about: 'Data structures and types', lesson: 'ts-shapes', source: src.keyed,
    intro: 'Drop each piece into every hole it fits. Many fit more than one. When you have found them all, say so.',
    like: 'The toy with holes for blocks. A small block can pass through several holes, and a large one only through its own.',
    goals: [
      { id: 'data', text: 'Find every structure that can do the job in one simple step.' },
      { id: 'types', text: 'Find every type that takes the value.' },
    ],
    game: {
      kind: 'shape',
      rounds: [
        {
          id: 'data', name: 'Structures',
          holes: [
            { name: 'Array', is: 'A row in order. Doubles are fine.' },
            { name: 'Set', is: 'Each thing only once.' },
            { name: 'Map', is: 'A value for each key. A key can be anything.' },
            { name: 'Object', is: 'Named fields, known in advance.' },
          ],
          pieces: [
            { text: 'Go through everything in the order it was added', fits: [0, 1, 2], why: ['Order is what an array is for.', 'A set remembers the order in which things were added.', 'A map does too.', 'Not always: keys that look like whole numbers move to the front.'] },
            { text: 'Get the third thing directly', fits: [0], why: ['list[2], and you have it.', 'A set has no positions. You would have to count your way through.', 'A map finds by key, not by position.', 'Fields have names, not positions.'] },
            { text: 'Is “Ada” in there? Without going through them all', fits: [1, 2, 3], why: ['includes() goes through the row, one by one.', 'has() finds it directly.', 'has() finds a key directly.', 'Object.hasOwn() finds a field directly.'] },
            { text: 'Store something for each DOM element', fits: [2], why: ['It holds things, but nothing connects one to its element.', 'It can hold the elements, but nothing to go with them.', 'A key can be any object, so the element itself is the key.', 'Keys become text, so most elements of one kind would share the same key.'] },
            { text: 'Send it as JSON just as it is', fits: [0, 3], why: ['JSON has arrays.', 'JSON.stringify turns a set into {}. Make an array of it first.', 'JSON.stringify turns a map into {}. Make an object of it first.', 'JSON has objects.'] },
          ],
        },
        {
          id: 'types', name: 'Types',
          holes: [
            { name: 'string', is: 'Any text.' },
            { name: 'number | null', is: 'A number, or null on purpose.' },
            { name: '{ name: string }', is: 'Anything with a name that is text.' },
            { name: 'unknown', is: 'Takes everything, but allows nothing before a check.' },
          ],
          pieces: [
            { text: '"Ada"', code: true, fits: [0, 3], why: ['It is text.', 'Text is neither a number nor null.', 'Text has no field called name.', 'unknown takes everything.'] },
            { text: 'null', code: true, fits: [1, 3], why: ['With strict checks, null is not text.', 'null is named here, so it is allowed.', 'null has no fields at all.', 'unknown takes everything, also null.'] },
            { text: 'undefined', code: true, fits: [3], why: ['With strict checks, undefined is not text.', 'Only null is named here. undefined is something else.', 'undefined has no fields at all.', 'unknown takes everything.'] },
            { text: '{ name: "Ada" }', code: true, fits: [2, 3], why: ['An object is not text.', 'An object is neither a number nor null.', 'It has a name, and the name is text.', 'unknown takes everything.'] },
            { text: '36', code: true, fits: [1, 3], why: ['A number is not text.', 'It is a number.', 'A number has no field called name.', 'unknown takes everything.'] },
          ],
        },
      ],
    },
    learned: ['Choose by what you do most: a position asks for an array, “is it in there?” for a set, a lookup for a map.', 'JSON knows arrays and objects, but no sets and maps.', 'unknown takes everything in, and makes you check before you use it.'],
    check: ['ts-sh-unknown', 'ts-sh-impossible'],
  },
  {
    id: 'door-react', topic: 'react', title: 'The Bouncer', about: 'You are TypeScript. Who may come in?', lesson: 'ts-shapes', source: src.objectTypes,
    intro: 'The rule is on the door. Look at each guest and decide as TypeScript would, with strict checks on.',
    like: 'A bouncer with a list. Not nice, not mean, only exact.',
    goals: [
      { id: 'guest', text: 'Check the guests of a party with one simple rule.' },
      { id: 'status', text: 'Check answers that come in two shapes.' },
    ],
    game: {
      kind: 'door',
      rounds: [
        {
          id: 'guest', name: 'One shape', rule: 'type Guest = {\n  name: string;\n  age?: number;\n};', says: 'A name is needed, and an age may be left out.',
          guests: [
            { code: 'enter({ name: "Ada" });', ok: true, why: 'The age is optional, so it can be missing.' },
            { code: 'enter({ age: 36 });', ok: false, why: 'The name is missing, and it is not optional.' },
            { code: 'enter({ name: "Ada", pet: "cat" });', ok: false, why: 'An object written right here is checked for fields that nobody knows. That catches typing mistakes.' },
            { code: 'const a = { name: "Ada", pet: "cat" };\nenter(a);', ok: true, why: 'It comes from a variable, and there an extra field is fine. It has all that is needed.' },
            { code: 'enter({ name: "Ada", age: "36" });', ok: false, why: 'The age is text here, and not a number.' },
            { code: 'enter({ name: "Ada", age: undefined });', ok: true, why: 'Optional also means that undefined is allowed, unless a special setting forbids it.' },
            { code: 'enter({ name: "Ada", age: null });', ok: false, why: 'null is not undefined. The rule would have to name it.' },
            { code: 'enter({ name: "Ada", pet: "cat" } as Guest);', ok: true, why: 'With “as” you tell TypeScript to believe you, and it does. That is why it can hide mistakes.' },
          ],
        },
        {
          id: 'status', name: 'Two shapes', rule: 'type Load =\n  | { status: "ok"; data: string }\n  | { status: "error"; message: string };', says: 'Either ok with data, or error with a message.',
          guests: [
            { code: 'show({ status: "ok", data: "Hi" });', ok: true, why: 'This is the first shape.' },
            { code: 'show({ status: "ok" });', ok: false, why: 'ok promises data, and there is none.' },
            { code: 'show({ status: "error", data: "Hi" });', ok: false, why: 'An error needs a message. Data belongs to the other shape.' },
            { code: 'const s = "error";\nshow({ status: s, message: "No" });', ok: true, why: 's never changes, so its type is exactly "error".' },
            { code: 'let s = "error";\nshow({ status: s, message: "No" });', ok: false, why: 's may change later, so its type is any text. That is too loose for this door.' },
            { code: 'show({ status: "loading" });', ok: false, why: 'Neither shape has this status.' },
            { code: 'show({ status: "ok", data: "Hi", message: "No" });', ok: false, why: 'The status picks the first shape, and there a message is an unknown field.' },
            { code: 'const r = { status: "ok", data: "Hi" };\nshow(r);', ok: false, why: 'Fields of an object can change, so status is any text here. “as const” would keep it exact.' },
          ],
        },
      ],
    },
    learned: ['Extra fields are refused only in an object written on the spot. From a variable they pass.', 'null and undefined are different guests.', 'const keeps the exact text as the type. let and object fields loosen it.'],
    check: ['ts-sh-impossible', 'ts-sh-assert'],
  },
  {
    id: 'door-hooks', topic: 'react', title: 'The Hook Bouncer', about: 'Which code may call a hook here?', lesson: 're-hooks', source: src.hookRules,
    intro: 'You guard the rules of hooks. Let in only the code that calls its hooks in the same order on every render.',
    like: 'A ticket inspector who does not care where you go, only that your ticket is stamped.',
    goals: [{ id: 'rules', text: 'Check eight snippets against the rules of hooks.' }],
    game: {
      kind: 'door',
      rounds: [
        {
          id: 'rules', name: 'Hook rules', rule: 'function Component() {\n  // hooks here, always\n  // the same, always all\n}', says: 'Hooks stand at the top level of a component or a custom hook.',
          guests: [
            { code: 'function Page() {\n  const [n] = useState(0);\n  return <p>{n}</p>;\n}', ok: true, why: 'Top level of a component. This is the normal case.' },
            { code: 'function Page({ user }) {\n  if (user) {\n    useEffect(track);\n  }\n  return null;\n}', ok: false, why: 'With a user there is one hook more than without.' },
            { code: 'function Page({ user }) {\n  useEffect(() => {\n    if (user) track();\n  });\n  return null;\n}', ok: true, why: 'The hook is always called. The if is inside the function that it gets.' },
            { code: 'function Page() {\n  function onClick() {\n    const [n] = useState(0);\n  }\n  return <button onClick={onClick} />;\n}', ok: false, why: 'A click happens after the render. By then React is not handing out cells.' },
            { code: 'function useTitle(text) {\n  useEffect(() => {\n    document.title = text;\n  }, [text]);\n}', ok: true, why: 'A custom hook may call hooks, as long as it does so at its own top level.' },
            { code: 'function Page({ user }) {\n  if (!user) return null;\n  const [n] = useState(0);\n  return <p>{n}</p>;\n}', ok: false, why: 'An early return is a hidden if. Without a user the hook is skipped.' },
            { code: 'function List({ items }) {\n  return items.map((item) => {\n    const [open] = useState(false);\n    return <Row open={open} />;\n  });\n}', ok: false, why: 'One more item means one more hook. Put the state into Row.' },
            { code: 'function Page({ user }) {\n  const [n] = useState(user ? 1 : 0);\n  return <p>{n}</p>;\n}', ok: true, why: 'Only the first value depends on the user. The hook itself is always called.' },
          ],
        },
      ],
    },
    learned: ['What counts is whether the call always happens, not whether there is an if nearby.', 'A condition may go into the hook, but the hook may not go into the condition.', 'State for each item belongs in a component for each item.'],
    check: ['re-ho-return', 're-ho-which'],
  },
  {
    id: 'sort-pixels', topic: 'react', title: 'The Pixel Factory', about: 'Which animation makes the browser work?', lesson: 're-pixels', source: src.pipeline,
    intro: 'Each card is a CSS animation. Put it into the box of the first step that has to run again for every picture.',
    like: 'A factory line. The earlier a part goes back on it, the longer everyone waits.',
    goals: [{ id: 'steps', text: 'Sort nine animations by the work they cause.' }],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'steps', name: 'Animations',
          bins: [
            { name: 'Layout', is: 'Sizes or places change. All later steps follow.' },
            { name: 'Paint', is: 'Same boxes, but new pixels.' },
            { name: 'Compositing', is: 'A finished layer is moved, turned or made see-through.' },
          ],
          cards: [
            { text: 'A panel opens: *height* from 0 to 200px', bin: 0 },
            { text: 'A menu slides in: *left* from -300px to 0', bin: 0 },
            { text: 'A heading grows: *font-size* from 16px to 32px', bin: 0 },
            { text: 'A card lifts: its *box-shadow* gets softer', bin: 1 },
            { text: 'A link lights up: its *color* turns red', bin: 1 },
            { text: 'A menu slides in: *transform: translateX* from -300px to 0', bin: 2 },
            { text: 'A picture grows: *transform: scale* from 1 to 2', bin: 2 },
            { text: 'A message fades out: *opacity* from 1 to 0', bin: 2 },
            { text: 'A loading icon turns: *transform: rotate* to 360deg', bin: 2 },
          ],
        },
      ],
    },
    learned: ['Ask what changes: the box, the look, or only where the finished picture stands.', 'The same movement can be cheap or expensive. left moves the box, and transform moves the picture of it.', 'With scale, the neighbours do not make room, because no layout happens.'],
    check: ['re-px-drawer', 're-px-order'],
  },
  {
    id: 'sort-wire', topic: 'react', title: 'The Customs Office', about: 'What leaves the server, and as what?', lesson: 're-wire', source: src.nextComponents,
    intro: 'You sit at the border between server and browser. Put each thing from a Next.js shop into its box.',
    like: 'Customs at an airport. Some things pass, some pass as a copy, and some never leave the country.',
    goals: [{ id: 'network', text: 'Sort ten things from a shop page.' }],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'network', name: 'Shop page',
          bins: [
            { name: 'Sent as code', is: 'The browser downloads and runs it.' },
            { name: 'Sent as data', is: 'It is in the payload or in a reply, and everyone can read it.' },
            { name: 'Stays', is: 'It never leaves the server.' },
          ],
          cards: [
            { text: 'The click handler *in a Client Component*', bin: 0 },
            { text: 'A chart library that *a Client Component imports*', bin: 0 },
            { text: 'The heading “Lamp”, *the result of a Server Component*', bin: 1 },
            { text: 'The price, *passed as a prop to a Client Component*', bin: 1 },
            { text: 'The user’s email, in an object *passed to a Client Component that shows only the photo*', bin: 1 },
            { text: 'What a Server Action *returns*', bin: 1 },
            { text: 'A Markdown library that *only a Server Component* imports', bin: 2 },
            { text: 'The database query *in a Server Component*', bin: 2 },
            { text: 'What the shop paid for the lamp, *read by a Server Component and not passed on*', bin: 2 },
            { text: 'The lines *inside a Server Action*', bin: 2 },
          ],
        },
      ],
    },
    learned: ['Code goes along the imports of Client Components, and data goes along the props.', 'Not shown does not mean not sent.', 'Reading something on the server is harmless. Passing it on is what counts.'],
    check: ['re-wi-leak', 're-wi-ssr'],
  },
  {
    id: 'door-hydrate', topic: 'react', title: 'The Twin Check', about: 'Same first render on server and browser?', lesson: 're-hydration', source: src.hydrate,
    intro: 'Each component renders once on the server and once in the browser. Let in only those whose first result is the same.',
    like: 'Two twins at passport control. They may think what they like, but they have to look alike.',
    goals: [{ id: 'twice', text: 'Check eight components before they are hydrated.' }],
    game: {
      kind: 'door',
      rounds: [
        {
          id: 'twice', name: 'Two renders', rule: 'server(<Component />)\n  === browser(<Component />)\n// first render only', says: 'The first render in the browser must give the same HTML as the server.',
          guests: [
            { code: 'function Open() {\n  return <button onClick={() =>\n    alert(window.innerWidth)}>\n    Open\n  </button>;\n}', ok: true, why: 'The click handler runs only when someone clicks, not while rendering. It is not part of the HTML either.' },
            { code: 'function Menu() {\n  if (typeof window === "undefined")\n    return null;\n  return <nav>Menu</nav>;\n}', ok: false, why: 'Nothing on the server, a menu in the browser. The check prevents a crash and causes a hydration mismatch.' },
            { code: 'function Theme() {\n  const [t, setT] = useState("light");\n  useEffect(() => {\n    setT(localStorage.theme ?? "light");\n  }, []);\n  return <p>{t}</p>;\n}', ok: true, why: 'Both start with “light”. The effect runs only after hydration, and then a change is allowed.' },
            { code: 'function Theme() {\n  const [t] = useState(() =>\n    typeof window === "undefined"\n      ? "light" : localStorage.theme);\n  return <p>{t}</p>;\n}', ok: false, why: 'The first value of the state belongs to the first render. If “dark” is stored, the two differ.' },
            { code: 'function Price({ value }) {\n  return <b>\n    {value.toLocaleString("en-US")}\n  </b>;\n}', ok: true, why: 'The language is written down, so both sides format the number in the same way.' },
            { code: 'function Day({ time }) {\n  return <b>\n    {new Date(time)\n      .toLocaleString("en-US")}\n  </b>;\n}', ok: false, why: 'The language is fixed, but not the time zone. A server in UTC and a visitor in Vienna read different hours. Add timeZone.' },
            { code: 'function Field() {\n  const id = useId();\n  return <>\n    <label htmlFor={id}>Name</label>\n    <input id={id} />\n  </>;\n}', ok: true, why: 'useId makes the id from the place in the tree, and that is the same on both sides.' },
            { code: 'function Field() {\n  const id = "f" + Math.random();\n  return <>\n    <label htmlFor={id}>Name</label>\n    <input id={id} />\n  </>;\n}', ok: false, why: 'Two renders, two random numbers. And ids are attributes, so React does not repair them.' },
          ],
        },
      ],
    },
    learned: ['What counts is the first render. Handlers and effects may do what they like.', 'A check for window hides the crash and not the difference.', 'Language and time zone both have to be fixed.'],
    check: ['re-hy-width', 're-hy-class'],
  },
  {
    id: 'fix-cache', topic: 'react', title: 'The Leftovers Kitchen', about: 'Keep it, label it or make it fresh?', lesson: 're-caching', source: src.nextCaching,
    intro: 'A shop on Next.js with Cache Components has four faults. Drag repairs onto the code, or tap a repair and then the code. Most need two.',
    like: 'A good kitchen cooks ahead, writes the date on the box, and never serves one guest’s leftovers to another.',
    goals: [{ id: 'shop', text: 'Repair four parts of a shop.' }],
    game: {
      kind: 'fix',
      rounds: [
        {
          id: 'shop', name: 'Lamp shop',
          parts: [
            { id: 'cache', name: 'Keep the result', is: 'The next call with the same arguments gets it too.', code: '"use cache"' },
            { id: 'life', name: 'Set a time', is: 'Says when a kept result is made again.', code: 'cacheLife("days")' },
            { id: 'suspense', name: 'Let it come later', is: 'Shows a placeholder, and this part follows.', code: '<Suspense>' },
            { id: 'outside', name: 'Read it outside', is: 'The cached function gets only a value.', code: 'priceIn(country)' },
            { id: 'label', name: 'Label the result', is: 'So that it can be found again later.', code: 'cacheTag("lamps")' },
            { id: 'drop', name: 'Throw it away', is: 'Removes all results with a label, at once.', code: 'updateTag("lamps")' },
          ],
          problems: [
            {
              text: 'The build stops here. The list is the same for everyone and changes about once a day.', code: 'async function Lamps() {\n  const all = await db.lamps();\n  return <List items={all} />;\n}', needs: ['cache', 'life'],
              still: { cache: 'A time alone does not help. cacheLife is allowed only together with “use cache”.', life: 'It builds now. But with the standard time the list is made again every 15 minutes, for nothing.' },
              done: '“use cache” and cacheLife("days"). The list is now in the static shell.',
            },
            {
              text: 'The build stops here too. The basket is different for everyone and must be right at every visit.', code: '// <Basket />\nasync function Basket() {\n  const id = (await cookies()).get("b");\n  return <Items of={await load(id)} />;\n}', needs: ['suspense'],
              still: { suspense: 'The page still has nothing to show while it waits for the cookie, so the build stops.' },
              done: '<Suspense fallback={<Dots />}><Basket /></Suspense>. The page is there at once, and the basket follows.',
            },
            {
              text: 'The price depends on the country, and that is in a cookie. Next.js refuses this code.', code: '// <Price />\nasync function Price() {\n  "use cache";\n  const c = (await cookies()).get("country");\n  return <b>{await priceIn(c)}</b>;\n}', needs: ['outside', 'suspense'],
              still: { outside: 'There is a placeholder now. But cookies() is still inside “use cache”, and that is not allowed.', suspense: 'The cache gets a plain value now. But reading the cookie still holds up the whole page, so the build stops.' },
              done: 'One component reads the cookie behind Suspense, and the cached one gets the country. One entry for each country, not for each visitor.',
            },
            {
              text: 'You rename a lamp, and the list keeps the old name until tomorrow.', code: 'async function getLamps() {\n  "use cache";\n  cacheLife("days");\n  return db.lamps();\n}\n// in the Server Action\nawait db.rename(id, name);', needs: ['label', 'drop'],
              still: { label: 'You throw away everything with the label “lamps” now. But nothing has that label.', drop: 'The result has a label now. But nobody uses it after the change.' },
              done: 'cacheTag("lamps") in the function, and updateTag("lamps") after saving.',
            },
          ],
        },
      ],
    },
    learned: ['The same for everyone: keep it. Different for everyone: let it come later.', 'Between the two: read the cookie outside, and pass in a value that many people share.', 'Throwing away by label needs both, the label and the throwing away.'],
    check: ['re-ca-own', 're-ca-key'],
  },
  {
    id: 'change-suspense', topic: 'react', title: 'The Waiting Room', about: 'Break a page that waits well', lesson: 're-suspense', source: src.suspense,
    intro: 'This artist page loads its data without a single loading flag. Each order asks for one exact fault. Tap the line to swap that causes it.',
    like: 'A stage hand who pulls one rope to see which curtain falls.',
    goals: [{ id: 'artist', text: 'Sabotage the waiting in three ways.' }],
    game: {
      kind: 'change',
      rounds: [
        {
          id: 'artist', name: 'Artist page', code: true, start: 'It works. The bio comes first, then the albums. When you pick another artist, the old page stays until the new one is ready.',
          parts: [
            { text: '// in Page' },
            { text: 'const pick = (next) => startTransition(() => setId(next));', to: 'const pick = (next) => setId(next);', gives: 'Each time you pick an artist, the page disappears behind the spinner until the new bio is there.' },
            { text: '// in Bio' },
            { text: 'const bio = use(cachedBio(id));', to: 'const bio = use(fetchBio(id));', gives: 'The spinner stays for ever. Each attempt starts a new request and waits for that one.' },
            { text: '// in Albums' },
            { text: 'const albums = use(cachedAlbums(id));', to: 'const albums = use(cachedAlbums(id)) ?? [];', gives: 'You see no difference. After use, the albums are always there, so the empty list is never needed.' },
            { text: '// on the page' },
            { text: '<Suspense fallback={<Spinner />}>' },
            { text: '  <Bio id={id} />' },
            { text: '  <Suspense fallback={<Lines />}>', to: '  <Suspense fallback={null}>', gives: 'The bio stands alone. Nothing says that more is coming, and then the albums jump in.' },
            { text: '    <Albums id={id} />' },
            { text: '  </Suspense>' },
            { text: '</Suspense>' },
          ],
          wants: [
            { text: 'Every time you pick another artist, the page turns into a spinner.', part: 1 },
            { text: 'On the first visit the albums appear out of nowhere.', part: 9 },
            { text: 'The spinner never goes away, and requests go out without end.', part: 3 },
          ],
        },
      ],
    },
    learned: ['A spinner in place of a page you were reading means: an update without a transition.', 'A spinner without end means: a new promise on each attempt.', 'After use, the value is there. You need no check for “still loading”.'],
    check: ['re-su-tab', 're-su-forever'],
  },
  {
    id: 'change-react', topic: 'react', title: 'The Saboteur', about: 'Break working code on purpose', lesson: 're-effects', source: src.preserve,
    intro: 'This code works. Each order asks for one exact fault. Tap the line to swap that causes it, and see what happens.',
    like: 'A mechanic who learns the engine by loosening one screw at a time.',
    goals: [
      { id: 'search', text: 'Sabotage a search list in three ways.' },
      { id: 'effect', text: 'Sabotage loading a user in three ways.' },
      { id: 'save', text: 'Sabotage saving files in three ways.' },
    ],
    game: {
      kind: 'change',
      rounds: [
        {
          id: 'search', name: 'Search', code: true, start: 'It works. You type, the list follows, and a row that was opened stays open.',
          parts: [
            { text: 'const [word, setWord] = useState("");' },
            { text: 'const hits = people.filter(has(word));', to: 'const [hits] = useState(people.filter(has(word)));', gives: 'The field shows what you type, but the list never changes. State keeps its first value.' },
            { text: '<input value={word}', to: '<input defaultValue={word}', gives: 'You see no difference here. The field keeps its own text, and React still hears each change.' },
            { text: '  onChange={(e) => setWord(e.target.value)} />', to: '  onChange={(e) => setWord(word)} />', gives: 'The field stays empty. The state never changes, and the field shows the state.' },
            { text: '{hits.map((p) => (' },
            { text: '  <Row key={p.id} person={p} />))}', to: '  <Row key={Math.random()} person={p} />))}', gives: 'Each letter builds all rows anew, because each row gets a new key. Whatever was open is closed.' },
          ],
          wants: [
            { text: 'The field shows what you type, but the list stays as it was.', part: 1 },
            { text: 'Each letter you type closes the rows that were open.', part: 5 },
            { text: 'You type, and the field stays empty.', part: 3 },
          ],
        },
        {
          id: 'effect', name: 'Loading', code: true, start: 'It works. Choose a user and you see that user, also when you choose fast.',
          parts: [
            { text: 'useEffect(() => {' },
            { text: '  let old = false;', to: '  let old = true;', gives: 'No user ever appears. Each answer counts as out of date at once.' },
            { text: '  load(userId).then((user) => {', to: '  load(userId).then(async (user) => {', gives: 'You see no difference. The callback waits for nothing, so async changes nothing here.' },
            { text: '    if (!old) setUser(user);', to: '    setUser(user);', gives: 'Usually fine. But if you choose Ann and then Ben, and the answer for Ann is slower, you see Ann.' },
            { text: '  });' },
            { text: '  return () => { old = true; };' },
            { text: '}, [userId]);', to: '}, []);', gives: 'The first user loads, and then it never loads again, whoever you choose.' },
          ],
          wants: [
            { text: 'The first user appears. Choosing another one does nothing.', part: 6 },
            { text: 'Now and then, after choosing fast, the wrong user stays on the screen.', part: 3 },
            { text: 'No user ever appears.', part: 1 },
          ],
        },
        {
          id: 'save', name: 'Saving', code: true, start: 'It works. The button is grey while it saves, and a message says how it went.',
          parts: [
            { text: 'setBusy(true);' },
            { text: 'try {' },
            { text: '  for (const f of files) {', to: '  for (const f of [...files]) {', gives: 'You see no difference. It goes through a copy of the list, in the same order.' },
            { text: '    await upload(f);', to: '    upload(f);', gives: '“All saved” appears at once, while the files are still on their way. If one fails, the message is a lie.' },
            { text: '  }' },
            { text: '  show("All saved");' },
            { text: '} catch {' },
            { text: '  show("Something failed");', to: '  console.log("failed");', gives: 'When an upload fails, the user learns nothing. Only the console knows.' },
            { text: '}' },
            { text: 'setBusy(false);', to: 'setBusy(true);', gives: 'It saves once. After that the button stays grey forever.' },
          ],
          wants: [
            { text: '“All saved” appears although nothing has arrived yet.', part: 3 },
            { text: 'It works exactly once. Then the button stays grey.', part: 9 },
            { text: 'An upload fails, and the user does not hear about it.', part: 7 },
          ],
        },
      ],
    },
    learned: ['A symptom points to a line: a list that stands still has a value that was kept too long.', 'A random key looks harmless and costs every row its state.', 'Without await, the next line runs before the work is done.'],
    check: ['re-ef-race', 're-st-key'],
  },
  {
    id: 'group-react', topic: 'react', title: 'Four Hidden Groups', about: 'Sixteen words, four things in common', lesson: 'js-async', source: src.promiseAll,
    intro: 'Each group has four words that belong together. Tap four and check. Some words look as if they fit twice.',
    like: 'Sorting a box of keys. Some look alike, but they open different doors.',
    goals: [
      { id: 'names', text: 'Find four groups of names from your code.' },
      { id: 'web', text: 'Find four groups from the browser and from tests.' },
    ],
    game: {
      kind: 'group',
      rounds: [
        {
          id: 'names', name: 'Code',
          groups: [
            { name: 'Promise methods', why: 'Each takes several promises: Promise.all, Promise.any, Promise.race and Promise.allSettled.', items: ['all', 'any', 'race', 'allSettled'] },
            { name: 'Array methods', why: 'Each asks or builds something from a list. some and every answer with true or false.', items: ['some', 'every', 'find', 'flat'] },
            { name: 'Helper types', why: 'TypeScript has them ready, to make a new type from another.', items: ['Partial', 'Pick', 'Omit', 'Record'] },
            { name: 'Hooks without “use”', why: 'useState, useEffect, useMemo and useRef.', items: ['State', 'Effect', 'Memo', 'Ref'] },
          ],
        },
        {
          id: 'web', name: 'Browser',
          groups: [
            { name: 'Count as false', why: 'In an if, each of these is falsy. An empty array is not.', items: ['0', '""', 'null', 'NaN'] },
            { name: 'Keep data in the browser', why: 'All four are still there after a reload. sessionStorage goes when the tab closes.', items: ['Cookie', 'localStorage', 'sessionStorage', 'IndexedDB'] },
            { name: 'Find something in a test', why: 'From Testing Library. Only findBy waits, and only queryBy accepts that nothing is there.', items: ['getBy', 'queryBy', 'findBy', 'getAllBy'] },
            { name: 'Say how a page feels', why: 'Shown early, answers fast, does not jump, and first byte early.', items: ['LCP', 'INP', 'CLS', 'TTFB'] },
          ],
        },
      ],
    },
    learned: ['Promise.any wants one success, Promise.race takes whoever is first, even an error.', 'some and every ask about a list. any and all wait for promises.', 'Names that look alike are easier to keep apart by group than one by one.'],
    check: ['js-as-all', 're-te-absent'],
  },
  {
    id: 'drum', topic: 'react', title: 'Drum It', about: 'Feel debounce and throttle', lesson: 'js-async', source: src.debounce,
    intro: 'Each tap is an event, such as a letter you type. Two helpers decide when your code runs. Both use half a second.',
    like: 'A lift door waits until nobody has come for a while. That is debounce. A subway leaves every few minutes, however many people come. That is throttle.',
    goals: [
      { id: 'steady', text: 'Keep drumming until throttle has run three times in one go.' },
      { id: 'once', text: 'Drum eight times or more, then stop, so that debounce runs exactly once.' },
      { id: 'same', text: 'Find a rhythm in which both run for each of three taps in a row.' },
    ],
    learned: ['Debounce waits for silence. Drum on, and it never runs.', 'Throttle runs at a steady pace while you drum.', 'Search while typing: debounce. Position while scrolling: throttle.'],
    check: ['js-as-debounce', 'js-as-throttle'],
  },
]
