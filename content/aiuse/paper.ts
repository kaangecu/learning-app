import { src } from '../sources'
import type { Unit } from '../types'

export const paper: Unit = {
  lesson: {
    id: 'aiuse-paper', topic: 'aiuse', title: 'Help with letters and forms', minutes: 5, checked: '2026-12-28',
    sources: [src.askWell, src.hallucinations, src.chatPrivacy],
    check: ['ai-pa-first', 'ai-pa-black', 'ai-pa-find', 'ai-pa-tone'],
    cards: [
      { kind: 'cover', title: 'The letter that nobody wants to open', text: 'Letters from offices, insurers and landlords are long and dry. This is where a chatbot is really useful, if you do it in the right order.', like: 'A friend who used to work at the office and explains the letter at your kitchen table.' },
      {
        kind: 'text', title: 'First, take out the names',
        text: [
          'Before you paste a letter, replace what points to you: name, address, customer number, account number.',
          'Write [NAME] and [NUMBER] instead. The chatbot understands the letter just as well.',
          'Read the privacy rules for your work as well. Letters from customers are often not yours to share.',
        ],
        like: 'You hand somebody a letter to read and put your thumb over the address.',
      },
      {
        kind: 'text', title: 'Three good questions',
        text: [
          '“Explain this letter to me in simple words.”',
          '“What do they want from me, and by when? Quote the sentence for each point.”',
          '“What is unclear, or what should I ask them?”',
          'The second one is the most important. With the exact sentence you find the place in the letter and see whether it is true.',
        ],
        like: 'With a manual you do not ask “what is in it?”. You ask “which button do I press?”.',
      },
      {
        kind: 'compare', title: 'Let it draft, not send',
        sides: [
          { name: 'What you give', text: 'The facts and your goal.', example: '“I moved out on 31 May. I want my deposit back within 14 days. Polite, but firm, at most 120 words.”' },
          { name: 'What it gives', text: 'A first version.', example: 'You check each date and each sum, and delete what you would never say.' },
        ],
        text: 'Look closely for things that you did not say. A chatbot likes to add a reason or a law that sounds good. If it names a law, look it up or leave it out.',
        like: 'A tailor does the sewing. But you try it on before you go to the wedding.',
      },
      {
        kind: 'text', title: 'When a person is better',
        text: [
          'If you are being sued, if a home or much money is at stake, or if a deadline is running out, talk to somebody who knows the field.',
          'The chatbot still helps: let it write down your questions and put the events in order. Then the appointment is shorter.',
        ],
        like: 'You can put on a plaster yourself. With a broken leg, you prepare what you will tell the doctor.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Take out names and numbers before you paste.', 'Ask what they want and by when, with the exact sentence.', 'Give facts and a goal, and check the draft for additions.', 'If much is at stake, ask a person.'] },
    ],
  },
  questions: [
    {
      id: 'ai-pa-first', topic: 'aiuse', after: 'aiuse-paper', kind: 'order', level: 1, know: 'new',
      prompt: 'A difficult letter from your insurer has arrived. Put the steps in order.',
      steps: ['Replace names and numbers in the text', 'Paste it and ask what they want and by when', 'Look for the quoted sentences in the letter', 'Give your facts and let it draft a reply'],
      hint: 'What cannot be taken back once it is done?',
      why: 'What you have pasted is out of your hands, so the names go first. And only when you have understood the letter does a reply make sense.',
      like: 'First the apron, then the flour.',
      source: src.chatPrivacy,
    },
    {
      id: 'ai-pa-black', topic: 'aiuse', after: 'aiuse-paper', kind: 'multi', level: 1, know: 'new',
      prompt: 'What do you replace before you paste a letter from your bank? Select all.',
      options: [
        { text: 'Your account number', ok: true },
        { text: 'Your name and address', ok: true },
        { text: 'The date by which you must reply', no: 'You need this one. It is why you are asking.' },
        { text: 'The word “bank”', no: 'It points to nobody, and it helps to understand the letter.' },
      ],
      hint: 'What leads to you?',
      why: 'The chatbot needs the content, not who you are. What you have not sent cannot be leaked.',
      like: 'You show the doctor the rash, not your bank card.',
      source: src.chatPrivacy,
    },
    {
      id: 'ai-pa-find', topic: 'aiuse', after: 'aiuse-paper', kind: 'scenario', level: 2, know: 'new',
      prompt: 'The chatbot says that you must reply “within two weeks”. You asked for the exact sentence, and it quotes one. You cannot find it in the letter. What now?',
      options: [
        { text: 'Read the letter yourself for a date, and do not trust the two weeks', ok: true },
        { text: 'Trust it, because a quote is a quote', no: 'It can invent a quote as well.' },
        { text: 'Ask it to quote more politely', no: 'The tone was not the problem.' },
        { text: 'Wait two weeks and see', no: 'The real date may be earlier.' },
      ],
      hint: 'What does it mean that the sentence is missing?',
      why: 'The quote was your test, and it has failed. Good that you looked: this is exactly what the question is for.',
      like: 'A receipt from a shop that does not exist.',
      source: src.hallucinations,
    },
    {
      id: 'ai-pa-tone', topic: 'aiuse', after: 'aiuse-paper', kind: 'scenario', level: 2, know: 'new',
      prompt: 'The draft of your letter to the landlord contains: “According to section 14 of the Housing Act …”. You never mentioned a law. What do you do with it?',
      options: [
        { text: 'Look it up, and delete it if I cannot find it', ok: true },
        { text: 'Leave it in, because it looks professional', no: 'If it is wrong, your whole letter looks weak.' },
        { text: 'Leave it in, because the landlord will not check', no: 'The landlord may well check. And you would be claiming something that you do not know.' },
      ],
      hint: 'Who signs the letter?',
      why: 'It may have invented the section, or it may be from another country. What you cannot check does not belong above your signature.',
      like: 'A witness should say only what they have seen.',
      source: src.hallucinations,
    },
  ],
  facts: [
    { id: 'f-ai-simple', topic: 'aiuse', title: 'Say for whom', text: '“Explain it so that my 80-year-old father understands it” works better than “explain it simply”. A real reader gives the chatbot a measure.', like: 'You choose a present for a person, not for “somebody”.', source: src.askWell },
    { id: 'f-ai-second', topic: 'aiuse', title: 'Let it look for the gaps', text: 'Ask the chatbot about your own draft: “What would the reader still want to know?” It often finds the date or the number that is missing.', like: 'Somebody else sees the spinach between your teeth at once.', source: src.askWell },
  ],
}
