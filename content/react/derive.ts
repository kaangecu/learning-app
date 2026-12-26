import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const derive: Unit = {
  lesson: {
    id: 'ts-derive', topic: 'react', title: 'Types made from other types', minutes: 5, checked: CHECKED, asksFirst: true,
    sources: [src.generics, src.utilityTypes, src.mappedTypes, src.conditionalTypes],
    check: ['ts-keyof', 'ts-de-awaited', 'ts-de-extends', 'ts-de-omit'],
    cards: [
      { kind: 'cover', title: 'Write it once, derive the rest', text: 'If you type the same fields in three places, one of them will be wrong soon. Four questions about getting one type from another.', like: 'A spreadsheet. You type the prices once, and the total is a formula.' },
      {
        kind: 'code', for: 'ts-keyof', title: 'A function that knows your fields',
        lines: [[1, 'function get<T,'], [2, '  K extends keyof T'], [1, '>(obj: T,'], [2, '  key: K'], [1, ') {'], [3, '  return obj[key];'], [1, '}'], [4, ''], [4, 'const age = get(user, "age");']],
        steps: ['T stands for the type of whatever object comes in.', 'keyof T is the union of its property names. K must be one of them, so a typo does not compile.', 'The return type is T[K]: the type of exactly this field.', 'TypeScript works out T and K from the call. If user.age is a number, age is a number.'],
        like: 'A key cabinet with labelled hooks. You can ask only for a hook that exists, and you get that key and no other.',
      },
      {
        kind: 'text', for: 'ts-de-awaited', title: 'Ask the function for its type',
        text: [
          'typeof loadUser is the type of the function. ReturnType takes what it returns, which is a Promise. Awaited takes what is inside.',
          'Change the function, and the type follows. There is no second place to forget.',
          'The same idea works for values: typeof routes[number], or z.infer if you use Zod.',
        ],
        like: 'You measure the real wall for the shelf, and do not trust the old plan of the house.',
      },
      {
        kind: 'text', for: 'ts-de-extends', title: 'extends sets the minimum',
        text: [
          'In <T extends { length: number }>, extends means “at least this”. It has nothing to do with classes.',
          'Inside the function you may use .length. Outside, the caller gets their own type back, and not only “something with a length”.',
          'If a type parameter appears only once, you probably do not need it. An ordinary type is easier to read.',
        ],
        like: 'A job advert: “at least a driving licence”. Whoever has more is welcome, and keeps all their other skills.',
      },
      {
        kind: 'code', for: 'ts-de-omit', title: 'Omit and unions do not mix',
        lines: [[1, 'type Act ='], [1, '  | { type: "tap"; x: number; at: Date }'], [1, '  | { type: "key"; k: string; at: Date };'], [2, ''], [2, 'type Bad = Omit<Act, "at">;'], [2, '// { type: "tap" | "key" }'], [3, ''], [3, 'type Each<T, K extends PropertyKey> ='], [3, '  T extends unknown ? Omit<T, K> : never;'], [3, 'type Good = Each<Act, "at">;']],
        steps: ['Two shapes that share the fields type and at.', 'Omit starts from keyof Act. For a union, that is only the names that all members share. So x and k are gone.', 'A conditional type handles each member of a union by itself. T extends unknown is always true, and is there only for this reason.'],
        like: 'A packing list for two people who travel together. If you keep only what both need, the diver has no mask and the climber no rope.',
      },
      { kind: 'recap', title: 'What to keep', points: ['One source for each shape, and formulas for the rest.', 'keyof for names, T[K] for the type of a field.', 'Awaited<ReturnType<typeof fn>> asks the code itself.', 'With a union, check what Omit and Pick leave over.', 'A mapped type is a loop over the names: [K in keyof T].'] },
    ],
  },
  questions: [
    {
      id: 'ts-de-awaited', topic: 'react', kind: 'blank', level: 3, know: 'known',
      prompt: 'Get the type of the user from the function that loads it.',
      code: 'async function loadUser() {\n  return { id: 1, name: "Ada" };\n}\n\ntype User =\n  ____<ReturnType<typeof loadUser>>;',
      tiles: ['Partial', 'Awaited', 'Promise', 'Exclude'], answer: 'Awaited',
      hint: 'What does an async function return?',
      why: 'ReturnType gives Promise<{ id: number; name: string }>. Awaited takes the value out of the promise, as await does at run time.',
      like: 'Unpacking a parcel. ReturnType hands you the box, and Awaited opens it.',
      spoils: ['awaited'], source: src.utilityTypes,
    },
    {
      id: 'ts-de-extends', topic: 'react', kind: 'blank', level: 3, know: 'known',
      prompt: 'Accept everything that has a length, and give the caller their own type back.',
      code: 'function longest<\n  T ____ { length: number }\n>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}',
      tiles: ['implements', 'satisfies', 'extends', 'keyof'], answer: 'extends',
      hint: 'The word sets a minimum for T.',
      why: 'T extends X means that T must have at least what X has. The function may use .length, and longest("a", "bcd") is still a string.',
      like: '“You must be at least 1.40 m tall for this ride.” Taller is fine, and you stay as tall as you are.',
      spoils: ['constraint', 'satisfies', 'keyof'], source: src.generics,
    },
    {
      id: 'ts-de-omit', topic: 'react', kind: 'output', level: 5, know: 'known',
      prompt: 'What is left in Draft?',
      code: 'type Act =\n  | { type: "tap"; x: number; at: Date }\n  | { type: "key"; k: string; at: Date };\n\ntype Draft = Omit<Act, "at">;',
      options: [
        { text: 'Both shapes, each without at', no: 'This is what you want, but Omit does not go through the members one by one.' },
        { text: 'Only { type: "tap" | "key" }', ok: true },
        { text: '{ type, x?, k? }', no: 'TypeScript does not make fields optional by itself.' },
      ],
      hint: 'Which names does keyof give for a union?',
      why: 'Omit takes the names that all members share, here type and at, and removes at. x and k are lost without any error.',
      like: 'Two shopping lists. You keep only what is on both, and wonder in the evening where the milk is.',
      spoils: ['omit', 'keyof', 'union'], source: src.utilityTypes,
    },
    {
      id: 'ts-de-mapped', topic: 'react', kind: 'output', level: 3, know: 'known', sure: true,
      prompt: 'What is the type Errors?',
      code: 'type Check<T> = {\n  [K in keyof T]?: string;\n};\n\ntype Errors = Check<{\n  email: string;\n  age: number;\n}>;',
      options: [
        { text: '{ email: string; age: number }', no: 'The new type on the right replaces the old one.' },
        { text: '{ email?: string; age?: number }', no: 'Every field gets the type string, also age.' },
        { text: '{ email?: string; age?: string }', ok: true },
        { text: '{ K?: string }', no: 'K is a placeholder that runs through the names.' },
      ],
      hint: 'Read it as a loop over the names.',
      why: 'For each name in T you get an optional field of type string. Add a field to the form, and its error message exists too.',
      like: 'Array.map, but for the fields of a type.',
      spoils: ['mapped', 'keyof'], source: src.mappedTypes,
    },
  ],
  facts: [
    { id: 'f-ts-partial', topic: 'react', title: 'Partial is one line long', text: 'type Partial<T> = { [P in keyof T]?: T[P] }. Many built-in helpers are this short. Read one, and you can write your own.', like: 'A magic trick that you have seen from behind the stage.', source: src.mappedTypes },
    { id: 'f-ts-readonly', topic: 'react', title: 'readonly has no lock', text: 'It stops your own code at compile time. At run time the object can still be changed, unless you call Object.freeze.', like: 'A “do not touch” sign in a museum, without the glass.', source: src.utilityTypes },
  ],
}
