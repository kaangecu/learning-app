import { src } from '../sources'
import type { Unit } from '../types'

export const meant: Unit = {
  lesson: {
    id: 'lang-meant', topic: 'lang', title: 'What is meant but not said', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.cooperative],
    check: ['la-me-between', 'la-me-some', 'la-me-topic', 'la-me-cancel'],
    cards: [
      { kind: 'cover', title: '“Can you pass the salt?”', text: 'If you answer “yes” and do nothing, you have understood each word and missed the point. How do we know what others mean?', like: 'A game of tennis. You do not look at where the ball is, but at where it is going.' },
      { kind: 'text', for: 'la-me-between', title: 'We help each other', text: ['The philosopher Paul Grice noticed that people who talk to each other work together. The listener assumes: what you say is true, is enough, belongs here and is clear.', 'With this help, we can say less than we mean. What is understood without being said is called an implicature.'], like: 'Two people carrying a sofa. Nobody says “now the left foot”, and still it works.' },
      { kind: 'text', for: 'la-me-some', title: '“Some” means “not all”', text: ['“I have eaten some of the biscuits.” You conclude: not all of them. Yet it does not say so.', 'You think: if it had been all, they would have said so. We expect others to say as much as we need.'], like: 'A menu with no prices. You suspect the reason, although nobody has told you.' },
      { kind: 'text', for: 'la-me-topic', title: 'The answer that is beside the point', text: ['“How do you like my new haircut?” “Oh, look, it is raining!”', 'The answer has nothing to do with the question. Because you expect a fitting one, you look for the reason. And you find it.'], like: 'A detour on a drive you know well. You ask yourself at once what is wrong with the direct road.' },
      { kind: 'text', for: 'la-me-cancel', title: 'You can take it back', text: ['“I have eaten some of the biscuits. In fact, all of them.” This is not a contradiction. What was only hinted at can be taken back.', 'What was really said cannot: “I have eaten all the biscuits, but not all” makes no sense.'], like: 'Pencil and ink. A hint is written in pencil.' },
      { kind: 'recap', title: 'What to keep', points: ['We assume that others say what is true, enough, fitting and clear.', 'That is why we can hear what is not said.', 'Whoever says “some” usually lets us hear “not all”.', 'A hint can be taken back, a statement cannot.'] },
    ],
  },
  questions: [
    {
      id: 'la-me-between', topic: 'lang', after: 'lang-meant', kind: 'scenario', level: 1, know: 'new',
      prompt: '“Are you coming to the cinema tonight?” “I have an exam tomorrow.” What does the answer mean?',
      options: [
        { text: 'No', ok: true },
        { text: 'Yes', no: 'It could be, but then a “but” would be missing.' },
        { text: 'Nothing, because it does not answer the question', no: 'It does not say it outright, but you understand it at once.' },
      ],
      hint: 'Why does this person mention the exam at all?',
      why: 'You assume that the exam has something to do with the question. So it must be the reason for a no. This is an implicature.',
      like: 'Somebody looks at their watch. They have said nothing, and still you put on your coat.',
      spoils: ['l-implic'],
      source: src.cooperative,
    },
    {
      id: 'la-me-some', topic: 'lang', after: 'lang-meant', kind: 'single', level: 2, know: 'new',
      prompt: 'A teacher writes: “Some of the pupils passed the exam.” In fact, all of them passed. What has the teacher done?',
      options: [
        { text: 'Said something true, but misled the reader', ok: true },
        { text: 'Lied', no: 'If all have passed, some have passed as well. The sentence is true.' },
        { text: 'Expressed it perfectly', no: 'Everybody will think that some failed.' },
      ],
      hint: 'Is the sentence false? And what does one hear?',
      why: 'The statement is true, but the hint “not all” is false. So one can mislead with the truth.',
      like: 'A photo of the only sunny day of the holiday.',
      source: src.cooperative,
    },
    {
      id: 'la-me-topic', topic: 'lang', after: 'lang-meant', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A letter of reference for a chef says only: “He was always on time, and his handwriting is beautiful.” What do you conclude?',
      options: [
        { text: 'His cooking is probably not good', ok: true },
        { text: 'He is an excellent chef', no: 'Then it would say so. That would be the most important thing.' },
        { text: 'The writer knows nothing about cooking', no: 'Possible, but the first thought is another one.' },
      ],
      hint: 'What would you have expected to read here?',
      why: 'The most important thing is missing, and you ask yourself why. Leaving something out can say more than a sentence.',
      like: 'An empty space on the wall where a picture used to hang.',
      source: src.cooperative,
    },
    {
      id: 'la-me-cancel', topic: 'lang', after: 'lang-meant', kind: 'multi', level: 3, know: 'new',
      prompt: 'Which second sentences are possible without contradicting the first one? Select all.',
      options: [
        { text: '“I have two children. Actually three.”', ok: true },
        { text: '“It is late. But please stay a little longer.”', ok: true },
        { text: '“My cat is dead. But she is alive.”', no: 'Here one statement denies the other.' },
        { text: '“He is taller than me. But he is smaller than me.”', no: 'Both cannot be true.' },
      ],
      hint: 'Is only a hint taken back, or the statement itself?',
      why: '“Two” lets us hear “not more than two”, and “it is late” lets us hear “please go”. Hints can be taken back, facts cannot.',
      like: 'You can rub out the pencil. The ink stays.',
      source: src.cooperative,
    },
  ],
  facts: [
    { id: 'f-la-irony', topic: 'lang', title: 'How irony works', text: '“What lovely weather!”, says somebody in the pouring rain. It is so clearly untrue that you look for what is really meant. The broken rule is the signal.', like: 'Somebody plays a wrong note on purpose, and everybody laughs.', source: src.cooperative },
    { id: 'f-la-maxims', topic: 'lang', title: 'Four rules without a rule book', text: 'Grice named four of them: say what is true, say enough, stick to the topic, and be clear. They describe what we expect, not how we always behave.', like: 'Queuing at the bakery. It is written nowhere, and everybody notices whoever jumps in.', source: src.cooperative },
  ],
}
