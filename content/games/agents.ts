import { src } from '../sources'
import type { Play } from '../types'

export const agentGames: Play[] = [
  {
    id: 'sort-agents', topic: 'agents', title: 'The Sorting Office', about: 'Prompt, tool, search or test?', lesson: 'agent-loop', source: src.agents,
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
    learned: ['Behavior goes into the prompt, actions into tools, knowledge into search.', 'Fixed steps need no agent, and exact rules need no model.', 'An eval does not make the agent better. It tells you whether a change did.'],
    check: ['ag-invoice', 'ag-refund'],
  },
  {
    id: 'fix-agents', topic: 'agents', title: 'The Repair Desk', about: 'Assistants that need several repairs', lesson: 'agent-loop', source: src.agents,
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
          ],
        },
      ],
    },
    learned: ['An assistant can fail in two places at once: what it finds and what it does with it.', 'A prompt asks. Code and people decide.', 'Good error text lets the model correct itself. A limit is for when it cannot.'],
    check: ['ag-error', 'ag-se-code'],
  },
  {
    id: 'brew-agents', topic: 'agents', title: 'Agent Alchemy', about: 'Build an assistant from its parts', lesson: 'agent-rag', source: src.retrieval,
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
]
