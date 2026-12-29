import { src } from '../sources'
import type { Unit } from '../types'

export const ask: Unit = {
  lesson: {
    id: 'saa-ask', topic: 'saa', title: 'How the exam asks', minutes: 5, checked: '2026-12-29',
    sources: [src.saaGuide, src.saaPage],
    check: ['saa-as-word', 'saa-as-blank', 'saa-as-must', 'saa-as-hard'],
    cards: [
      { kind: 'cover', title: 'One small word decides', text: 'Often two of the four answers would work. The question asks for the cheapest, the fastest or the one with the least work. Find that word first.', like: 'Asking for directions. “The shortest way” and “the way without stairs” are two different answers.' },
      { kind: 'text', title: 'The exam in numbers', text: ['65 questions in 130 minutes, so two minutes for each. 50 of them count. The other 15 are tests of new questions, and nobody tells you which.', 'You pass with 720 of 1,000 points. The points are scaled, so that is not exactly 72%. Only the total counts: a strong part can make up for a weak one.'], like: 'A decathlon. You need enough points in total, not a medal in each event.' },
      {
        kind: 'compare', title: 'Three words, three answers',
        sides: [
          { name: 'Least operational overhead', text: 'Who does the work afterwards? Prefer what AWS runs for you.', example: 'Fargate, and not containers on your own EC2 servers.' },
          { name: 'Most cost-effective', text: 'Cheapest, but it must still do everything that is asked.', example: 'The free gateway endpoint, and not a NAT gateway.' },
          { name: 'Highly available', text: 'It keeps running when one data centre fails.', example: 'Servers in two Availability Zones, and not one large server.' },
        ],
        text: 'The same story with another last sentence has another right answer. So read the last sentence first.',
      },
      { kind: 'text', title: 'Musts and wishes', text: ['A story contains hard conditions: “must not travel over the internet”, “cannot change the code”, “within one minute”. Cross out every answer that breaks one.', 'Only then compare the rest by the word in the last sentence. The cheapest answer is worth nothing if it breaks a must.'], like: 'Looking for a flat. First “dogs allowed”, then the price.' },
      { kind: 'text', title: 'Never leave one empty', text: ['A wrong answer costs no more than an empty one. So guess, mark the question and come back later.', 'If a question says “choose two”, it needs exactly two.'], like: 'A raffle in which the ticket is free.' },
      { kind: 'explain', title: 'In your own words', ask: 'Two answers would both work, and you are not sure. How do you decide without having learned the question by heart?', answer: 'I go back to the ideas. Does one of them break a must? What does each cost in money, work and risk? Then I take the one that is better by the word in the last sentence, and I can say why the other one loses.' },
      { kind: 'recap', title: 'What to keep', points: ['Read the last sentence first.', 'Cross out what breaks a must, then compare the rest.', 'Least overhead usually means: let AWS run it.', 'Guess before you leave a question empty.'] },
    ],
  },
  questions: [
    {
      id: 'saa-as-word', topic: 'saa', after: 'saa-ask', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'A team runs containers around the clock and wants the LEAST operational overhead. Which answer fits?',
      options: [
        { text: 'Run them on Fargate', ok: true },
        { text: 'Run them on EC2 servers and install updates every month', no: 'It works, but the updates are exactly the work they want to avoid.' },
        { text: 'Run them on EC2 servers that update themselves with a script', no: 'Somebody has to look after the script and the servers.' },
        { text: 'Run them on servers in their own data centre', no: 'This is the most work of all.' },
      ],
      hint: 'Three of the answers have a server in them.',
      why: 'On Fargate, AWS looks after the computers under the containers. The other answers would run too, but with more work.',
      like: 'A restaurant, a meal box or your own garden. All three feed you.',
      spoils: ['fargate'], source: src.saaGuide,
    },
    {
      id: 'saa-as-blank', topic: 'saa', after: 'saa-ask', kind: 'single', level: 1, know: 'new',
      prompt: 'One minute is left, and three questions are still empty. What is best?',
      options: [
        { text: 'Pick any answer for all three', ok: true },
        { text: 'Leave them empty, because wrong answers cost points', no: 'They do not. Empty and wrong count the same.' },
        { text: 'Answer only the one that you are sure about', no: 'Then you give two chances away.' },
        { text: 'Leave them empty, because they may be test questions', no: 'You cannot see which questions count.' },
      ],
      hint: 'What does a wrong answer cost?',
      why: 'Empty answers count as wrong, and there is no penalty for guessing.',
      like: 'Throwing the ball at the basket in the last second. Holding on to it scores nothing.',
      source: src.saaGuide,
    },
    {
      id: 'saa-as-hard', topic: 'saa', after: 'saa-ask', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'A job takes three hours, runs once a week as a container and must not be split. Which is the MOST cost-effective answer that works?',
      options: [
        { text: 'A Fargate task that a schedule starts once a week', ok: true },
        { text: 'A Lambda function, because it costs nothing between runs', no: 'True, but it is stopped after 30 minutes at most. It breaks a must.' },
        { text: 'An EC2 server that runs all week', no: 'It works, but you pay for 168 hours and use three.' },
        { text: 'Two EC2 servers in two Availability Zones', no: 'That buys safety nobody asked for.' },
      ],
      hint: 'First cross out what cannot do it at all.',
      why: 'Lambda looks cheapest, but it cannot run for three hours. Of the answers that work, the Fargate task costs money only while it runs.',
      like: 'The cheapest flight is no bargain if it lands in the wrong city.',
      source: src.lambdaLimits,
    },
    {
      id: 'saa-as-last', topic: 'saa', after: 'saa-ask', kind: 'single', level: 1, know: 'new',
      prompt: 'Two answers both solve the problem. What do you do?',
      options: [
        { text: 'Go back to the last sentence and see what it asks for most', ok: true },
        { text: 'Take the one with more services in it', no: 'More parts often mean more cost and more work.' },
        { text: 'Take the newest service', no: 'New is not a requirement in the question.' },
        { text: 'Take the shorter answer', no: 'Length says nothing.' },
      ],
      hint: 'The question has already told you how to compare.',
      why: 'Words such as “cheapest” or “least effort” are there to separate two working answers.',
      like: 'Two good films for tonight. “We have to be in bed by ten” decides.',
      source: src.saaGuide,
    },
    {
      id: 'saa-as-total', topic: 'saa', after: 'saa-ask', kind: 'single', level: 2, know: 'new',
      prompt: 'Someone is weak in the part on costs and strong in the other three. Can they pass?',
      options: [
        { text: 'Yes, only the total has to reach 720', ok: true },
        { text: 'No, each part needs 720 points', no: 'There is no pass mark for a single part.' },
        { text: 'No, each part needs at least half of the points', no: 'There is no such lower limit.' },
        { text: 'Yes, because the part on costs does not count', no: 'It is worth 20% of the score.' },
      ],
      hint: 'Is it a hurdle race or a decathlon?',
      why: 'The parts are added up. A strong part can make up for a weak one.',
      like: 'A school report on which only the average matters.',
      source: src.saaGuide,
    },
    {
      id: 'saa-as-must', topic: 'saa', after: 'saa-ask', kind: 'multi', level: 3, know: 'deeper',
      prompt: '“A clinic stores photos of patients. They must stay in the EU. Doctors would like to open them quickly. The clinic wants the MOST cost-effective solution.” Which statements are right? Choose two.',
      options: [
        { text: 'An answer that copies the files to the USA is out, however cheap it is', ok: true },
        { text: 'Among the answers that keep the files in the EU, the price decides', ok: true },
        { text: 'The fastest answer wins, because doctors are in a hurry', no: 'Speed is a wish here. The last sentence asks for the price.' },
        { text: 'The cheapest answer wins in any case', no: 'Not if it breaks a must.' },
        { text: 'All three wishes weigh the same', no: '“Must” is stronger than “would like”.' },
      ],
      hint: 'Look for “must”, “would like” and the word in capitals.',
      why: 'A must removes answers. The word in capitals puts the rest in order. A wish only helps if two answers are still equal.',
      like: 'Buying shoes: the size is a must, the price decides, and blue would be nice.',
      source: src.saaGuide,
    },
  ],
  facts: [
    { id: 'f-saa-trial', topic: 'saa', title: 'Fifteen questions for nothing', text: '15 of the 65 questions do not count. AWS tries them out for later exams. If one seems very strange, it may be one of them.', like: 'A film studio that shows two endings to a test audience.', source: src.saaGuide },
  ],
}
