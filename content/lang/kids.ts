import { src } from '../sources'
import type { Unit } from '../types'

export const kids: Unit = {
  lesson: {
    id: 'lang-kids', topic: 'lang', title: 'How children learn to speak', minutes: 5, checked: '2026-12-28',
    sources: [src.childLanguage, src.overregular, src.recasts],
    check: ['la-ki-ear', 'la-ki-goed', 'la-ki-curve', 'la-ki-wug'],
    cards: [
      { kind: 'cover', title: 'The best language learner in the house', text: 'Small children learn a language without a book, a timetable or homework. Even their mistakes are clever.', like: 'A detective who solves the case without anybody having told them that there was one.' },
      {
        kind: 'text', title: 'Born for all languages',
        text: [
          'Every language uses only some of all possible sounds. Small babies can hear differences that their parents no longer notice.',
          'In a study, babies from English-speaking homes could tell apart two sounds of Hindi. Most adults around them could not.',
          'Towards their first birthday, this gets weaker. The ear settles on the phonemes of its own language.',
        ],
        like: 'A gardener who lets everything grow at first, and later waters only what is needed.',
      },
      {
        kind: 'text', title: '“I goed to the park”',
        text: [
          'Nobody says “goed” to a child. So the child cannot have copied it.',
          'It has discovered a rule by itself: for the past, add -ed. Then it uses the rule for words that are exceptions.',
          'This is called overregularisation. The mistake shows that the child is not a parrot. It is building a grammar.',
        ],
        like: 'Somebody has learned that all doors open inwards, and now pushes against every one.',
      },
      {
        kind: 'compare', title: 'Better, worse, better',
        sides: [
          { name: 'First', text: '“went”', example: 'The child has learned the word by heart, like a name.' },
          { name: 'Then', text: 'sometimes “goed”', example: 'It has found the rule, and the rule is sometimes faster than the memory.' },
        ],
        text: 'Later the exceptions sit firmly, and “goed” disappears. It is rarer than parents think: in one large study, only about 2.5% of such words were wrong.',
        like: 'A pianist who learns a new technique. For a few weeks, the old pieces sound worse.',
      },
      {
        kind: 'text', title: 'What helps, and what does not',
        text: [
          'Strict correcting is rare, and children often pay no attention to it. The child says “goed” again.',
          'But adults do something else without noticing. They say it again, correctly, and go on talking: “I goed to the park.” “Oh, you went to the park! With whom?”',
          'In one study, they did this with about 60% of the unusual sentences. Children who heard such replies more often used the right form later.',
        ],
        like: 'Dancing. You learn it from somebody who dances with you, not from somebody who calls out mistakes from the edge.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Babies first hear the differences of many languages.', 'Towards the first birthday, the ear settles on its own language.', '“Goed” is a rule used too well, not something copied.', 'Saying it again correctly helps more than scolding.'] },
    ],
  },
  questions: [
    {
      id: 'la-ki-ear', topic: 'lang', after: 'lang-kids', kind: 'single', level: 2, know: 'new',
      prompt: 'Who can best tell apart two very similar sounds of a foreign language, without having practised?',
      options: [
        { text: 'A baby of six months', ok: true },
        { text: 'An adult with a large vocabulary', no: 'The ear of adults has long settled on their own language.' },
        { text: 'A child of ten', no: 'By then, the ear has long made its choice.' },
        { text: 'All equally well', no: 'The study with Hindi sounds showed a clear difference.' },
      ],
      hint: 'Whose ear has not decided yet?',
      why: 'Towards the first birthday, the ear settles on the sounds that count in its own language. This makes it quick there and deaf elsewhere.',
      like: 'Whoever has only ever eaten one kind of rice says that all rice tastes the same.',
      source: src.childLanguage,
    },
    {
      id: 'la-ki-goed', topic: 'lang', after: 'lang-kids', kind: 'scenario', level: 1, know: 'new',
      prompt: 'A child of three says: “The mouses runned away.” What does this show?',
      options: [
        { text: 'It has discovered the rules for plural and past', ok: true },
        { text: 'It copies its parents badly', no: 'No adult says “mouses” or “runned”.' },
        { text: 'It needs help with learning to speak', no: 'At this age, it is a normal step, and even a good sign.' },
      ],
      hint: 'From whom could it have heard this?',
      why: 'From nobody. It adds -s and -ed by itself, only on words that are exceptions.',
      like: 'Whoever puts a plug into the wrong socket has at least understood how plugs work.',
      spoils: ['l-overreg'],
      source: src.childLanguage,
    },
    {
      id: 'la-ki-curve', topic: 'lang', after: 'lang-kids', kind: 'order', level: 2, know: 'new',
      prompt: 'How does a child arrive at “went”? Put the steps in order.',
      steps: ['It says “went”, learned by heart', 'It discovers the rule with -ed', 'It sometimes says “goed”', 'It says “went” for good'],
      hint: 'In between it seems to get worse.',
      why: 'The step back is really a step forward: only somebody who knows the rule can use it too often.',
      like: 'Tidying a cupboard. In the middle, it looks worse than before.',
      source: src.overregular,
    },
    {
      id: 'la-ki-wug', topic: 'lang', after: 'lang-kids', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which of these forms can a child NOT have copied from adults? Select all.',
      options: [
        { text: '“foots”', ok: true },
        { text: '“bringed”', ok: true },
        { text: '“cats”', no: 'It hears this every day.' },
        { text: '“walked”', no: 'This is the normal form.' },
      ],
      hint: 'Which ones would an adult never say?',
      why: '“Foots” and “bringed” follow the rule, but adults say “feet” and “brought”. The child has made them itself, out of a root and an affix.',
      like: 'A cake with an ingredient that is in no recipe. Somebody must have tried something out.',
      source: src.overregular,
    },
  ],
  facts: [
    { id: 'f-la-rarer', topic: 'lang', title: 'Rarer than you think', text: 'For one study, researchers looked at 11,521 sentences and phrases from 83 children. Forms like “goed” made up only about 2.5% of the cases. We notice them because they are so charming.', like: 'The one red car in the car park.', source: src.overregular },
    { id: 'f-la-both', topic: 'lang', title: 'Memory and rule', text: 'We probably keep “went” in our memory and build “walked” with a rule. If the memory does not answer quickly enough, the rule steps in.', like: 'If you cannot find the key, you use the spare one.', source: src.overregular },
  ],
}
