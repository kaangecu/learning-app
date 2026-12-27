import { src } from '../sources'
import type { Unit } from '../types'

export const risk: Unit = {
  lesson: {
    id: 'money-risk', topic: 'money', title: 'Risk, eggs and baskets', minutes: 5, checked: '2026-12-27',
    sources: [src.guide, src.allocation, src.fees, src.ponzi],
    check: ['mo-ri-spread', 'mo-ri-promise', 'mo-ri-time', 'mo-ri-fee'],
    cards: [
      { kind: 'cover', title: 'No reward without risk', text: 'Every investment can lose value. You cannot remove the risk, but you can choose how much of it to take, and avoid taking it for nothing.', like: 'Crossing a road. You cannot make it perfectly safe, but you can look both ways.' },
      {
        kind: 'compare', title: 'Owning or lending',
        sides: [
          { name: 'Shares', text: 'You own a small piece of a company.', example: 'If it does well, your piece is worth more. If it fails, it may be worth nothing.' },
          { name: 'Bonds', text: 'You lend money to a state or a company.', example: 'You get interest and later your money back, if they can pay.' },
        ],
        text: 'In the past, shares went up and down most, and grew most over long periods. Bonds were calmer and brought less. Cash is the safest, but inflation eats into it. Who takes more risk hopes for more, but nobody guarantees it.',
        like: 'You own part of a bakery, or you lend the baker money for a new oven.',
      },
      {
        kind: 'text', title: 'Not all eggs in one basket',
        text: [
          'Spreading your money among different investments is called diversification. If one falls, another may hold or rise.',
          'It has to be spread twice: across kinds, such as shares and bonds, and within each kind, such as many companies from different industries.',
          'A fund collects money from many people and buys many investments with it. But look inside: a fund that holds only car makers is not spread very widely.',
        ],
        like: 'An ice cream seller who also sells umbrellas. Whatever the weather, one of the two sells.',
      },
      {
        kind: 'text', title: 'When do you need the money?',
        text: [
          'The years until you need the money are called your time horizon.',
          'With many years to go, you can wait for bad times to pass. If you need the money next year, a fall just before that hits you fully.',
          'The second question is how much loss you can bear without selling in panic. Both together decide how much risk fits.',
        ],
        like: 'Rain on a hike. With the whole day ahead you wait under a tree. If the last bus leaves in ten minutes, you get wet.',
      },
      {
        kind: 'text', title: 'Small fees, large sums',
        text: [
          'Funds and banks ask for a yearly fee, often a small percentage of everything that you hold.',
          'An example from the US investor office: 100,000 grow by 4% a year for 20 years. With a fee of 0.25% you end with about 208,000. With 1% it is about 179,000.',
          'That is 29,000 less, for a difference of three quarters of a percent. What goes to the fee can no longer grow.',
        ],
        like: 'A tap that drips. You do not notice it today, only on the yearly bill.',
      },
      { kind: 'recap', title: 'What to keep', points: ['More possible gain means more possible loss.', 'Diversification works across kinds and within them.', 'The sooner you need the money, the less risk fits.', 'A yearly fee works like compound interest against you.'] },
    ],
  },
  questions: [
    {
      id: 'mo-ri-spread', topic: 'money', after: 'money-risk', kind: 'single', level: 2, know: 'new',
      prompt: 'Which of these is spread most widely?',
      options: [
        { text: 'A fund with shares and bonds from many countries and industries', ok: true },
        { text: 'Shares of ten airlines', no: 'If people fly less, all ten suffer at once.' },
        { text: 'Shares of the company that you work for', no: 'If it does badly, you may lose both your job and your savings.' },
        { text: 'Three funds that all buy the same large technology companies', no: 'Three baskets, but the same eggs.' },
      ],
      hint: 'What could make everything in it fall at once?',
      why: 'What counts is not the number of things, but how different they are. Here kinds, countries and industries all differ.',
      like: 'A football team of eleven goalkeepers has eleven players, but one skill.',
      spoils: ['m-diverse'],
      source: src.allocation,
    },
    {
      id: 'mo-ri-promise', topic: 'money', after: 'money-risk', kind: 'scenario', level: 2, know: 'new',
      prompt: 'Somebody online offers you “12% a year, guaranteed, with no risk”. What do you make of it?',
      options: [
        { text: 'A warning sign: high gains and no risk do not go together', ok: true },
        { text: 'A good chance, because it is guaranteed', no: 'A guarantee is worth only as much as the one who gives it.' },
        { text: 'Fine, if others have already been paid', no: 'In a Ponzi scheme, they are paid with the money of the newcomers.' },
        { text: 'Fine, as long as you invest only a little', no: 'You then lose less, but the offer is still not believable.' },
      ],
      hint: 'Why would anybody pay you that much, if a bank lends for less?',
      why: 'Whoever hopes for more has to accept more risk. Someone who says otherwise is hiding the risk from you.',
      like: 'A new phone for a tenth of the price. You ask yourself what is wrong with it.',
      source: src.ponzi,
    },
    {
      id: 'mo-ri-time', topic: 'money', after: 'money-risk', kind: 'single', level: 2, know: 'new',
      prompt: 'Which of these savings can best cope with large ups and downs?',
      options: [
        { text: 'Money for retirement in 30 years', ok: true },
        { text: 'Money for next year’s wedding', no: 'A fall in spring could not be made up by summer.' },
        { text: 'Money for the rent if you lose your job', no: 'You may need it any day, perhaps on a bad one.' },
        { text: 'Money for the tax bill in three months', no: 'The amount and the date are both fixed.' },
      ],
      hint: 'Who has time to wait?',
      why: 'With 30 years to go, there is time to wait after a fall. The others need the full amount soon.',
      like: 'A sailor on a long voyage can sit out a storm. The ferry has to arrive at noon.',
      spoils: ['m-horizon'],
      source: src.allocation,
    },
    {
      id: 'mo-ri-fee', topic: 'money', after: 'money-risk', kind: 'multi', level: 3, know: 'new', sure: true,
      prompt: 'Two funds hold the same investments. One costs 0.25% a year, the other 1%. What is true? Select all.',
      options: [
        { text: 'Over 20 years, the difference can be tens of thousands on an investment of 100,000', ok: true },
        { text: 'The money that went to fees also stops growing for you', ok: true },
        { text: 'The dearer one must be better', no: 'They hold the same. You only pay more for it.' },
        { text: 'The difference is 0.75% of your money, once', no: 'It is taken again every year.' },
        { text: 'You pay the fee only in years with a gain', no: 'A yearly fee is usually taken in bad years as well.' },
      ],
      hint: 'How often is it taken, and what would the money have done otherwise?',
      why: 'The fee is taken every year, and the money that left can no longer earn anything. In the example from the lesson the gap was about 29,000.',
      like: 'One coffee costs little. One coffee every day for 20 years is a car.',
      source: src.fees,
    },
    {
      id: 'mo-ri-kind', topic: 'money', after: 'money-risk', kind: 'single', level: 1, know: 'new',
      prompt: 'You buy a bond from a company. What are you now?',
      options: [
        { text: 'Someone who has lent it money', ok: true },
        { text: 'Someone who owns a part of it', no: 'That would be a share.' },
        { text: 'Someone who works for it', no: 'No, you have only given it money.' },
        { text: 'Someone who owes it money', no: 'It is the other way round.' },
      ],
      hint: 'Do you own, or do you lend?',
      why: 'A bond is a loan. You receive interest, and at the end your money back, if the company can still pay.',
      like: 'You lend a neighbour money for a van. The van is theirs, the debt is too.',
      spoils: ['m-bond', 'm-share'],
      source: src.guide,
    },
  ],
  facts: [
    { id: 'f-mo-inside', topic: 'money', title: 'Look inside the fund', text: 'A fund is not automatically spread widely. If it buys only one industry, you own many companies with the same weak spot.', like: 'A box of twelve chocolates, all with nuts. Bad luck if you cannot eat nuts.', source: src.allocation },
    { id: 'f-mo-half', topic: 'money', title: 'Half a percent', text: '100,000, growing by 4% a year for 20 years: with a fee of 0.5% you end with about 198,000, and with 1% with about 179,000.', like: 'Two hikers with the same steps, but one has a stone added to the bag each day.', source: src.fees },
    { id: 'f-mo-sleep', topic: 'money', title: 'Can you still sleep?', text: 'Risk tolerance is how much loss you can bear, in your budget and in your head. Two people of the same age can rightly choose differently.', like: 'Chilli. The right amount is not the same for everybody at the table.', source: src.allocation },
  ],
}
