import { src } from '../sources'
import type { Unit } from '../types'

export const learn: Unit = {
  lesson: {
    id: 'aiuse-learn', topic: 'aiuse', title: 'Learn with it, not less', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.aiLearning, src.askWell],
    check: ['ai-le-exam', 'ai-le-ask', 'ai-le-feel', 'ai-le-plan'],
    cards: [
      { kind: 'cover', title: 'The answer is not the learning', text: 'A chatbot can be a patient teacher or a very comfortable way to learn nothing. The difference is in how you ask.', like: 'A lift in the gym. You are on the third floor quickly, but your legs are as before.' },
      { kind: 'text', for: 'ai-le-exam', title: 'A test with a thousand pupils', text: ['In Turkey, almost 1,000 pupils practised maths. One group had a chatbot that simply answered. In practice, they did 48% better than those with only their books.', 'Then came the exam without AI. Now they did 17% worse.'], like: 'Riding a bicycle that somebody holds. It goes very well, until they let go.' },
      { kind: 'text', for: 'ai-le-ask', title: 'Ask for a hint', text: ['A third group had a chatbot that gave hints and not solutions. In the exam, they did as well as the others, and in practice much better.', 'You can ask for the same: “Do not tell me the answer. Give me one hint, then wait for my try.”'], like: 'A good teacher answers your question with a smaller question.' },
      { kind: 'text', for: 'ai-le-feel', title: 'It feels like knowing', text: ['The pupils with AI believed that they had learned more than they had. A clear explanation feels like understanding.', 'Test yourself: close the chat and explain it aloud, in your own words. Where you get stuck, there is still a gap.'], like: 'Watching a cooking show. It looks so easy, until you stand in your own kitchen.' },
      { kind: 'text', for: 'ai-le-plan', title: 'Turn the roles round', text: ['Let it question you: “Ask me five questions about this text, one at a time. Tell me after each what was missing.”', 'If you give it the text yourself, it has less reason to invent something.'], like: 'A friend who tests you on your vocabulary. The friend needs only the list.' },
      { kind: 'recap', title: 'What to keep', points: ['A finished answer helps today and not tomorrow.', 'Ask for a hint and try first.', 'Explain it without the chat. Then you know whether you know it.', 'Let the chatbot ask the questions.'] },
    ],
  },
  questions: [
    {
      id: 'ai-le-exam', topic: 'aiuse', after: 'aiuse-learn', kind: 'single', level: 1, know: 'new', sure: true,
      prompt: 'Pupils practised with a chatbot that gave them the answers. How did they do later in the exam without it?',
      options: [
        { text: 'Worse than those who had only books', ok: true },
        { text: 'Better, because they had practised more tasks', no: 'They had solved more tasks, but the chatbot had done the thinking.' },
        { text: 'The same as the others', no: 'That was the group with the hints.' },
      ],
      hint: 'Who did the thinking during practice?',
      why: 'They did 17% worse. What the chatbot does for you, you do not practise.',
      like: 'Somebody else’s jogging does not make you fit.',
      source: src.aiLearning,
    },
    {
      id: 'ai-le-ask', topic: 'aiuse', after: 'aiuse-learn', kind: 'single', level: 1, know: 'new',
      prompt: 'You are learning to work with percentages and get stuck. Which request teaches you most?',
      options: [
        { text: '“Give me one hint for the next step, and wait for my answer.”', ok: true },
        { text: '“Solve this for me.”', no: 'You get the number, but not the skill.' },
        { text: '“Solve this and nine similar ones.”', no: 'Now it has practised ten times, and you not once.' },
        { text: '“Is percentage maths important?”', no: 'Maybe interesting, but it does not help with this task.' },
      ],
      hint: 'After which one do you have to think yourself?',
      why: 'A hint brings you past the obstacle, and you do the step yourself. That is what stays.',
      like: 'Somebody points to the next hold on the climbing wall, but does not pull you up.',
      source: src.aiLearning,
    },
    {
      id: 'ai-le-feel', topic: 'aiuse', after: 'aiuse-learn', kind: 'single', level: 2, know: 'new',
      prompt: 'You read a very clear explanation in the chat. How do you find out whether you have really understood it?',
      options: [
        { text: 'Close the chat and explain it to someone', ok: true },
        { text: 'Read it a second time', no: 'It then feels even more familiar, but that is not the same as knowing.' },
        { text: 'Ask the chatbot whether you have understood it', no: 'It cannot look into your head.' },
        { text: 'Save it for later', no: 'Then your phone knows it.' },
      ],
      hint: 'What would an exam ask of you?',
      why: 'Only when you say it without help do the gaps show. This is also why this app keeps asking you questions.',
      like: 'You know whether you can swim when you let go of the edge.',
      source: src.aiLearning,
    },
    {
      id: 'ai-le-plan', topic: 'aiuse', after: 'aiuse-learn', kind: 'order', level: 2, know: 'new',
      prompt: 'You want to understand a text with the help of a chatbot. Which order teaches you most?',
      steps: ['Read the text yourself', 'Say in your own words what it is about', 'Let the chatbot ask you questions about it', 'Read again the parts that you did not know'],
      hint: 'First you, then the machine, then you again.',
      why: 'The questions work only if there is something in your head already. The mistakes then show you what to read again.',
      like: 'First you cook, then somebody tastes it, then you add salt.',
      source: src.askWell,
    },
  ],
  facts: [
    { id: 'f-ai-guard', topic: 'aiuse', title: 'Hints beat solutions', text: 'In the study from Turkey, the pupils with the chatbot that gave only hints did 127% better in practice. In the exam they were as good as those without AI, and not worse.', like: 'Side rails on a bed. They stop the fall, but you do the sleeping.', source: src.aiLearning },
    { id: 'f-ai-level', topic: 'aiuse', title: 'Say what you know already', text: 'Tell the chatbot your starting point: “I know what a fraction is, but not how to divide one.” Then it does not begin at the beginning, and not above your head.', like: 'In a language school you take a test first, so that you land in the right class.', source: src.askWell },
  ],
}
