import { src } from '../sources'
import type { Unit } from '../types'

export const limits: Unit = {
  lesson: {
    id: 'aiuse-limits', topic: 'aiuse', title: 'What AI does badly', minutes: 5, checked: '2026-12-28',
    sources: [src.frontier, src.glossary, src.llmIntro, src.hallucinations],
    check: ['ai-li-edge', 'ai-li-new', 'ai-li-sum', 'ai-li-who'],
    cards: [
      { kind: 'cover', title: 'Brilliant here, wrong next door', text: 'A chatbot can write a fine speech and then fail at something that looks easier. If you know where the edge runs, you save yourself trouble.', like: 'A colleague who speaks six languages and cannot read a map.' },
      {
        kind: 'text', title: 'An edge that you cannot see',
        text: [
          'Researchers gave tasks to more than 700 business consultants. Some had AI, some did not.',
          'With tasks that suited the AI, those who used it finished 12% more and were 25% faster.',
          'With a task just beyond its abilities, those with AI were 19 percentage points less likely to find the right answer. Both tasks looked like normal work to them.',
        ],
        like: 'Ice on a lake. It holds and holds, and nobody has put up a sign where it stops.',
      },
      {
        kind: 'compare', title: 'Rather yes, rather no',
        sides: [
          { name: 'Usually good', text: 'Working with text that you give it.', example: 'Shorten, translate, change the tone, make a list, find ideas.' },
          { name: 'Often weak', text: 'What needs exact facts, exact numbers or knowledge of your life.', example: 'The opening hours today, a long sum, whether your friend will be hurt.' },
        ],
        text: 'Many chatbots now have helpers, such as a web search or a calculator. Then the weak side gets better. Look whether it really used them.',
        like: 'A good cook without a clock. The food is excellent, but do not ask when it will be ready.',
      },
      {
        kind: 'text', title: 'Its knowledge has a date',
        text: [
          'A language model learned from texts up to a certain day. What happened after that, it does not know by itself.',
          'It may not mention this and answer with something old. So for news, prices, laws and opening hours, ask it to search, and look at the page that it links.',
        ],
        like: 'A travel guide from the year before last. The mountains are still right, the restaurants maybe not.',
      },
      {
        kind: 'text', title: 'It answers, but you decide',
        text: [
          'A model does not bear the consequences of its advice. You do.',
          'A simple rule: the more it costs you if the answer is wrong, the more carefully you check. A wrong recipe is annoying. A wrong dose is dangerous.',
        ],
        like: 'A navigation system. If it sends you into the lake, you are still the one behind the wheel.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Good at one task says nothing about the next one.', 'Strong with your text, weak with exact and fresh facts.', 'Its training ended on a certain day.', 'The more a mistake costs, the more you check.'] },
    ],
  },
  questions: [
    {
      id: 'ai-li-edge', topic: 'aiuse', after: 'aiuse-limits', kind: 'single', level: 2, know: 'new', sure: true,
      prompt: 'A chatbot has written you ten excellent letters. What do you know now about how well it plans your budget?',
      options: [
        { text: 'Nothing', ok: true },
        { text: 'It will probably be good at it as well', no: 'With a person this would be a fair guess. With AI it often is not.' },
        { text: 'It will certainly be bad at it', no: 'That does not follow either. You have to try it and check.' },
      ],
      hint: 'Think of the ice on the lake.',
      why: 'The strengths of AI are spread unevenly. In the study, people went wrong exactly because a similar task had gone well.',
      like: 'Someone who sings beautifully may still not be able to repair your car.',
      source: src.frontier,
    },
    {
      id: 'ai-li-new', topic: 'aiuse', after: 'aiuse-limits', kind: 'scenario', level: 2, know: 'new',
      prompt: 'You ask what a train ticket costs. The chatbot names a price, but no link. What do you do?',
      options: [
        { text: 'Look at the railway’s own page', ok: true },
        { text: 'Believe it, because prices rarely change', no: 'Prices change often, and it may never have known this one.' },
        { text: 'Ask again whether it is sure', no: 'It can say yes to that and still be wrong.' },
      ],
      hint: 'Up to which day did it learn?',
      why: 'Without a search, the price comes from old texts or is simply a guess. The railway knows today’s price.',
      like: 'Asking a friend who moved away last year which shop is open now.',
      source: src.glossary,
    },
    {
      id: 'ai-li-sum', topic: 'aiuse', after: 'aiuse-limits', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which jobs suit a chatbot best, if you want little work with checking? Select all.',
      options: [
        { text: 'Make this email of mine half as long', ok: true },
        { text: 'Give me ten names for a cat', ok: true },
        { text: 'Tell me which of my symptoms are harmless', no: 'A mistake here can harm you, and it does not see you.' },
        { text: 'Tell me who won yesterday’s match', no: 'That is newer than its training. It would have to search.' },
        { text: 'Tell me whether my sister is angry with me', no: 'It does not know your sister. Ask her.' },
      ],
      hint: 'Where do you see at once whether it is good?',
      why: 'You know your own email, and you see whether you like a name. The other three need facts that you cannot check in the answer itself.',
      like: 'Tasting soup is easy. Tasting whether the bridge will hold is not.',
      source: src.frontier,
    },
    {
      id: 'ai-li-who', topic: 'aiuse', after: 'aiuse-limits', kind: 'order', level: 2, know: 'new',
      prompt: 'Sort by how carefully you should check the answer. Start with the least care.',
      steps: ['Ideas for a birthday party', 'A recipe for pancakes', 'A summary for tomorrow’s meeting', 'How much of a medicine a child may take'],
      hint: 'What happens if it is wrong?',
      why: 'It is not about how clever the answer sounds. It is about what a mistake would cost you.',
      like: 'You check the parachute more often than the umbrella.',
      source: src.hallucinations,
    },
  ],
  facts: [
    { id: 'f-ai-weak', topic: 'aiuse', title: 'Who gains most', text: 'In the study with the consultants, those who had been weaker before improved by 43% with AI. Those who had been strong improved by 17%.', like: 'Stabilisers on a bicycle help the beginner more than the racing cyclist.', source: src.frontier },
    { id: 'f-ai-similar', topic: 'aiuse', title: 'Everybody has the same idea', text: 'In that study, some of the answers that people wrote with AI were better, but more alike. For something that should surprise, start with your own idea.', like: 'Everybody buys the same furniture. Each room looks nice, and all look the same.', source: src.frontier },
  ],
}
