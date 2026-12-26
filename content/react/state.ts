import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const state: Unit = {
  lesson: {
    id: 're-state', topic: 'react', title: 'State without surprises', minutes: 4, checked: CHECKED, asksFirst: true,
    sources: [src.snapshot, src.useState, src.updateObjects, src.lists, src.preserve],
    check: ['re-batch', 're-st-mutate', 're-st-key', 're-st-nested'],
    cards: [
      { kind: 'cover', title: 'You set it, and nothing happens', text: 'Four questions about how React keeps state. Answer from memory. After that you read only about the ones you missed.', like: 'A placement test at a language school. It exists so that you can skip lessons.' },
      {
        kind: 'code', for: 're-batch', title: 'A value and an instruction',
        lines: [[1, 'const [n, setN] = useState(0);'], [1, ''], [1, 'function onClick() {'], [2, '  setN(n + 1);      // “make it 1”'], [2, '  setN(n + 1);      // “make it 1”  '], [3, '  setN(x => x + 1); // “add one”'], [3, '  setN(x => x + 1); // “add one”  '], [1, '}']],
        steps: ['Each render has its own n. During this click, n is 0.', 'These two lines hand React a finished value. Both say 1, so together they still give 1.', 'These two hand React an instruction. It runs them one after the other on the latest value, so after all four lines n is 3.'],
        like: 'Git. “Set the file to this text” overwrites, and “apply this patch” adds up.',
      },
      {
        kind: 'compare', for: 're-st-mutate', title: 'React compares the object, not what is in it',
        sides: [
          { name: 'Change the same array', text: 'React sees the same object as before and may skip the render.', example: 'todos.push(x); setTodos(todos)' },
          { name: 'Make a new array', text: 'A different object, so React renders.', example: 'setTodos([...todos, x])' },
        ],
        text: 'The comparison is Object.is. For a nested object, copy every level on the way down to the change: {...user, address: {...user.address, city}}.',
        like: 'A parcel service looks at the label. If the label is the same, nobody opens the box to see what changed.',
      },
      {
        kind: 'text', for: 're-st-key', title: 'A key is an identity card',
        text: [
          'React uses the key to recognise a row from one render to the next. State and typed text stay with the key.',
          'With the index as key, deleting row 0 makes the old row 1 the new “0”. It takes over the text that was typed in the deleted row.',
          'Use an id from your data. The index is fine only for a list that never changes its order.',
        ],
        like: 'Coats in a theatre. With numbers on the coats you get yours back. With “third from the left” you get whatever hangs there now.',
      },
      {
        kind: 'text', for: 're-st-nested', title: 'State belongs to a place and a type',
        text: [
          'React keeps state as long as the same component sits at the same place in the tree.',
          'A component declared inside another is a new function on every render. To React that is a different type, so it throws away the old one with all its state.',
          'Declare components at the top level of the file, and pass what they need as props.',
        ],
        like: 'A hotel that gives you a new room each time you go for a walk. Your bags do not move with you.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Need the old value? Pass a function to the setter.', 'Never change state in place. Make a new object.', 'A key is an id, not a position.', 'Another key gives you a fresh component, which is useful too.'] },
    ],
  },
  questions: [
    {
      id: 're-st-mutate', topic: 'react', kind: 'bug', level: 1, know: 'known',
      prompt: 'You add a todo, but the list on the screen stays the same. Tap a line you would change.',
      code: 'const [todos, setTodos] = useState([]);\n\nfunction add(todo) {\n  todos.push(todo);\n  setTodos(todos);\n}',
      lines: [3, 4],
      hint: 'How does React find out that something changed?',
      why: 'push changes the old array, and setTodos gets that same array. React compares the two with Object.is, sees no difference and skips the render. Write setTodos([...todos, todo]).',
      like: 'You edit a file and commit nothing. Everyone who looks at the history sees no change.',
      spoils: ['state', 'mutation', 'objectis', 'render'], source: src.useState,
    },
    {
      id: 're-st-key', topic: 'react', kind: 'scenario', level: 2, know: 'known',
      prompt: 'Each row of a list has a text field. You delete the first row, and the typed text now sits next to the wrong names. The rows use key={index}. What do you change?',
      options: [
        { text: 'Use the item’s id as the key', ok: true },
        { text: 'Use Math.random() as the key', no: 'Every render would build all rows anew, and all typed text is lost.' },
        { text: 'Leave the key out', no: 'React then uses the index by itself, with a warning.' },
        { text: 'Wrap each row in memo', no: 'It can save renders, but it does not change which row is which.' },
      ],
      hint: 'How should React recognise a row after the list has moved up?',
      why: 'State stays with the key. The index names a position, and the id names the item.',
      like: 'School lockers. If the label says “first locker” and not a name, everyone gets someone else’s books when one pupil leaves.',
      spoils: ['key'], source: src.lists,
    },
    {
      id: 're-st-nested', topic: 'react', kind: 'output', level: 4, know: 'known',
      prompt: 'You type “hi” in the field and then click the button. What is in the field?',
      code: 'function App() {\n  const [n, setN] = useState(0);\n  function Field() {\n    return <input />;\n  }\n  return <>\n    <Field />\n    <button onClick={() => setN(n + 1)}>\n      {n}\n    </button>\n  </>;\n}',
      options: [
        { text: 'hi', no: 'It would stay if Field were declared outside of App.' },
        { text: 'Nothing, the field is empty', ok: true },
        { text: '1', no: 'That is on the button.' },
      ],
      hint: 'Is Field the same function in both renders?',
      why: 'Each render of App creates a new Field function. React takes it for another component, removes the old input and adds a new, empty one.',
      like: 'A shop that is torn down and rebuilt whenever the price of milk changes. Your basket was inside.',
      spoils: ['state', 'render'], source: src.preserve,
    },
    {
      id: 're-st-reset', topic: 'react', kind: 'scenario', level: 3, know: 'known',
      prompt: 'A chat has one text field. You write to Ann, switch to Ben, and the text for Ann is still in the field. How do you give each person a fresh start?',
      options: [
        { text: 'Clear the field in an effect when the person changes', no: 'Ben first appears with Ann’s text, then it is cleared. And you must remember every field you add later.' },
        { text: 'Give the chat key={person.id}', ok: true },
        { text: 'Keep the text in a ref', no: 'A ref stays with the component as well, so the text would stay too.' },
        { text: 'Reload the page on every switch', no: 'It works, but everything else is lost and loads again.' },
      ],
      hint: 'What makes React believe that this is another component?',
      why: 'A different key means a different component, so React starts with new state. If the drafts must survive, keep them one level higher.',
      like: 'A new sheet of paper for each letter, and no eraser.',
      spoils: ['key', 'state'], source: src.preserve,
    },
  ],
  facts: [
    { id: 'f-re-is', topic: 'react', title: 'Two empty objects are not equal', text: 'Object.is({}, {}) is false, while Object.is(3, 3) is true. React compares state, props and dependencies this way.', like: 'Two identical cups. They look the same, but they are two cups.', source: src.memo },
    { id: 'f-re-key', topic: 'react', title: 'A key is good for more than lists', text: 'Put key={userId} on a form and it starts empty for each user. No effect, no reset function.', like: 'A new guest gets a new hotel room, not the old one with the drawers emptied.', source: src.preserve },
  ],
}
