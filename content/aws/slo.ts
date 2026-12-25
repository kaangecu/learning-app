import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const slo: Unit = {
  lesson: {
    id: 'aws-slo', topic: 'aws', title: 'How reliable is enough?', minutes: 5, checked: CHECKED,
    sources: [src.slo],
    check: ['aws-sl-minutes', 'aws-sl-what', 'aws-sl-spent', 'aws-sl-page'],
    cards: [
      { kind: 'cover', title: '100% is the wrong goal', text: 'Each extra nine costs far more than the one before, and at some point nobody notices the difference. So decide how much failure is fine, and use it.', like: 'Trains. You accept two minutes late. Nobody pays ten times as much for thirty seconds.' },
      {
        kind: 'text', title: 'Three words',
        text: [
          'The SLI is what you measure. For example, the share of checkouts that work within one second.',
          'The SLO is the goal for it. For example, 99.9% over 30 days.',
          'The error budget is the rest, here 0.1%. That is about 43 minutes in 30 days in which it may fail.',
        ],
        like: 'A phone plan: the data you have used, the limit of the plan, and what is left for this month.',
      },
      {
        kind: 'compare', title: 'Measure what people feel',
        sides: [
          { name: 'Good', text: 'Seen from the user.', example: 'Did the checkout work, and was it fast?' },
          { name: 'Weak', text: 'Seen from the machine.', example: 'The CPU is at 80%.' },
        ],
        text: 'A busy CPU may be fine, and a calm one may hide a broken page. Nobody has ever complained about your CPU.',
        like: 'A restaurant asks if you liked the food, not how hot the oven was.',
      },
      {
        kind: 'code', title: 'How fast is it burning?',
        lines: [
          [1, 'const GOAL = 0.999;'],
          [1, 'const budget = 1 - GOAL;'],
          [2, 'const burn = ({ failed, total }) =>'],
          [2, '  failed / total / budget;'],
          [3, 'function check(hour, fiveMinutes) {'],
          [3, '  if (burn(hour) > 14.4 &&'],
          [4, '      burn(fiveMinutes) > 14.4)'],
          [3, '    return "wake someone";'],
          [3, '  return "ok";'],
          [3, '}'],
        ],
        steps: [
          'The budget is the share of requests that may fail: 0.001.',
          'The burn rate compares reality with it. At 1, the budget lasts exactly 30 days. At 10, it is gone in 3.',
          'At 14.4, one hour uses 2% of the budget for the month. That is worth waking someone.',
          'Also ask about the last five minutes. If it has stopped burning, let people sleep.',
        ],
      },
      {
        kind: 'text', title: 'Spend it on purpose',
        text: [
          'If there is budget left, ship new things and take a risk.',
          'If it is used up, stop risky releases and work on stability until it recovers. Agree on this rule before you need it.',
          'So the argument “faster or safer?” gets an answer that is not an opinion.',
        ],
        like: 'Pocket money. When it is gone, you do not discuss the ice cream.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Choose a goal below 100%, seen from the user.', 'The budget is what is left for mistakes and changes.', 'Wake people for a fast burn, not for every error.', 'Budget gone: stability first.'] },
    ],
  },
  questions: [
    {
      id: 'aws-sl-minutes', topic: 'aws', after: 'aws-slo', kind: 'output', level: 2, know: 'deeper',
      prompt: 'Your goal is 99% of the minutes in 30 days. How many bad minutes may you have?',
      code: 'const minutes = 30 * 24 * 60;\nconsole.log(minutes / 100);',
      options: [
        { text: '432', ok: true },
        { text: '43.2', no: 'That is the budget for 99.9%.' },
        { text: '4320', no: 'That would be 10% of the month.' },
        { text: '14.4', no: 'That is 1% of one day.' },
      ],
      hint: 'A month of 30 days has 43,200 minutes.',
      why: '1% of 43,200 is 432, a little over seven hours. With one more nine you would have 43 minutes.',
      like: 'Being late for one day in a hundred, or for one in a thousand. The second is a different kind of life.',
      spoils: ['budget'], source: src.slo,
    },
    {
      id: 'aws-sl-what', topic: 'aws', after: 'aws-slo', kind: 'single', level: 2, know: 'deeper',
      prompt: 'Which measure says most about whether a shop is doing its job?',
      options: [
        { text: 'The share of checkouts that work within a second', ok: true },
        { text: 'The average CPU load of all servers', no: 'It can be low while every checkout fails.' },
        { text: 'The number of deployments each week', no: 'It says how often you change things, not how they work.' },
        { text: 'The number of servers that answer a ping within a second', no: 'A server can answer and still show a broken page.' },
      ],
      hint: 'What would a customer notice?',
      why: 'It counts good results from the user’s side. If it is fine, a busy server is not a problem.',
      like: 'Rate a taxi by whether you arrived, not by its engine speed.',
      spoils: ['sli', 'slo'], source: src.slo,
    },
    {
      id: 'aws-sl-spent', topic: 'aws', after: 'aws-slo', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'It is the 12th, and the error budget for the month is used up. A big new feature is ready. What does the team do?',
      options: [
        { text: 'Hold it back, and fix what caused the errors first', ok: true },
        { text: 'Ship it, because the budget is only a number', no: 'Then the goal means nothing, and neither do the next ones.' },
        { text: 'Lower the goal until the budget fits again', no: 'You can change a goal, but not to hide a bad month.' },
        { text: 'Turn off the alarms until the next month begins, and ship it then', no: 'Your users still see the errors.' },
      ],
      hint: 'What was the budget for?',
      why: 'Every release is a risk, and there is no room left for it. Work on stability until the numbers recover.',
      like: 'The fuel light is on. First the petrol station, then the scenic route.',
      spoils: ['budget'], source: src.slo,
    },
    {
      id: 'aws-sl-page', topic: 'aws', after: 'aws-slo', kind: 'single', level: 5, know: 'deeper',
      prompt: 'An alarm wakes someone only if both the last hour and the last five minutes are bad. What are the five minutes for?',
      options: [
        { text: 'To stay quiet when the problem is already over', ok: true },
        { text: 'To notice the problem earlier than the hour does', no: 'Both must be bad, so the short one cannot ring alone.' },
        { text: 'To save money on metrics', no: 'You need one more measure, not one less.' },
        { text: 'To replace the hour once there is enough data', no: 'The hour shows that it is serious. You need both.' },
      ],
      hint: 'Think of an outage that ended half an hour ago.',
      why: 'The hour still looks bad long after the end. The short check tells you if it is still going on.',
      like: 'A smoke alarm that checks if there is still smoke, and not only if you burned toast today.',
      spoils: ['burn'], source: src.slo,
    },
    {
      id: 'aws-sl-burn', topic: 'aws', after: 'aws-slo', kind: 'output', level: 5, know: 'deeper',
      prompt: 'The goal is 99.9%. In the last hour, 20 of 1,000 requests failed. What is the burn rate?',
      code: 'const allowed = 1;   // per 1,000 requests\nconst failed = 20;   // per 1,000 requests\nconsole.log(failed / allowed);',
      options: [
        { text: '20', ok: true },
        { text: '2', no: '2% of the requests failed, but the budget allows only 0.1%.' },
        { text: '1', no: 'That would be exactly as fast as planned.' },
        { text: '0.02', no: 'That is the share of failures, not compared with the budget.' },
      ],
      hint: 'How many times faster than allowed?',
      why: 'You use the budget 20 times as fast as planned. 30 days of budget would be gone in a day and a half.',
      like: 'A phone that should last all day and is at half after 40 minutes.',
      spoils: ['burn', 'budget'], source: src.slo,
    },
  ],
  facts: [
    { id: 'f-aws-nines', topic: 'aws', title: 'What a nine costs you', text: 'In 30 days, 99% allows 7 hours of trouble, 99.9% allows 43 minutes, and 99.99% allows 4 minutes. In 4 minutes nobody has even opened the laptop.', like: 'Holding your breath. The first minute is hard, the second is another sport.', source: src.slo },
    { id: 'f-aws-twowindows', topic: 'aws', title: 'One long look, one short', text: 'Good alarms compare a long period with a short one, a twelfth of it. The long one says “serious”, the short one says “still going on”.', like: 'A doctor asks how you slept this month, and also how you feel right now.', source: src.slo },
  ],
}
