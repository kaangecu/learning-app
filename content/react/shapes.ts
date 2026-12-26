import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const shapes: Unit = {
  lesson: {
    id: 'ts-shapes', topic: 'react', title: 'Types that rule out mistakes', minutes: 4, checked: CHECKED, asksFirst: true,
    sources: [src.narrowing, src.satisfies, src.everydayTypes, src.unknown],
    check: ['ts-sh-impossible', 'ts-sh-never', 'ts-sh-unknown', 'ts-sh-satisfies'],
    cards: [
      { kind: 'cover', title: 'The best bug is one you cannot write', text: 'Types can do more than describe data. They can make a wrong combination impossible. Four questions about the types that do this.', like: 'A plug that fits only one way. No manual is needed, and nobody gets it wrong.' },
      {
        kind: 'code', for: 'ts-sh-impossible', title: 'One shape per situation',
        lines: [[1, 'type Load ='], [1, '  | { status: "loading" }'], [2, '  | { status: "failed"; error: Error }'], [2, '  | { status: "done"; user: User };'], [3, ''], [3, 'if (load.status === "done")'], [3, '  greet(load.user);']],
        steps: ['Each situation gets its own shape. They all share one field with a fixed text.', 'error exists only when it failed, and user only when it is done. “Loading and failed” cannot be written.', 'Check the shared field, and TypeScript knows which shape you have. No question marks, no exclamation marks.'],
        like: 'A train ticket or a plane ticket. Only one of them has a platform number, and you never look for a platform at the airport.',
      },
      {
        kind: 'text', for: 'ts-sh-never', title: 'never is an alarm for later',
        text: [
          'After you have handled every member of a union, nothing is left. TypeScript calls this type never.',
          'So write const rest: never = value in the default branch. While all cases are handled, it compiles.',
          'The day someone adds a member, something is left. It does not fit into never, and TypeScript points at each place that must be changed.',
        ],
        like: 'A coin sorter with a last slot for “anything else”. If a coin ever falls in there, a bell rings.',
      },
      {
        kind: 'compare', for: 'ts-sh-unknown', title: 'any and unknown',
        sides: [
          { name: 'any', text: 'Switches the checks off, and spreads to everything it touches.', example: 'data.user.nmae compiles.' },
          { name: 'unknown', text: 'Accepts everything, but you may do nothing with it before you check.', example: 'data.user does not compile.' },
        ],
        text: 'Use unknown for what comes from outside: res.json(), JSON.parse, storage, the error in a catch. Then check it, for example with a library such as Zod.',
        like: 'A parcel without a sender. any opens it at the dinner table. unknown looks at it first.',
      },
      {
        kind: 'text', for: 'ts-sh-satisfies', title: 'Check it, but keep what you know',
        text: [
          'const x: T = … checks the value, and from then on x is only a T. TypeScript forgets the details.',
          'const x = … satisfies T does the same check, but x keeps its own, more exact type.',
          'It is made for settings, routes and themes: a list with a rule, whose exact keys and values you want to use later.',
        ],
        like: 'A passport check. The officer confirms that you may enter, and you keep your name.',
      },
      { kind: 'play', for: 'ts-sh-satisfies', title: 'Which types take it?', text: 'Drop each value into every type that takes it.', play: 'shape-react', round: 'types' },
      { kind: 'recap', title: 'What to keep', points: ['One shape per situation, with a shared field to tell them apart.', 'never in the default branch finds the cases you forget.', 'Data from outside is unknown until you have checked it.', 'as and ! are promises that you make. TypeScript does not check them.'] },
    ],
  },
  questions: [
    {
      id: 'ts-sh-impossible', topic: 'react', kind: 'scenario', level: 2, know: 'known',
      prompt: 'A screen showed the spinner and the error message at the same time. Which type makes this impossible?',
      options: [
        { text: 'Two booleans, isLoading and isFailed', no: 'Both can be true.' },
        { text: 'A status, next to an optional error and optional data', no: 'The status can say “done” while the error is still set.' },
        { text: 'A union of shapes, each with its own status and fields', ok: true },
        { text: 'One shape in which every field may be missing', no: 'That allows every combination there is.' },
      ],
      hint: 'In which type can you not even write down the wrong combination?',
      why: 'Each shape has only the fields that make sense there. A value is always exactly one of them.',
      like: 'A traffic light with one lamp that changes its colour. It cannot show red and green together.',
      spoils: ['union', 'discriminated'], source: src.narrowing,
    },
    {
      id: 'ts-sh-never', topic: 'react', kind: 'output', level: 3, know: 'known', sure: true,
      prompt: '"triangle" was added to Shape today. What does TypeScript say?',
      code: 'type Shape =\n  "circle" | "square" | "triangle";\n\nfunction corners(s: Shape): number {\n  switch (s) {\n    case "circle": return 0;\n    case "square": return 4;\n    default: {\n      const rest: never = s;\n      return rest;\n    }\n  }\n}',
      options: [
        { text: 'Nothing, and corners("triangle") returns "triangle"', no: 'It would do that at run time, but it does not compile.' },
        { text: 'An error at const rest: never = s', ok: true },
        { text: 'An error at type Shape', no: 'A longer union is fine by itself.' },
      ],
      hint: 'Which values can still arrive in the default branch?',
      why: '"triangle" is left over, and nothing except never fits into never. So the forgotten case is an error today and not a bug next month.',
      like: 'A guest list at a dinner with one chair per name. When someone is added, you notice the missing chair before the evening.',
      spoils: ['never'], source: src.narrowing,
    },
    {
      id: 'ts-sh-unknown', topic: 'react', kind: 'blank', level: 1, know: 'known',
      prompt: 'Make TypeScript insist on the check before the name is used.',
      code: 'const data: ____ = await res.json();\n\nif (isUser(data)) {\n  greet(data.name);\n}',
      tiles: ['any', 'User', 'unknown', 'never'], answer: 'unknown',
      hint: 'Which type accepts everything and allows nothing?',
      why: 'With any or User the code compiles without the if as well. unknown forces you to look before you use it.',
      like: 'Mushrooms from the forest. First someone who knows them has a look, then they go into the pan.',
      spoils: ['any', 'unknown', 'never'], source: src.unknown,
    },
    {
      id: 'ts-sh-satisfies', topic: 'react', kind: 'bug', level: 4, know: 'known', sure: true,
      prompt: 'One of the last two lines does not compile. Tap it.',
      code: 'type Color = string | number[];\n\nconst one: Record<string, Color> =\n  { red: "#f00" };\nconst two = { red: "#f00" }\n  satisfies Record<string, Color>;\n\none.red.toUpperCase();\ntwo.red.toUpperCase();',
      lines: [7],
      hint: 'What does TypeScript still know about each value?',
      why: 'With a type after the name, one.red is “a string or numbers”. With satisfies the check is the same, but TypeScript remembers that two.red is a string.',
      like: 'Two boxes. One says “fruit”. The other passed the same check and still says “apples”.',
      spoils: ['satisfies'], source: src.satisfies,
    },
    {
      id: 'ts-sh-assert', topic: 'react', kind: 'multi', level: 2, know: 'known',
      prompt: 'Which of these can hide a wrong value from TypeScript? Select all.',
      options: [
        { text: 'data as User', ok: true },
        { text: 'user!.name', ok: true },
        { text: 'const x: any = data', ok: true },
        { text: 'data satisfies User', no: 'This one checks. If the type does not fit, it does not compile.' },
        { text: 'const x: unknown = data', no: 'unknown hides nothing. You have to check the value before you can use it.' },
      ],
      hint: 'In which of them do you say “trust me”?',
      why: 'as, ! and any switch a check off, and none of them does anything at run time. If you are wrong, the error comes later and somewhere else.',
      like: 'You tell the airport that you packed your bag yourself. If they believe you, nobody looks inside.',
      spoils: ['satisfies', 'any', 'assertion'], source: src.everydayTypes,
    },
  ],
  facts: [
    { id: 'f-ts-gone', topic: 'react', title: 'Types are gone at run time', text: 'TypeScript removes them when it compiles. as User does not convert or check anything. It only makes TypeScript quiet.', like: 'The notes in the margin of a script. The audience never hears them.', source: src.everydayTypes },
    { id: 'f-ts-optional', topic: 'react', title: 'Five question marks are a sign', text: 'A type with many optional fields often holds several situations in one. Two optional fields already allow four combinations.', like: 'A form with “fill in if applicable” on every line. It wants to be three forms.', source: src.narrowing },
  ],
}
