import { src } from '../sources'
import type { Play } from '../types'

export const moneyGames: Play[] = [
  {
    id: 'change-money', topic: 'money', title: 'Flip the Answer', about: 'Change one thing, and the sum tips over', lesson: 'money-borrow', source: src.loanLength,
    intro: 'Tap one line to change it, so that you get what is wanted. Only one line is changed at a time.',
    like: 'A mixing desk. You move one slider and hear at once what it does.',
    goals: [
      { id: 'loan', text: 'Change a loan in three ways.' },
      { id: 'invest', text: 'Change an investment in three ways.' },
    ],
    game: {
      kind: 'change',
      rounds: [
        {
          id: 'loan', name: 'Loan', start: 'You pay 597 a month. In the end, the loan has cost you 1,498 in interest.',
          parts: [
            { text: 'You borrow 20,000.', to: 'You borrow 10,000.', gives: 'You pay 299 a month and 749 in interest. Half the loan, half of everything.' },
            { text: 'You pay it back over three years.', to: 'You pay it back over six years.', gives: 'You pay only 320 a month. But the interest rises to 3,024, about twice as much.' },
            { text: 'The rate is 4.75% a year.', to: 'The rate is 9.5% a year.', gives: 'You pay 641 a month, only a little more. But the interest rises to 3,064.' },
            { text: 'The money is for a red car.', to: 'The money is for a blue car.', gives: 'Nothing changes. A loan does not see colours.' },
          ],
          wants: [
            { text: 'The monthly payment should fall, but you still need the full 20,000.', part: 1 },
            { text: 'Double the interest without changing how long you pay.', part: 2 },
            { text: 'Halve the monthly payment AND the interest.', part: 0 },
          ],
        },
        {
          id: 'invest', name: 'Investment', start: 'One bankrupt company hardly touches you, and a bad year has time to pass.',
          parts: [
            { text: 'Your fund holds 500 companies.', to: 'You hold shares of one company.', gives: 'If it goes bankrupt, all is gone. Nothing is spread any more.' },
            { text: 'You need the money in 20 years.', to: 'You need the money next spring.', gives: 'If the market falls in winter, there is no time to wait for better days.' },
            { text: 'The fund costs 0.2% a year.', to: 'The fund costs 1.5% a year.', gives: 'If the market brings 5% a year, 10,000 grow to about 19,900 in 20 years, and not to 25,500.' },
            { text: 'You look at it once a year.', to: 'You look at it once a month.', gives: 'Nothing changes, as long as you only look and do not trade.' },
          ],
          wants: [
            { text: 'Now one bad winter could spoil your plans.', part: 1 },
            { text: 'Now a single bankruptcy could take everything.', part: 0 },
            { text: 'Now thousands go missing, although the market does the same.', part: 2 },
          ],
        },
      ],
    },
    learned: ['A longer loan lowers the payment and raises the cost.', 'Spreading protects from one bankruptcy, time from one bad year.', 'A small yearly fee becomes a large sum in 20 years.'],
    check: ['mo-bo-month', 'mo-ri-time'],
  },
  {
    id: 'fix-money', topic: 'money', title: 'The Repair Desk', about: 'Money worries that need the right parts', lesson: 'money-cushion', source: src.emergency,
    intro: 'The worries are below. Drag parts onto one, or tap a part and then the worry. Some need more than one part.',
    like: 'A repair shop. A bike with a flat tyre and no brakes needs two different things.',
    goals: [
      { id: 'home', text: 'Repair four everyday money worries.' },
      { id: 'tricks', text: 'Stop four swindles in time.' },
    ],
    game: {
      kind: 'fix',
      rounds: [
        {
          id: 'home', name: 'Everyday',
          parts: [
            { id: 'reserve', name: 'Emergency fund', is: 'A separate account for what you could not plan.' },
            { id: 'auto', name: 'Automatic transfer', is: 'Moves money by itself, right after the wages arrive.' },
            { id: 'spread', name: 'Spreading', is: 'Many different companies and not only one.' },
            { id: 'cheap', name: 'Lower fees', is: 'The same investment for less each year.' },
            { id: 'debt', name: 'Expensive debt first', is: 'Extra money goes to the debt with the highest interest.' },
          ],
          problems: [
            {
              text: 'Each repair ends up on the credit card. And at the end of the month there is never anything left to save.', needs: ['reserve', 'auto'],
              still: { reserve: 'There is still no account where money for repairs waits safely.', auto: 'Saving still depends on what is left at the end of the month, and that is nothing.' },
              done: 'The transfer comes before the spending, and the money waits for the next repair.',
            },
            {
              text: 'All the savings are in shares of the own employer.', needs: ['spread'],
              still: { spread: 'If this one company fails, job and savings are still gone together.' },
              done: 'If one company fails now, most of the money is still there.',
            },
            {
              text: 'Somebody saves at 2% interest and owes money on a card at 18%.', needs: ['debt'],
              still: { debt: 'The card still costs far more than the savings bring in.' },
              done: 'Each amount that you pay back saves 18% interest. No savings account can do that.',
            },
            {
              text: 'A fund holds one industry only, and charges 2% a year for it.', needs: ['spread', 'cheap'],
              still: { spread: 'A single bad year for this industry still hits everything.', cheap: '2% still goes each year, whether the fund rises or falls.' },
              done: 'Spread more widely, and less is lost to fees each year.',
            },
          ],
        },
        {
          id: 'tricks', name: 'Swindles',
          parts: [
            { id: 'call', name: 'Call back', is: 'You hang up and dial the number that you know.' },
            { id: 'register', name: 'Look in the register', is: 'You check the company with the financial authority.' },
            { id: 'night', name: 'Sleep on it', is: 'You decide tomorrow, and ask somebody first.' },
            { id: 'source', name: 'Ask what earns it', is: 'Where exactly does the gain come from?' },
            { id: 'review', name: 'Read the reviews', is: 'What do people write on the internet?' },
          ],
          problems: [
            {
              text: '“This is your bank. Your account is in danger. Tell me the code from your phone.”', needs: ['call'],
              still: { call: 'You still do not know who is really on the line.' },
              done: 'The real bank knows nothing about it. And it never asks for such a code.',
            },
            {
              text: '“Only until midnight!” A company that you have never heard of offers a share in a gold mine.', needs: ['night', 'register'],
              still: { night: 'You are still being hurried, and hurry makes mistakes.', register: 'You still do not know whether this company may sell investments at all.' },
              done: 'The register does not know it. And a real offer would still be there tomorrow.',
            },
            {
              text: 'A colleague gets 3% every month, always the same. Nobody can explain how.', needs: ['source'],
              still: { source: 'It is still open whether the money is earned or simply comes from newcomers.' },
              done: 'There is no answer, and that is the answer. It looks like a Ponzi scheme.',
            },
            {
              text: 'Somebody you know only from chats has a wonderful investment on a website with a serious name. You are to pay in today.', needs: ['register', 'night'],
              still: { register: 'Anybody can put up a website with a serious name. You have not checked the company.', night: 'You are still supposed to pay today, before you can ask anybody.' },
              done: 'The company does not exist, and your sister asks at once: “Have you ever met this person?”',
            },
          ],
        },
      ],
    },
    learned: ['A reserve needs a place and a transfer that fills it by itself.', 'Two dangers at once need two repairs.', 'Against swindles: call back, look it up, sleep on it. Reviews can be bought.'],
    check: ['mo-cu-start', 'mo-sc-star'],
  },
]
