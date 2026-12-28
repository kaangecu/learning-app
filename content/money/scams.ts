import { src } from '../sources'
import type { Unit } from '../types'

export const scams: Unit = {
  lesson: {
    id: 'money-scams', topic: 'money', title: 'Too good to be true', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.scamTactics, src.ponzi],
    check: ['mo-sc-promise', 'mo-sc-ponzi', 'mo-sc-chat', 'mo-sc-star'],
    cards: [
      { kind: 'cover', title: 'Clever people fall for it too', text: 'Swindlers do not look for stupid people. They look for a moment when you hope, trust or hurry. Learn their tricks, and you see them coming.', like: 'Pickpockets. They do not take the thickest wallet, but the one whose owner is looking elsewhere.' },
      { kind: 'text', for: 'mo-sc-promise', title: 'Trick 1: a lot, and no risk', text: ['“10% a month, guaranteed.” High gains and no risk do not exist together. The US investor office says it plainly: there is no such thing as guaranteed high returns.', 'You need not find the mistake in the offer. The promise is the mistake.'], like: 'A diet with cake, on which you lose ten kilos.' },
      { kind: 'text', for: 'mo-sc-ponzi', title: 'Trick 2: the first ones are really paid', text: ['In a Ponzi scheme, nothing is invested. The first ones get their “gain” from the money of the newcomers, and tell all their friends about it.', 'When too few new people come, it collapses, and the money is gone.'], like: 'A chain letter. It works wonderfully for those at the top, for a while.' },
      { kind: 'text', for: 'mo-sc-chat', title: 'Trick 3: the nice stranger', text: ['It begins with a message to a “wrong number”, or a friendly chat. For weeks, there is no word about money. Then your new friend mentions how well their investment is doing.', 'The trust was the preparation. Never invest on the advice of somebody you know only from the screen.'], like: 'An angler who feeds the fish for days before there is a hook.' },
      { kind: 'text', for: 'mo-sc-star', title: 'Trick 4: a well-known face', text: ['A star or a politician praises an investment in a video. The video may be faked, or somebody was paid for it.', 'The look of a website and good reviews can be bought too. Check the company with the financial authority of your country, and type in the address yourself.'], like: 'A costume. A white coat does not make a doctor.' },
      { kind: 'recap', title: 'What to keep', points: ['High gain, no risk: stop reading.', 'That others were paid proves nothing.', 'Online friends do not give investment tips.', 'Sleep on it, and ask somebody. Real offers can wait.'] },
    ],
  },
  questions: [
    {
      id: 'mo-sc-promise', topic: 'money', after: 'money-scams', kind: 'single', level: 1, know: 'new',
      prompt: 'Which of these four sentences is the clearest sign of a swindle?',
      options: [
        { text: '“20% a year, and you cannot lose anything”', ok: true },
        { text: '“You could lose part of your money”', no: 'That is honest. Real providers have to say it.' },
        { text: '“This account pays 2%”', no: 'A normal offer. You can still check the bank.' },
        { text: '“Past gains say nothing certain about the future”', no: 'That is true, and a good sign.' },
      ],
      hint: 'Which two things do not go together?',
      why: 'High gains always come with risk. Who denies the risk is hiding it.',
      like: 'A house by the sea for the price of a garage. Before you look at it, you know that something is wrong.',
      source: src.scamTactics,
    },
    {
      id: 'mo-sc-ponzi', topic: 'money', after: 'money-scams', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'A colleague has invested somewhere and has really been paid 500 twice. She recommends it to you. What does this prove?',
      options: [
        { text: 'Only that they have paid so far', ok: true },
        { text: 'That the investment is real', no: 'In a Ponzi scheme, the early ones are paid as well.' },
        { text: 'That your colleague is in on the swindle', no: 'She probably believes in it herself.' },
        { text: 'That you will be paid too', no: 'That depends on how many still come after you.' },
      ],
      hint: 'Where does the money for the first ones come from?',
      why: 'The payments are the best advertising for the swindle. Ask what exactly earns the money, and whether the authority knows the company.',
      like: 'The first players at a rigged table win. The others are supposed to see it.',
      spoils: ['m-ponzi'],
      source: src.ponzi,
    },
    {
      id: 'mo-sc-chat', topic: 'money', after: 'money-scams', kind: 'order', level: 1, know: 'new',
      prompt: 'How does the trick with the nice stranger usually go? Put it in order.',
      steps: ['A message to a “wrong number”', 'Weeks of friendly chats', 'A remark about a great investment', 'You are to pay in more and more', 'The friend is gone, and so is the money'],
      hint: 'Trust first, money later.',
      why: 'The long time without any talk of money is the trick. Later you think: this person never wanted anything from me.',
      like: 'The Trojan horse. First it is a present.',
      source: src.scamTactics,
    },
    {
      id: 'mo-sc-star', topic: 'money', after: 'money-scams', kind: 'multi', level: 2, know: 'new',
      prompt: 'What does NOT prove that an investment is serious? Select all.',
      options: [
        { text: 'A famous actor recommends it in a video', ok: true },
        { text: 'The website looks expensive', ok: true },
        { text: 'It has hundreds of five-star reviews', ok: true },
        { text: 'You find the company in the register of the financial authority', no: 'This is a real clue, if you opened the register yourself.' },
      ],
      hint: 'What can anybody buy or fake?',
      why: 'Faces, websites and reviews are all for sale. An entry in an official register is not, though it is no guarantee either.',
      like: 'A gold frame does not turn a print into a painting.',
      source: src.scamTactics,
    },
  ],
  facts: [
    { id: 'f-mo-smooth', topic: 'money', title: 'Too smooth', text: 'An investment that brings exactly the same gain every month is suspicious. Real ones go up and down.', like: 'Snow without a single track. Has anybody really walked there?', source: src.ponzi },
    { id: 'f-mo-withdraw', topic: 'money', title: 'Try to get it out', text: 'If you cannot take out your own money, or have to pay a fee first, this is a strong warning sign. Do not pay in any more.', like: 'A door that has a handle only on the outside.', source: src.ponzi },
  ],
}
