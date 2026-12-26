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
    learned: ['Does the screen show it? State. Does it not? A ref. Can you work it out? Neither.', 'Ask what you do most: go in order, check, look up or undo.', 'Three bugs behind much strange behavior: changed in place, an old value, a missing wait.'],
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
              text: 'Two requests of one second each take two seconds. And if one fails, the spinner turns forever.', code: 'const user = await loadUser();\nconst cart = await loadCart();\nsetLoading(false);', needs: ['all', 'catch'],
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
              done: 'The cleanup cancels the old search, and the catch says what went wrong.',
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
]
