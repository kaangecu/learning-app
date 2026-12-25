import { agentLoop } from './lesson-agent-loop'
import { src } from './sources'
import type { Fact, Lesson, Question, Topic, TopicId } from './types'

export const topics: Topic[] = [
  { id: 'agents', name: 'Building AI agents', blurb: 'Loops, tools, retrieval and testing', planned: ['Designing tools', 'Answers with sources (RAG)', 'Testing an agent (evals)', 'Prompt injection'] },
  { id: 'aws', name: 'Cloud architecture on AWS', blurb: 'Patterns that survive failure', planned: ['Queues, topics and event buses', 'Safe retries', 'Tracing a request'] },
  { id: 'react', name: 'React and TypeScript', blurb: 'Rendering, types and testing', planned: ['State without surprises', 'What to test, and where', 'Keeping scripts out (XSS and CSP)'] },
]
export const topicName = (id: TopicId) => topics.find((t) => t.id === id)!.name

export const lessons: Lesson[] = [agentLoop]

export const questions: Question[] = [
  {
    id: 'ag-what', topic: 'agents', after: 'agent-loop', kind: 'single',
    prompt: 'What makes a system an agent and not a workflow?',
    options: [
      { text: 'It calls a model more than once', no: 'Workflows can call a model many times too.' },
      { text: 'The model chooses the next step', ok: true },
      { text: 'It can use tools', no: 'A workflow can call tools at fixed points.' },
      { text: 'It runs without a user watching', no: 'A nightly script does that as well.' },
    ],
    hint: 'Ask who decides what happens next.',
    why: 'In a workflow your code fixes the path. In an agent the model directs its own steps and tool use.',
    source: src.agents,
  },
  {
    id: 'ag-order', topic: 'agents', after: 'agent-loop', kind: 'order',
    prompt: 'Put one turn of the agent loop in order.',
    steps: ['Send messages and tool descriptions', 'Save the model’s reply', 'Run the tool it asked for', 'Add the result to the messages'],
    hint: 'The reply contains the request, so it is saved before you act on it.',
    why: 'Each result must follow the request it answers, so the reply goes in first.',
    source: src.converse,
  },
  {
    id: 'ag-blank', topic: 'agents', after: 'agent-loop', kind: 'blank',
    prompt: 'Leave the loop when the model asks for no tool.',
    code: 'if (res.stopReason !== "____")\n  return textOf(reply);',
    tiles: ['end_turn', 'tool_use', 'max_tokens'], answer: 'tool_use',
    hint: 'Name the one reason that means “keep going”.',
    why: 'Bedrock’s Converse API sets stopReason to "tool_use" when the model wants a tool run.',
    source: src.converse,
  },
  {
    id: 'ag-error', topic: 'agents', after: 'agent-loop', kind: 'single',
    prompt: 'A tool throws because the order ID is malformed. What should your loop do?',
    options: [
      { text: 'Stop and show the user a stack trace', no: 'The model could have fixed the ID on its next turn.' },
      { text: 'Return the error to the model as the tool result', ok: true },
      { text: 'Return an empty result', no: 'The model may read that as “no such order” and say so.' },
      { text: 'Repeat the same call until it works', no: 'The same bad ID fails every time.' },
    ],
    hint: 'Who is able to correct the input?',
    why: 'Send a toolResult with status "error" and a clear message. The model can then correct itself.',
    source: src.converse,
  },
  {
    id: 'ag-stop', topic: 'agents', after: 'agent-loop', kind: 'multi',
    prompt: 'Which of these are sensible reasons to end an agent run? Select all.',
    options: [
      { text: 'It reached its turn limit', ok: true },
      { text: 'It replied without asking for a tool', ok: true },
      { text: 'It used up its cost budget', ok: true },
      { text: 'One tool call returned an error', no: 'One error is normal. Let the model react to it first.' },
    ],
    hint: 'Three of the four protect you or mean the work is finished.',
    why: 'Finish when the model is done, and keep hard limits for when it is not.',
    source: src.agents,
  },
  {
    id: 'ag-bug', topic: 'agents', after: 'agent-loop', kind: 'bug',
    prompt: 'The model never seems to receive its tool results. Tap the line with the bug.',
    code: 'messages.push(reply);\nconst results = await runTools(reply);\nmessages.push({\n  role: "assistant",\n  content: results,\n});',
    lines: [3],
    hint: 'Whose side of the conversation do results come from?',
    why: 'Tool results go back in a message with the role "user". "assistant" is for what the model said.',
    source: src.converse,
  },
  {
    id: 'ag-refund', topic: 'agents', after: 'agent-loop', kind: 'scenario',
    prompt: 'Your support agent can issue refunds through a Lambda function. What do you add before launch?',
    options: [
      { text: 'A line in the prompt: “be careful with refunds”', no: 'Prompts guide a model but cannot enforce a rule.' },
      { text: 'An amount limit in the function, with human approval above it', ok: true },
      { text: 'A larger model', no: 'It may err less often, but nothing stops the error.' },
      { text: 'A log of every refund', no: 'Good to have, but it only tells you afterwards.' },
    ],
    hint: 'Which one still holds when the model is wrong?',
    why: 'Put hard rules in code the model cannot talk its way around, and send costly actions to a person.',
    source: src.agents,
  },
  {
    id: 'ag-invoice', topic: 'agents', after: 'agent-loop', kind: 'scenario',
    prompt: 'Every invoice goes through the same three steps: read it, extract the total, save it. What do you build?',
    options: [
      { text: 'A workflow with three fixed steps', ok: true },
      { text: 'An agent with three tools', no: 'You would pay for decisions that never change.' },
      { text: 'Three agents that talk to each other', no: 'More cost and more ways to fail, for the same path.' },
    ],
    hint: 'Does anything need deciding along the way?',
    why: 'The path is known, so fix it in code. Agents pay off when the steps cannot be predicted.',
    source: src.agents,
  },
  {
    id: 're-batch', topic: 'react', kind: 'output',
    prompt: 'n starts at 0. What does the page show after one click?',
    code: 'const [n, setN] = useState(0);\n\nfunction onClick() {\n  setN(n + 1);\n  setN(n + 1);\n}',
    options: [
      { text: '1', ok: true },
      { text: '2', no: 'That needs the updater form: setN(x => x + 1).' },
      { text: '0', no: 'The state does change, on the next render.' },
    ],
    hint: 'What is the value of n during this click?',
    why: 'n is a snapshot. It stays 0 for the whole click, so both lines ask for 1.',
    source: src.snapshot,
  },
  {
    id: 're-timer', topic: 'react', kind: 'bug',
    prompt: 'This timer stops at 1. Tap a line you would change.',
    code: 'const [s, setS] = useState(0);\n\nuseEffect(() => {\n  const id = setInterval(() => {\n    setS(s + 1);\n  }, 1000);\n  return () => clearInterval(id);\n}, []);',
    lines: [4, 7],
    hint: 'Which value of s does the interval remember?',
    why: 'The effect ran once and kept s = 0. Best fix: setS(x => x + 1). Adding s to the dependencies also works, but restarts the interval every second.',
    source: src.effect,
  },
  {
    id: 'js-loop', topic: 'react', kind: 'output',
    prompt: 'In what order do the letters print?',
    code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve()\n  .then(() => console.log("C"));\nconsole.log("D");',
    options: [
      { text: 'A B C D', no: 'Neither callback runs until the current code ends.' },
      { text: 'A D B C', no: 'Promise callbacks go ahead of timers.' },
      { text: 'A D C B', ok: true },
      { text: 'A C D B', no: 'D is part of the code already running.' },
    ],
    hint: 'Promise callbacks and timers wait in different queues.',
    why: 'Current code finishes first, then promise callbacks (microtasks), then timers.',
    source: src.microtask,
  },
  {
    id: 'ts-keyof', topic: 'react', kind: 'blank',
    prompt: 'Allow only real property names of T.',
    code: 'function get<T, K extends ____ T>(\n  obj: T, key: K,\n) {\n  return obj[key];\n}',
    tiles: ['typeof', 'keyof', 'infer', 'in'], answer: 'keyof',
    hint: 'You need the union of T’s keys.',
    why: 'keyof T is the union of its property names, so a misspelled key fails to compile.',
    source: src.generics,
  },
  {
    id: 'aws-burst', topic: 'aws', kind: 'scenario',
    prompt: 'Users upload photos in sudden bursts. Each needs resizing, and none may be lost. What sits between S3 and your Lambda function?',
    options: [
      { text: 'Nothing. Call the resizer from the browser', no: 'Close the tab and the work is lost.' },
      { text: 'An SQS queue with a dead-letter queue', ok: true },
      { text: 'A larger Lambda function', no: 'More memory speeds up one photo but does not hold a backlog.' },
      { text: 'A cron job on EC2 that scans the bucket', no: 'It adds delay and a server to look after.' },
    ],
    hint: 'You need somewhere for work to wait, and somewhere for failures to go.',
    why: 'The queue absorbs the burst and retries failures. Messages that keep failing move aside for you to inspect.',
    source: src.sqsDlq,
  },
  {
    id: 'aws-sqs', topic: 'aws', kind: 'multi',
    prompt: 'What can happen with a standard SQS queue? Select all.',
    options: [
      { text: 'A message arrives twice', ok: true },
      { text: 'Messages arrive out of order', ok: true },
      { text: 'A message waits for several days', ok: true },
      { text: 'Strict first-in, first-out order is guaranteed', no: 'That is what FIFO queues are for.' },
    ],
    hint: 'Standard queues trade strictness for scale.',
    why: 'Delivery is at least once with best-effort order. Make your handler safe to run twice.',
    source: src.sqsTypes,
  },
  {
    id: 'aws-role', topic: 'aws', kind: 'single',
    prompt: 'A Lambda function must read files from one S3 bucket. How do you give it access?',
    options: [
      { text: 'Store access keys in its environment variables', no: 'Long-lived keys can leak and must be rotated.' },
      { text: 'Allow s3:GetObject on that bucket’s objects in its execution role', ok: true },
      { text: 'Attach AdministratorAccess to its role', no: 'One bug would then reach your whole account.' },
      { text: 'Make the bucket public', no: 'Now everyone can read it.' },
    ],
    hint: 'Smallest permission, no stored secrets.',
    why: 'The execution role gives the function temporary credentials. Grant only the action and bucket it needs.',
    source: src.lambdaRole,
  },
]
export const question = (id: string) => questions.find((q) => q.id === id)!

export const facts: Fact[] = [
  { id: 'f-loop', topic: 'agents', anim: 'loop', title: 'Think, act, look, repeat', text: 'Every agent, however clever it sounds, is this circle with a limit on it.', source: src.agents },
  { id: 'f-memory', topic: 'agents', title: 'The model forgets everything', text: 'Between two calls it keeps nothing. Your message list is the only memory an agent has.', source: src.converse },
  { id: 'f-poka', topic: 'agents', title: 'Make mistakes hard', text: 'Change a tool’s inputs so they are difficult to get wrong, such as asking for a full file path and not a relative one.', source: src.agents },
  { id: 'f-compound', topic: 'agents', title: 'Small errors add up', text: 'If each step is right 95% of the time, ten steps in a row all succeed only about 60% of the time.', source: src.agents },
  { id: 'f-twice', topic: 'aws', title: 'Safe to run twice', text: 'A standard queue may deliver a message more than once. Store the order ID you handled and skip it the second time.', source: src.sqsTypes },
  { id: 'f-dlq', topic: 'aws', anim: 'queue', title: 'Where failed messages go', text: 'You choose how many attempts a message gets. After that it moves aside, so one bad message cannot be retried forever.', source: src.sqsDlq },
  { id: 'f-wait', topic: 'aws', title: 'Queues are patient', text: 'SQS keeps a message for 4 days by default, and up to 14 if you ask. A broken consumer can be fixed before work is lost.', source: src.sqsConfig },
  { id: 'f-snap', topic: 'react', title: 'State is a photograph', text: 'A render sees state as it was when that render began. Setting it orders a new photo and leaves this one alone.', source: src.snapshot },
  { id: 'f-micro', topic: 'react', anim: 'events', title: 'Zero is not now', text: 'setTimeout with 0 still waits for the current code and every waiting promise callback.', source: src.microtask },
]

/** Focus areas from the preferences, as an order of topics for Quick in. */
export const focuses: { id: string; name: string; order: TopicId[] }[] = [
  { id: 'fresh', name: 'Keep fresh', order: ['react', 'agents', 'aws'] },
  { id: 'ai', name: 'AI engineer', order: ['agents', 'aws', 'react'] },
  { id: 'work', name: 'Work and AWS', order: ['aws', 'agents', 'react'] },
  { id: 'interview', name: 'Interview', order: ['react', 'aws', 'agents'] },
]
