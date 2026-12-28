import { src } from '../sources'
import type { Unit } from '../types'

export const cushion: Unit = {
  lesson: {
    id: 'money-cushion', topic: 'money', title: 'Money for bad days', minutes: 5, checked: '2026-12-28',
    sources: [src.emergency, src.debtFirst],
    check: ['mo-cu-what', 'mo-cu-where', 'mo-cu-start', 'mo-cu-used'],
    cards: [
      { kind: 'cover', title: 'The washing machine will not ask', text: 'Some bills come without a warning. A small reserve turns a crisis into a nuisance.', like: 'The spare wheel in the car. You hope that you will never need it.' },
      {
        kind: 'text', title: 'What it is for',
        text: [
          'An emergency fund is money that you set aside for costs that you did not plan: a repair, a doctor’s bill, a month without wages.',
          'It is not for holidays or presents. Those are not emergencies, because you know that they are coming.',
          'Without a reserve, many people have to borrow, and then the repair costs interest as well.',
        ],
        like: 'A fire extinguisher. You do not use it to water the flowers.',
      },
      {
        kind: 'text', title: 'How much is enough?',
        text: [
          'There is no number that fits everybody. Think of the last surprises: what did they cost?',
          'If your wages change from month to month, or if others depend on you, you need more.',
          'And even a small sum helps. With 300 in reserve, a broken phone is no longer a loan.',
        ],
        like: 'An umbrella. How large it should be depends on where you live, but any umbrella is better than none.',
      },
      {
        kind: 'compare', title: 'Where does it belong?',
        sides: [
          { name: 'Fits', text: 'An account that you can get at quickly.', example: 'A savings account beside your normal one, without a fixed term.' },
          { name: 'Does not fit', text: 'Anything that can lose value or is locked away.', example: 'Shares may have fallen on the very day when the heating breaks.' },
        ],
        text: 'It is meant to be safe and at hand, and not to earn much. A separate account also helps, because you do not spend it by accident.',
        like: 'You keep the first aid kit in the bathroom, not in the bank and not in the lottery.',
      },
      {
        kind: 'text', title: 'Let it happen by itself',
        text: [
          'Set up a transfer for the day after your wages arrive. What you never see, you do not miss.',
          'Unexpected money, such as a tax refund or a present, can go in there too, at least a part of it.',
          'And if you need it: use it without a bad conscience. Then fill it up again.',
        ],
        like: 'Brushing your teeth. Nobody decides that anew each evening.',
      },
      { kind: 'recap', title: 'What to keep', points: ['An emergency fund is for what you could not plan.', 'A small one is much better than none.', 'It must be safe and at hand. Interest comes second.', 'A standing transfer saves without willpower.'] },
    ],
  },
  questions: [
    {
      id: 'mo-cu-what', topic: 'money', after: 'money-cushion', kind: 'multi', level: 1, know: 'new',
      prompt: 'For which of these is an emergency fund meant? Select all.',
      options: [
        { text: 'The boiler breaks down in January', ok: true },
        { text: 'You lose your job', ok: true },
        { text: 'The yearly car insurance is due', no: 'It comes every year, so you can plan for it.' },
        { text: 'A television is on offer today', no: 'A good price is not an emergency.' },
      ],
      hint: 'Could you have known it a year ago?',
      why: 'An emergency comes unplanned and cannot wait. For what comes each year, you put a little aside each month.',
      like: 'The ambulance is for accidents, not for the appointment at the dentist.',
      spoils: ['m-emergency'],
      source: src.emergency,
    },
    {
      id: 'mo-cu-where', topic: 'money', after: 'money-cushion', kind: 'single', level: 2, know: 'new',
      prompt: 'Where is the money for emergencies best kept?',
      options: [
        { text: 'In a savings account that you can use at any time', ok: true },
        { text: 'In shares, because they have grown most in the past', no: 'They can be low exactly when you need the money.' },
        { text: 'In an account that is locked for five years, with better interest', no: 'The washing machine will not wait for five years.' },
        { text: 'At home under the mattress', no: 'It can be stolen, lost or burnt.' },
      ],
      hint: 'It must be there tomorrow, all of it.',
      why: 'Safe and quickly at hand is what counts. That it earns little there is the price for it.',
      like: 'You park the ambulance in front of the door, even if parking further away is cheaper.',
      source: src.emergency,
    },
    {
      id: 'mo-cu-start', topic: 'money', after: 'money-cushion', kind: 'scenario', level: 2, know: 'new',
      prompt: 'Somebody has tried for years to save “what is left at the end of the month”. Nothing is ever left. What is the best change?',
      options: [
        { text: 'A small automatic transfer right after the wages arrive', ok: true },
        { text: 'Wait until the wages rise', no: 'Spending usually rises with them.' },
        { text: 'Decide firmly to be stricter next month', no: 'That was the plan of the last few years.' },
        { text: 'Start only when 1,000 at once is possible', no: 'Then the start never comes. Small sums add up.' },
      ],
      hint: 'When is the most money in the account?',
      why: 'The transfer comes before the spending, and nobody has to decide it again. Even 25 a month are 300 after a year.',
      like: 'You put the biscuits in the cupboard, and not on the desk.',
      source: src.emergency,
    },
    {
      id: 'mo-cu-used', topic: 'money', after: 'money-cushion', kind: 'single', level: 1, know: 'new',
      prompt: 'The car repair has used up your whole emergency fund. What does that mean?',
      options: [
        { text: 'It has done its job, and now I fill it up again', ok: true },
        { text: 'I did something wrong', no: 'No, that is exactly what it was for.' },
        { text: 'Saving does not work', no: 'It worked: you did not have to borrow.' },
      ],
      hint: 'What would have happened without it?',
      why: 'Without the reserve, the repair would have become a debt with interest. Now you simply start filling again.',
      like: 'An airbag that has opened. You are glad, and have a new one fitted.',
      source: src.emergency,
    },
  ],
  facts: [
    { id: 'f-mo-both', topic: 'money', title: 'Reserve or debt first?', text: 'Expensive debt costs more than any savings account brings. Many people still keep a small reserve while they pay it off, so that the next surprise does not go on the card again.', like: 'You bail out the boat, but you keep one life jacket on.', source: src.emergency },
    { id: 'f-mo-split', topic: 'money', title: 'Before it reaches you', text: 'Some employers can send a part of your wages straight to a savings account. You then never see it in your normal account.', like: 'Somebody puts aside a slice of the cake before the guests come.', source: src.emergency },
  ],
}
