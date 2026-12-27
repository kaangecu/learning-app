import { src } from '../sources'
import type { Unit } from '../types'

export const sounds: Unit = {
  lesson: {
    id: 'lang-sounds', topic: 'lang', title: 'The sounds that you do not notice', minutes: 5, checked: '2026-12-27',
    sources: [src.phonemes, src.minimalPairs, src.sounds],
    check: ['la-so-pair', 'la-so-same', 'la-so-hindi', 'la-so-letters'],
    cards: [
      { kind: 'cover', title: 'You know rules that nobody taught you', text: 'Linguistics looks at how language works, not at how you should speak. It starts with something that you do all day without thinking: making sounds.', like: 'Walking. You do it perfectly, but try to explain which muscle moves first.' },
      {
        kind: 'text', title: 'Sounds are not letters',
        text: [
          'Say “ship” slowly. You hear three sounds: sh, i, p. But you write four letters.',
          'Now say “kit” and “cat”. They start with the same sound, but with different letters.',
          'Spelling is a habit that people agreed on. Linguists listen to the sounds first, and write them between slashes, such as /kɪt/ for “kit”.',
        ],
        like: 'A song and its sheet music. The music was there first.',
      },
      {
        kind: 'text', title: 'One sound changes the word',
        text: [
          'Compare “pill” and “kill”. Only the first sound differs, and it is another word. Such a pair is called a minimal pair.',
          'It proves that p and k are different phonemes in English. A phoneme is a unit of sound that can turn one word into another.',
          'More pairs: “lip” and “lick”, “kit” and “kid”.',
        ],
        like: 'One digit in a phone number. Change it, and somebody else picks up.',
      },
      {
        kind: 'text', title: 'Two sounds, one t',
        text: [
          'Hold your hand in front of your mouth and say “tin”. You feel a small puff of air. Then say “sit”: at the end there is hardly any.',
          'These are two different sounds, but in English both count as t. If you swap them, the word sounds a little odd, but it stays the same word.',
          'Such variants of one phoneme are called allophones. In North America, there is one more: the t in “atom” sounds almost like a quick d, but in “atomic” it does not.',
        ],
        like: 'Your handwriting. The a at the start of a word looks different from the a at the end, and everybody reads an a.',
      },
      {
        kind: 'compare', title: 'Every language draws its own lines',
        sides: [
          { name: 'English', text: 'The puff of air never makes a new word.', example: '“Tin” with or without the puff is still tin.' },
          { name: 'Hindi', text: 'The puff of air can make a new word.', example: 'The word for “sand” and the word for “bear” differ in it.' },
        ],
        text: 'So the same difference is unimportant in one language and decisive in another. That is one reason why some sounds of a foreign language are hard to hear at first.',
        like: 'Colours of a traffic light. A driver cares about red and green, but not whether the green is light or dark.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Letters and sounds are two different things.', 'A minimal pair shows that two sounds are different phonemes.', 'Allophones are variants that do not change the word.', 'Which differences count depends on the language.'] },
    ],
  },
  questions: [
    {
      id: 'la-so-pair', topic: 'lang', after: 'lang-sounds', kind: 'multi', level: 2, know: 'new',
      prompt: 'In which pairs does exactly one sound differ? Say them aloud. Select all.',
      options: [
        { text: 'pill, kill', ok: true },
        { text: 'lip, lick', ok: true },
        { text: 'phone, bone', ok: true },
        { text: 'cat, cats', no: 'Nothing is exchanged here. One sound is added.' },
        { text: 'tin, sit', no: 'Both the first and the last sound differ.' },
      ],
      hint: 'Listen, and do not look at the letters.',
      why: 'Each is a minimal pair: one sound is exchanged, and the rest stays. In “phone” and “bone” the letters are misleading, because ph is a single sound.',
      like: 'Two photos of a room in which only the lamp was exchanged.',
      spoils: ['l-pair'],
      source: src.minimalPairs,
    },
    {
      id: 'la-so-same', topic: 'lang', after: 'lang-sounds', kind: 'single', level: 2, know: 'new',
      prompt: 'The t in “tin” comes with a puff of air, the t in “sit” usually does not. What are these two sounds in English?',
      options: [
        { text: 'Two variants of the same t', ok: true },
        { text: 'Two different phonemes', no: 'Then swapping them would give another word.' },
        { text: 'One and the same sound', no: 'Your hand feels the difference.' },
        { text: 'A mistake in pronunciation', no: 'All speakers do it, and nobody taught them.' },
      ],
      hint: 'Do you get a new word if you swap them?',
      why: 'They sound different, but no word depends on it. Such variants are called allophones.',
      like: 'Tea in a cup and tea in a glass.',
      spoils: ['l-allophone', 'l-phoneme'],
      source: src.sounds,
    },
    {
      id: 'la-so-hindi', topic: 'lang', after: 'lang-sounds', kind: 'scenario', level: 3, know: 'new',
      prompt: 'You learn a language and always hear two of its words as the same. Its speakers hear two clearly different words. What is the most likely reason?',
      options: [
        { text: 'They differ in a sound that never changes a word in your language', ok: true },
        { text: 'The speakers do not speak clearly', no: 'They understand each other without any trouble.' },
        { text: 'Your ears are too weak', no: 'Your ears notice it. Your language taught you to ignore it.' },
        { text: 'They are the same word with two spellings', no: 'Then the speakers would not hear a difference either.' },
      ],
      hint: 'Think of the puff of air in English and in Hindi.',
      why: 'Every language decides which differences count. A difference that is only a variant in yours can make a new word in another.',
      like: 'Two twins. Their mother never mixes them up, and you do.',
      source: src.sounds,
    },
    {
      id: 'la-so-letters', topic: 'lang', after: 'lang-sounds', kind: 'single', level: 1, know: 'new',
      prompt: 'How many sounds do you hear in the word “ship”?',
      options: [
        { text: 'Three', ok: true },
        { text: 'Four', no: 'That is the number of letters.' },
        { text: 'One', no: 'It is one syllable, but it has several sounds.' },
        { text: 'Two', no: 'Say it very slowly. There is something in the middle.' },
      ],
      hint: 'The letters s and h make a single sound here.',
      why: 'sh, i, p. Two letters can stand for one sound.',
      like: 'Two people carrying one table.',
      source: src.sounds,
    },
    {
      id: 'la-so-proof', topic: 'lang', after: 'lang-sounds', kind: 'single', level: 2, know: 'new',
      prompt: 'You want to prove that t and d are different phonemes in English. Which pair does it?',
      options: [
        { text: 'kit, kid', ok: true },
        { text: 'tin, tins', no: 'There is no d in either of them.' },
        { text: 'table, door', no: 'So much differs that you cannot tell what makes the difference.' },
        { text: 'atom, atomic', no: 'This is the same t in two variants, and no d.' },
      ],
      hint: 'Everything else has to stay the same.',
      why: 'In a minimal pair only one thing changes. So the change in meaning can come only from this sound.',
      like: 'A fair test of two sorts of flour: the same recipe, the same oven, only the flour differs.',
      spoils: ['l-pair'],
      source: src.sounds,
    },
  ],
  facts: [
    { id: 'f-la-ten', topic: 'lang', title: 'Ten words, one change', text: 'beet, bit, bait, bet, bat, but, bot, bought, boat, boot: only the vowel changes. English gets by with five vowel letters for all of them.', like: 'A piano with ten keys and labels for five.', source: src.minimalPairs },
    { id: 'f-la-sign', topic: 'lang', title: 'Without any sound', text: 'Sign languages have such pairs too. Two signs can be the same in everything but one part, and mean different things.', like: 'The same dance step, once to the left and once to the right.', source: src.minimalPairs },
    { id: 'f-la-atom', topic: 'lang', title: 'atom, atomic', text: 'In North American English, the t in “atom” is a quick tap of the tongue. In “atomic” it has a puff of air, because the stress now follows it. Speakers feel that it is the same t.', like: 'You walk differently on ice than on grass, and do not think about it.', source: src.phonemes },
  ],
}
