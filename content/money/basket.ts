import { src } from '../sources'
import type { Unit } from '../types'

export const basket: Unit = {
  lesson: {
    id: 'money-index', topic: 'money', title: 'Buying the whole market', minutes: 5, checked: '2026-12-28',
    sources: [src.indexFund, src.marketIndex, src.fees],
    check: ['mo-in-what', 'mo-in-lose', 'mo-in-cost', 'mo-in-inside'],
    cards: [
      { kind: 'cover', title: 'You need not find the needle', text: 'Which company will do best in ten years? Hardly anybody knows. There is a way to invest without answering this question. As before: this is general knowledge, not advice.', like: 'You do not guess which horse will win. You own a small part of every horse in the race.' },
      {
        kind: 'text', title: 'First: what is an index?',
        text: [
          'An index is a list of companies with rules for who is on it. One well-known list, the S&P 500, holds about 500 large companies in the USA.',
          'It shows with one number how all of them together are doing. When the news says “the market has risen”, it usually means such a number.',
          'You cannot buy the list itself. It is only a measure.',
        ],
        like: 'The average mark of a school class. It says something about all, but it is not a pupil.',
      },
      {
        kind: 'text', title: 'A fund that follows the list',
        text: [
          'An index fund buys the companies on the list, all or a large part of them. If the index rises by 5%, the fund rises by almost as much.',
          'Nobody has to pick companies. The fund simply follows the list.',
          'The opposite is an active fund. There, people choose what they expect to do better than the market.',
        ],
        like: 'Cooking by a recipe, against a cook who invents something new each day.',
      },
      {
        kind: 'compare', title: 'Following or choosing',
        sides: [
          { name: 'Index fund', text: 'Follows the list.', example: 'Often cheap, because nobody is paid to pick. Never much better than the market.' },
          { name: 'Active fund', text: 'Tries to beat the market.', example: 'Often dearer. It can do better, but also worse.' },
        ],
        text: 'Often does not mean always. There are expensive index funds too, so look at the yearly cost of each fund.',
        like: 'The bus on a fixed route, against a taxi whose driver knows a short cut, or thinks so.',
      },
      {
        kind: 'text', title: 'What it does not protect you from',
        text: [
          'If the whole market falls, the fund falls with it. An index fund spreads your money, but the risk of the market stays.',
          'It also depends on the list. An index with only technology companies is not spread widely, however many names are on it.',
          'So the old questions remain: when do you need the money, and how much loss can you bear?',
        ],
        like: 'All the boats in the harbour. No single one can sink your whole fortune, but the tide goes out for all of them.',
      },
      { kind: 'recap', title: 'What to keep', points: ['An index is a list, and an index fund buys what is on it.', 'You get the market, not more and hardly less.', 'It is often cheap, but look at the cost.', 'If the market falls, it falls too.'] },
    ],
  },
  questions: [
    {
      id: 'mo-in-what', topic: 'money', after: 'money-index', kind: 'single', level: 1, know: 'new',
      prompt: 'What does an index fund do?',
      options: [
        { text: 'It buys the companies on a certain list', ok: true },
        { text: 'It looks for the best company of the year', no: 'That is what an active fund tries.' },
        { text: 'It guarantees a fixed gain', no: 'Nobody can guarantee what the market does.' },
        { text: 'It lends your money to a bank', no: 'That would be more like a savings account.' },
      ],
      hint: 'Does anybody pick there?',
      why: 'It follows the index. What is on the list is in the fund, and nobody has to guess.',
      like: 'A shopping list. You buy what is on it, and do not stand in front of each shelf.',
      spoils: ['m-indexfund', 'm-index'],
      source: src.indexFund,
    },
    {
      id: 'mo-in-lose', topic: 'money', after: 'money-index', kind: 'scenario', level: 2, know: 'new', sure: true,
      prompt: 'You own an index fund with 500 companies. The whole market falls by 20%. What happens to your fund?',
      options: [
        { text: 'It falls by about 20% as well', ok: true },
        { text: 'It hardly falls, because it is spread over 500 companies', no: 'Spreading helps if single companies fall. Here all of them do.' },
        { text: 'It rises, because others sell', no: 'It follows its list, and the list has fallen.' },
        { text: 'The fund makes up for the loss', no: 'It passes on the market as it is, up and down.' },
      ],
      hint: 'What does the fund follow?',
      why: 'It follows the market in both directions. That is why such money should be able to wait for some years.',
      like: 'Rain falls on the whole field. It does not help to stand in many places.',
      source: src.indexFund,
    },
    {
      id: 'mo-in-cost', topic: 'money', after: 'money-index', kind: 'single', level: 2, know: 'new',
      prompt: 'Two index funds follow the same list. One costs 0.1% a year, the other 0.8%. What speaks for the dearer one?',
      options: [
        { text: 'Hardly anything: both hold the same', ok: true },
        { text: 'It will grow faster, because it costs more', no: 'Both follow the same list. The fee is only taken away.' },
        { text: 'It is safer', no: 'If the list falls, both fall.' },
        { text: 'It chooses better companies', no: 'Neither of them chooses.' },
      ],
      hint: 'What do you get for the money?',
      why: 'With the same content, the fee is the difference that you can see in advance. Over many years it becomes a large sum.',
      like: 'The same bottle of water, in the supermarket and at the airport.',
      source: src.fees,
    },
    {
      id: 'mo-in-inside', topic: 'money', after: 'money-index', kind: 'multi', level: 3, know: 'new',
      prompt: 'Which statements about an index of 100 technology companies are right? Select all.',
      options: [
        { text: 'If one company goes bankrupt, you lose only a small part', ok: true },
        { text: 'If the whole industry gets into trouble, almost all of it suffers', ok: true },
        { text: 'With 100 companies, you are spread as widely as you can be', no: 'They all depend on the same industry.' },
        { text: 'The number of companies says how risky it is', no: 'What counts is how different they are.' },
      ],
      hint: 'Many eggs, but how many baskets?',
      why: 'It is spread over companies, but not over industries. Look at the list before you look at the name of the fund.',
      like: 'A choir of a hundred singers in the same bus.',
      spoils: ['m-diverse'],
      source: src.guide,
    },
  ],
  facts: [
    { id: 'f-mo-almost', topic: 'money', title: 'Almost like the index', text: 'An index fund usually ends the year a little below its index, because it has costs and the index has none.', like: 'A copy of a key. It fits, but it is never quite as sharp as the first.', source: src.indexFund },
    { id: 'f-mo-weight', topic: 'money', title: 'Thirty stand for all', text: 'The Dow Jones, an index that is in the news every day, holds only 30 large companies in the USA. So “the market” is sometimes a very short list.', like: 'Asking thirty people in one street what the whole town thinks.', source: src.marketIndex },
  ],
}
