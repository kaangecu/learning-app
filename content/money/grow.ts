import { src } from '../sources'
import type { Unit } from '../types'

export const grow: Unit = {
  lesson: {
    id: 'money-grow', topic: 'money', title: 'How money grows, and shrinks', minutes: 5, checked: '2026-12-27',
    sources: [src.compound, src.inflation, src.debtFirst],
    check: ['mo-gr-year', 'mo-gr-72', 'mo-gr-real', 'mo-gr-debt'],
    cards: [
      { kind: 'cover', title: 'Time does the work', text: 'Two forces act on your money every year, even while you sleep. One makes it more, the other makes it buy less. These lessons explain how things work. They are not advice for your own case.', like: 'A moving walkway at the airport. Even if you stand still, you do not stay where you are.' },
      {
        kind: 'text', title: 'Interest on interest',
        text: [
          'Interest is what you are paid for lending your money, for example to a bank.',
          'Put 100 in an account with 5% a year. After one year you have 105. In the second year, you earn 5% on 105 and not on 100, so you have 110.25.',
          'This is compound interest: interest on interest. It starts slowly. After 10 years you have about 163, and after 25 years almost 339, without adding anything.',
        ],
        like: 'A snowball. The bigger it is, the more snow sticks with each turn.',
      },
      {
        kind: 'text', title: 'The rule of 72',
        text: [
          'How long until money doubles? Divide 72 by the interest rate. At 6% it takes about 12 years, at 9% about 8.',
          'It is a rough rule that you can do in your head, and it shows how much a small difference in the rate matters over the years.',
        ],
        like: 'Counting the seconds between lightning and thunder. Not exact, but good enough to know how far away it is.',
      },
      {
        kind: 'text', title: 'The force that takes away',
        text: [
          'Prices in general rise over time. This is inflation. The same money then buys less, so its purchasing power falls.',
          'If your account pays 2% and prices rise by 3%, the number on your account grows, but you can buy less with it.',
          'In the euro area, the central bank aims for an inflation of 2% a year over the medium term.',
        ],
        like: 'Walking up an escalator that goes down. Only if you are faster than the steps do you get higher.',
      },
      {
        kind: 'compare', title: 'When interest works against you',
        sides: [
          { name: 'You save', text: 'You receive interest.', example: '1,000 in an account at 2% earns about 20 in a year.' },
          { name: 'You owe', text: 'You pay interest.', example: '1,000 on a credit card at 18% costs about 180 in a year.' },
        ],
        text: 'So the US investor office says that hardly any investment pays off as well as getting rid of expensive debt. If there are several debts, start with the highest rate, and pay the minimum on the others.',
        like: 'A bath with an open drain. First put in the plug, then turn on the tap.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Compound interest pays interest on interest, so time matters most.', '72 divided by the rate gives the years until money doubles.', 'Your money grows only if the interest beats inflation.', 'Expensive debt usually comes before saving.'] },
    ],
  },
  questions: [
    {
      id: 'mo-gr-year', topic: 'money', after: 'money-grow', kind: 'single', level: 2, know: 'new',
      prompt: 'You put 100 in an account at 5% a year and never touch it. Why do you have more than 110 after two years?',
      options: [
        { text: 'In the second year, the first year’s interest earns interest too', ok: true },
        { text: 'The bank raises the rate each year', no: 'The rate stays at 5%.' },
        { text: 'Prices have gone up', no: 'That changes what you can buy, not the number on the account.' },
      ],
      hint: 'On what amount is the second 5% paid?',
      why: '5% of 105 is 5.25, so you have 110.25. The extra 0.25 looks like nothing, but over decades it becomes the larger part.',
      like: 'Rabbits. The young ones have young ones too.',
      spoils: ['m-compound'],
      source: src.compound,
    },
    {
      id: 'mo-gr-72', topic: 'money', after: 'money-grow', kind: 'single', level: 1, know: 'new',
      prompt: 'An investment grows by 6% a year. After about how many years has it doubled?',
      options: [
        { text: '12', ok: true },
        { text: '6', no: 'For that it would have to grow by about 12% a year.' },
        { text: '17', no: 'That would be right without interest on interest: 100 divided by 6.' },
        { text: '72', no: '72 is the number that you divide.' },
      ],
      hint: 'There is a rule with the number 72.',
      why: '72 divided by 6 is 12. The rule gives a good estimate without a calculator.',
      like: 'The rule of thumb for rice: one cup of rice, two cups of water.',
      spoils: ['m-72'],
      source: src.compound,
    },
    {
      id: 'mo-gr-real', topic: 'money', after: 'money-grow', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'Your savings earned 2% this year, and prices rose by 4%. What has happened to your savings?',
      options: [
        { text: 'The number grew, but it buys less than before', ok: true },
        { text: 'They grew by 2%, so you can buy 2% more', no: 'Only if prices had stayed the same.' },
        { text: 'Nothing, because you did not spend anything', no: 'Prices change the value of money that you do not touch as well.' },
        { text: 'The bank took 2% away', no: 'The bank paid you. The prices were faster.' },
      ],
      hint: 'Compare the two speeds.',
      why: 'What counts is what you can buy with it. If prices rise faster than your interest, the purchasing power falls.',
      like: 'You grew two centimetres, but the shelf was moved up by four.',
      spoils: ['m-inflation', 'm-power'],
      source: src.inflation,
    },
    {
      id: 'mo-gr-debt', topic: 'money', after: 'money-grow', kind: 'scenario', level: 2, know: 'new',
      prompt: 'Someone owes 1,000 on a credit card at 18%. Their savings account pays 2%. They get 1,000 as a present. What usually brings them more?',
      options: [
        { text: 'Paying off the card', ok: true },
        { text: 'Putting it all in the savings account', no: 'They would earn about 20 and pay about 180 in a year.' },
        { text: 'Half and half', no: 'The half in the account still earns much less than the card costs.' },
      ],
      hint: 'Which of the two numbers is larger?',
      why: 'Every year without that debt saves about 180. No safe account pays that much. Whether to keep some money for emergencies is a separate question.',
      like: 'Repair the hole in the roof before you buy a larger bucket.',
      source: src.debtFirst,
    },
    {
      id: 'mo-gr-order', topic: 'money', after: 'money-grow', kind: 'order', level: 2, know: 'new',
      prompt: 'Which debt do you attack first, if you follow the rule from the lesson? Put them in order.',
      steps: ['A credit card at 21%', 'An overdrawn account at 12%', 'A car loan at 6%', 'A loan from the family at 0%'],
      hint: 'The size of the debt does not matter for this rule.',
      why: 'The highest rate costs you most for each month that you wait. On the others, you go on paying at least the minimum.',
      like: 'Leaks in a boat. You close the one with the most water coming in.',
      source: src.debtFirst,
    },
  ],
  facts: [
    { id: 'f-mo-early', topic: 'money', title: 'Ten years against twenty-five', text: '100 at 5% a year become about 163 in 10 years, and almost 339 in 25. The growth in the later years is much larger than in the first ones.', like: 'A tree. For years it is a thin stick, and then it suddenly gives shade.', source: src.compound },
    { id: 'f-mo-falling', topic: 'money', title: 'Falling prices are a problem too', text: 'When prices in general fall for a long time, it is called deflation. Companies earn less and may cut wages and jobs, and debts become harder to pay back.', like: 'A sale that never ends. The customers are happy, until the shop closes.', source: src.inflation },
    { id: 'f-mo-card', topic: 'money', title: 'What a card can cost', text: 'The US investor office says that credit cards often ask for 18% interest or more. By the rule of 72, a debt at 18% that nobody pays back doubles in about four years.', like: 'Compound interest, seen from the other side of the counter.', source: src.debtFirst },
  ],
}
