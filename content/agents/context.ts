import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const context: Unit = {
  lesson: {
    id: 'agent-context', topic: 'agents', title: 'What the model can see', minutes: 5, checked: CHECKED,
    sources: [src.contextWindow, src.contextEng, src.caching],
    check: ['ag-ctx-counts', 'ag-ctx-more', 'ag-ctx-cache', 'ag-ctx-long'],
    cards: [
      { kind: 'cover', title: 'The model works at a desk of fixed size', text: 'That desk is the context window. Your instructions, the tools, every message, every tool result and the reply all have to fit on it.', like: 'An exam where you may use only what is on your table. The library outside does not count.' },
      {
        kind: 'text', title: 'Space is counted in tokens',
        text: [
          'A token is a piece of text, often a part of a word. Models read, write and charge by the token.',
          'A tool result of 10,000 tokens is not read once. It stays in the message list, so you send it again on every later turn.',
          'In an agent with 20 turns, one careless early result can cost more than the rest of the run.',
        ],
        like: 'Luggage on a hike. You do not carry the extra book once, you carry it every kilometre.',
      },
      {
        kind: 'compare', title: 'Full or focused?',
        sides: [
          { name: 'Put everything in', text: 'It fits, so why not?', example: 'Accuracy falls as the window fills. This is called context rot.' },
          { name: 'Put the right things in', text: 'The smallest set that lets the model do the job.', example: 'Less to pay for, and less to get lost in.' },
        ],
        text: 'A bigger window raises the limit. It does not give the model more attention to spend.',
        like: 'Looking for your keys on a tidy desk, or on one with every paper you own.',
      },
      {
        kind: 'code', title: 'Cap what goes in',
        lines: [
          [1, 'const LIMIT = 4000;'],
          [2, 'function fit(text: string) {'],
          [2, '  if (text.length <= LIMIT) return text;'],
          [3, '  const left = text.length - LIMIT;'],
          [3, '  return text.slice(0, LIMIT) +'],
          [4, '    `\\n[${left} more characters. ` +'],
          [4, '    "Search with a narrower term.]";'],
          [2, '}'],
        ],
        steps: [
          'Choose a limit for one tool result. It is measured in characters here, because that is easy to count.',
          'Short results pass through unchanged.',
          'Long ones are cut before they enter the message list. Cutting later is harder, because the model has already used them.',
          'Say that something is missing, and how to get it. A silent cut looks like the whole truth.',
        ],
      },
      {
        kind: 'text', title: 'When the job outgrows the desk',
        text: [
          'Fetch late: keep a file path or a link, and load the content only when it is needed.',
          'Compact: near the limit, summarise the conversation and go on from the summary.',
          'Take notes: let the agent write progress to a file and read it back later.',
          'Hand out work: a sub-agent reads fifty pages in its own window and returns half a page.',
        ],
        like: 'A detective: a card index, a case summary, a notebook, and officers who go and knock on doors.',
      },
      {
        kind: 'text', title: 'Pay less for the part that repeats',
        text: [
          'Each turn sends the same beginning again. With prompt caching, the service keeps that beginning ready and charges less to read it.',
          'It works only while the start is exactly the same. Tools come first, then instructions, then messages.',
          'So put what never changes at the front, and the date or the user’s name at the end.',
        ],
        like: 'Docker layers. Change a line near the top of the Dockerfile, and everything below it is built again.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Everything counts: tools, results and the reply.', 'A result you add now is paid for on every later turn.', 'Choose the smallest useful set, even if more would fit.', 'Keep the start of the prompt unchanged, so it can be cached.'] },
    ],
  },
  questions: [
    {
      id: 'ag-ctx-counts', topic: 'agents', after: 'agent-context', kind: 'multi', level: 1, know: 'new',
      prompt: 'What takes up space in the context window? Select all.',
      options: [
        { text: 'The tool descriptions', ok: true },
        { text: 'Earlier tool results', ok: true },
        { text: 'The reply being written', ok: true },
        { text: 'Everything the model learned in training', no: 'That is built into the model and takes no space here.' },
        { text: 'The code behind your tools', no: 'The model sees only the description and the result. The code stays with you.' },
      ],
      hint: 'Think of what you send, and what comes back.',
      why: 'The whole request counts, and so does the answer. Forty unused tools take space on every turn.',
      like: 'A suitcase. The clothes, the shoes and the charger all count, but what you know does not.',
      spoils: ['window'],
      source: src.contextWindow,
    },
    {
      id: 'ag-ctx-more', topic: 'agents', after: 'agent-context', kind: 'single', level: 2, know: 'new',
      prompt: 'You move to a model with a window five times larger. What should you expect?',
      options: [
        { text: 'More fits, but accuracy can still drop as it fills up', ok: true },
        { text: 'You can send everything you have and no longer need to choose', no: 'Choosing matters as much as before.' },
        { text: 'Answers get better in step with the size', no: 'More text can also bury the part that matters.' },
        { text: 'The model remembers earlier conversations', no: 'It still sees only what you send.' },
      ],
      hint: 'Space and attention are different things.',
      why: 'Recall gets worse as the window fills, which is called context rot. Size does not replace selection.',
      like: 'A bigger fridge. You can store more, and you also find old jars at the back later.',
      spoils: ['rot'],
      source: src.contextWindow,
    },
    {
      id: 'ag-ctx-cache', topic: 'agents', after: 'agent-context', kind: 'bug', level: 4, know: 'new',
      prompt: 'Nothing is ever read from the cache. Tap the line that spoils it.',
      code: 'const system = [\n  { text: "Now: " + new Date() },\n  { text: COMPANY_RULES },\n  { cachePoint: { type: "default" } },\n];',
      lines: [1],
      hint: 'What is different in every request?',
      why: 'The time changes, so the start is never the same twice. Move it after the cache point or into the user’s message.',
      like: 'A Dockerfile that copies a changing file near the top. Everything below it is built again each time.',
      spoils: ['caching'],
      source: src.caching,
    },
    {
      id: 'ag-ctx-long', topic: 'agents', after: 'agent-context', kind: 'scenario', level: 3, know: 'new',
      prompt: 'An agent must compare 60 contracts, and they do not all fit in one window. Which design fits best?',
      options: [
        { text: 'Sub-agents read a few contracts each and return short findings', ok: true },
        { text: 'Send the first contracts that fit', no: 'The rest would be ignored without anyone knowing.' },
        { text: 'Shorten every contract to its first page so that all of them fit', no: 'The clause you need may be on page nine.' },
        { text: 'Send all of them and hope', no: 'If the input is too long, the request is refused.' },
      ],
      hint: 'Who has to read everything, and who needs only the result?',
      why: 'Each sub-agent has a clean window for its reading. The main agent sees only the findings.',
      like: 'An editor with reporters. They read the archives, and the editor reads one page from each.',
      source: src.contextEng,
    },
    {
      id: 'ag-ctx-cost', topic: 'agents', after: 'agent-context', kind: 'output', level: 3, know: 'new',
      prompt: 'A tool result of 3,000 tokens arrives in turn 2 of a 10-turn run. Each later turn sends the whole list. How many tokens does it add in total?',
      code: 'let sent = 0;\nfor (let turn = 3; turn <= 10; turn++)\n  sent += 3000;\nconsole.log(sent);',
      options: [
        { text: '3000', no: 'That would be true if it were sent only once.' },
        { text: '24000', ok: true },
        { text: '30000', no: 'The first two turns did not have it yet.' },
      ],
      hint: 'Count the turns after it arrived.',
      why: 'It is sent in turns 3 to 10, which is eight times. Caching makes the repeats cheaper, but they still take space.',
      like: 'A subscription you forgot. The price looked small, but you pay it every month.',
      source: src.contextWindow,
    },
  ],
  facts: [
    { id: 'f-ctx-hit', topic: 'agents', title: 'Five minutes and a reset', text: 'On Bedrock a cached prompt start lives for five minutes by default. Each use starts the clock again.', like: 'The light in a stairwell. Every time someone moves, it stays on a little longer.', source: src.caching },
    { id: 'f-ctx-small', topic: 'agents', title: 'Too short to cache', text: 'Below a minimum of 512 to 4,096 tokens, depending on the model, nothing is cached. The request still works, and nobody tells you.', like: 'A loyalty card that counts only orders above ten euros.', source: src.caching },
    { id: 'f-ctx-note', topic: 'agents', title: 'Agents can keep a diary', text: 'An agent that writes its progress to a file can start fresh and still know where it was.', like: 'A shift handover in a hospital. The nurse goes home, the notes stay.', source: src.contextEng },
  ],
}
