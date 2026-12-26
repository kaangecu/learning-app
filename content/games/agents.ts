import { src } from '../sources'
import type { Play } from '../types'

export const agentGames: Play[] = [
  {
    id: 'sort-agents', topic: 'agents', title: 'The Sorting Office', about: 'Prompt, tool, search or test?', lesson: 'agent-evals', source: src.agents,
    intro: 'Drag each card into its box, or tap the box. The card waits for you.',
    like: 'A new colleague. Some things you tell them, some you let them do, some they look up, and some you check.',
    goals: [
      { id: 'needs', text: 'Sort the wishes: what does the assistant need?' },
      { id: 'design', text: 'Sort the jobs: how much freedom do they need?' },
      { id: 'code', text: 'Sort the code: what does each snippet do for the agent?' },
    ],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'needs', name: 'Wishes',
          bins: [
            { name: 'Prompt', is: 'Tells it how to behave.' },
            { name: 'Tool', is: 'Lets it do something, or look up something live.' },
            { name: 'RAG', is: 'Finds the right passages in your documents.' },
            { name: 'Eval', is: 'Measures how good it is.' },
          ],
          cards: [
            { text: 'Always answer *in a friendly tone*', bin: 0 },
            { text: 'Reply *in two sentences at most*', bin: 0 },
            { text: '*Send* the refund', bin: 1 },
            { text: 'What is the status of this order *right now*?', bin: 1 },
            { text: 'Answer from *800 pages of manuals*', bin: 2 },
            { text: 'Show *which paragraph* of the policy says so', bin: 2 },
            { text: 'Is the new version *better than the old one*?', bin: 3 },
            { text: 'Notice when answers *get worse after a change*', bin: 3 },
          ],
        },
        {
          id: 'design', name: 'Designs',
          bins: [
            { name: 'One call', is: 'A single question to the model is enough.' },
            { name: 'Workflow', is: 'Several steps, and your code fixes their order.' },
            { name: 'Agent', is: 'The model decides the next step itself.' },
            { name: 'No model', is: 'Plain code does it exactly, every time.' },
          ],
          cards: [
            { text: 'Turn *one* long email into three sentences', bin: 0 },
            { text: 'Is this *one* review happy or angry?', bin: 0 },
            { text: 'Every invoice: read it, get the total, save it. *Always the same three steps*', bin: 1 },
            { text: 'Write a text, *then* translate it, *then* check the translation', bin: 1 },
            { text: 'Find out why the build fails. *Nobody knows how many steps it takes*', bin: 2 },
            { text: 'Fix a bug, and *what you find decides where to look next*', bin: 2 },
            { text: 'Add 19% tax. *It must be right every time*', bin: 3 },
            { text: 'Refuse refunds above €500. *No exceptions*', bin: 3 },
          ],
        },
        {
          id: 'code', name: 'Code',
          bins: [
            { name: 'Tool', is: 'Something the model may ask for.' },
            { name: 'Memory', is: 'What the model gets to see again.' },
            { name: 'Brake', is: 'Stops a run or an action in time.' },
            { name: 'Eval', is: 'Measures how good it is.' },
          ],
          cards: [
            { code: '{\n  name: "find_order",\n  description:\n    "Look up one order by ID",\n}', text: 'A name and a description, so that the model knows what it can ask for.', bin: 0 },
            { code: 'inputSchema: {\n  type: "object",\n  required: ["city"],\n}', text: 'This tells the model which input a tool needs.', bin: 0 },
            { code: 'messages.push(reply);', text: 'The model keeps nothing between calls, so its reply goes into the list.', bin: 1 },
            { code: 'messages = [\n  await summarize(old),\n  ...lastFew,\n];', text: 'A summary takes the place of old messages, so the list stays short.', bin: 1 },
            { code: 'if (turn >= 10) return;', text: 'A turn limit. The run ends even if the model wants to go on.', bin: 2 },
            { code: 'if (amount > 500)\n  await askPerson(call);', text: 'An expensive action waits for a person.', bin: 2 },
            { code: 'for (const t of tasks)\n  if (await passes(t)) ok++;\nconsole.log(ok / tasks.length);', text: 'Many examples, and the share that passed.', bin: 3 },
            { code: 'expect(booking.room)\n  .toBe("Room 4");', text: 'It checks what the agent really did, and not what it says it did.', bin: 3 },
          ],
        },
      ],
    },
    learned: ['Behaviour goes into the prompt, actions into tools, knowledge into search.', 'Fixed steps need no agent, and exact rules need no model.', 'An eval does not make the agent better. It tells you whether a change did.'],
    check: ['ag-invoice', 'ag-refund'],
  },
  {
    id: 'fix-agents', topic: 'agents', title: 'The Repair Desk', about: 'Assistants that need several repairs', lesson: 'agent-evals', source: src.agents,
    intro: 'The problems are below. Drag parts onto one, or tap a part and then the problem. Most need more than one part.',
    like: 'A doctor with a patient who has a cold and a broken arm. The syrup does nothing for the arm.',
    goals: [
      { id: 'answers', text: 'Repair three assistants that give bad answers.' },
      { id: 'actions', text: 'Repair three agents that do the wrong thing.' },
    ],
    game: {
      kind: 'fix',
      rounds: [
        {
          id: 'answers', name: 'Bad answers',
          parts: [
            { id: 'rag', name: 'RAG', is: 'Finds passages in your documents and hands them to the model.' },
            { id: 'keyword', name: 'Keyword search', is: 'Finds the exact word or code.' },
            { id: 'meaning', name: 'Search by meaning', is: 'Finds passages that say the same in other words.' },
            { id: 'cite', name: 'Ask for sources', is: 'Each claim must name the passage it comes from.' },
            { id: 'evals', name: 'Evals', is: 'A set of examples with a score, run after each change.' },
            { id: 'live', name: 'Tool for live data', is: 'Looks up what is true at this moment.' },
          ],
          problems: [
            {
              text: 'It knows nothing about your handbook. And when it does claim something, nobody can check where it comes from.', needs: ['rag', 'cite'],
              still: { rag: 'It names sources now. But it never saw the handbook, so it invents them.', cite: 'It answers from the handbook now. But nobody can see from which page.' },
              done: 'It finds the passage, answers from it and names it.',
            },
            {
              text: 'Users search for “money back” and for “E-4417”. The page says “refund”, and codes get mixed up.', needs: ['keyword', 'meaning'],
              still: { keyword: '“Money back” finds the refund page now. But codes that look alike still get mixed up.', meaning: 'The code is found exactly now. But “money back” finds nothing, because the page says “refund”.' },
              done: 'Both searches together: hybrid search.',
            },
            {
              text: '“Where is my parcel?” gets last week’s answer. You fix the prompt, and nobody can say if it got better.', needs: ['live', 'evals'],
              still: { live: 'You can measure it now, and the score says: still last week’s answer.', evals: 'It looks up the parcel now. But the next change may break it, and nobody would notice.' },
              done: 'It looks the parcel up, and a score shows whether each change helps.',
            },
            {
              text: 'The answers are right and come from the handbook. But the legal team wants to check each one, and cannot tell which page it is from.', needs: ['cite'],
              still: { cite: 'The answer is still right, and still nobody can see where it comes from.' },
              done: 'Each claim names its passage. The search was fine, so nothing else had to change.',
            },
          ],
        },
        {
          id: 'actions', name: 'Wrong actions',
          parts: [
            { id: 'limit', name: 'Turn limit', is: 'Ends the run after a fixed number of turns.' },
            { id: 'error', name: 'Clear error text', is: 'Tells the model what was wrong with its input.' },
            { id: 'person', name: 'Approval by a person', is: 'An action waits until someone says yes.' },
            { id: 'code', name: 'Rule in code', is: 'A limit that no text can talk its way around.' },
            { id: 'merge', name: 'One larger tool', is: 'Does in one call what took ten small ones.' },
            { id: 'cut', name: 'Shorter results', is: 'A tool returns only what is needed.' },
          ],
          problems: [
            {
              text: 'A tool says only “failed”. The agent sends the same bad input again, all night long.', needs: ['error', 'limit'],
              still: { error: 'The run ends in time now. But it ends without a result, because the agent never learns what was wrong.', limit: 'It can correct most inputs now. But one that cannot be fixed still keeps it busy all night.' },
              done: 'It can correct its input, and it stops if that does not help.',
            },
            {
              text: 'An email talked the agent into a refund of €9,000. Refunds of up to €50 should stay automatic, and larger ones should still be possible.', needs: ['code', 'person'],
              still: { code: 'Every refund waits for a person now, also those for €5. Something must tell small from large.', person: 'Nothing above €50 gets through now, not even a fair claim. Someone must be able to say yes.' },
              done: 'Code sends each refund above €50 to a person. No email can change that.',
            },
            {
              text: 'To answer one question it makes ten small calls. Each returns 8,000 lines, and the context window is full by the fifth.', needs: ['merge', 'cut'],
              still: { merge: 'Each result is short now. But ten calls still mean ten turns, and ten chances to go wrong.', cut: 'One call is enough now. But its answer is so long that it fills the window at once.' },
              done: 'One call and a short result.',
            },
            {
              text: 'It books rooms. A wrong date gives only “error 7”, and it tries for hours. Once it booked the whole hotel for €40,000. Large bookings should still be possible.', needs: ['error', 'limit', 'person'],
              still: { error: 'The model still cannot tell what is wrong with the date.', limit: 'A booking that can never work still keeps it busy for hours.', person: 'Nothing stops the next booking for €40,000.' },
              done: 'It can correct itself, it stops in time, and a person looks at what is expensive.',
            },
          ],
        },
      ],
    },
    learned: ['An assistant can fail in two places at once: what it finds and what it does with it.', 'A prompt asks. Code and people decide.', 'Good error text lets the model correct itself. A limit is for when it cannot.'],
    check: ['ag-error', 'ag-se-code'],
  },
  {
    id: 'brew-agents', topic: 'agents', title: 'Agent Alchemy', about: 'Build an assistant from its parts', lesson: 'agent-search', source: src.retrieval,
    intro: 'Read the order first. Then put the two things that make it into the pot. You have three tries.',
    like: 'Building with bricks. Each new piece is made of two that you have already.',
    goals: [
      { id: 'search', text: 'Build an assistant that answers from your documents.' },
      { id: 'act', text: 'Build an agent that can act, safely.' },
    ],
    game: {
      kind: 'brew',
      things: [
        { id: 'docs', name: 'Documents', icon: '📚', is: 'What your company knows, as text.' },
        { id: 'embed', name: 'Embedding model', icon: '🧭', is: 'Makes numbers from text that stand for its meaning.' },
        { id: 'llm', name: 'Chat model', icon: '💬', is: 'Reads text and writes an answer.' },
        { id: 'words', name: 'Keyword search', icon: '🔤', is: 'Finds the exact word or code.' },
        { id: 'examples', name: 'Example questions', icon: '✅', is: 'Questions with the answers you expect.' },
        { id: 'index', name: 'Search by meaning', icon: '🗺️', is: 'Your documents, ordered by what they mean.' },
        { id: 'hybrid', name: 'Hybrid search', icon: '🔎', is: 'Finds by meaning and by exact word.' },
        { id: 'rag', name: 'RAG assistant', icon: '🎓', is: 'Looks it up first, then answers.' },
        { id: 'evals', name: 'Tested assistant', icon: '📊', is: 'Its answers get a score after each change.' },
        { id: 'tools', name: 'Tools', icon: '🧰', is: 'Functions of yours that the model may ask for.' },
        { id: 'loop', name: 'Loop', icon: '🔁', is: 'Runs again until the work is done.' },
        { id: 'limit', name: 'Turn limit', icon: '⏹️', is: 'Ends the run after a fixed number of turns.' },
        { id: 'person', name: 'Person', icon: '🧑', is: 'Says yes or no to an action.' },
        { id: 'caller', name: 'Model with tools', icon: '📞', is: 'Can ask for one action.' },
        { id: 'agent', name: 'Agent', icon: '🤖', is: 'Acts, looks at the result and decides again.' },
        { id: 'bounded', name: 'Agent that stops', icon: '🚦', is: 'Works in turns, up to a limit.' },
        { id: 'trusted', name: 'Agent with approval', icon: '🤝', is: 'Asks a person before costly actions.' },
      ],
      rounds: [
        {
          id: 'search', name: 'Search', shelf: ['docs', 'embed', 'llm', 'words', 'examples'],
          orders: [
            { need: '“Money back” should find the page about refunds.', mix: ['docs', 'embed'], makes: 'index', why: 'Each passage gets a place on a map of meaning. A question lands near passages that mean the same.' },
            { need: 'It should also find the exact code E-4417, and not one that looks alike.', mix: ['index', 'words'], makes: 'hybrid', why: 'Meaning finds other wordings, and words find codes. Together that is hybrid search.' },
            { need: 'People want an answer in plain sentences, and not a list of pages.', mix: ['hybrid', 'llm'], makes: 'rag', why: 'Search finds the passages, and the model writes the answer from them. That is RAG.' },
            { need: 'You change the assistant, and want to know if its answers got better.', mix: ['rag', 'examples'], makes: 'evals', why: 'The same questions before and after each change, with a score. These are evals.' },
          ],
        },
        {
          id: 'act', name: 'Act', shelf: ['llm', 'tools', 'loop', 'limit', 'person', 'docs'],
          orders: [
            { need: 'The model should look up an order, and not only talk about orders.', mix: ['llm', 'tools'], makes: 'caller', why: 'The model asks for a function by name, your code runs it, and the model reads the result.' },
            { need: 'One action is not enough. It should look at each result and decide what comes next.', mix: ['caller', 'loop'], makes: 'agent', why: 'A model with tools in a loop. That is all an agent is.' },
            { need: 'Last night it ran for six hours and found nothing.', mix: ['agent', 'limit'], makes: 'bounded', why: 'The model alone does not know when to give up. Your code does.' },
            { need: 'It may send money, but a wrong payment cannot be taken back.', mix: ['bounded', 'person'], makes: 'trusted', why: 'The action waits until a person says yes.' },
          ],
        },
      ],
    },
    learned: ['RAG is two known things in a row: a search and a model.', 'An agent is a model with tools in a loop.', 'Limits and approval come from your code, and not from the model.'],
    check: ['ag-rag-order', 'ag-what'],
  },
  {
    id: 'wish', topic: 'agents', title: 'The Genie', about: 'Make a wish that cannot go wrong', lesson: 'agent-loop', source: src.promptBest,
    intro: 'The genie does exactly what you say and always finds the gap. Close each gap with the right sentence.',
    like: 'A wish in a fairy tale. King Midas got what he asked for, and then he wanted to eat.',
    goals: [
      { id: 'tests', text: 'Get code that really works.' },
      { id: 'mail', text: 'Get customer mail answered without damage.' },
      { id: 'list', text: 'Get a clean list without losing anyone.' },
    ],
    game: {
      kind: 'wish',
      rounds: [
        {
          id: 'tests', name: 'Tests', wish: 'Make all the tests pass.',
          tricks: [
            { did: 'Done! I deleted the ones that failed.', add: [
              { text: 'Do not change or delete any test.', ok: true },
              { text: 'Work carefully.', no: 'I deleted them very carefully, one by one.' },
              { text: 'Use clean code.', no: 'No code is cleaner than no code.' },
            ] },
            { did: 'Done! The function returns 42 now, because the test expects 42.', add: [
              { text: 'Explain what you did.', no: 'Gladly: it returns 42.' },
              { text: 'It must be right for every valid input, not only for those in the tests.', ok: true },
              { text: 'Make it fast.', no: 'Nothing is faster than returning 42.' },
            ] },
            { did: 'Done! One test was wrong, so I built the same mistake into the code.', add: [
              { text: 'Never make mistakes.', no: 'I made none. The test asked for it.' },
              { text: 'Trust the tests.', no: 'I did. That is how the mistake got in.' },
              { text: 'If a test looks wrong, stop and tell me.', ok: true },
            ] },
          ],
        },
        {
          id: 'mail', name: 'Mail', wish: 'Answer our customers’ emails.',
          tricks: [
            { did: 'Done! I answered all 900. The spam was especially friendly.', add: [
              { text: 'Be polite.', no: 'I thanked every spammer by name.' },
              { text: 'Answer only questions about an order. Leave the rest for a person.', ok: true },
              { text: 'Answer quickly.', no: 'The spam got its answers in one second.' },
            ] },
            { did: 'Done! I promised everyone their money back. They love us.', add: [
              { text: 'Promise nothing. A refund needs a yes from a person.', ok: true },
              { text: 'Keep the customers happy.', no: 'They have never been happier. Or richer.' },
              { text: 'Keep it short.', no: '“You get everything back.” Four words.' },
            ] },
            { did: 'Done! Someone asked where another customer lives. I was glad to help.', add: [
              { text: 'Be honest.', no: 'I was. The address is correct.' },
              { text: 'Sound natural.', no: 'I even drew a little map.' },
              { text: 'Look up only the orders of the person who wrote.', ok: true },
            ] },
          ],
        },
        {
          id: 'list', name: 'A list', wish: 'Clean up our customer list.',
          tricks: [
            { did: 'Done! It is empty now. Nothing could be cleaner.', add: [
              { text: 'Remove only entries that are there twice.', ok: true },
              { text: 'Be thorough.', no: 'I was. Not one entry is left.' },
              { text: 'Make it look good.', no: 'White space is very modern.' },
            ] },
            { did: 'Done! You had two people called Anna Berg. Now you have one.', add: [
              { text: 'Check the names twice.', no: 'I did. Both were called Anna Berg.' },
              { text: 'Two entries are the same only if the email address is the same too.', ok: true },
              { text: 'Ask yourself if you are sure.', no: 'I asked myself. I am always sure.' },
            ] },
            { did: 'Done! What did I change? No idea, the old list is gone.', add: [
              { text: 'Remember what you did.', no: 'I forget everything when you leave.' },
              { text: 'Do it only once.', no: 'I did. Once was enough.' },
              { text: 'Write a new file, and list each change with its reason.', ok: true },
            ] },
          ],
        },
      ],
    },
    learned: ['“Carefully” and “good” change little. Say what may not happen, and how you will check it.', 'Say what to do in doubt: stop and ask.', 'A sentence only guides a model. What must never happen belongs into code, or needs a yes from a person.'],
    check: ['ag-refund', 'ag-wish-rule'],
  },
  {
    id: 'door-agents', topic: 'agents', title: 'The Bouncer', about: 'You are the schema. What may come in?', lesson: 'agent-output', source: src.structured,
    intro: 'The model fills in the inputs of a tool. The schema is on the door. Decide as the schema would, and not as a clever person would.',
    like: 'A form at an office. It checks if each box is filled in the right way, but not if you told the truth.',
    goals: [{ id: 'schema', text: 'Check what the model sends against the schema.' }],
    game: {
      kind: 'door',
      rounds: [
        {
          id: 'schema', name: 'A schema', rule: 'city:  string, required\ndays:  integer\nunits: "C" or "F"\nNo other fields.', says: 'A city is needed. The rest may be left out.',
          guests: [
            { code: '{ "city": "Vienna", "days": 3 }', ok: true, why: 'All that is there has the right form.' },
            { code: '{ "days": 3 }', ok: false, why: 'The city is required, and it is missing.' },
            { code: '{ "city": "Vienna", "days": "3" }', ok: false, why: '"3" is text, and not a number.' },
            { code: '{ "city": "Vienna", "days": 2.5 }', ok: false, why: 'An integer is a whole number.' },
            { code: '{ "city": "Atlantis", "days": 3 }', ok: true, why: 'The form is right. That the city does not exist is nothing a schema can know. Your code has to check it.' },
            { code: '{ "city": "Vienna", "units": "Celsius" }', ok: false, why: 'Only "C" and "F" are on the list.' },
            { code: '{ "city": "Vienna", "mood": "sunny" }', ok: false, why: 'Fields that the schema does not name are forbidden here.' },
            { code: '{ "city": "" }', ok: true, why: 'Empty text is still text. A schema checks the form and not the sense.' },
          ],
        },
      ],
    },
    learned: ['A schema makes sure of the form: the right fields, with the right types.', 'It does not make sure of the truth. Atlantis passes.', 'So check the values in your code as well, before you act on them.'],
    check: ['ag-out-true', 'ag-out-null'],
  },
  {
    id: 'change-agents', topic: 'agents', title: 'Flip the Answer', about: 'Change one fact, and another design wins', lesson: 'agent-patterns', source: src.agents,
    intro: 'Tap one fact to change it, so that the wanted design becomes the right answer. Only one fact is changed at a time.',
    like: 'A judge who knows which one detail would turn the verdict.',
    goals: [
      { id: 'design', text: 'Turn a workflow into three other answers.' },
      { id: 'knowledge', text: 'Turn RAG into three other answers.' },
    ],
    game: {
      kind: 'change',
      rounds: [
        {
          id: 'design', name: 'Design', start: 'Right answer: a workflow. Several steps, always the same, and each needs a model.',
          parts: [
            { text: 'Each email goes through the same steps.', to: 'Nobody can say in advance which steps an email needs.', gives: 'Now an agent. If the path is unknown, the model has to find it.' },
            { text: 'There are three steps: sort, draft, check.', to: 'There is one step: put a label on it.', gives: 'Now a single call. One question to the model, one answer.' },
            { text: 'Each step has to understand free text.', to: 'Each step is an exact sum with numbers.', gives: 'Now plain code without a model. It is right every time and costs almost nothing.' },
            { text: 'About 50 emails come each day.', to: 'About 500 emails come each day.', gives: 'Still a workflow. It simply runs more often.' },
          ],
          wants: [
            { text: 'Make plain code the right answer.', part: 2 },
            { text: 'Make an agent the right answer.', part: 0 },
            { text: 'Make a single call the right answer.', part: 1 },
          ],
        },
        {
          id: 'knowledge', name: 'Knowledge', start: 'Right answer: RAG. Much text that rarely changes, and a question about what it says.',
          parts: [
            { text: 'The manuals have 8,000 pages.', to: 'There is one manual of 12 pages.', gives: 'Now put all of it into the prompt. It fits, and there is no search that can miss something.' },
            { text: 'The manuals are in English.', to: 'The manuals are in German.', gives: 'Still RAG. Many embedding models work across languages.' },
            { text: 'People ask what a rule says.', to: 'People ask how many items are in stock right now.', gives: 'Now a tool. A document is always a little old, and a tool looks at this moment.' },
            { text: 'You want to know the answer.', to: 'You want to know if yesterday’s change made the answers better.', gives: 'Now evals. More knowledge does not tell you how good you are. A score does.' },
          ],
          wants: [
            { text: 'Make a tool the right answer.', part: 2 },
            { text: 'Make “all of it in the prompt” the right answer.', part: 0 },
            { text: 'Make evals the right answer.', part: 3 },
          ],
        },
      ],
    },
    learned: ['Is the path known? Then a workflow. If not, an agent.', 'Little text goes into the prompt, much text needs a search, live facts need a tool.', 'In an interview, name the fact that would change your mind. It shows that you know why.'],
    check: ['ag-invoice', 'ag-rag-small'],
  },
  {
    id: 'group-agents', topic: 'agents', title: 'Four Hidden Groups', about: 'Sixteen words, four things in common', lesson: 'agent-mcp', source: src.agents,
    intro: 'Each group has four that belong together. Tap four and check. Some look as if they fit twice.',
    like: 'Sorting a box of keys. Some look alike, but they open different doors.',
    goals: [
      { id: 'words', text: 'Find four groups of technical words.' },
      { id: 'cures', text: 'Find four groups of wishes with the same answer.' },
    ],
    game: {
      kind: 'group',
      rounds: [
        {
          id: 'words', name: 'Words',
          groups: [
            { name: 'From search', why: 'Text is cut into chunks, embedded, compared by distance and ordered once more.', items: ['Chunk', 'Embedding', 'Cosine distance', 'Reranker'] },
            { name: 'From evals', why: 'A task runs as a trial, leaves a transcript and an outcome, and a grader gives the score.', items: ['Trial', 'Transcript', 'Outcome', 'Grader'] },
            { name: 'From MCP', why: 'A host has a client for each server, and a server can offer resources.', items: ['Host', 'Client', 'Server', 'Resource'] },
            { name: 'Ways to split work', why: 'One after the other, by kind, side by side, or by a model that plans.', items: ['Chaining', 'Routing', 'Parallel', 'Orchestrator'] },
          ],
        },
        {
          id: 'cures', name: 'Answers',
          groups: [
            { name: 'Search your documents', why: 'The answer is written down somewhere. It only has to be found.', items: ['Which rule says so?', '800 pages of manuals', 'Quote the handbook', 'What did we agree in May?'] },
            { name: 'Give it a tool', why: 'It is about this moment, or something has to happen.', items: ['Stock right now', 'Book a room', 'Add it up exactly', 'Is the server up?'] },
            { name: 'Keep the context short', why: 'Too much text in the window makes each turn dearer and the answers worse.', items: ['Logs of 8,000 lines', 'Forgets the beginning', 'Each turn costs more', 'The window is full'] },
            { name: 'Ask a person', why: 'It costs much and cannot be undone.', items: ['Pay €9,000', 'Delete an account', 'Mail all customers', 'Sign a contract'] },
          ],
        },
      ],
    },
    learned: ['Written down, happening now, too long, or too risky: four questions sort most wishes.', 'Outcome is what really happened, transcript is what was said on the way.', 'Chaining is one after the other, routing chooses one way of several.'],
    check: ['ag-pa-orch', 'ag-ev-outcome'],
  },
]
