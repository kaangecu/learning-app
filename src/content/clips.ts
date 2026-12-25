import type { TopicId } from './types'

/** Part of a YouTube video. The app stores only this text: the video itself always streams from YouTube. */
export interface Clip {
  id: string
  topic: TopicId
  /** Our name for the idea, not the name of the video. */
  title: string
  video: string
  by: string
  from: string
  /** The whole video: `from` is 0:00 and this is left out. */
  to?: string
  /** Read before watching, so there is something to listen for. */
  ask: string
  /** The answer in our words. It also stands in for the clip when there is no connection. */
  gist: string
  /** Lesson that shows this clip before its questions. */
  lesson?: string
}

export const seconds = (t: string) => t.split(':').reduce((sum, n) => sum * 60 + Number(n), 0)
export const length = (c: Clip) => (c.to ? seconds(c.to) - seconds(c.from) : 0)
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export const clips: Clip[] = [
  {
    id: 'v-loop', topic: 'agents', lesson: 'agent-loop', title: 'The smallest useful agent',
    video: 'D7_ipDqhtwk', by: 'Barry Zhang, Anthropic', from: '5:39', to: '7:46',
    ask: 'Which three parts define an agent?',
    gist: 'The environment it works in, the tools it can use and the system prompt. A model then uses the tools in a loop. Get that working before you speed it up.',
  },
  {
    id: 'v-tools', topic: 'agents', lesson: 'agent-tools', title: 'Arguments a model cannot get wrong',
    video: '96G7FLab8xc', by: 'Jeremiah Lowin, Prefect', from: '18:21', to: '21:44',
    ask: 'What should tool arguments look like?',
    gist: 'Flat, typed and with sensible defaults. One big settings object leaves the model guessing what belongs inside.',
  },
  {
    id: 'v-output', topic: 'agents', lesson: 'agent-output', title: 'How a model is kept to valid JSON',
    video: 'aNmfvN6S_n4', by: 'Rémi Louf, .txt', from: '4:59', to: '7:43',
    ask: 'At which moment is a wrong format ruled out?',
    gist: 'Before each token is picked. Tokens that would break the structure are removed from the choices. The format is then right, but the facts can still be wrong.',
  },
  {
    id: 'v-context', topic: 'agents', lesson: 'agent-context', title: 'Start with cheap clean-up',
    video: 'WP3hjUXd918', by: 'Towards AI', from: '8:51', to: '11:55',
    ask: 'What can you trim before asking a model to summarise?',
    gist: 'Shorten old tool output and drop the oldest turns. Both are plain code. Summarising costs an extra model call, so it comes later.',
  },
  {
    id: 'v-faith', topic: 'agents', lesson: 'agent-rag', title: 'Two numbers for a search answer',
    video: 'y2Drx0SDZLo', by: 'Ari Heljakka, Root Signals', from: '4:46', to: '5:21',
    ask: 'Which two things can go wrong, and how is each measured?',
    gist: 'The search can bring back the wrong pieces: precision is the share that is relevant. The answer can go beyond them: faithfulness is the share of claims the pieces support.',
  },
  {
    id: 'v-rank', topic: 'agents', lesson: 'agent-search', title: 'Keywords, vectors, then rerank',
    video: 'w9u11ioHGA0', by: 'David Karam, Pi Labs', from: '4:49', to: '7:02',
    ask: 'How do you choose between keyword and vector search?',
    gist: 'Look at the queries that fail. Exact names need keywords, loose wording needs vectors. You can fetch from both, then let a second model score the candidates together.',
  },
  {
    id: 'v-fan', topic: 'agents', title: 'One question, several searches',
    video: 'w9u11ioHGA0', by: 'David Karam, Pi Labs', from: '12:14', to: '15:40',
    ask: 'What helps when a request is broad or unclear?',
    gist: 'Split it into narrower searches, or ask several sources at once. A one-word query can mean many things.',
  },
  {
    id: 'v-patterns', topic: 'agents', lesson: 'agent-patterns', title: 'Do you need an agent at all?',
    video: 'D7_ipDqhtwk', by: 'Barry Zhang, Anthropic', from: '0:17', to: '3:29',
    ask: 'When is an agent worth its cost?',
    gist: 'When the task is complex, valuable and hard to map out ahead. If you can draw the steps, a workflow is cheaper and easier to control.',
  },
  {
    id: 'v-evals', topic: 'agents', lesson: 'agent-evals', title: 'Look at your data, answer yes or no',
    video: 'GL0XhAj5LPE', by: 'Hamel Husain', from: '12:40', to: '18:57',
    ask: 'Why score with pass or fail, and not 1 to 5?',
    gist: 'A yes or no forces a clear decision about what counts as good. The checks themselves should come from failures you found by reading real conversations.',
  },
  {
    id: 'v-noise', topic: 'agents', title: 'Is 88% really better than 84%?',
    video: '3z2uT5aDx_Y', by: 'Nick Ung and Akshay Sharma, Lyft', from: '25:43', to: '26:45',
    ask: 'With 50 test runs each, which version wins?',
    gist: 'You cannot tell. The ranges of likely true scores overlap, so the gap may be luck. Run more tests before you decide.',
  },
  {
    id: 'v-injection', topic: 'agents', lesson: 'agent-injection', title: 'When an email gives the orders',
    video: '5O6jLtoeKrg', by: 'Andrey Rybka, Bloomberg', from: '4:38', to: '8:19',
    ask: 'Filters missed the hidden text. What would have worked?',
    gist: 'Checking the action and not the words. Plain code sits between the model and its tools and refuses what is not allowed, however the text was disguised.',
  },
  {
    id: 'v-mcp', topic: 'agents', lesson: 'agent-mcp', title: 'What MCP replaces',
    video: 'kQmXtrmQ5Zg', by: 'Mahesh Murag, Anthropic', from: '1:53', to: '5:30',
    ask: 'What did every team build again before MCP?',
    gist: 'Its own connections, prompt logic and data access. With MCP, one server can serve any app that speaks the protocol.',
  },
  {
    id: 'v-notify', topic: 'aws', title: 'What an event really tells',
    video: 'STKCRSUsyP0', by: 'Martin Fowler, GOTO 2017', from: '3:20', to: '8:33',
    ask: 'Who depends on whom once you send an event?',
    gist: 'The receiver depends on the sender, and not the other way round. The sender only says that something happened.',
  },
  {
    id: 'v-twice', topic: 'aws', title: 'Handle the same message twice',
    video: 'xeBY8fCWfvU', by: 'CodeOpinion', from: '3:46', to: '9:09',
    ask: 'How does a consumer know it has seen a message before?',
    gist: 'It records the ID of each message it has handled. The record is saved together with the work itself, so one cannot happen without the other.',
  },
  {
    id: 'v-saga', topic: 'aws', title: 'Steps without a conductor',
    video: 'UJGbzjxfaw8', by: 'AWS re:Invent 2025', from: '34:40', to: '39:30',
    ask: 'What do you lose when services only react to events?',
    gist: 'The overview. Services stay independent, but no single place shows the whole process, so it is hard to follow.',
  },
  {
    id: 'v-step', topic: 'aws', title: 'Steps with a conductor',
    video: 'UJGbzjxfaw8', by: 'AWS re:Invent 2025', from: '39:30', to: '44:10',
    ask: 'What does Step Functions add, and what does it cost?',
    gist: 'The whole process is written down and run in one place. In return, that place has to know details of every service.',
  },
  {
    id: 'v-breaker', topic: 'aws', title: 'Stop calling a service that is down',
    video: 'UJGbzjxfaw8', by: 'AWS re:Invent 2025', from: '44:10', to: '48:00',
    ask: 'What are the three states of a circuit breaker?',
    gist: 'Closed lets calls through, open blocks them, and half-open tries a few to see whether the service is back.',
  },
  {
    id: 'v-trace', topic: 'aws', title: 'Follow one request everywhere',
    video: 'OQdAmnWcgqE', by: 'AWS re:Invent 2025', from: '15:10', to: '19:20',
    ask: 'What do you get without changing code, and what must you add?',
    gist: 'Automatic instrumentation records the calls between services. Business details, such as the order, have to be added by hand.',
  },
  {
    id: 'v-micro', topic: 'react', title: 'The queue that goes first',
    video: 'eiC58R16hb8', by: 'Lydia Hallie', from: '6:22', to: '8:40',
    ask: 'What must happen before the next timer may run?',
    gist: 'The microtask queue has to be empty. Promise callbacks wait there, and ones added along the way run too.',
  },
  {
    id: 'v-order', topic: 'react', title: 'Guess the output',
    video: 'eiC58R16hb8', by: 'Lydia Hallie', from: '8:57', to: '10:52',
    ask: 'Pause when the code appears. In which order does it print?',
    gist: 'Use the same rule every time: current code first, then every waiting promise callback, then one timer.',
  },
  {
    id: 'v-effect', topic: 'react', title: 'Does this belong in an effect?',
    video: 'eFGeStq8dZo', by: 'David Khourshid, React Advanced 2022', from: '7:26', to: '11:16',
    ask: 'Which side effects belong in an event handler?',
    gist: 'The ones that happen once because the user did something, such as sending a form. useEffect is for things that keep running, such as a subscription.',
  },
]
