import { src } from '../sources'
import type { Unit } from '../types'

export const rules: Unit = {
  lesson: {
    id: 'aiuse-rules', topic: 'aiuse', title: 'When a machine decides about you', minutes: 5, checked: '2026-12-28',
    sources: [src.aiAct, src.llmIntro],
    check: ['ai-ru-level', 'ai-ru-ban', 'ai-ru-tell', 'ai-ru-bias'],
    cards: [
      { kind: 'cover', title: 'AI is not only in the chat', text: 'It also sorts job applications, judges loans and filters spam. How strict the rules are depends on what can happen to people.', like: 'Dogs. A small one may run about in the park, for a large one there are more rules.' },
      {
        kind: 'text', title: 'Four steps of risk',
        text: [
          'The European Union has a law for AI, the AI Act. It does not ask how clever a system is. It asks how much harm it could do.',
          'There are four steps: forbidden, high risk, duty to tell, and hardly any rules.',
          'So the same technology can be free in a game and strictly checked in a hospital.',
        ],
        like: 'Knives. The bread knife is in every kitchen, the surgeon’s is not.',
      },
      {
        kind: 'compare', title: 'Forbidden or only strict?',
        sides: [
          { name: 'Forbidden', text: 'What the EU does not want at all.', example: 'Giving citizens points for good behaviour, or collecting faces from the internet without any aim to build a database.' },
          { name: 'High risk', text: 'Allowed, but with strict duties.', example: 'Sorting applications for a job, judging whether somebody gets a loan, marking exams.' },
        ],
        text: 'With high risk, people have to be able to check and step in. Many of these duties start only in December 2027, because they were moved back in 2026.',
        like: 'Some streets are closed. In others you may drive, but slowly and with a licence.',
      },
      {
        kind: 'text', title: 'They have to tell you',
        text: [
          'Since August 2026, a chatbot in the EU has to say that it is a machine, unless this is obvious.',
          'Deepfakes, which are pictures, sounds or videos that look real but were made or changed by AI, have to be labelled.',
          'Spam filters and games fall under the lowest step. There are no extra rules for them.',
        ],
        like: 'An advert in the newspaper has the word “advertisement” above it.',
      },
      {
        kind: 'text', title: 'Why somebody has to look at it',
        text: [
          'A system learns from the past. If a company hired mostly men for years, it may learn that men fit better.',
          'Nobody wrote this rule, and nobody sees it at first. This is called bias.',
          'If a machine decides something important about you, it is fair to ask: was AI used? Who checked it? Whom can I talk to?',
        ],
        like: 'A child who has seen only white swans believes that there are no others.',
      },
      { kind: 'recap', title: 'What to keep', points: ['The EU sorts AI by what it can do to people.', 'Some uses are forbidden, others need strict checks.', 'A chatbot has to say that it is one.', 'Machines learn bias from the past, so ask who checked it.'] },
    ],
  },
  questions: [
    {
      id: 'ai-ru-level', topic: 'aiuse', after: 'aiuse-rules', kind: 'single', level: 2, know: 'new',
      prompt: 'Two programs use the same kind of AI. One chooses music, the other chooses who is invited to a job interview. How does the EU treat them?',
      options: [
        { text: 'The second one has much stricter rules', ok: true },
        { text: 'The same, because the technology is the same', no: 'The law looks at the use, not at the technology.' },
        { text: 'Both are forbidden', no: 'Both are allowed.' },
        { text: 'The first one is stricter, because more people use it', no: 'Many users alone do not make it dangerous.' },
      ],
      hint: 'What happens to you if it is wrong?',
      why: 'A bad song costs you three minutes, a bad choice may cost you the job. That is why the second counts as high risk.',
      like: 'The same paint: on the garden fence nobody minds, on a toy it is tested.',
      source: src.aiAct,
    },
    {
      id: 'ai-ru-ban', topic: 'aiuse', after: 'aiuse-rules', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which uses does the EU forbid? Select all.',
      options: [
        { text: 'A state gives its citizens points for good behaviour', ok: true },
        { text: 'A bank checks with AI whether you get a loan', no: 'That is high risk, but allowed.' },
        { text: 'A spam filter for your mailbox', no: 'That is the lowest step.' },
        { text: 'A chatbot in an online shop', no: 'Allowed, if it says that it is a machine.' },
      ],
      hint: 'Only one of them treats people like pupils with marks.',
      why: 'This is called social scoring. The EU has forbidden it since February 2025, together with a few other uses.',
      like: 'A teacher who also marks how you behave at home.',
      source: src.aiAct,
    },
    {
      id: 'ai-ru-tell', topic: 'aiuse', after: 'aiuse-rules', kind: 'scenario', level: 1, know: 'new',
      prompt: 'You write to the customer service of a shop in the EU, and an AI answers. What does the shop have to do?',
      options: [
        { text: 'Let me know that it is an AI', ok: true },
        { text: 'Nothing, as long as the answers are right', no: 'You should know whom you are talking to, even if all is right.' },
        { text: 'Ask the EU for permission first', no: 'Nobody needs permission for a shop chatbot.' },
        { text: 'Replace it with a person at once', no: 'The law does not demand that here.' },
      ],
      hint: 'It is about honesty, not about quality.',
      why: 'People should be able to decide how much they rely on it. The rule has applied since August 2026.',
      like: 'The voice on the phone that says “this call is recorded”.',
      source: src.aiAct,
    },
    {
      id: 'ai-ru-bias', topic: 'aiuse', after: 'aiuse-rules', kind: 'single', level: 2, know: 'new',
      prompt: 'A program sorts applications and often puts women further down. Nobody has told it to. Where does it come from?',
      options: [
        { text: 'It learned from old decisions that were unfair', ok: true },
        { text: 'The program has an opinion about women', no: 'It has no opinions. It repeats patterns.' },
        { text: 'It is a coincidence that goes away by itself', no: 'It does not go away as long as the examples stay the same.' },
        { text: 'Computers calculate wrongly', no: 'It calculates correctly, but with unfair examples.' },
      ],
      hint: 'What did it learn from?',
      why: 'Whoever learns from the past also learns its mistakes. That is why people have to check the results.',
      like: 'A recipe with too much salt. Whoever follows it exactly salts too much.',
      spoils: ['u-bias'],
      source: src.llmIntro,
    },
  ],
  facts: [
    { id: 'f-ai-later', topic: 'aiuse', title: 'Laws have a timetable', text: 'The EU’s AI Act came into force in August 2024, but it starts in parts. The bans came first in 2025, and the last strict duties follow in 2028.', like: 'A house that people move into floor by floor.', source: src.aiAct },
    { id: 'f-ai-most', topic: 'aiuse', title: 'Mostly harmless', text: 'For spam filters and AI in video games, the EU’s AI Act has no special rules. They count as minimal risk.', like: 'Nobody needs a licence for a tricycle.', source: src.aiAct },
  ],
}
