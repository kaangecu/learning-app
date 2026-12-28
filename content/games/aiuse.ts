import { src } from '../sources'
import type { Play } from '../types'

export const aiuseGames: Play[] = [
  {
    id: 'wish-aiuse', topic: 'aiuse', title: 'The Genie', about: 'Say exactly what you want', lesson: 'aiuse-ask', source: src.askWell,
    intro: 'The genie does what you say, and not what you mean. Add the one sentence that stops its trick.',
    like: 'King Midas. He wished that all he touched would turn to gold, and then he wanted to eat.',
    goals: [
      { id: 'letter', text: 'Get a letter to the landlord that you can really send.' },
      { id: 'trip', text: 'Get a weekend plan that fits you.' },
    ],
    game: {
      kind: 'wish',
      rounds: [
        {
          id: 'letter', name: 'Letter', wish: 'Write to my landlord about the heating.',
          tricks: [
            { did: 'Done! Six pages on the history of heating, from the campfire to today.', add: [
              { text: 'Say in at most 100 words that it is broken and ask for a repair by Friday.', ok: true },
              { text: 'Write it well.', no: 'It is very well written. All six pages.' },
              { text: 'It is important.', no: 'So I have added a seventh page.' },
            ] },
            { did: 'Done! I wrote that it has been broken for three weeks. That sounded good.', add: [
              { text: 'Make it convincing.', no: 'Then I will say four weeks.' },
              { text: 'Use only these facts: broken since Monday, 14 degrees in the living room.', ok: true },
              { text: 'Do not make any mistakes.', no: 'I made none. You never told me since when.' },
            ] },
            { did: 'Done! It begins with “Hey you, listen up”.', add: [
              { text: 'Use the right tone.', no: 'For me, that was the right tone.' },
              { text: 'Make it shorter.', no: '“Hey. Heating. Now.”' },
              { text: 'Polite but firm, as to somebody whom I will still need next year.', ok: true },
            ] },
          ],
        },
        {
          id: 'trip', name: 'Trip', wish: 'Plan a nice weekend for us.',
          tricks: [
            { did: 'Done! Two days of climbing on ice, starting at four in the morning.', add: [
              { text: 'It should be fun.', no: 'It is great fun, if you like ice.' },
              { text: 'We are two adults and a child of four, and we like water and animals.', ok: true },
              { text: 'Plan it in detail.', no: 'At 4:05, you tie your boots. At 4:07 …' },
            ] },
            { did: 'Done! Private aquarium with a diver: 2,800 for the afternoon.', add: [
              { text: 'We have 150 for everything, and no car.', ok: true },
              { text: 'Not too expensive.', no: 'For a private aquarium, that is a bargain.' },
              { text: 'Find something better.', no: 'With two divers it costs 4,100.' },
            ] },
            { did: 'Done! On Sunday to the zoo. I believe that it is open. I invented the times.', add: [
              { text: 'Be sure.', no: 'I am very sure. I still invented them.' },
              { text: 'Give me the exact times.', no: 'From 9:07 to 17:43. Does that not sound exact?' },
              { text: 'Look up the opening times, link the page, and say so if you find nothing.', ok: true },
            ] },
          ],
        },
      ],
    },
    learned: ['Give the length, the facts and the tone. “Good” is not a wish.', 'Say who you are and what the limits are: people, money, time.', 'For facts, ask for a page that you can open.'],
    check: ['ai-as-better', 'ai-as-know'],
  },
  {
    id: 'sort-aiuse', topic: 'aiuse', title: 'The Sorting Office', about: 'Chatbot, search or a person?', lesson: 'aiuse-limits', source: src.aiAct,
    intro: 'Drag each card into its box, or tap the box. The card waits for you.',
    like: 'The counters of a large office. Whoever stands at the right one is home sooner.',
    goals: [
      { id: 'where', text: 'Sort the questions: whom do you ask?' },
      { id: 'rules', text: 'Sort the uses: how strict is the EU?' },
    ],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'where', name: 'Whom to ask',
          bins: [
            { name: 'Chatbot', is: 'Works with text that you give it, and has ideas.' },
            { name: 'Official page', is: 'Knows the exact and newest facts.' },
            { name: 'A person', is: 'Sees you, knows the field and takes responsibility.' },
            { name: 'Keep it secret', is: 'Do not type this in at all.' },
          ],
          cards: [
            { text: '*Make my email shorter* and friendlier', bin: 0 },
            { text: '*Ten ideas* for a party with children', bin: 0 },
            { text: 'When does the train leave *today*?', bin: 1 },
            { text: 'By which *date* do I have to send my tax return?', bin: 1 },
            { text: 'I have had *pain in my chest* since this morning', bin: 2 },
            { text: 'I am *being sued*. Should I sign this?', bin: 2 },
            { text: 'Here is *my password*. Is it a good one?', bin: 3 },
            { text: 'The whole *medical file of a neighbour*, to summarise', bin: 3 },
          ],
        },
        {
          id: 'rules', name: 'Rules',
          bins: [
            { name: 'Forbidden', is: 'The EU does not allow it at all.' },
            { name: 'Strict rules', is: 'Allowed, but checked, because it can change a life.' },
            { name: 'Has to say so', is: 'People have to know that it is AI.' },
            { name: 'Hardly any rules', is: 'Little can go wrong.' },
          ],
          cards: [
            { text: 'A state gives its citizens *points for good behaviour*', bin: 0 },
            { text: 'A program *watches the feelings* of employees at work', bin: 0 },
            { text: 'A program sorts *job applications*', bin: 1 },
            { text: 'A program judges whether somebody *gets a loan*', bin: 1 },
            { text: 'A shop’s *chatbot answers* your questions', bin: 2 },
            { text: 'A video in which a politician *says something that they never said*', bin: 2 },
            { text: 'A filter that catches *spam*', bin: 3 },
            { text: 'Opponents in a *video game*', bin: 3 },
          ],
        },
      ],
    },
    learned: ['Text and ideas: chatbot. Exact and new: the official page. Serious: a person.', 'What nobody may know does not belong in a chat.', 'The more a machine can change your life, the stricter the rules.'],
    check: ['ai-li-new', 'ai-ru-level'],
  },
]
