import { src } from '../sources'
import type { Unit } from '../types'

export const borrow: Unit = {
  lesson: {
    id: 'money-borrow', topic: 'money', title: 'What a loan really costs', minutes: 5, checked: '2026-12-28',
    sources: [src.loanLength, src.debtFirst],
    check: ['mo-bo-month', 'mo-bo-six', 'mo-bo-compare', 'mo-bo-car'],
    cards: [
      { kind: 'cover', title: '“Only 320 a month”', text: 'The monthly payment is the number that sellers show you. It is not the number that tells you what the loan costs.', like: 'A film trailer. It shows the best scenes, but not how long the film is.' },
      {
        kind: 'text', title: 'Two parts in each payment',
        text: [
          'With each payment you give back a part of what you borrowed, and you pay interest for the rest.',
          'At the start you still owe a lot, so the interest is high. With each month it gets less.',
          'What the loan costs you is the sum of all the interest and fees. The rest you would have paid anyway.',
        ],
        like: 'Rent for money. The longer you keep it, the longer you pay rent.',
      },
      {
        kind: 'compare', title: 'The same car, twice',
        sides: [
          { name: 'Three years', text: '20,000 at 4.75%', example: '597 a month, and 1,498 of interest in total.' },
          { name: 'Six years', text: '20,000 at 4.75%', example: '320 a month, and 3,024 of interest in total.' },
        ],
        text: 'The numbers come from the US consumer office. The longer loan looks almost half as expensive, and in the end it costs twice the interest.',
        like: 'A long way with a gentle slope, against a short steep one. The long one is easier for each step, but you walk further.',
      },
      {
        kind: 'text', title: 'How to compare two offers',
        text: [
          'Do not compare the monthly payments. Ask for three numbers: the yearly rate with all fees, the length, and what you will have paid at the end.',
          'The rate with the fees in it is often called the annual percentage rate, or APR. An offer with low interest and high fees can be dearer than one with higher interest.',
          'Then compare offers with the same length. Otherwise you are comparing apples with pears.',
        ],
        like: 'Cheap flights. Only with the suitcase and the seat do you see what it really costs.',
      },
      {
        kind: 'text', title: 'When the debt is larger than the thing',
        text: [
          'A car loses value quickly, and a long loan shrinks slowly. For a while you may owe more than the car is worth.',
          'If you then have to sell it, you no longer have the car, but still have a debt.',
          'A simple question helps: will I still be paying when the thing is long broken?',
        ],
        like: 'Paying for a holiday when the tan has long gone.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A low monthly payment often means a long loan.', 'Look at what you will have paid at the end.', 'Compare the APR, for the same length.', 'The loan should not live longer than the thing.'] },
    ],
  },
  questions: [
    {
      id: 'mo-bo-month', topic: 'money', after: 'money-borrow', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'A seller says: “I can lower your monthly payment from 458 to 320.” The price and the rate stay the same. What has he done?',
      options: [
        { text: 'He has made the loan longer, and in the end you pay more', ok: true },
        { text: 'He has given you a discount', no: 'The price is the same. A discount would lower it.' },
        { text: 'He has given up his profit', no: 'The lender now earns more interest from you.' },
        { text: 'He has made the loan cheaper', no: 'Each month is cheaper, but there are more of them.' },
      ],
      hint: 'If the sum is the same, what else can change?',
      why: 'The same sum in smaller pieces takes longer, and for each extra month you pay interest.',
      like: 'The cake does not get smaller because you cut it into more slices.',
      source: src.loanLength,
    },
    {
      id: 'mo-bo-six', topic: 'money', after: 'money-borrow', kind: 'single', level: 2, know: 'new',
      prompt: 'You borrow 20,000 at the same rate, once for three years and once for six. How much more interest does the longer loan cost?',
      options: [
        { text: 'About twice as much', ok: true },
        { text: 'The same, because the rate is the same', no: 'The rate counts for each year, and there are twice as many.' },
        { text: 'Less, because the payments are smaller', no: 'Because they are smaller, you owe a lot for longer.' },
        { text: 'About ten times as much', no: 'So bad it is not. In the example it was 3,024 against 1,498.' },
      ],
      hint: 'How long do you keep the money?',
      why: 'Interest is rent for time. Twice the time means about twice the rent.',
      like: 'Parking for six hours costs about twice as much as for three.',
      source: src.loanLength,
    },
    {
      id: 'mo-bo-compare', topic: 'money', after: 'money-borrow', kind: 'multi', level: 2, know: 'new',
      prompt: 'Two banks offer you a loan. Which numbers help you to compare them? Select all.',
      options: [
        { text: 'The yearly rate with all fees', ok: true },
        { text: 'What you will have paid at the end', ok: true },
        { text: 'The length of the loan', ok: true },
        { text: 'The monthly payment alone', no: 'It can be low simply because the loan is long.' },
        { text: 'How friendly the adviser is', no: 'Pleasant, but not a number that you can compare.' },
      ],
      hint: 'Which number can be made pretty by itself?',
      why: 'The three belong together. With the same length, the rate with all fees shows which loan is cheaper.',
      like: 'With yoghurt you look at the price per kilo, not at the picture on the pot.',
      spoils: ['m-apr'],
      source: src.loanLength,
    },
    {
      id: 'mo-bo-car', topic: 'money', after: 'money-borrow', kind: 'scenario', level: 2, know: 'new',
      prompt: 'After two years, somebody still owes 15,000 on a car that is now worth 11,000. They have to sell it. What is left?',
      options: [
        { text: 'A debt of 4,000 and no car', ok: true },
        { text: 'Nothing: with the car, the debt goes too', no: 'The debt belongs to the person, not to the car.' },
        { text: '4,000 in cash', no: 'The other way round. The sale does not cover the debt.' },
      ],
      hint: '11,000 comes in, 15,000 has to go out.',
      why: 'The car lost value faster than the loan shrank. A shorter loan or a larger first payment makes this less likely.',
      like: 'The ice cream has fallen, and you still have to pay for it.',
      source: src.loanLength,
    },
  ],
  facts: [
    { id: 'f-mo-five', topic: 'money', title: 'Better not over five years', text: 'Some experts recommend that a car loan should run for five years or less. With longer ones, it happens more often that the debt is larger than the value of the car.', like: 'Milk and its date. After a while, it is no longer worth what you paid.', source: src.loanLength },
    { id: 'f-mo-extra', topic: 'money', title: 'Small extra payments', text: 'Whoever pays a little more than the minimum each month pays less interest in the end, because the rest of the debt shrinks faster. Ask first whether the bank charges for it.', like: 'Taking two steps at a time. You are upstairs sooner.', source: src.debtFirst },
  ],
}
