import { src } from '../sources'
import type { Unit } from '../types'

export const state: Unit = {
  lesson: {
    id: 'world-state', topic: 'world', title: 'What makes a country, and who can say no', minutes: 5, checked: '2026-12-27',
    sources: [src.montevideo, src.scMembers, src.scVoting],
    check: ['wo-st-four', 'wo-st-recog', 'wo-st-veto', 'wo-st-abstain'],
    cards: [
      { kind: 'cover', title: 'A country is more than a flag', text: 'News about the world is full of states, vetoes and resolutions. With a few rules in your head, much of it becomes easier to follow.', like: 'Watching a sport. Once somebody explains offside to you, the shouting makes sense.' },
      {
        kind: 'text', title: 'Four things',
        text: [
          'In 1933, states of the Americas signed a treaty in Montevideo that says what a state needs. It is still the list that most people start from.',
          'There are four points: people who live there permanently, a defined territory, a government, and the ability to deal with other states.',
          'There is nothing in it about size, wealth or the kind of government.',
        ],
        like: 'A club. It needs members, a place, a board and somebody who answers letters.',
      },
      {
        kind: 'compare', title: 'Being and being recognised',
        sides: [
          { name: 'Being a state', text: 'Meeting the four points.', example: 'The treaty says that a state exists even before others recognise it.' },
          { name: 'Recognition', text: 'Another state says: we accept you as a state.', example: 'Each government decides this for itself, so some places are recognised by some and not by others.' },
        ],
        text: 'This is why lists of countries differ in length. In a dispute, ask two questions and not one: what is the situation there, and who recognises it?',
        like: 'A couple is together whether or not the families approve. For the seating at a wedding, it still matters.',
      },
      {
        kind: 'text', title: 'Fifteen at one table',
        text: [
          'The Security Council of the United Nations deals with peace and security. It has 15 members.',
          'Five are permanent: China, France, Russia, the United Kingdom and the USA. The other ten are elected by the General Assembly for two years.',
          'A decision of the council on an important matter is called a resolution.',
        ],
        like: 'A house where five owners stay for ever and ten tenants change.',
      },
      {
        kind: 'text', title: 'How a no can stop everything',
        text: [
          'Each member has one vote. A resolution needs at least nine votes in favour.',
          'In addition, none of the five permanent members may vote against it. A single no from one of them is enough to stop it, even if all the others agree. This is the veto.',
          'A permanent member that does not want to agree but does not want to block can abstain. Then the resolution can still pass.',
        ],
        like: 'Choosing a film with friends. Most votes win, but five of them hold the remote control.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A state needs people, territory, a government and dealings with others.', 'Recognition is a separate decision by each other state.', 'The Security Council has 15 members, and 5 of them are permanent.', 'Nine yes votes and no veto: only then does a resolution pass.'] },
    ],
  },
  questions: [
    {
      id: 'wo-st-four', topic: 'world', after: 'world-state', kind: 'multi', level: 1, know: 'new',
      prompt: 'What does a state need, according to the treaty of Montevideo? Select all.',
      options: [
        { text: 'A government', ok: true },
        { text: 'A defined territory', ok: true },
        { text: 'People who live there permanently', ok: true },
        { text: 'A currency of its own', no: 'Many states share one, such as the euro.' },
        { text: 'A seat in the United Nations', no: 'The treaty is older than the United Nations.' },
      ],
      hint: 'The treaty is from 1933.',
      why: 'The fourth point is the ability to deal with other states. Money, an army or a seat somewhere are not on the list.',
      like: 'What makes a home? People and a roof, but not a certain kind of sofa.',
      source: src.montevideo,
    },
    {
      id: 'wo-st-recog', topic: 'world', after: 'world-state', kind: 'single', level: 2, know: 'new',
      prompt: 'Two newspapers print different numbers of countries in the world. What is the most likely reason?',
      options: [
        { text: 'Governments do not agree on which places they recognise', ok: true },
        { text: 'One of them forgot the small islands', no: 'Possible, but the numbers would differ even without a mistake.' },
        { text: 'New countries appear every month', no: 'That happens rarely.' },
        { text: 'One counts only rich countries', no: 'Wealth plays no part in what a state is.' },
      ],
      hint: 'Who decides whether a place counts?',
      why: 'Recognition is up to each government. For disputed places the answers differ, and so does the count.',
      like: 'Ask a family how many relatives it has. It depends on whom you count.',
      spoils: ['w-recog'],
      source: src.montevideo,
    },
    {
      id: 'wo-st-veto', topic: 'world', after: 'world-state', kind: 'scenario', level: 2, know: 'new',
      prompt: '14 of the 15 members of the Security Council vote for a resolution. One permanent member votes against it. What happens?',
      options: [
        { text: 'It fails', ok: true },
        { text: 'It passes, because 14 is far more than half', no: 'The number is enough, but a permanent member said no.' },
        { text: 'The General Assembly breaks the tie', no: 'There is no tie, and it does not vote on this.' },
        { text: 'It passes, but not for the country that voted no', no: 'There is no such half result.' },
      ],
      hint: 'Which country voted no matters here.',
      why: 'Nine votes are needed, and no permanent member may be against it. The second condition is not met.',
      like: 'A door with two locks. One open lock does not help you.',
      spoils: ['w-veto'],
      source: src.scVoting,
    },
    {
      id: 'wo-st-abstain', topic: 'world', after: 'world-state', kind: 'scenario', level: 3, know: 'new', sure: true,
      prompt: 'Ten members vote for a resolution. Two permanent members and three others abstain. Nobody votes against it. What happens?',
      options: [
        { text: 'It passes', ok: true },
        { text: 'It fails, because permanent members did not agree', no: 'They need not agree. They only must not vote against it.' },
        { text: 'It fails, because more than ten votes are needed', no: 'Nine are enough.' },
        { text: 'The vote is repeated until all have decided', no: 'An abstention is a valid choice.' },
      ],
      hint: 'Check both conditions, one after the other.',
      why: 'Ten is more than nine, and no permanent member voted no. An abstention does not block.',
      like: 'You do not want pizza, but you shrug. The pizza gets ordered.',
      spoils: ['w-abstain', 'w-veto'],
      source: src.scVoting,
    },
    {
      id: 'wo-st-members', topic: 'world', after: 'world-state', kind: 'single', level: 1, know: 'new',
      prompt: 'How do the ten other members get into the Security Council?',
      options: [
        { text: 'The General Assembly elects them for two years', ok: true },
        { text: 'The five permanent members choose them', no: 'They have a vote in the assembly, like everyone else, but they do not choose alone.' },
        { text: 'The ten countries with the most people are always in it', no: 'Then the seats would hardly ever change.' },
        { text: 'They pay for the seat', no: 'Seats are not for sale.' },
      ],
      hint: 'All member states meet in one place.',
      why: 'In the General Assembly, every member state has a seat. It elects ten members to the council, for two years at a time.',
      like: 'Parents elect a few of their number to the school board.',
      source: src.scMembers,
    },
  ],
  facts: [
    { id: 'f-wo-treaty', topic: 'world', title: 'A list from 1933', text: 'The best-known answer to “what is a state?” comes from a treaty between states of the Americas, signed in Montevideo in December 1933.', like: 'An old family recipe that the whole street now cooks by.', source: src.montevideo },
    { id: 'f-wo-nine', topic: 'world', title: 'The rule for small things', text: 'On questions of procedure, such as the agenda, nine votes in the Security Council are enough. There the veto does not count.', like: 'Your parents may forbid the holiday, but not the order in which you pack.', source: src.scVoting },
    { id: 'f-wo-abstain', topic: 'world', title: 'Neither yes nor no', text: 'When a permanent member abstains, it can show that it disagrees without stopping the others.', like: 'Raising an eyebrow, and not your voice.', source: src.scVoting },
  ],
}
