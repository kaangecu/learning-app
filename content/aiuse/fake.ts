import { src } from '../sources'
import type { Unit } from '../types'

export const fake: Unit = {
  lesson: {
    id: 'aiuse-fake', topic: 'aiuse', title: 'Real or made up?', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.voiceScam, src.spotAi, src.aiAct],
    check: ['ai-fk-voice', 'ai-fk-money', 'ai-fk-image', 'ai-fk-tool'],
    cards: [
      { kind: 'cover', title: 'Your eyes and ears can be fooled', text: 'AI can copy a voice and invent a photo. You do not need to become a detective. A few habits protect you better than sharp eyes.', like: 'A magician. You will not see the trick, but you can decide not to bet on it.' },
      { kind: 'text', for: 'ai-fk-voice', title: 'A voice is no proof', text: ['A short recording from the internet is enough to copy a voice. Then “your daughter” calls, cries and needs money at once.', 'Hang up. Call the person back on the number that you already have.'], like: 'A letter in a familiar handwriting. You still ask whether they wrote it.' },
      { kind: 'text', for: 'ai-fk-money', title: 'How they want to be paid', text: ['Listen for how the money should be sent. Gift cards, cryptocurrency or a transfer by wire are warning signs, because such money is hard to get back.', 'The second sign is hurry. Whoever may not think for five minutes should think for ten.'], like: 'A shop that takes only cash, only today and only at the back door.' },
      { kind: 'text', for: 'ai-fk-image', title: 'Ask where a picture comes from', text: ['Strange hands and melted details can give a picture away. But they become rarer, so a picture without mistakes proves nothing.', 'Better: search for the picture itself. A reverse image search shows where else it appears, and often who took it.'], like: 'A painting at a flea market. The frame tells you little. The question is who had it before.' },
      { kind: 'text', for: 'ai-fk-tool', title: 'No machine that knows for sure', text: ['There are websites that promise to recognise AI. Fact checkers at Full Fact tested such tools and do not rely on them.', 'Even they often say only “likely”. If you cannot find out, you can still do one thing: not share it.'], like: 'A lie detector. It shows something, but no court should trust it alone.' },
      { kind: 'recap', title: 'What to keep', points: ['A voice on the phone proves nothing. Call back on a known number.', 'Hurry and gift cards are warning signs.', 'Look for the origin of a picture, not only for mistakes in it.', 'If you are not sure, do not share it.'] },
    ],
  },
  questions: [
    {
      id: 'ai-fk-voice', topic: 'aiuse', after: 'aiuse-fake', kind: 'scenario', level: 1, know: 'new',
      prompt: 'Your brother calls from an unknown number. It is his voice. He had an accident and needs money now. What do you do?',
      options: [
        { text: 'Hang up and call him on the number that I have', ok: true },
        { text: 'Ask him something that only he would know, and then pay', no: 'Better than nothing, but much about us is on the internet. Calling back is safer.' },
        { text: 'Pay a small part first', no: 'Then they know that it works, and ask for more.' },
        { text: 'Listen closely to whether it is really his voice', no: 'A copied voice can sound exactly right.' },
      ],
      hint: 'Which way to him do they not control?',
      why: 'You choose the number, so you reach the real person. If he does not answer, ask someone in the family.',
      like: 'The bank is at the door? You walk to the bank yourself.',
      source: src.voiceScam,
    },
    {
      id: 'ai-fk-money', topic: 'aiuse', after: 'aiuse-fake', kind: 'multi', level: 1, know: 'new',
      prompt: 'Which of these should make you suspicious on such a call? Select all.',
      options: [
        { text: 'You should buy gift cards and read out the numbers', ok: true },
        { text: 'It has to happen within the hour', ok: true },
        { text: 'You should not tell anyone', ok: true },
        { text: 'The person asks how you are', no: 'That is just polite.' },
      ],
      hint: 'What stops you from checking, and what cannot be undone?',
      why: 'Hurry and secrecy keep you from asking someone. Gift cards work like cash that is gone.',
      like: 'A salesman who stands between you and the door.',
      source: src.voiceScam,
    },
    {
      id: 'ai-fk-image', topic: 'aiuse', after: 'aiuse-fake', kind: 'single', level: 2, know: 'new',
      prompt: 'A friend sends you a shocking photo. The hands and faces look normal. What tells you most about whether it is real?',
      options: [
        { text: 'Finding out where the photo first appeared', ok: true },
        { text: 'That there are no mistakes in it', no: 'Good fakes have none that you can see.' },
        { text: 'That many people have shared it', no: 'Shocking things spread fast, whether they are true or not.' },
        { text: 'That it is very sharp', no: 'Made-up pictures can be as sharp as you like.' },
      ],
      hint: 'Do not look only at the picture. Look behind it.',
      why: 'A reverse image search shows older copies and the first source. A real event usually has more than one photo and more than one witness.',
      like: 'A rumour. You ask who said it first.',
      source: src.spotAi,
    },
    {
      id: 'ai-fk-tool', topic: 'aiuse', after: 'aiuse-fake', kind: 'single', level: 2, know: 'new', sure: true,
      prompt: 'A website says: “98% certain: not made by AI”. How much is that worth?',
      options: [
        { text: 'Little. Such tools are often wrong', ok: true },
        { text: 'A lot, because 98% is almost certain', no: 'The number looks exact, but nobody guarantees that it is right.' },
        { text: 'A lot, if the website looks serious', no: 'The look of a page says nothing about its results.' },
      ],
      hint: 'Do professional fact checkers rely on them?',
      why: 'Full Fact found such tools unreliable. They look for the origin, for contradictions and for experts, and even then often say only “likely”.',
      like: 'A weather app that shows sun while you stand in the rain.',
      source: src.spotAi,
    },
  ],
  facts: [
    { id: 'f-ai-mark', topic: 'aiuse', title: 'A stamp that you cannot see', text: 'Some AI pictures carry an invisible mark that says where they were made. If it is there, it helps. If it is missing, that proves nothing, because not every tool adds one.', like: 'The watermark in a banknote, only that many notes are printed without one.', source: src.spotAi },
    { id: 'f-ai-label', topic: 'aiuse', title: 'It has to say so', text: 'In the EU, a chatbot has to tell people that they are talking to a machine, and deepfakes have to be labelled. These rules started in August 2026.', like: 'The list of what is in your food. It does not make it healthy, but you can choose.', source: src.aiAct },
  ],
}
