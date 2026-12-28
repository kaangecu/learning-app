import { src } from '../sources'
import type { Unit } from '../types'

export const sentences: Unit = {
  lesson: {
    id: 'lang-sentences', topic: 'lang', title: 'How sentences are built', minutes: 5, checked: '2026-12-28',
    sources: [src.wordOrder, src.syntax, src.phrases, src.ambiguity],
    check: ['la-se-order', 'la-se-sense', 'la-se-block', 'la-se-two'],
    cards: [
      { kind: 'cover', title: 'You know rules that nobody taught you', text: '“The big old red bus” sounds right, “the red old big bus” sounds wrong. You feel it at once. But can you say why?', like: 'Riding a bicycle. You do it right without being able to explain it.' },
      {
        kind: 'text', title: 'Meaningless, but correct',
        text: [
          '“All grypnos are tichek.” You do not know a single thing about grypnos. But you know that it is a sentence.',
          '“Are grypnos all tichek the” is none, whatever the words mean.',
          'So the building plan of a sentence is separate from its meaning. The study of these plans is called syntax.',
        ],
        like: 'A house without furniture. You see that it is a house, although nobody lives there.',
      },
      {
        kind: 'compare', title: 'Who does what to whom?',
        sides: [
          { name: 'English', text: 'Subject, verb, object: about a third of languages.', example: '“Amal ate chocolate.”' },
          { name: 'Turkish, Japanese, Hindi', text: 'Subject, object, verb: the most common order.', example: 'As if you said “Amal chocolate ate.”' },
        ],
        text: 'The subject is the one who does something, the object is what it is done to. Irish even begins with the verb. No order is more logical than another.',
        like: 'Setting the table. Fork on the left, fork on the right: in each house, it seems natural.',
      },
      {
        kind: 'text', title: 'Words stick together in blocks',
        text: [
          'A sentence is not a string of single words. Some of them form a block, called a phrase.',
          'There is a simple test. Can you replace the words with one small word? “The old man from next door is singing” becomes “He is singing.” So “the old man from next door” is one block.',
          'With “door is” this does not work. These two stand next to each other, but do not belong together.',
        ],
        like: 'Lego. You can lift out a finished wheel as one piece, but not half a wheel and half a door.',
      },
      {
        kind: 'text', title: 'One sentence, two plans',
        text: [
          '“Hilary saw the pirate with the telescope.” Who has the telescope?',
          'If “with the telescope” belongs to “saw”, Hilary looks through it. If it belongs to “the pirate”, he is carrying it.',
          'The words are the same, only the blocks are different. This is called ambiguity.',
        ],
        like: 'A picture that is a duck or a rabbit. Not one line changes, only how you put it together.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A sentence can be well built and still mean nothing.', 'Languages order subject, verb and object differently.', 'Words form blocks, and one small word can replace a block.', 'If the blocks can be built in two ways, the sentence has two meanings.'] },
    ],
  },
  questions: [
    {
      id: 'la-se-order', topic: 'lang', after: 'lang-sentences', kind: 'order', level: 2, know: 'new',
      prompt: 'You say “Amal ate chocolate” with the word order of Turkish. Put the pieces in order.',
      steps: ['Amal', 'chocolate', 'ate'],
      hint: 'You have to wait until the end to hear what happened.',
      why: 'Turkish puts the verb at the end: subject, object, verb. This is the most common order in the languages of the world.',
      like: 'A joke whose point comes last.',
      spoils: ['l-object', 'l-subject'],
      source: src.wordOrder,
    },
    {
      id: 'la-se-sense', topic: 'lang', after: 'lang-sentences', kind: 'single', level: 2, know: 'new',
      prompt: '“The sad square drinks loud ideas.” What is wrong with this sentence?',
      options: [
        { text: 'It is built correctly, but it makes no sense', ok: true },
        { text: 'The words are in the wrong order', no: 'Compare: “The small child drinks cold milk.” The order is the same.' },
        { text: 'It has no verb', no: '“Drinks” is the verb.' },
        { text: 'Nothing, it is a normal statement', no: 'Squares do not drink. The meaning does not fit.' },
      ],
      hint: 'Put in a child and milk.',
      why: 'The building plan is fine, only the furniture is mad. This shows that syntax and meaning are two things.',
      like: 'A recipe in perfect form: “Bake the bicycle for 20 minutes.”',
      spoils: ['l-syntax'],
      source: src.syntax,
    },
    {
      id: 'la-se-block', topic: 'lang', after: 'lang-sentences', kind: 'single', level: 2, know: 'new',
      prompt: '“My sister from Rome bought a very old car.” Which words form one block?',
      options: [
        { text: '“a very old car”', ok: true },
        { text: '“Rome bought a”', no: 'No small word can stand for this.' },
        { text: '“bought a very”', no: 'Something is missing here. Very what?' },
        { text: '“sister from”', no: 'From where? The block is not complete.' },
      ],
      hint: 'Which one can you replace with “it”?',
      why: '“My sister from Rome bought it.” That works, so these words belong together. “My sister from Rome” is a block too: she bought it.',
      like: 'Unpacking a parcel. The cup with its saucer comes out as one thing.',
      spoils: ['l-phrase'],
      source: src.phrases,
    },
    {
      id: 'la-se-two', topic: 'lang', after: 'lang-sentences', kind: 'multi', level: 3, know: 'new',
      prompt: 'Which of these sentences can be understood in two ways? Select all.',
      options: [
        { text: '“I watched the man with the binoculars.”', ok: true },
        { text: '“We need more helpful neighbours.”', ok: true },
        { text: '“The dog is sleeping on the sofa.”', no: 'There is only one way to put this together.' },
        { text: '“She bought three apples yesterday.”', no: 'Clear: the three belongs to the apples.' },
      ],
      hint: 'Where could a word belong to two neighbours?',
      why: 'Either I looked through the binoculars, or the man had them. And either more neighbours who are helpful, or neighbours who are more helpful than those we have.',
      like: 'A coat hanging between two chairs. Whose is it?',
      spoils: ['l-ambig'],
      source: src.ambiguity,
    },
  ],
  facts: [
    { id: 'f-la-rare', topic: 'lang', title: 'Three orders for almost all', text: 'Of all possible orders, the ones in which the subject comes before the object are by far the most common. Languages that begin with the object are very rare.', like: 'Stories almost always begin with the hero, and not with what happens to him.', source: src.wordOrder },
    { id: 'f-la-lights', topic: 'lang', title: 'Two kinds of double meaning', text: '“Bark” can belong to a dog or to a tree. Here the word itself has two meanings. With the pirate and the telescope, each word is clear and only the building plan is double.', like: 'Two twins, or one person with two hats.', source: src.ambiguity },
  ],
}
