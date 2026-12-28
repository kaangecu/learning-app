import { src } from '../sources'
import type { Unit } from '../types'

export const alliances: Unit = {
  lesson: {
    id: 'world-allies', topic: 'world', title: 'One for all: how alliances work', minutes: 5, checked: '2026-12-28',
    sources: [src.article5, src.natoMembers],
    check: ['wo-al-why', 'wo-al-must', 'wo-al-once', 'wo-al-member'],
    cards: [
      { kind: 'cover', title: 'A promise that should never be needed', text: 'Some states promise to help each other if one of them is attacked. The best alliance is one that never has to prove it.', like: 'A big brother at the school gate. Mostly it is enough that he stands there.' },
      {
        kind: 'text', title: 'What an alliance is',
        text: [
          'An alliance is an agreement between states to help each other, mostly in case of an attack.',
          'The aim is that nobody attacks in the first place. Whoever attacks one has to reckon with all. This is called deterrence.',
          'It works only if others believe the promise. That is why governments repeat it so often, and why their armies train together.',
        ],
        like: 'A sign that says “beware of the dog”. It helps as long as people believe in the dog.',
      },
      {
        kind: 'text', title: 'The best-known one',
        text: [
          'NATO was founded in 1949 and has 32 members in Europe and North America. The core of the treaty is Article 5.',
          'It says that an attack on one member counts as an attack on all.',
          'NATO is not the EU. Austria and Ireland are in the EU, but not in NATO. Norway and Türkiye are in NATO, but not in the EU.',
        ],
        like: 'Two clubs in the same village. Many people are in both, but by no means all.',
      },
      {
        kind: 'compare', title: 'What many believe, and what it says',
        sides: [
          { name: 'Many believe', text: 'All have to send soldiers at once.', example: 'As if a button started a war.' },
          { name: 'The treaty says', text: 'Each member takes the action that it “deems necessary”.', example: 'That can be soldiers, but also weapons, money or something else.' },
        ],
        text: 'So each member has to help, but decides itself how. It is a strong promise with an open end, and that was intended.',
        like: 'Friends promise to help you move. One brings a van, one brings soup.',
      },
      {
        kind: 'text', title: 'Used once',
        text: [
          'NATO has declared Article 5 a single time: after the attacks on the USA of 11 September 2001.',
          'Many had expected for decades that one day the USA would have to help Europe. In the event, it was the other way round.',
          'Alliances also have a price. You can be pulled into the quarrel of another, or be left waiting if the promise turns out to be weak.',
        ],
        like: 'Being a guarantor for a friend’s flat. It costs nothing until the day when it does.',
      },
      { kind: 'recap', title: 'What to keep', points: ['An alliance is meant to prevent an attack, not only to answer one.', 'In NATO, an attack on one counts as an attack on all.', 'Each member decides itself how it helps.', 'NATO and the EU are two different clubs.'] },
    ],
  },
  questions: [
    {
      id: 'wo-al-why', topic: 'world', after: 'world-allies', kind: 'single', level: 1, know: 'new',
      prompt: 'What is the main aim of a defence alliance?',
      options: [
        { text: 'That nobody dares to attack', ok: true },
        { text: 'That its members can attack others together', no: 'A defence alliance promises help against an attack.' },
        { text: 'That all members have the same laws', no: 'The members stay independent states.' },
        { text: 'That its members trade more with each other', no: 'There are other agreements for that.' },
      ],
      hint: 'When does it work best?',
      why: 'If an attack would bring all of them into it, it is hardly worth it. This is deterrence: the best case is that nothing happens.',
      like: 'A burglar alarm. It is most successful when it never goes off.',
      spoils: ['w-deter'],
      source: src.article5,
    },
    {
      id: 'wo-al-must', topic: 'world', after: 'world-allies', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'A NATO member is attacked, and the others agree that Article 5 applies. What does each of them have to do?',
      options: [
        { text: 'Help, in the way that it considers necessary', ok: true },
        { text: 'Send soldiers within 24 hours', no: 'There is nothing in the article about soldiers as a duty, or about hours.' },
        { text: 'Nothing, because the article is only a friendly word', no: 'It is a treaty. Each one has to help, but the way is open.' },
        { text: 'Wait for permission from the Security Council', no: 'States may defend themselves and help each other without it.' },
      ],
      hint: 'Remember the two words in quotation marks.',
      why: 'The treaty says “such action as it deems necessary, including the use of armed force”. Armed force is possible, but not prescribed.',
      like: '“Bring something to eat.” Whether salad or cake, you decide yourself, but you do not come with empty hands.',
      source: src.article5,
    },
    {
      id: 'wo-al-once', topic: 'world', after: 'world-allies', kind: 'single', level: 2, know: 'new',
      prompt: 'For whom did NATO declare Article 5 for the first and so far only time?',
      options: [
        { text: 'For the USA', ok: true },
        { text: 'For Germany during the Cold War', no: 'It was never declared during the Cold War.' },
        { text: 'For Ukraine', no: 'Ukraine is not a NATO member.' },
        { text: 'For the United Kingdom', no: 'It was not declared for the United Kingdom.' },
      ],
      hint: 'It was in September 2001.',
      why: 'After the attacks of 11 September 2001, the allies stood by their strongest member. Hardly anybody had expected it that way round.',
      like: 'The strongest of the group twists an ankle, and the others carry the rucksack.',
      source: src.article5,
    },
    {
      id: 'wo-al-member', topic: 'world', after: 'world-allies', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which of these states are members of NATO? Select all.',
      options: [
        { text: 'Norway', ok: true },
        { text: 'Türkiye', ok: true },
        { text: 'Austria', no: 'In the EU, but not in NATO.' },
        { text: 'Ireland', no: 'In the EU, but not in NATO.' },
        { text: 'Switzerland', no: 'In neither of the two.' },
      ],
      hint: 'Being in the EU does not decide it.',
      why: 'The two lists overlap a lot, but they are separate. Norway and Türkiye are in NATO without being in the EU.',
      like: 'The sports club and the choir. Many are in both, but ask first.',
      source: src.natoMembers,
    },
  ],
  facts: [
    { id: 'f-wo-day', topic: 'world', title: 'One day later', text: 'NATO met on 12 September 2001, a day after the attacks on the USA, and for the first time in its history agreed on Article 5.', like: 'An insurance that you have paid for 52 years, and then need overnight.', source: src.article5 },
    { id: 'f-wo-two', topic: 'world', title: 'New at the table', text: 'Finland joined NATO in 2023 and Sweden in 2024. Both had stayed outside for decades, and changed their minds after Russia’s full invasion of Ukraine in 2022.', like: 'Neighbours who never wanted an alarm, until there was a break-in down the street.', source: src.natoMembers },
  ],
}
