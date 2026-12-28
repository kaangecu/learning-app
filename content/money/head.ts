import { src } from '../sources'
import type { Unit } from '../types'

export const head: Unit = {
  lesson: {
    id: 'money-head', topic: 'money', title: 'Your head against your money', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.moneyHabits],
    check: ['mo-he-loser', 'mo-he-herd', 'mo-he-home', 'mo-he-busy'],
    cards: [
      { kind: 'cover', title: 'The most expensive mistakes are human', text: 'Often it is not the wrong investment that costs money. It is what we do with it out of fear, hope or habit. The US investor office has a list. Here are four from it.', like: 'A diet. Everybody knows what is healthy. The difficult part is the evening on the sofa.' },
      { kind: 'text', for: 'mo-he-loser', title: 'Holding on to losers', text: ['Many people sell what has risen too early, because the gain feels good. What has fallen they keep, because selling would mean admitting a mistake.', 'But the investment does not know what you paid for it. Ask: would I buy it today?'], like: 'A bad film at the cinema. The ticket is paid for either way. You need not sit through it.' },
      { kind: 'text', for: 'mo-he-herd', title: 'Running with the herd', text: ['When everybody is buying, prices rise, and those who stand aside feel stupid. This is how a bubble grows. When it bursts, everybody wants to get out at once.', 'Who follows the herd often buys when it is dear, and sells when it is cheap.'], like: 'The queue in front of a restaurant. Many stand there only because many stand there.' },
      { kind: 'text', for: 'mo-he-home', title: 'What you know feels safe', text: ['People like to buy shares from their own country, or of their own employer. Familiar feels safe, but it is not.', 'If your company gets into trouble, your wages and your savings are hit at the same time.'], like: 'Your home town. You find your way there without a map, but that does not make it the best place in the world for everything.' },
      { kind: 'text', for: 'mo-he-busy', title: 'Doing something feels good', text: ['Buying and selling all the time feels like work, and work should pay off. But each trade can cost fees, and nobody hits the right day again and again.', 'A plan that you have made in a quiet hour helps: how much, into what, for how long.'], like: 'Soup on the stove. It does not cook faster because you lift the lid all the time.' },
      { kind: 'recap', title: 'What to keep', points: ['Ask what you would buy today, not what you paid.', 'When everybody runs, stand still first.', 'Familiar is not the same as safe.', 'A plan from a quiet day beats a feeling on a bad one.'] },
    ],
  },
  questions: [
    {
      id: 'mo-he-loser', topic: 'money', after: 'money-head', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A share has fallen from 100 to 60. Somebody says: “I will sell when it is back at 100.” What is wrong with this thought?',
      options: [
        { text: 'The share does not care what they paid', ok: true },
        { text: 'Nothing, because every share comes back', no: 'Some never do.' },
        { text: 'They should wait for 120', no: 'This is the same mistake with a larger number.' },
        { text: 'A share that has fallen always falls further', no: 'That is not certain either.' },
      ],
      hint: 'Whom does the 100 matter to?',
      why: 'The price paid is in the past. What counts is whether the 60 are well placed there from today on.',
      like: 'You have taken the wrong train. That you have paid for the ticket does not make it the right one.',
      source: src.moneyHabits,
    },
    {
      id: 'mo-he-herd', topic: 'money', after: 'money-head', kind: 'single', level: 2, know: 'new',
      prompt: 'What happens to those who always do what everybody is doing at the moment?',
      options: [
        { text: 'They often buy at high prices and sell at low ones', ok: true },
        { text: 'They are safe, because so many cannot be wrong', no: 'In a bubble, very many are wrong at the same time.' },
        { text: 'They always do as well as the market', no: 'Those who come late and leave in panic do worse.' },
      ],
      hint: 'What does the price look like when everybody wants in?',
      why: 'Many buyers drive the price up, many sellers drive it down. The herd is always on the unfavourable side.',
      like: 'Buying an umbrella in the rain and sun cream at the beach.',
      spoils: ['m-bubble'],
      source: src.moneyHabits,
    },
    {
      id: 'mo-he-home', topic: 'money', after: 'money-head', kind: 'multi', level: 2, know: 'new',
      prompt: 'Somebody puts all their savings into shares of their own employer. What speaks against it? Select all.',
      options: [
        { text: 'If the company goes bankrupt, job and savings are gone together', ok: true },
        { text: 'It is a single company, so nothing is spread', ok: true },
        { text: 'Own shares are forbidden for employees', no: 'As a rule they are allowed, and many companies even offer them.' },
        { text: 'You know the company too well', no: 'Knowing it does no harm. Feeling safe because of it does.' },
      ],
      hint: 'What depends on this one company?',
      why: 'Two important things hang on one thread. A small part can be all right, but not everything.',
      like: 'The house key, the car key and the spare keys on one ring.',
      source: src.moneyHabits,
    },
    {
      id: 'mo-he-busy', topic: 'money', after: 'money-head', kind: 'single', level: 1, know: 'new',
      prompt: 'Two people own the same fund. One looks once a year. The other buys and sells every week. Who will probably end up with more?',
      options: [
        { text: 'The one who looks once a year', ok: true },
        { text: 'The one who acts every week, because they work for it', no: 'Each trade can cost money, and the right moment is hard to hit.' },
        { text: 'Both the same, because the fund is the same', no: 'What they do with it is not the same.' },
      ],
      hint: 'What does each trade cost?',
      why: 'Trading all the time costs fees and leads to mistakes in bad moments. Doing nothing is a decision too, and often a good one.',
      like: 'A plant that somebody digs up each week to see whether it has roots.',
      source: src.moneyHabits,
    },
  ],
  facts: [
    { id: 'f-mo-past', topic: 'money', title: 'Last year’s winner', text: 'Many people choose the fund that did best last year and do not look at its fees. The fees are certain for next year. The gain is not.', like: 'You choose the restaurant because of last year’s cook.', source: src.moneyHabits },
    { id: 'f-mo-equal', topic: 'money', title: 'A bit of everything', text: 'Whoever puts the same sum into each fund on offer has not necessarily spread the risk. If four of five are share funds, 80% is in shares.', like: 'A salad with a spoon from each bowl at the buffet. If four of them hold potatoes, it is potato salad.', source: src.moneyHabits },
  ],
}
