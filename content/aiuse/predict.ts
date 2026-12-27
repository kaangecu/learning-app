import { src } from '../sources'
import type { Unit } from '../types'

export const predict: Unit = {
  lesson: {
    id: 'aiuse-predict', topic: 'aiuse', title: 'What happens when you ask a chatbot', minutes: 5, checked: '2026-12-27',
    sources: [src.llmIntro, src.glossary, src.hallucinations],
    check: ['ai-pr-does', 'ai-pr-wrong', 'ai-pr-trust', 'ai-pr-window'],
    cards: [
      { kind: 'cover', title: 'It writes, one small piece at a time', text: 'You type a question and get a fluent answer. Knowing how that answer is made tells you when to rely on it, and when to look twice.', like: 'Driving a car. You need not build an engine, but it helps to know why the brakes take longer in the rain.' },
      {
        kind: 'text', title: 'A very good guesser',
        text: [
          'Behind a chatbot sits a language model. It has read a huge amount of text, and it learned one skill from it: guessing which piece of text comes next.',
          'Such a piece is called a token. It is a word, a part of a word or a single letter or sign.',
          'The model picks a token, adds it to the text, and guesses again. An answer of a whole page is made like this, token by token.',
        ],
        like: 'The word suggestions above your phone’s keyboard, after reading a library.',
      },
      {
        kind: 'compare', title: 'Looking up or making up?',
        sides: [
          { name: 'Search engine', text: 'Finds pages that somebody wrote.', example: 'You see who says it, and can judge the page.' },
          { name: 'Language model', text: 'Writes a new text that fits your question.', example: 'By itself it does not open a page. It writes from what it learned.' },
        ],
        text: 'Many chatbots can also search the web and then show links. Without links, you are reading what the model wrote from its training.',
        like: 'A librarian who hands you the book, against a well-read friend who answers from memory.',
      },
      {
        kind: 'text', title: 'Confident and wrong',
        text: [
          'Sometimes the most fitting next words are not true. The model then writes a wrong date, or a book that does not exist, in the same calm tone as everything else.',
          'This is called a hallucination. Makers can reduce it, but not remove it.',
          'So the tone tells you nothing about the truth. Names, numbers, quotes and links are what you check first.',
        ],
        like: 'A stranger who gives you directions very politely, although they do not know the street.',
      },
      {
        kind: 'text', title: 'It sees only this much',
        text: [
          'While it writes, the model can look back at your conversation. How much text fits is limited, and that limit is called the context window.',
          'It is the model’s working memory. In a very long chat, it can become harder for the model to stay consistent.',
          'For a new subject, start a new chat and say again what matters.',
        ],
        like: 'A desk. Everything on it is at hand, but it holds only so many papers.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A language model guesses the next token, again and again.', 'It writes new text. It does not look up a stored answer.', 'A wrong answer sounds exactly like a right one.', 'It works with what is in the conversation, up to a limit.'] },
    ],
  },
  questions: [
    {
      id: 'ai-pr-does', topic: 'aiuse', after: 'aiuse-predict', kind: 'single', level: 1, know: 'new',
      prompt: 'What does a language model do when it answers you?',
      options: [
        { text: 'It guesses the next piece of text, again and again', ok: true },
        { text: 'It copies the best answer from a list of stored answers', no: 'There is no such list. The text is written new each time.' },
        { text: 'It asks a person at the company', no: 'Nobody sits behind it and types.' },
        { text: 'It opens the page on the internet that fits best', no: 'That is a search engine. Some chatbots can search as well, but it is an extra step.' },
      ],
      hint: 'Think of the suggestions above your phone’s keyboard.',
      why: 'The model adds one token at a time, and each one is a guess at what fits next.',
      like: 'Someone who finishes your sentences, and never stops.',
      spoils: ['u-llm', 'u-token'],
      source: src.llmIntro,
    },
    {
      id: 'ai-pr-wrong', topic: 'aiuse', after: 'aiuse-predict', kind: 'single', level: 2, know: 'new',
      prompt: 'A chatbot recommends a book, with author and year. The book does not exist. What happened?',
      options: [
        { text: 'It wrote something that sounds right but is not true', ok: true },
        { text: 'It wanted to test you', no: 'It has no such plan. It writes what seems to fit.' },
        { text: 'It has a virus', no: 'This happens in a chatbot that works normally.' },
        { text: 'The book was sold out', no: 'Then it would still exist somewhere.' },
      ],
      hint: 'A title, a name and a year always look alike.',
      why: 'It knows very well what a book tip looks like, so it can write a perfect one for a book that nobody wrote. This is a hallucination.',
      like: 'A film set. The house has a door and windows, but nothing behind them.',
      spoils: ['u-halluc'],
      source: src.llmIntro,
    },
    {
      id: 'ai-pr-trust', topic: 'aiuse', after: 'aiuse-predict', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which parts of an answer should you check before you use them? Select all.',
      options: [
        { text: 'The name of a law and its year', ok: true },
        { text: 'A quote from a famous person', ok: true },
        { text: 'The dose of a medicine', ok: true },
        { text: 'A link to a study', ok: true },
        { text: 'Five ideas for a birthday card', no: 'An idea cannot be false. You see at once whether you like it.' },
      ],
      hint: 'Where could something be false, and matter?',
      why: 'Facts can be wrong while sounding right. For ideas and wording, your own taste is the check.',
      like: 'Mushrooms and flowers. You may pick any flower that you like, but you check every mushroom.',
      source: src.hallucinations,
    },
    {
      id: 'ai-pr-window', topic: 'aiuse', after: 'aiuse-predict', kind: 'scenario', level: 2, know: 'new',
      prompt: 'You have used one long chat for weeks, for recipes, a trip and a letter. The answers get muddled. What helps most?',
      options: [
        { text: 'Start a new chat, and say in it what matters for this subject', ok: true },
        { text: 'Write in capital letters', no: 'The old text is still in the way.' },
        { text: 'Ask the same question again until the answer is good', no: 'Each try makes the chat even longer.' },
      ],
      hint: 'What does the model have on its desk?',
      why: 'The model works with the whole conversation, and only a limited amount fits. A new chat holds only what this subject needs.',
      like: 'Clearing the kitchen table before you do your taxes on it.',
      spoils: ['u-window'],
      source: src.glossary,
    },
    {
      id: 'ai-pr-tone', topic: 'aiuse', after: 'aiuse-predict', kind: 'single', level: 1, know: 'new', sure: true,
      prompt: 'An answer is long, friendly and without a single “maybe”. What does this tell you about whether it is true?',
      options: [
        { text: 'Nothing', ok: true },
        { text: 'It is probably true, because it sounds certain', no: 'A wrong answer has the same tone.' },
        { text: 'It is probably false, because it is long', no: 'The length says nothing either.' },
      ],
      hint: 'How does a wrong answer sound?',
      why: 'The model writes true and false sentences in the same way. Only checking tells them apart.',
      like: 'Good handwriting. It makes a letter pleasant to read, not true.',
      source: src.hallucinations,
    },
  ],
  facts: [
    { id: 'f-ai-token', topic: 'aiuse', title: 'It does not read letters', text: 'A model works with tokens: whole words, parts of words, or single signs. A long word may reach it in several pieces.', like: 'Reading a train ticket: you see “Vienna”, not six letters.', source: src.llmIntro },
    { id: 'f-ai-bias', topic: 'aiuse', title: 'It learned from us', text: 'A language model learned from text that people wrote, so it can also repeat their prejudices.', like: 'A child who repeats what is said at the dinner table.', source: src.llmIntro },
    { id: 'f-ai-same', topic: 'aiuse', title: 'Ask twice, read twice', text: 'The same question can get different answers, because there is some chance in the choice of words. If two answers disagree on a fact, check it.', like: 'Asking two passers-by for the way. If they point in different directions, you take out the map.', source: src.glossary },
  ],
}
