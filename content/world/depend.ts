import { src } from '../sources'
import type { Unit } from '../types'

export const depend: Unit = {
  lesson: {
    id: 'world-depend', topic: 'world', title: 'Who needs whom', minutes: 5, checked: '2026-12-28',
    sources: [src.rareEarths, src.rareName, src.hormuz],
    check: ['wo-de-step', 'wo-de-rare', 'wo-de-lever', 'wo-de-out'],
    cards: [
      { kind: 'cover', title: 'Power without an army', text: 'Whoever makes something that others cannot do without has power over them. Magnets, for example, smaller than your thumb.', like: 'The only person in the village with a tow rope. Nobody quarrels with them in winter.' },
      {
        kind: 'text', title: 'Every product has a journey',
        text: [
          'An electric car begins in a mine. Then follow refining, the parts, the car factory and the ship.',
          'This journey is called a supply chain. Often each step is in another country.',
          'The chain stops at its weakest point. If one small part is missing, the whole car stands still.',
        ],
        like: 'A relay race. The fastest runner does not help if the third one is not there.',
      },
      {
        kind: 'compare', title: 'Rare earths: the mine is not the problem',
        sides: [
          { name: 'In the ground', text: 'About 60% of the mining was in China in 2024.', example: 'There are deposits in many other countries as well.' },
          { name: 'After it', text: 'About 91% of the refining was in China, and 94% of the strong magnets.', example: 'Such magnets are in motors, cars and wind turbines.' },
        ],
        text: 'Rare earths are a group of metals with similar properties. Most are not even rare: some are as common as copper. But they are seldom found in large amounts in one place, and few factories can separate them.',
        like: 'Many people have flour. Only one in the village has an oven.',
      },
      {
        kind: 'text', title: 'From trade to lever',
        text: [
          'In April 2025, China began to control the export of several rare earths. Sellers needed permission. Within weeks, some car makers had too few magnets and closed factories for a time.',
          'Such export controls exist elsewhere too. The USA and others limit the sale of the most advanced computer chips.',
          'Dependence becomes a lever if one side can wait longer than the other.',
        ],
        like: 'Two people on a seesaw. The one who can simply get off is the stronger one.',
      },
      {
        kind: 'text', title: 'The way out is slow',
        text: [
          'What helps: buying from several countries, keeping a reserve, recycling, or building things so that they need less of the material.',
          'All of this costs money and time. A new mine takes about eight years, and it needs people who know the work.',
          'So states have to weigh it up: cheap today, or safe tomorrow. Complete independence is something hardly anybody can afford.',
        ],
        like: 'Growing your own vegetables. A good idea, but not for tonight’s dinner.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A supply chain stops at its weakest link.', 'The step after the mine is often the narrow one.', 'Dependence can be used as a lever.', 'Several suppliers make you safer, but it costs time and money.'] },
    ],
  },
  questions: [
    {
      id: 'wo-de-step', topic: 'world', after: 'world-depend', kind: 'order', level: 1, know: 'new',
      prompt: 'Put the journey of a magnet in an electric car in order.',
      steps: ['Rock is dug out of the ground', 'The metals are separated from each other', 'The metal becomes a magnet', 'The magnet goes into a motor', 'The motor goes into the car'],
      hint: 'From rough to fine.',
      why: 'This is a supply chain. Each step can be in another country, and each one can become the narrow point.',
      like: 'Grain, flour, dough, bread, sandwich.',
      spoils: ['w-supply'],
      source: src.rareEarths,
    },
    {
      id: 'wo-de-rare', topic: 'world', after: 'world-depend', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'A country finds large amounts of rare earths in its own ground. A newspaper writes: “Now we are independent.” What is missing?',
      options: [
        { text: 'The plants that refine them and make magnets out of them', ok: true },
        { text: 'Nothing, because the raw material is what counts', no: 'Raw rock does not turn a motor. About 91% of the refining was in one country in 2024.' },
        { text: 'Permission from the United Nations', no: 'Nobody needs that for a mine at home.' },
      ],
      hint: 'Who in the village has the oven?',
      why: 'The narrowest point is after the mine. Without refineries of its own, the country has to send its rock to exactly those on whom it wanted to stop depending.',
      like: 'You have found a tree full of olives. For oil, you still need a press.',
      spoils: ['w-rare'],
      source: src.rareEarths,
    },
    {
      id: 'wo-de-lever', topic: 'world', after: 'world-depend', kind: 'single', level: 2, know: 'new',
      prompt: 'Two countries trade with each other. When does this give one of them power over the other?',
      options: [
        { text: 'When it could do without the trade more easily', ok: true },
        { text: 'When it sells more than it buys', no: 'That alone does not decide it. What counts is who can replace the other.' },
        { text: 'When it has more inhabitants', no: 'A small country can also make something that nobody else can.' },
        { text: 'Never, because trade helps both', no: 'It helps both, but not both need it equally.' },
      ],
      hint: 'Who can get off the seesaw?',
      why: 'If one can quickly find another buyer or seller and the other cannot, a threat works in one direction only.',
      like: 'A job interview. Whoever has three other offers speaks more calmly.',
      source: src.rareEarths,
    },
    {
      id: 'wo-de-out', topic: 'world', after: 'world-depend', kind: 'multi', level: 2, know: 'new',
      prompt: 'What helps a country against a shortage within the next few MONTHS? Select all.',
      options: [
        { text: 'A reserve that it has stored in good times', ok: true },
        { text: 'A supplier in another country with whom it already works', ok: true },
        { text: 'Opening a new mine', no: 'That is right for later. It takes about eight years.' },
        { text: 'Teaching a new generation of engineers', no: 'Important, but it takes years too.' },
      ],
      hint: 'What is there already?',
      why: 'In a crisis, only what was prepared before helps. So the quiet years are the ones that count.',
      like: 'Candles in a power cut. You have them in the drawer, or you do not.',
      source: src.rareEarths,
    },
  ],
  facts: [
    { id: 'f-wo-tiny', topic: 'world', title: 'A wrong name', text: 'Even the two scarcest rare earths are nearly 200 times as common in the ground as gold. The name comes from a time when hardly anybody knew them.', like: 'A nickname from school. It no longer fits, but it stays.', source: src.rareName },
    { id: 'f-wo-oil', topic: 'world', title: 'The same with oil', text: 'In 2024, about a fifth of the oil used worldwide was shipped through the Strait of Hormuz. A supply chain can also have its weak point on the way, not only in the factory.', like: 'The best bakery does not help if the only bridge to it is closed.', source: src.hormuz },
  ],
}
