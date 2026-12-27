import { src } from '../sources'
import type { Unit } from '../types'

export const wordParts: Unit = {
  lesson: {
    id: 'lang-words', topic: 'lang', title: 'Words are built from parts', minutes: 5, checked: '2026-12-27',
    sources: [src.morphology, src.affixes, src.inflection],
    check: ['la-wo-count', 'la-wo-bound', 'la-wo-new', 'la-wo-build'],
    cards: [
      { kind: 'cover', title: 'You can read words that you have never seen', text: 'You have probably never read “unteachableness”, and still you know roughly what it means. This works because words are made of parts.', like: 'A toy made of bricks. You have not seen this castle before, but you know each brick.' },
      {
        kind: 'text', title: 'The smallest piece with a meaning',
        text: [
          '“Cats” has two parts: cat, and an s that says “more than one”. Neither can be split further without losing its meaning.',
          'Such a part is called a morpheme: the smallest piece of a language that has a meaning or a job in the grammar.',
          'It has nothing to do with length. “Library” is long, but it is one morpheme. The s in “cats” is one as well.',
        ],
        like: 'Atoms. You can cut a cake into crumbs, but at some point it stops being cake.',
      },
      {
        kind: 'compare', title: 'Can it stand alone?',
        sides: [
          { name: 'Free', text: 'A word by itself.', example: 'cat, nation, happy' },
          { name: 'Bound', text: 'Needs something to hold on to.', example: 'un-, re-, -s, -ness' },
        ],
        text: 'The core of a word is its root. What is attached to it is an affix: a prefix goes in front, a suffix behind.',
        like: 'A car and a trailer. The trailer is useful, but it does not drive alone.',
      },
      {
        kind: 'text', title: 'New word or new form?',
        text: [
          'From “teach” you can make “teacher”. This is a new word: teaching is something you do, a teacher is a person. That is called derivation.',
          'From “cat” you make “cats”, and from “walk” you make “walked”. The word stays the same, and only fits into its sentence. That is called inflection.',
          'A test: if a word that names an action turns into one that names a thing or a person, it is derivation. Inflection never does this.',
        ],
        like: 'Derivation builds a new house. Inflection only changes your clothes to suit the weather.',
      },
      {
        kind: 'text', title: 'Other languages, other places',
        text: [
          'English attaches its parts in front or behind. Tagalog, which is spoken in the Philippines, also puts them inside.',
          'takbuh means “run”, and tumakbuh means “ran”. The part um has slipped in after the first consonant.',
          'Finnish has 15 cases, so a noun changes its ending a lot. English has only a handful of such endings, and uses small words and the order of the sentence instead.',
        ],
        like: 'Three kitchens. One puts the spices on top, one stirs them in, and one serves them on the side.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A morpheme is the smallest piece that means or does something.', 'Free morphemes stand alone, bound ones do not.', 'Derivation makes a new word, inflection a new form.', 'Languages attach their parts in front, behind or inside.'] },
    ],
  },
  questions: [
    {
      id: 'la-wo-count', topic: 'lang', after: 'lang-words', kind: 'single', level: 2, know: 'new',
      prompt: 'How many morphemes does “unhappiness” have?',
      options: [
        { text: '3', ok: true },
        { text: '1', no: 'You can split it, and each part still means something.' },
        { text: '2', no: 'Almost. There is something in front and something behind.' },
        { text: '4', no: 'That is the number of syllables. They have nothing to do with meaning.' },
      ],
      hint: 'Which parts do you know from other words?',
      why: 'un + happy + ness. Each part has a job: not, happy, and “the state of being so”.',
      like: 'A sandwich: bread, cheese, bread. However many bites you take.',
      source: src.morphology,
    },
    {
      id: 'la-wo-bound', topic: 'lang', after: 'lang-words', kind: 'multi', level: 1, know: 'new',
      prompt: 'Which of these can stand alone as a word? Select all.',
      options: [
        { text: 'nation', ok: true },
        { text: 'happy', ok: true },
        { text: '-ness', no: 'It needs a word in front of it, as in “kindness”.' },
        { text: 're-', no: 'It needs a word behind it, as in “rewrite”.' },
        { text: '-ity', no: 'It needs a word in front of it, as in “ability”.' },
      ],
      hint: 'Could you answer a question with it?',
      why: 'What can stand alone is a free morpheme. The others are bound and need something to hold on to.',
      like: 'A lamp and a lampshade.',
      spoils: ['l-free'],
      source: src.affixes,
    },
    {
      id: 'la-wo-new', topic: 'lang', after: 'lang-words', kind: 'single', level: 2, know: 'new',
      prompt: 'In which pair does the ending make a new word, and not only another form of the same word?',
      options: [
        { text: 'bake, baker', ok: true },
        { text: 'dog, dogs', no: 'Still the same animal, only more than one.' },
        { text: 'walk, walked', no: 'Still the same action, only earlier.' },
        { text: 'laugh, laughing', no: 'Still the same action, going on right now.' },
      ],
      hint: 'Where does an action turn into something else?',
      why: 'Baking is an action, and a baker is a person. This is derivation. The other three only fit the word into a sentence.',
      like: 'Milk that is made into cheese, against milk in a larger glass.',
      spoils: ['l-deriv', 'l-inflect'],
      source: src.inflection,
    },
    {
      id: 'la-wo-build', topic: 'lang', after: 'lang-words', kind: 'order', level: 2, know: 'new',
      prompt: 'Build a long word, one part at a time. Start with the shortest.',
      steps: ['act', 'active', 'activate', 'reactivate', 'reactivation'],
      hint: 'Each step adds one part to the word before.',
      why: 'act + ive + ate, then re in front, then ion behind. With each part it means something new, and you understand it without a dictionary.',
      like: 'Dressing for the snow: the coat goes over the jumper, not the other way round.',
      source: src.morphology,
    },
    {
      id: 'la-wo-inside', topic: 'lang', after: 'lang-words', kind: 'scenario', level: 3, know: 'new',
      prompt: 'In Tagalog, “lakad” means walk and “lumakad” means walked. “bili” means buy. What does “bought” look like?',
      options: [
        { text: 'bumili', ok: true },
        { text: 'umbili', no: 'In “lumakad”, the part does not stand at the very front.' },
        { text: 'bilium', no: 'It does not stand at the end either.' },
        { text: 'lumbili', no: 'The l belongs to “lakad”, not to the part that is added.' },
      ],
      hint: 'Compare the two words letter by letter. What is new, and where is it?',
      why: 'The part um goes after the first consonant: l-um-akad, so b-um-ili. You have just worked out a rule of a language that you may never have heard.',
      like: 'A letter that you slip into a book, and not onto its cover.',
      source: src.affixes,
    },
  ],
  facts: [
    { id: 'f-la-whelmed', topic: 'lang', title: 'Can you be just whelmed?', text: 'You can be overwhelmed or underwhelmed, but -whelmed does not stand alone in English today. Even a root can be bound.', like: 'A left shoe. Clearly a shoe, but you cannot go out in it.', source: src.affixes },
    { id: 'f-la-five', topic: 'lang', title: 'Five parts in one word', text: 'non-renew-abil-ity: count again. “Renew” is itself made of re and new, so “non-renewability” has five parts.', like: 'A Russian doll. You open it, and there is another one inside.', source: src.morphology },
    { id: 'f-la-two', topic: 'lang', title: 'One, two, many', text: 'English knows one cat and many cats. Inuktitut, which is spoken in the north of Canada, also has a form of its own for exactly two.', like: 'Shoes and gloves. Two is not just “several”, it is a pair.', source: src.inflection },
  ],
}
