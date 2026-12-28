import { src } from '../sources'
import type { Unit } from '../types'

export const families: Unit = {
  lesson: {
    id: 'lang-families', topic: 'lang', title: 'Languages have relatives', minutes: 5, checked: '2026-12-28',
    sources: [src.langFamilies, src.indoEuropean, src.familySizes],
    check: ['la-fa-what', 'la-fa-loan', 'la-fa-branch', 'la-fa-proof'],
    cards: [
      { kind: 'cover', title: 'Why “mother” sounds like “Mutter”', text: 'English “mother”, German “Mutter”, Spanish “madre”, Latin “mater”. This is no coincidence. These languages are related, and there is a family tree.', like: 'A family party. Nobody has to tell you who belongs together, because they all have the same nose.' },
      {
        kind: 'text', title: 'What a family is',
        text: [
          'A language family is a group of languages that grew out of one older language.',
          'People moved apart, and each group went on speaking in its own way. After some centuries, they no longer understood each other.',
          'Spanish, French, Italian, Portuguese and Romanian all come from Latin. They are its daughters.',
        ],
        like: 'A recipe that goes from the grandmother to five children. After three generations, it is five different soups.',
      },
      {
        kind: 'compare', title: 'Two branches of a very large tree',
        sides: [
          { name: 'Germanic', text: 'English, German, Dutch, Swedish, Icelandic', example: 'water, Wasser, water, vatten, vatn' },
          { name: 'Romance', text: 'Spanish, French, Italian, Portuguese, Romanian', example: 'agua, eau, acqua, água, apă' },
        ],
        text: 'Both are branches of the Indo-European family. It also includes the Celtic and the Slavic languages, Greek, Persian and Hindi. By number of speakers, it is the largest family of all.',
        like: 'Cousins. You see the likeness more clearly between sisters, but it is there.',
      },
      {
        kind: 'text', title: 'Neighbours are not relatives',
        text: [
          'Languages also borrow words from their neighbours. Such a word is called a loanword.',
          'Turkish has many words from Arabic, but it is not related to it. English took thousands of words from French, but stayed a Germanic language.',
          'And Finnish is spoken next to Swedish, but comes from a completely different family. “Mother” there is “äiti”.',
        ],
        like: 'You may wear your friend’s jacket. That does not make you siblings.',
      },
      {
        kind: 'text', title: 'How do you prove it?',
        text: [
          'One similar word proves nothing. It may be borrowed, or pure chance.',
          'Researchers look at words that people rarely borrow: mother, two, water, foot. And they look for patterns. Where Latin has a p, English often has an f: pater and father, piscis and fish.',
          'If such a pattern runs through many words, it can hardly be chance.',
        ],
        like: 'A detective. One fingerprint can be an accident, twenty in the same house are not.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A family has a common ancestor language.', 'English is Germanic, in spite of its many French words.', 'Borrowed words do not make languages related.', 'The proof is a pattern in many basic words.'] },
    ],
  },
  questions: [
    {
      id: 'la-fa-what', topic: 'lang', after: 'lang-families', kind: 'single', level: 1, know: 'new',
      prompt: 'What makes two languages members of the same family?',
      options: [
        { text: 'They grew out of the same older language', ok: true },
        { text: 'They are spoken in neighbouring countries', no: 'Finnish and Swedish are neighbours, and still not related.' },
        { text: 'They share many words', no: 'These may be borrowed.' },
        { text: 'They use the same alphabet', no: 'Vietnamese is written with Latin letters and is no relative of Latin.' },
      ],
      hint: 'What do siblings have in common?',
      why: 'What counts is the origin. Similar words and neighbours are clues at best.',
      like: 'Siblings have the same parents, not the same address.',
      spoils: ['l-family'],
      source: src.langFamilies,
    },
    {
      id: 'la-fa-loan', topic: 'lang', after: 'lang-families', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'Turkish “kitap” and Arabic “kitāb” both mean “book”. What follows from this about the two languages?',
      options: [
        { text: 'One has borrowed the word from the other', ok: true },
        { text: 'They belong to the same family', no: 'One word is not enough. Turkish is a Turkic language, Arabic a Semitic one.' },
        { text: 'It is pure chance', no: 'So similar, with the same meaning, and with a long common history: that is no chance.' },
      ],
      hint: 'Books came with religion, trade and learning.',
      why: 'It is a loanword from Arabic. Words for new things travel easily, words such as “two” and “foot” much less so.',
      like: 'Pizza is on the menu in Tokyo. Japanese does not become Italian because of it.',
      spoils: ['l-loan'],
      source: src.langFamilies,
    },
    {
      id: 'la-fa-branch', topic: 'lang', after: 'lang-families', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which of these are Germanic languages? Select all.',
      options: [
        { text: 'English', ok: true },
        { text: 'Icelandic', ok: true },
        { text: 'Dutch', ok: true },
        { text: 'French', no: 'French comes from Latin, so it is a Romance language.' },
        { text: 'Finnish', no: 'Finnish is not even in the Indo-European family.' },
      ],
      hint: 'Water, Wasser, vatn.',
      why: 'Their basic words and their grammar go back to a common ancestor. English took many words from French later, but its core stayed Germanic.',
      like: 'A house with French furniture. The walls are still the old ones.',
      spoils: ['l-germanic'],
      source: src.indoEuropean,
    },
    {
      id: 'la-fa-proof', topic: 'lang', after: 'lang-families', kind: 'single', level: 3, know: 'new',
      prompt: 'You want to find out whether two languages are related. Which find is the strongest?',
      options: [
        { text: 'In many basic words, the same sound always matches the same other sound', ok: true },
        { text: 'Both say “internet” and “taxi”', no: 'Half the world does. These words have travelled.' },
        { text: 'One word is exactly the same', no: 'With thousands of words, chance alone brings such a hit now and then.' },
        { text: 'Both sound soft', no: 'This is an impression, and it depends on your own ear.' },
      ],
      hint: 'A single hit, or a pattern?',
      why: 'Pater and father, piscis and fish, pes and foot: p against f, again and again. That comes from a common past.',
      like: 'One same button says little. The same seam on twenty shirts says that they come from one tailor.',
      source: src.indoEuropean,
    },
  ],
  facts: [
    { id: 'f-la-isolate', topic: 'lang', title: 'Without relatives', text: 'Basque, spoken in northern Spain and southern France, has no known relatives. Such a language is called an isolate.', like: 'The last one of an old family, in a village full of strangers.', source: src.basque },
    { id: 'f-la-jones', topic: 'lang', title: 'A judge and three languages', text: 'In 1786, William Jones, an English judge in India, said that Sanskrit, Greek and Latin were too alike for chance. He suspected a common source, and research has confirmed it.', like: 'Finding out on holiday that the waiter has the same great-grandmother as you.', source: src.indoEuropean },
  ],
}
