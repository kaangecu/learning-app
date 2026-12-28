import { src } from '../sources'
import type { Unit } from '../types'

export const sanctions: Unit = {
  lesson: {
    id: 'world-sanctions', topic: 'world', title: 'Sanctions: pressure without soldiers', minutes: 5, checked: '2026-12-28',
    sources: [src.unSanctions, src.euSanctions],
    check: ['wo-sa-what', 'wo-sa-kinds', 'wo-sa-who', 'wo-sa-aim'],
    cards: [
      { kind: 'cover', title: 'Between a letter and a war', text: 'When words no longer help and nobody wants to send soldiers, governments often reach for sanctions. What is in this box?', like: 'A house rule. Whoever keeps breaking it is no longer invited, but nobody hits them.' },
      {
        kind: 'text', title: 'What a sanction is',
        text: [
          'A sanction is a restriction that is meant to make somebody change their behaviour. It limits money, trade or travel, and does not use weapons.',
          'It can be aimed at a whole country, but also at single people, companies or armed groups.',
          'It is meant as pressure and not as a punishment. If the behaviour changes, it can be lifted again.',
        ],
        like: 'Pocket money that stops until the room is tidy.',
      },
      {
        kind: 'compare', title: 'Three common kinds',
        sides: [
          { name: 'Against persons', text: 'An asset freeze and a travel ban.', example: 'Somebody may not touch their money in a foreign bank, and may not enter.' },
          { name: 'Against trade', text: 'An embargo or limits on certain goods.', example: 'No weapons may be sold to a country, or its oil may not be bought.' },
        ],
        text: 'Often they are combined. An asset freeze does not take the money away. It is still there, but the owner cannot get at it.',
        like: 'Locking somebody’s bicycle, or closing the road for everybody.',
      },
      {
        kind: 'text', title: 'Who decides',
        text: [
          'The Security Council of the United Nations can decide on sanctions that all member states have to carry out. As with any resolution, a veto can stop them. In December 2026, it lists 15 that are running.',
          'The European Union can decide on its own ones. For that, all its members have to agree.',
          'A single state can also act alone. Then only its own banks and companies have to obey at first.',
        ],
        like: 'A ban from one shop, from the whole street, or from the whole town.',
      },
      {
        kind: 'text', title: 'Do they work?',
        text: [
          'That is disputed. Some countries give in, others find new buyers or produce goods themselves.',
          'Ordinary people can suffer from them, although they decide nothing. That is why there are exceptions, for instance for food and medicine.',
          'When you read about sanctions, ask three things: who decided on them, who goes along, and what would have to happen for them to end?',
        ],
        like: 'Closing one door of a house. It depends on how many others are open.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Sanctions put on pressure with money, trade and travel.', 'They can be aimed at a country or at single people.', 'The Security Council, the EU or a single state can decide on them.', 'How well they work depends on who goes along.'] },
    ],
  },
  questions: [
    {
      id: 'wo-sa-what', topic: 'world', after: 'world-sanctions', kind: 'single', level: 1, know: 'new',
      prompt: 'Which of these is a sanction?',
      options: [
        { text: 'Banks may not give a general the money in his account', ok: true },
        { text: 'A minister criticises another government in a speech', no: 'That is only words. A sanction restricts something.' },
        { text: 'A state sends warships', no: 'That is a military step. Sanctions work without weapons.' },
        { text: 'Two states agree on lower customs duties', no: 'This makes trade easier. It is the opposite.' },
      ],
      hint: 'It takes something away, but nobody fires a shot.',
      why: 'The general can no longer get at his money. That is an asset freeze, one of the most common sanctions.',
      like: 'Somebody’s card is blocked. The money is there, but the machine gives out nothing.',
      spoils: ['w-sanction', 'w-freeze'],
      source: src.unSanctions,
    },
    {
      id: 'wo-sa-kinds', topic: 'world', after: 'world-sanctions', kind: 'blank', level: 1, know: 'new',
      prompt: 'Which word is missing?',
      code: 'A ban on selling weapons\nto a country is called\nan arms ____.',
      tiles: ['embargo', 'freeze', 'veto', 'treaty'], answer: 'embargo',
      hint: 'It is about goods that may not cross the border.',
      why: 'An embargo forbids trade, either in certain goods or in all of them.',
      like: 'A shop that no longer sells fireworks to one customer.',
      spoils: ['w-embargo'],
      source: src.unSanctions,
    },
    {
      id: 'wo-sa-who', topic: 'world', after: 'world-sanctions', kind: 'scenario', level: 2, know: 'new',
      prompt: 'In the Security Council, 14 of 15 members want sanctions against a country. A permanent member votes against. What can happen now?',
      options: [
        { text: 'There are none from the council, but states or the EU can decide on their own', ok: true },
        { text: 'They come into force, because 14 is a clear majority', no: 'The no of a permanent member is a veto.' },
        { text: 'Now nobody may impose any sanctions', no: 'The council is not the only one who can.' },
      ],
      hint: 'Who else can decide, apart from the council?',
      why: 'The veto stops only the resolution. This is why many sanctions come from single states or groups, and not from all of them.',
      like: 'The residents’ meeting does not agree on a ban. Each one can still decide whom they let into their own flat.',
      spoils: ['w-veto'],
      source: src.scVoting,
    },
    {
      id: 'wo-sa-aim', topic: 'world', after: 'world-sanctions', kind: 'multi', level: 2, know: 'new',
      prompt: 'What can make sanctions weak? Select all.',
      options: [
        { text: 'Other countries buy what the sanctioned one can no longer sell to you', ok: true },
        { text: 'The country learns to make the missing goods itself', ok: true },
        { text: 'There is an exception for medicine', no: 'This protects ordinary people. The pressure on the government stays.' },
        { text: 'Many states take part', no: 'That makes them stronger.' },
      ],
      hint: 'Where are the open doors?',
      why: 'Pressure comes about only if there is no easy way around. So how many go along is one of the most important questions.',
      like: 'A dam. It does not matter how high it is if there is a gap at the side.',
      source: src.euSanctions,
    },
  ],
  facts: [
    { id: 'f-wo-since66', topic: 'world', title: 'Since 1966', text: 'The Security Council has set up 31 sanctions programmes since 1966. The aims were, for example, to end a conflict, stop nuclear weapons or fight terrorism.', like: 'A toolbox. The same tool, used for very different repairs.', source: src.unSanctions },
    { id: 'f-wo-all27', topic: 'world', title: 'All have to agree', text: 'In the EU, sanctions need a yes from all members. A single government can delay them or bargain for something in return.', like: 'Ordering one pizza for a big table. Everybody has to like it.', source: src.euSanctions },
  ],
}
