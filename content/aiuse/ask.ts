import { src } from '../sources'
import type { Unit } from '../types'

export const ask: Unit = {
  lesson: {
    id: 'aiuse-ask', topic: 'aiuse', title: 'Ask well, then check', minutes: 5, checked: '2026-12-27',
    sources: [src.askWell, src.hallucinations, src.chatPrivacy],
    check: ['ai-as-better', 'ai-as-example', 'ai-as-know', 'ai-as-private'],
    cards: [
      { kind: 'cover', title: 'Good answers start with you', text: 'You need no secret words. A clear request, as you would write it to a helpful stranger, does most of the work.', like: 'Ordering a cake. “A cake, please” gets you some cake. “Chocolate, for ten, no nuts, by Friday” gets you yours.' },
      {
        kind: 'compare', title: 'The same wish, twice',
        sides: [
          { name: 'Vague', text: '“Write something about our summer party.”', example: 'It has to guess for whom, how long and in what tone.' },
          { name: 'Clear', text: '“Write an invitation to our street’s summer party on 5 July. Friendly, at most 80 words. Many neighbours are over 70.”', example: 'What it is, how long, in what tone and for whom.' },
        ],
        text: 'What you write to a chatbot is called a prompt. Say what you want, for whom, and how it should look. If the answer is too general, your prompt probably was as well.',
        like: 'A note for a babysitter. What you leave out, they have to guess.',
      },
      {
        kind: 'text', title: 'Say why, and show one',
        text: [
          'Give the reason too. “Keep it short, because people read it on the bus” helps more than “keep it short”.',
          'If you have a special style in mind, paste one example. Often one is enough.',
          'If the job is large, take it in steps: first the outline, then the text, then the last polish.',
        ],
        like: 'At the hairdresser’s, one photo says more than ten sentences.',
      },
      {
        kind: 'text', title: 'Let it say “I don’t know”',
        text: [
          'Add a sentence such as “If you are not sure, say so.” This makes invented answers less common.',
          'If you want something about a text, paste the text and ask for the exact sentences behind each claim. Then you can find them yourself.',
          'Both help, and neither is a guarantee. Check anything that matters in a second place, above all if it is about health, money or law.',
        ],
        like: 'A good colleague says “let me check that”. You have to tell this one that it may.',
      },
      {
        kind: 'text', title: 'What does not belong in a chat',
        text: [
          'The company behind the chatbot can see what you type. It is stored, and it may be used to improve later versions.',
          'So leave out passwords, medical records and what others told you in private. The UK’s cyber security centre advises against writing anything that would cause trouble if it became public.',
          'Often you can ask without the details: “a colleague” works as well as the name.',
        ],
        like: 'A postcard. Most likely nobody cares, but anyone on the way could read it.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Say what, for whom, how long and why.', 'One example shows a style better than many words.', 'Allow “I don’t know”, and ask for the exact sentences.', 'Check what matters. Leave out what is private.'] },
    ],
  },
  questions: [
    {
      id: 'ai-as-better', topic: 'aiuse', after: 'aiuse-ask', kind: 'single', level: 1, know: 'new',
      prompt: 'You need a message to your landlord about a broken heater. Which request will probably work best?',
      options: [
        { text: '“Polite message to my landlord, 5 sentences: the heater has been cold since Monday, and I need a repair date.”', ok: true },
        { text: '“Write the best message in the world to my landlord, make it really, really good.”', no: 'Praise words do not say what should be in it.' },
        { text: '“Heater broken, help.”', no: 'It may explain how to repair a heater.' },
        { text: '“You are a famous writer. Write to my landlord.”', no: 'It still does not know what happened or what you want.' },
      ],
      hint: 'Which one could a stranger write without asking you anything?',
      why: 'It names the reader, the tone, the length, the facts and the goal. Nothing is left to guess.',
      like: 'An address on a parcel. “To my aunt” will not arrive.',
      source: src.askWell,
    },
    {
      id: 'ai-as-example', topic: 'aiuse', after: 'aiuse-ask', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A chatbot writes product texts for your small shop. They are correct, but they do not sound like you. What do you try first?',
      options: [
        { text: 'Paste one of your own texts as an example', ok: true },
        { text: 'Ask for texts that are twice as long', no: 'You get more of the wrong tone.' },
        { text: 'Write “use my style” each time', no: 'It cannot know your style if it has never seen it.' },
      ],
      hint: 'A style is hard to describe and easy to show.',
      why: 'An example shows tone, length and choice of words at once. One is a good start, and you can add more if needed.',
      like: 'You bring the old button to the shop, and do not describe it.',
      source: src.askWell,
    },
    {
      id: 'ai-as-know', topic: 'aiuse', after: 'aiuse-ask', kind: 'multi', level: 2, know: 'new',
      prompt: 'You paste a long contract and ask about the notice period. What makes an invented answer less likely? Select all.',
      options: [
        { text: 'Asking for the exact sentence from the contract', ok: true },
        { text: 'Adding “If it is not in there, say so”', ok: true },
        { text: 'Asking it to answer very confidently', no: 'That changes the tone, not the truth.' },
        { text: 'Not mentioning that it is a contract', no: 'Leaving things out only makes it guess more.' },
      ],
      hint: 'What lets it admit a gap, and what lets you look it up?',
      why: 'It may now say that something is missing, and you can find the quoted sentence yourself. Do look, because a small risk remains.',
      like: 'A pupil who has to give the page number.',
      source: src.hallucinations,
    },
    {
      id: 'ai-as-private', topic: 'aiuse', after: 'aiuse-ask', kind: 'multi', level: 2, know: 'new',
      prompt: 'What should you leave out of a chat with a public chatbot? Select all.',
      options: [
        { text: 'Your online banking password', ok: true },
        { text: 'A friend’s medical report with their name on it', ok: true },
        { text: 'Your company’s secret list of customers', ok: true },
        { text: 'A question about how volcanoes form', no: 'Nobody is harmed if this becomes known.' },
        { text: 'The poem that you want to shorten for a wedding', no: 'It will be read aloud anyway.' },
      ],
      hint: 'Imagine it on a notice board.',
      why: 'The company behind it can see and store what you type, and stored things can leak. Write only what would be all right in public.',
      like: 'A phone call on a full train.',
      source: src.chatPrivacy,
    },
    {
      id: 'ai-as-steps', topic: 'aiuse', after: 'aiuse-ask', kind: 'order', level: 2, know: 'new',
      prompt: 'You write a speech with a chatbot’s help. Put the steps in a sensible order.',
      steps: ['Say who will listen, for how long, and what you want to say', 'Ask for an outline, and change it', 'Ask for the text of each part', 'Read it aloud, and check names and dates'],
      hint: 'Large jobs go better in steps, and the check comes last.',
      why: 'An outline is quick to change. If you first notice at the end that the direction is wrong, everything has to be written again.',
      like: 'A sketch before the painting.',
      source: src.askWell,
    },
  ],
  facts: [
    { id: 'f-ai-why', topic: 'aiuse', title: 'Tell it why', text: 'A reason helps a chatbot with everything that you did not think of. “It will be read aloud” rules out brackets and long lists, without you naming them.', like: '“Wear good shoes” is useful. “We are climbing a mountain” is better.', source: src.askWell },
    { id: 'f-ai-general', topic: 'aiuse', title: 'Bland in, bland out', text: 'If the answer could be for anyone, add what makes your case special: the place, the reader, the length.', like: 'A horoscope fits everybody, because it knows nobody.', source: src.askWell },
    { id: 'f-ai-see', topic: 'aiuse', title: 'Who can read along?', text: 'What you type is visible to the company behind the chatbot. Read its privacy page before you ask something that is sensitive.', like: 'A lawyer must keep your secret. A stranger at the bar need not.', source: src.chatPrivacy },
  ],
}
