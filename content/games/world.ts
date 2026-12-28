import { src } from '../sources'
import type { Play } from '../types'

export const worldGames: Play[] = [
  {
    id: 'door-world', topic: 'world', title: 'The Bouncer', about: 'Who passes the vote, and what is a state?', lesson: 'world-state', source: src.scVoting,
    intro: 'The rule hangs on the door. Look at each guest, and let them in or keep them out.',
    like: 'A bouncer with a list. How somebody looks does not matter, only what the rule says.',
    goals: [
      { id: 'votes', text: 'Decide which resolutions of the Security Council pass.' },
      { id: 'states', text: 'Decide which invented places have all four points of a state.' },
    ],
    game: {
      kind: 'door',
      rounds: [
        {
          id: 'votes', name: 'The vote', plain: true, rule: 'At least 9 of 15 votes in favour, and no permanent member votes against.', says: 'The permanent ones are China, France, Russia, the United Kingdom and the USA.',
          guests: [
            { code: 'All 15 vote in favour.', ok: true, why: 'More than nine, and nobody is against it.' },
            { code: '14 in favour. The USA votes against.', ok: false, why: 'A single no from a permanent member is a veto.' },
            { code: '9 in favour. 6 elected members vote against.', ok: true, why: 'Nine are enough, and elected members have no veto.' },
            { code: '8 in favour. The other 7 abstain.', ok: false, why: 'Nobody is against it, but one vote is missing.' },
            { code: '12 in favour. China, Russia and one elected member abstain.', ok: true, why: 'Abstaining is not a no. Nine votes are there, so it passes.' },
            { code: '10 in favour. France and four others vote against.', ok: false, why: 'France is a permanent member. Its no is enough.' },
            { code: '13 in favour. Two elected members vote against.', ok: true, why: 'There are enough votes, and none of the five is against it.' },
          ],
        },
        {
          id: 'states', name: 'A state?', plain: true, rule: 'People who live there, a territory, a government, and dealings with other states.', says: 'All four points of Montevideo are needed. Nothing else counts here. All these places are invented.',
          guests: [
            { code: 'Tinia: 9,000 people on an island, with a parliament and treaties with its neighbours.', ok: true, why: 'All four points are there. Size is not one of them.' },
            { code: 'Aurelia: a large and rich company with offices in 60 countries.', ok: false, why: 'It has money and staff, but no territory and no people of its own.' },
            { code: 'Morvania: people, borders, a government and treaties. But 40 states do not recognise it.', ok: true, why: 'By the treaty, a state exists even before others recognise it.' },
            { code: 'Frostland: a huge piece of ice with a flag on it. Nobody lives there.', ok: false, why: 'The permanent population is missing.' },
            { code: 'Karst: a king, strict laws, and treaties with three neighbours. 2 million people live there.', ok: true, why: 'The treaty says nothing about the kind of government.' },
            { code: 'Bellwald: a region with its own parliament. Another capital decides on all dealings with other states.', ok: false, why: 'The fourth point is missing. It is a part of a state, though one with many rights.' },
            { code: 'Ponta: people, borders, a government and embassies. It uses its neighbour’s money.', ok: true, why: 'A currency of its own is not needed.' },
          ],
        },
      ],
    },
    learned: ['Two questions for each vote: are there nine, and did one of the five say no?', 'Abstaining lets a resolution pass.', 'Size, wealth, currency and recognition are not among the four points.'],
    check: ['wo-st-abstain', 'wo-st-four'],
  },
  {
    id: 'shape-world', topic: 'world', title: 'The Shape Sorter', about: 'Which clubs and which waters?', lesson: 'world-allies', source: src.natoMembers,
    intro: 'Drop each piece into every hole that it fits. Many fit more than one. When you have found them all, say so.',
    like: 'The keys on a ring. One opens three doors, another only the cellar.',
    goals: [
      { id: 'clubs', text: 'Find all the clubs that each country is in.' },
      { id: 'sea', text: 'Find out where in the sea each thing is allowed.' },
    ],
    game: {
      kind: 'shape',
      rounds: [
        {
          id: 'clubs', name: 'Clubs in 2026',
          holes: [
            { name: 'EU', is: 'The European Union, with 27 members.' },
            { name: 'NATO', is: 'The defence alliance, with 32 members.' },
            { name: 'Euro', is: 'The countries of the EU that pay with the euro, 21 since 2026.' },
            { name: 'Permanent seat', is: 'One of the five seats in the Security Council with a veto.' },
          ],
          pieces: [
            { text: 'France', fits: [0, 1, 2, 3], why: ['A founding member.', 'A member since the beginning in 1949.', 'It has paid with the euro from the start.', 'One of the five.'] },
            { text: 'United Kingdom', fits: [1, 3], why: ['It left in 2020.', 'A member since the beginning in 1949.', 'It has always kept the pound.', 'One of the five.'] },
            { text: 'Austria', fits: [0, 2], why: ['A member since 1995.', 'Austria is neutral and not in the alliance.', 'It has paid with the euro from the start.', 'It can only be elected, for two years.'] },
            { text: 'Norway', fits: [1], why: ['Norwegians have voted against joining twice.', 'A member since the beginning in 1949.', 'It pays with its own krone.', 'It can only be elected, for two years.'] },
            { text: 'Denmark', fits: [0, 1], why: ['A member since 1973.', 'A member since the beginning in 1949.', 'It is in the EU, but has kept its krone.', 'It can only be elected, for two years.'] },
            { text: 'Bulgaria', fits: [0, 1, 2], why: ['A member since 2007.', 'A member since 2004.', 'The newest one: it has had the euro since January 2026.', 'It can only be elected, for two years.'] },
            { text: 'China', fits: [3], why: ['It is not in Europe.', 'The members are in Europe and North America.', 'It pays with the yuan.', 'One of the five.'] },
          ],
        },
        {
          id: 'sea', name: 'At sea',
          holes: [
            { name: 'Territorial sea', is: 'Up to 12 nautical miles from another state’s coast.' },
            { name: 'Economic zone', is: 'Beyond that, up to 200 nautical miles from that coast.' },
            { name: 'High seas', is: 'Beyond all zones.' },
          ],
          pieces: [
            { text: 'Your cargo ship sails peacefully through, without asking.', fits: [0, 1, 2], why: ['This is innocent passage.', 'Traffic is free here.', 'Traffic is free here.'] },
            { text: 'Your plane flies through, without asking.', fits: [1, 2], why: ['The air above it belongs to the state. Innocent passage is for ships only.', 'Flying through is free here.', 'Flying through is free here.'] },
            { text: 'Your fishing boat puts out its nets, without asking the state on the coast.', fits: [2], why: ['The fish are for the state on the coast.', 'The fish are for the state on the coast here as well.', 'All may fish here, though there are agreements to protect the stocks.'] },
            { text: 'The state on the coast may enforce all its laws, almost as on land.', fits: [0], why: ['Here it is in charge.', 'Here it has rights to the resources, but the water is not its own.', 'No state is in charge here.'] },
            { text: 'Only the state on the coast may allow a wind farm here.', fits: [0, 1], why: ['It is in charge here in any case.', 'Energy from the wind is one of its resources.', 'No state on the coast can decide on this alone.'] },
          ],
        },
      ],
    },
    learned: ['The EU, NATO and the euro are three different lists.', 'Only five states have a permanent seat, and France is the only one of them in the EU.', 'The further out, the fewer rights: first all, then the resources, then none.'],
    check: ['wo-al-member', 'wo-se-fish'],
  },
]
