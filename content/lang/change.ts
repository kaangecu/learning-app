import { src } from '../sources'
import type { Unit } from '../types'

export const change: Unit = {
  lesson: {
    id: 'lang-change', topic: 'lang', title: 'Why no language stands still', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.whyChange, src.newWords, src.meaningChange],
    check: ['la-ch-why', 'la-ch-meaning', 'la-ch-new', 'la-ch-decay'],
    cards: [
      { kind: 'cover', title: '“Silly” used to be a compliment', text: 'A thousand years ago, English sounded like a foreign language. Nobody decided to change it. It happened in every kitchen, a little each day.', like: 'A path across a meadow. Nobody planned it, but everybody walked there.' },
      { kind: 'text', for: 'la-ch-why', title: 'Where change comes from', text: ['Some of it comes from outside: new things need names, and neighbours lend words. Some comes from inside: what is hard to say gets shorter, and children learn a slightly different version from the one their parents speak.', 'As long as a language is spoken, it changes.'], like: 'A river. It has the same name for centuries, but never the same water.' },
      { kind: 'text', for: 'la-ch-meaning', title: 'Words change their job', text: ['“Deer” once meant any animal. “Meat” was food of every kind. “Silly” meant happy or blessed.', 'The word stays, and what it points to becomes narrower, wider, better or worse.'], like: 'An old shop sign that still hangs there, although today they sell something else inside.' },
      { kind: 'text', for: 'la-ch-new', title: 'How new words are made', text: ['Cut one off: “application” becomes “app”. Melt two together: “breakfast” and “lunch” become “brunch”. Take the first letters: “laser” was once a whole line of words.', 'A melted word like “brunch” is called a blend.'], like: 'Leftovers in the kitchen. Something new comes of them almost every day.' },
      { kind: 'text', for: 'la-ch-decay', title: 'Is it getting worse?', text: ['In the 1800s, critics called “the house is being built” clumsy and wrong. Today nobody notices it.', 'Older people have always complained about the language of the young. But change is not decay. A language that people use always has what they need.'], like: 'Fashion. In the old photos, everybody looks strange, and everybody was sure of being well dressed.' },
      { kind: 'recap', title: 'What to keep', points: ['Every spoken language changes, from outside and from inside.', 'A word’s old meaning is not its true one.', 'New words come from cutting, melting and first letters.', 'Change is not decay.'] },
    ],
  },
  questions: [
    {
      id: 'la-ch-why', topic: 'lang', after: 'lang-change', kind: 'multi', level: 1, know: 'new',
      prompt: 'What makes languages change? Select all.',
      options: [
        { text: 'New things that need a name', ok: true },
        { text: 'Contact with people who speak differently', ok: true },
        { text: 'Children who learn it a little differently', ok: true },
        { text: 'A decision by the dictionary makers', no: 'They follow along and write down what people say.' },
      ],
      hint: 'Three of them happen without any plan.',
      why: 'Change comes from daily use. Dictionaries record it, usually some years later.',
      like: 'A photographer does not make the weather.',
      source: src.whyChange,
    },
    {
      id: 'la-ch-meaning', topic: 'lang', after: 'lang-change', kind: 'scenario', level: 2, know: 'new',
      prompt: 'In an old text, somebody is eating bread and calls it “meat”. What is going on?',
      options: [
        { text: 'At that time, “meat” meant any food', ok: true },
        { text: 'The writer made a mistake', no: 'For them it was the normal word.' },
        { text: 'There was meat in the bread', no: 'A tasty idea, but not needed as an explanation.' },
      ],
      hint: 'Did the word mean more or less than it does today?',
      why: 'The meaning has narrowed from all food to one kind. With “deer” it was the same: from any animal to one.',
      like: 'A coat that was made for the whole family, and now fits only one child.',
      source: src.meaningChange,
    },
    {
      id: 'la-ch-new', topic: 'lang', after: 'lang-change', kind: 'single', level: 1, know: 'new',
      prompt: '“Smog” hangs over the city. How was this word made?',
      options: [
        { text: 'From “smoke” and “fog”, melted together', ok: true },
        { text: 'By cutting off a longer word', no: 'That is how “app” and “fridge” were made.' },
        { text: 'From the first letters of several words', no: 'That is how “laser” was made.' },
        { text: 'It was borrowed from another language', no: 'It was made in English.' },
      ],
      hint: 'Say it slowly. Which two do you hear?',
      why: 'It is a blend, like “brunch”: the beginning of one word and the end of the other.',
      like: 'Mixing two colours. You see green, and it was yellow and blue.',
      spoils: ['l-blend'],
      source: src.newWords,
    },
    {
      id: 'la-ch-decay', topic: 'lang', after: 'lang-change', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'Somebody says: “‘Nice’ came from a word for ‘ignorant’. So this is its true meaning, and you all use it wrongly.” What do you answer?',
      options: [
        { text: 'A word means what people mean by it today', ok: true },
        { text: 'Right, the oldest meaning is the true one', no: 'Then nobody could say “nice” any more. And which meaning is the oldest?' },
        { text: 'The history is certainly made up', no: 'The history is right. Only the conclusion is wrong.' },
      ],
      hint: 'How would you understand “a nice evening”?',
      why: 'The history of a word is interesting, but no rule for today. This mistake is so common that it has a name: the etymological fallacy.',
      like: 'Your flat used to be a stable. Still, no horses live there.',
      spoils: ['l-etymfallacy'],
      source: src.whyChange,
    },
  ],
  facts: [
    { id: 'f-la-holiday', topic: 'lang', title: 'Holy days', text: '“Holiday” was once a holy day, on which people went to church. Today it can be two weeks on the beach.', like: 'A chapel that has been turned into a café.', source: src.meaningChange },
    { id: 'f-la-rhyme', topic: 'lang', title: 'Rhymes that have died', text: 'In old poems, “love” is made to rhyme with “prove”. Back then the two sounded more alike. Such rhymes tell researchers how people once spoke.', like: 'Tree rings. They still show what the weather was like.', source: src.whyChange },
  ],
}
