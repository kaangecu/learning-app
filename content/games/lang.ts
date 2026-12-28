import { src } from '../sources'
import type { Play } from '../types'

export const langGames: Play[] = [
  {
    id: 'brew-lang', topic: 'lang', title: 'Word Alchemy', about: 'Make new words from pieces', lesson: 'lang-words', source: src.newWords,
    intro: 'Read the order first. Then put the two things that make it into the pot. You have three tries.',
    like: 'Building with bricks. Each new piece is made of two that you have already.',
    goals: [
      { id: 'pieces', text: 'Build four words out of roots and affixes.' },
      { id: 'melt', text: 'Make four words in the ways of modern times.' },
    ],
    game: {
      kind: 'brew',
      things: [
        { id: 'happy', name: 'happy', icon: '🙂', is: 'A root. It stands alone.' },
        { id: 'help', name: 'help', icon: '🤝', is: 'A root. It stands alone.' },
        { id: 'un', name: 'un-', icon: '🚫', is: 'A prefix that turns the meaning round.' },
        { id: 'ness', name: '-ness', icon: '📦', is: 'A suffix that makes a noun out of an adjective.' },
        { id: 'ful', name: '-ful', icon: '🫙', is: 'A suffix that says “full of”.' },
        { id: 'er', name: '-er', icon: '🧑', is: 'A suffix for the person who does it.' },
        { id: 'unhappy', name: 'unhappy', icon: '🙁', is: 'Not happy.' },
        { id: 'unhappiness', name: 'unhappiness', icon: '🌧️', is: 'The state of being unhappy.' },
        { id: 'helpful', name: 'helpful', icon: '💁', is: 'Glad to help.' },
        { id: 'unhelpful', name: 'unhelpful', icon: '🙅', is: 'Of no help.' },
        { id: 'smoke', name: 'smoke', icon: '🏭', is: 'Comes out of chimneys.' },
        { id: 'fog', name: 'fog', icon: '🌫️', is: 'A cloud on the ground.' },
        { id: 'breakfast', name: 'breakfast', icon: '🥐', is: 'The first meal of the day.' },
        { id: 'lunch', name: 'lunch', icon: '🥗', is: 'The meal at midday.' },
        { id: 'refrigerator', name: 'refrigerator', icon: '🧊', is: 'A long word for a cold box.' },
        { id: 'scissors', name: 'Scissors', icon: '✂️', is: 'Cut away what nobody wants to say.' },
        { id: 'line', name: 'self-contained underwater breathing apparatus', icon: '🤿', is: 'What divers wear on their backs.' },
        { id: 'first', name: 'First letters', icon: '🔠', is: 'Take only the first letter of each word.' },
        { id: 'smog', name: 'smog', icon: '🌁', is: 'Dirty air over a city.' },
        { id: 'brunch', name: 'brunch', icon: '🍳', is: 'A late and large first meal.' },
        { id: 'fridge', name: 'fridge', icon: '🥛', is: 'The same cold box, said more quickly.' },
        { id: 'scuba', name: 'scuba', icon: '🐠', is: 'Diving with a tank of air.' },
      ],
      rounds: [
        {
          id: 'pieces', name: 'Pieces', shelf: ['happy', 'help', 'un', 'ness', 'ful', 'er'],
          orders: [
            { need: 'Somebody has lost their keys in the rain. How do they feel?', mix: ['un', 'happy'], makes: 'unhappy', why: 'A prefix in front of the root turns the meaning into its opposite.' },
            { need: 'Now you want to speak of this feeling as a thing: “Her … was great.”', mix: ['unhappy', 'ness'], makes: 'unhappiness', why: 'The suffix -ness makes a noun out of it. First un-, then -ness: words are built in layers.' },
            { need: 'A neighbour carries your shopping upstairs. What are they?', mix: ['help', 'ful'], makes: 'helpful', why: '-ful makes an adjective out of the word “help”.' },
            { need: 'A manual that explains nothing. What is it?', mix: ['un', 'helpful'], makes: 'unhelpful', why: 'un- comes last. There is no word “unhelp”, so -ful has to be there first.' },
          ],
        },
        {
          id: 'melt', name: 'New words', shelf: ['smoke', 'fog', 'breakfast', 'lunch', 'refrigerator', 'scissors', 'line', 'first'],
          orders: [
            { need: 'Grey, dirty air hangs over the city.', mix: ['smoke', 'fog'], makes: 'smog', why: 'The beginning of one word and the end of the other. This is a blend.' },
            { need: 'It is eleven o’clock on a Sunday, and everybody is hungry.', mix: ['breakfast', 'lunch'], makes: 'brunch', why: 'A blend again: br- from breakfast, -unch from lunch.' },
            { need: 'Nobody wants to say five syllables just to get milk.', mix: ['refrigerator', 'scissors'], makes: 'fridge', why: 'The word was cut, and only a piece from the middle has stayed. The same has happened to “app”.' },
            { need: 'Divers need a short name for their equipment.', mix: ['line', 'first'], makes: 'scuba', why: 'Only the first letters are left, and we say them like a normal word. “Laser” was made in the same way.' },
          ],
        },
      ],
    },
    learned: ['Affixes are added one after the other, and the order matters.', 'Melt two together, cut one short, or take the first letters: three ways to new words.', 'You use these rules every day without thinking about them.'],
    check: ['la-wo-count', 'la-ch-new'],
  },
  {
    id: 'group-lang', topic: 'lang', title: 'Four Hidden Groups', about: 'Who belongs together, and who only borrowed?', lesson: 'lang-families', source: src.borrowed,
    intro: 'Sixteen tiles hide four groups of four. Tap four that belong together.',
    like: 'A family photo from a wedding. Who came with whom?',
    goals: [
      { id: 'loans', text: 'Find out where English borrowed these words.' },
      { id: 'families', text: 'Put the languages into their families.' },
    ],
    game: {
      kind: 'group',
      rounds: [
        {
          id: 'loans', name: 'Borrowed words',
          groups: [
            { name: 'From Japanese', why: 'They came with things that nobody else had a word for.', items: ['karaoke', 'tsunami', 'kimono', 'judo'] },
            { name: 'From Arabic', why: 'Many travelled with science and trade, often through Spain or Italy.', items: ['algebra', 'alcohol', 'giraffe', 'zero'] },
            { name: 'From Hindi', why: 'They came during the centuries when the British were in India.', items: ['shampoo', 'jungle', 'bungalow', 'loot'] },
            { name: 'From Italian', why: 'Music and food: here everybody listened to Italy, and ate there.', items: ['piano', 'opera', 'broccoli', 'viola'] },
          ],
        },
        {
          id: 'families', name: 'Families',
          groups: [
            { name: 'Daughters of Latin', why: 'The Romance languages all grew out of Latin.', items: ['Spanish', 'French', 'Italian', 'Romanian'] },
            { name: 'Germanic', why: 'Water, water, vatten, vatn: you can still hear the common origin.', items: ['English', 'Dutch', 'Swedish', 'Icelandic'] },
            { name: 'Celtic', why: 'Once spoken in large parts of Europe, today mostly on its western edge.', items: ['Welsh', 'Irish', 'Breton', 'Scottish Gaelic'] },
            { name: 'Not in this family', why: 'None of the four is Indo-European, although two of them are spoken in the middle of it.', items: ['Finnish', 'Basque', 'Turkish', 'Japanese'] },
          ],
        },
      ],
    },
    learned: ['A borrowed word tells you where the thing or the idea came from.', 'English is full of loanwords and still a Germanic language.', 'Finnish and Basque are neighbours of Indo-European languages, and not their relatives.'],
    check: ['la-fa-branch', 'la-fa-loan'],
  },
]
