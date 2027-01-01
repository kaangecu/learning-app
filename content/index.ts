import { context } from './agents/context'
import { evals } from './agents/evals'
import { injection } from './agents/injection'
import { mcp } from './agents/mcp'
import { output } from './agents/output'
import { patterns } from './agents/patterns'
import { rag } from './agents/rag'
import { search } from './agents/search'
import { tools } from './agents/tools'
import { ask } from './aiuse/ask'
import { fake } from './aiuse/fake'
import { learn } from './aiuse/learn'
import { limits } from './aiuse/limits'
import { paper } from './aiuse/paper'
import { predict } from './aiuse/predict'
import { rules } from './aiuse/rules'
import { cqrs } from './aws/cqrs'
import { outbox } from './aws/outbox'
import { pick } from './aws/pick'
import { protect } from './aws/protect'
import { retry } from './aws/retry'
import { saga } from './aws/saga'
import { slo } from './aws/slo'
import { tenants } from './aws/tenants'
import { trace } from './aws/trace'
import { twice } from './aws/twice'
import { change } from './lang/change'
import { families } from './lang/families'
import { kids } from './lang/kids'
import { meant } from './lang/meant'
import { sentences } from './lang/sentences'
import { sounds } from './lang/sounds'
import { wordParts } from './lang/words'
import { basket } from './money/basket'
import { borrow } from './money/borrow'
import { cushion } from './money/cushion'
import { grow } from './money/grow'
import { head } from './money/head'
import { risk } from './money/risk'
import { scams } from './money/scams'
import { asyncjs } from './react/asyncjs'
import { caching } from './react/caching'
import { commit } from './react/commit'
import { derive } from './react/derive'
import { effects } from './react/effects'
import { hooks } from './react/hooks'
import { hydration } from './react/hydration'
import { keys } from './react/keys'
import { pixels } from './react/pixels'
import { safe } from './react/safe'
import { server } from './react/server'
import { shapes } from './react/shapes'
import { speed } from './react/speed'
import { state } from './react/state'
import { suspense } from './react/suspense'
import { testing } from './react/testing'
import { vitals } from './react/vitals'
import { wire } from './react/wire'
import { saa } from './saa'
import { alliances } from './world/alliances'
import { depend } from './world/depend'
import { maps } from './world/maps'
import { sanctions } from './world/sanctions'
import { sea } from './world/sea'
import { state as country } from './world/state'
import { straits } from './world/straits'
import { agentLoop } from './lesson-agent-loop'
import { src } from './sources'
import type { Fact, Focus, Lesson, Question, Topic, Unit } from './types'

export { anims } from './anims'
export { clips } from './clips'
export { plays } from './plays'
export { terms } from './terms'

export const topics: Topic[] = [
  { id: 'agents', name: 'Building AI agents', blurb: 'Loops, tools, retrieval and testing', planned: ['Cost and speed of an agent', 'Tracing an agent run'] },
  { id: 'aws', name: 'Cloud architecture on AWS', blurb: 'Patterns that survive failure', planned: ['Where code runs and where data lives', 'When a message keeps failing'] },
  { id: 'react', name: 'React and TypeScript', blurb: 'Rendering, types, testing and safety', planned: ['Many packages in one repository', 'A design system that lasts'] },
  {
    id: 'saa', name: 'AWS Solutions Architect Associate', blurb: 'The exam SAA-C03, one short lesson at a time', planned: ['Designs that cost less'],
    exam: {
      name: 'SAA-C03', size: 65, minutes: 130,
      parts: [
        { name: 'Secure designs', weight: 30, lessons: ['saa-who', 'saa-borrow', 'saa-accounts', 'saa-packet', 'saa-net', 'saa-walls', 'saa-inside', 'saa-guards', 'saa-watch', 'saa-locks', 'saa-home'] },
        { name: 'Resilient designs', weight: 26, lessons: ['aws-pick', 'aws-twice', 'aws-saga', 'aws-retry', 'aws-trace', 'saa-zones', 'saa-share', 'saa-grow', 'saa-standby', 'saa-names', 'saa-disaster', 'saa-copies', 'saa-doors', 'saa-same', 'saa-survive'] },
        { name: 'Fast designs', weight: 24, lessons: ['aws-protect', 'saa-disks', 'saa-machine', 'saa-whichdb', 'saa-reads', 'saa-closer', 'saa-office', 'saa-answers', 'saa-rush'] },
        { name: 'Affordable designs', weight: 20, lessons: [] },
      ],
    },
  },
  { id: 'aiuse', everyday: true, name: 'AI without code', blurb: 'What chatbots can do, and when to doubt them', planned: ['Making pictures with words', 'AI in the doctor’s practice', 'What AI costs in power and water'] },
  { id: 'money', everyday: true, name: 'Personal finance and investing', blurb: 'Interest, risk and fees in plain words', planned: ['What insurance is for', 'Renting or buying a home', 'How pensions work'] },
  { id: 'world', everyday: true, name: 'Geopolitics', blurb: 'Why states do what they do', planned: ['How the EU decides', 'Water and rivers across borders', 'Why some borders are straight lines'] },
  { id: 'lang', everyday: true, name: 'Linguistics', blurb: 'How languages work, and why they differ', planned: ['How writing was invented', 'Accents and dialects', 'Sign languages'] },
]

/** One per lesson, in the order they are taught. */
export const units: Unit[] = [{ lesson: agentLoop, questions: [], facts: [] }, tools, context, output, rag, search, patterns, evals, injection, mcp, pick, retry, twice, outbox, saga, cqrs, protect, trace, slo, tenants, state, commit, keys, hooks, effects, speed, suspense, server, wire, hydration, caching, shapes, derive, asyncjs, testing, pixels, vitals, safe, predict, ask, limits, fake, paper, learn, rules, grow, risk, cushion, basket, borrow, scams, head, country, straits, sea, sanctions, alliances, depend, maps, sounds, wordParts, sentences, families, change, meant, kids]

// The exam path keeps its own list, so that it and the daily lesson rarely change the same line.
units.push(...saa)

export const lessons: Lesson[] = units.map((u) => u.lesson)

export const questions: Question[] = [
  {
    id: 'ag-what', topic: 'agents', after: 'agent-loop', kind: 'single', level: 1, know: 'new',
    prompt: 'What makes a system an agent and not a workflow?',
    options: [
      { text: 'It calls a model more than once', no: 'Workflows can call a model many times too.' },
      { text: 'The model chooses the next step', ok: true },
      { text: 'It can use tools', no: 'A workflow can call tools at fixed points.' },
      { text: 'It runs without a user watching', no: 'A nightly script does that as well.' },
    ],
    hint: 'Ask who decides what happens next.',
    why: 'In a workflow your code fixes the path. In an agent the model directs its own steps and tool use.',
    like: 'A train follows its track. A taxi driver picks the route. Both can take you across town, but only one of them decides.',
    spoils: ['agent', 'workflow'],
    source: src.agents,
  },
  {
    id: 'ag-order', topic: 'agents', after: 'agent-loop', kind: 'order', level: 2, know: 'new',
    prompt: 'Put one turn of the agent loop in order.',
    steps: ['Send messages and tool descriptions', 'Save the model’s reply', 'Run the tool it asked for', 'Add the result to the messages'],
    hint: 'The reply contains the request, so it is saved before you act on it.',
    why: 'Each result must follow the request it answers, so the reply goes in first.',
    like: 'A chat thread. If you paste an answer without the question above it, nobody can tell what it answers.',
    spoils: ['loop', 'turn', 'toolresult'],
    source: src.converse,
  },
  {
    id: 'ag-blank', topic: 'agents', after: 'agent-loop', kind: 'blank', level: 2, know: 'new',
    prompt: 'Leave the loop when the model asks for no tool.',
    code: 'if (res.stopReason !== "____")\n  return textOf(reply);',
    tiles: ['end_turn', 'tool_use', 'max_tokens'], answer: 'tool_use',
    hint: 'Name the one reason that means “keep going”.',
    why: 'Bedrock’s Converse API sets stopReason to "tool_use" when the model wants a tool run.',
    like: 'A waiter who keeps going to the kitchen while there are open orders, and brings the bill when there are none.',
    spoils: ['stopreason'],
    source: src.converse,
  },
  {
    id: 'ag-error', topic: 'agents', after: 'agent-loop', kind: 'single', level: 2, know: 'new',
    prompt: 'A tool throws because the order ID is malformed. What should your loop do?',
    options: [
      { text: 'Stop and show the user a stack trace', no: 'The model could have fixed the ID on its next turn.' },
      { text: 'Return the error to the model as the tool result', ok: true },
      { text: 'Return an empty result', no: 'The model may read that as “no such order” and say so.' },
      { text: 'Repeat the same call until it works', no: 'The same bad ID fails every time.' },
    ],
    hint: 'Who is able to correct the input?',
    why: 'Send a toolResult with status "error" and a clear message. The model can then correct itself.',
    like: 'A web form. “Enter 4 digits” lets you fix the field. A page that simply crashes does not.',
    spoils: ['toolresult'],
    source: src.converse,
  },
  {
    id: 'ag-stop', topic: 'agents', after: 'agent-loop', kind: 'multi', level: 2, know: 'new',
    prompt: 'Which of these are sensible reasons to end an agent run? Select all.',
    options: [
      { text: 'It reached its turn limit', ok: true },
      { text: 'It replied without asking for a tool', ok: true },
      { text: 'It used up its cost budget', ok: true },
      { text: 'One tool call returned an error', no: 'One error is normal. Let the model react to it first.' },
      { text: 'It has called its first tool', no: 'That is usually where the real work begins.' },
    ],
    hint: 'Which ones protect you, or mean that the work is finished?',
    why: 'Finish when the model is done, and keep hard limits for when it is not.',
    like: 'A run in the park. You stop when you reach the end, when time is up or when you are tired, but not at the first red light.',
    spoils: ['limit', 'loop'],
    source: src.agents,
  },
  {
    id: 'ag-bug', topic: 'agents', after: 'agent-loop', kind: 'bug', level: 3, know: 'new',
    prompt: 'The model never seems to receive its tool results. Tap the line with the bug.',
    code: 'messages.push(reply);\nconst results = await runTools(reply);\nmessages.push({\n  role: "assistant",\n  content: results,\n});',
    lines: [3],
    hint: 'Whose side of the conversation do results come from?',
    why: 'Tool results go back in a message with the role "user". "assistant" is for what the model said.',
    like: 'A letter with the wrong sender. The model thinks it wrote the result itself, so the conversation makes no sense.',
    spoils: ['role', 'toolresult'],
    source: src.converse,
  },
  {
    id: 'ag-refund', topic: 'agents', after: 'agent-loop', kind: 'scenario', level: 3, know: 'new',
    prompt: 'Your support agent can issue refunds through a Lambda function. What do you add before launch?',
    options: [
      { text: 'A line in the prompt: “be careful with refunds”', no: 'Prompts guide a model but cannot enforce a rule.' },
      { text: 'An amount limit in the function, with human approval above it', ok: true },
      { text: 'A larger model', no: 'It may err less often, but nothing stops the error.' },
      { text: 'A log of every refund', no: 'Good to have, but it only tells you afterwards.' },
    ],
    hint: 'Which one still holds when the model is wrong?',
    why: 'Put hard rules in code the model cannot talk its way around, and send costly actions to a person.',
    like: 'A bank card with a daily limit. The bank does not ask you to be careful. The machine refuses.',
    source: src.agents,
  },
  {
    id: 'ag-wish-rule', topic: 'agents', after: 'agent-loop', kind: 'scenario', level: 2, know: 'new',
    prompt: 'You ask an agent to clean up a folder, and it deletes a file that you still need. Which sentence would have helped most?',
    options: [
      { text: 'Delete only files that end in .tmp, and ask me about everything else', ok: true },
      { text: 'Be very careful with my files', no: 'It thought that it was careful. The sentence names no limit.' },
      { text: 'Think step by step before you delete', no: 'It may think longer and still not know what you need.' },
      { text: 'Work like an experienced engineer', no: 'An experienced engineer would also have to ask.' },
    ],
    hint: 'Which one can you check afterwards?',
    why: 'A good instruction says what is allowed and what to do in doubt. For a real guarantee, limit the tool in your code as well.',
    like: 'A note for the cleaner. “Leave the desk alone” works better than “please be careful”.',
    source: src.promptBest,
  },
  {
    id: 'ag-invoice', topic: 'agents', after: 'agent-loop', kind: 'scenario', level: 2, know: 'new',
    prompt: 'Every invoice goes through the same three steps: read it, extract the total, save it. What do you build?',
    options: [
      { text: 'A workflow with three fixed steps', ok: true },
      { text: 'An agent with three tools', no: 'You would pay for decisions that never change.' },
      { text: 'Three agents that talk to each other', no: 'More cost and more ways to fail, for the same path.' },
    ],
    hint: 'Does anything need deciding along the way?',
    why: 'The path is known, so fix it in code. Agents pay off when the steps cannot be predicted.',
    like: 'An assembly line. You would not hire someone to decide each morning whether wheels go on after the engine.',
    spoils: ['agent', 'workflow'],
    source: src.agents,
  },
  {
    id: 're-batch', topic: 'react', kind: 'output', level: 2, know: 'known', sure: true,
    prompt: 'n starts at 0. What does the page show after one click?',
    code: 'const [n, setN] = useState(0);\n\nfunction onClick() {\n  setN(n + 1);\n  setN(n + 1);\n}',
    options: [
      { text: '1', ok: true },
      { text: '2', no: 'That needs the updater form: setN(x => x + 1).' },
      { text: '0', no: 'The state does change, on the next render.' },
    ],
    hint: 'What is the value of n during this click?',
    why: 'n is a snapshot. It stays 0 for the whole click, so both lines ask for 1.',
    like: 'Two people read “0” on a whiteboard, and each writes down “make it 1”. The result is 1, not 2.',
    spoils: ['state', 'snapshot', 'updater'],
    source: src.snapshot,
  },
  {
    id: 're-timer', topic: 'react', kind: 'bug', level: 3, know: 'known',
    prompt: 'This timer stops at 1. Tap a line you would change.',
    code: 'const [s, setS] = useState(0);\n\nuseEffect(() => {\n  const id = setInterval(() => {\n    setS(s + 1);\n  }, 1000);\n  return () => clearInterval(id);\n}, []);',
    lines: [4, 7],
    hint: 'Which value of s does the interval remember?',
    why: 'The effect ran once and kept s = 0. Best fix: setS(x => x + 1). Adding s to the dependencies also works, but restarts the interval every second.',
    like: 'Someone who works from a photo of the scoreboard. They add one to the 0 in the photo, every second, and always get 1.',
    spoils: ['effect', 'deps', 'snapshot', 'updater'],
    source: src.effect,
  },
  {
    id: 'js-loop', topic: 'react', kind: 'output', level: 3, know: 'known', sure: true,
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
    like: 'A clinic. The doctor finishes the patient in the room, then answers quick calls from colleagues, then calls the next appointment.',
    spoils: ['microtask', 'timer'],
    source: src.microtask,
  },
  {
    id: 'ts-keyof', topic: 'react', kind: 'blank', level: 2, know: 'known',
    prompt: 'Allow only real property names of T.',
    code: 'function get<T, K extends ____ T>(\n  obj: T, key: K,\n) {\n  return obj[key];\n}',
    tiles: ['typeof', 'keyof', 'infer', 'in'], answer: 'keyof',
    hint: 'You need the union of T’s keys.',
    why: 'keyof T is the union of its property names, so a misspelled key fails to compile.',
    like: 'A form with a drop-down list and not a free text box. You cannot pick what is not there.',
    spoils: ['keyof'],
    source: src.generics,
  },
  {
    id: 'aws-burst', topic: 'aws', kind: 'scenario', level: 2, know: 'known',
    prompt: 'Users upload photos in sudden bursts. Each needs resizing, and none may be lost. What sits between S3 and your Lambda function?',
    options: [
      { text: 'Nothing. Call the resizer from the browser', no: 'Close the tab and the work is lost.' },
      { text: 'An SQS queue with a dead-letter queue', ok: true },
      { text: 'A larger Lambda function', no: 'More memory speeds up one photo but does not hold a backlog.' },
      { text: 'A cron job on EC2 that scans the bucket', no: 'It adds delay and a server to look after.' },
    ],
    hint: 'You need somewhere for work to wait, and somewhere for failures to go.',
    why: 'The queue absorbs the burst and retries failures. Messages that keep failing move aside for you to inspect.',
    like: 'A busy kitchen. Orders hang on the rail until a cook is free, and one that cannot be made goes to the manager.',
    source: src.sqsDlq,
  },
  {
    id: 'aws-run-long', topic: 'aws', after: 'aws-protect', kind: 'scenario', level: 2, know: 'known',
    prompt: 'A report is calculated in one go and takes three hours. It is packed as a container. Nobody wants to look after a server. Where does it run?',
    options: [
      { text: 'As a task on Fargate', ok: true },
      { text: 'As a Lambda function', no: 'It would be stopped long before the report is done.' },
      { text: 'On a computer of your own on EC2', no: 'It would work, but then you look after the system.' },
      { text: 'In an Express workflow of Step Functions', no: 'An Express workflow ends after five minutes.' },
    ],
    hint: 'First cross out what has a time limit.',
    why: 'A container on Fargate has no fixed time limit, and AWS looks after the computer under it. Lambda has a hard limit of 30 minutes.',
    like: 'A parking meter with a limit, a parking garage, and a garage that you build yourself.',
    source: src.lambdaLimits,
  },
  {
    id: 'aws-sqs', topic: 'aws', kind: 'multi', level: 2, know: 'known',
    prompt: 'What can happen with a standard SQS queue? Select all.',
    options: [
      { text: 'A message arrives twice', ok: true },
      { text: 'Messages arrive out of order', ok: true },
      { text: 'A message waits for several days', ok: true },
      { text: 'Strict first-in, first-out order is guaranteed', no: 'That is what FIFO queues are for.' },
      { text: 'SQS deletes a message as soon as one worker has received it', no: 'It only hides the message. It is deleted when the work is done.' },
    ],
    hint: 'Standard queues trade strictness for scale.',
    why: 'Delivery is at least once with best-effort order. Make your handler safe to run twice.',
    like: 'Postcards from a trip. They all come, but maybe in the wrong order, and one may surprise you days later.',
    spoils: ['fifo', 'atleast'],
    source: src.sqsTypes,
  },
  {
    id: 'aws-role', topic: 'aws', kind: 'single', level: 1, know: 'known',
    prompt: 'A Lambda function must read files from one S3 bucket. How do you give it access?',
    options: [
      { text: 'Store access keys in its environment variables', no: 'Long-lived keys can leak and must be rotated.' },
      { text: 'Allow s3:GetObject on that bucket’s objects in its execution role', ok: true },
      { text: 'Attach AdministratorAccess to its role', no: 'One bug would then reach your whole account.' },
      { text: 'Make the bucket public', no: 'Now everyone can read it.' },
    ],
    hint: 'Smallest permission, no stored secrets.',
    why: 'The execution role gives the function temporary credentials. Grant only the action and bucket it needs.',
    like: 'A hotel key card: it opens your room and nothing else, and it expires. A master key under the mat is the other way.',
    spoils: ['execrole', 'getobject'],
    source: src.lambdaRole,
  },
  ...units.flatMap((u) => u.questions),
]

export const facts: Fact[] = [
  { id: 'f-loop', topic: 'agents', anim: 'loop', title: 'Think, act, look, repeat', text: 'Every agent, however clever it sounds, is this circle with a limit on it.', like: 'A thermostat: measure, heat, measure again. The agent’s version just uses words.', source: src.agents },
  { id: 'f-memory', topic: 'agents', title: 'The model forgets everything', text: 'Between two calls it keeps nothing. Your message list is the only memory an agent has.', like: 'The film Memento. The hero wakes up blank and reads his own notes to know what to do next.', source: src.converse },
  { id: 'f-poka', topic: 'agents', title: 'Make mistakes hard', text: 'Change a tool’s inputs so they are difficult to get wrong, such as asking for a full file path and not a relative one.', like: 'A USB-C plug fits either way round. The old USB plug needed three tries.', source: src.agents },
  { id: 'f-compound', topic: 'agents', title: 'Small errors add up', text: 'If each step is right 95% of the time, ten steps in a row all succeed only about 60% of the time.', like: 'The whisper game. One small slip per person, and the last one hears a different sentence.', source: src.agents },
  { id: 'f-twice', topic: 'aws', title: 'Safe to run twice', text: 'A standard queue may deliver a message more than once. Store the order ID you handled and skip it the second time.', like: 'A guest list with ticks. If a name is ticked already, the second ticket opens no door.', source: src.sqsTypes },
  { id: 'f-dlq', topic: 'aws', anim: 'queue', title: 'Where failed messages go', text: 'A failed message returns when its visibility timeout ends. You choose how many attempts it gets, then it moves aside, so one bad message cannot be retried forever.', like: 'A courier tries your door a few times, then leaves the parcel at the depot for you to sort out.', source: src.sqsDlq },
  { id: 'f-wait', topic: 'aws', title: 'Queues are patient', text: 'SQS keeps a message for 4 days by default, and up to 14 if you ask. A broken consumer can be fixed before work is lost.', like: 'Voicemail. It keeps the message while your phone is off, though not for ever.', source: src.sqsConfig },
  { id: 'f-snap', topic: 'react', title: 'State is a photograph', text: 'A render sees state as it was when that render began. Setting it orders a new photo and leaves this one alone.', like: 'Git. A commit does not change when you edit the file. You make a new commit.', source: src.snapshot },
  { id: 'f-micro', topic: 'react', anim: 'events', title: 'Zero is not now', text: 'setTimeout with 0 still waits for the current code and every waiting promise callback.', like: '“I will be with you in a second” at a busy counter. It means after this, and after the quick ones.', source: src.microtask },
  ...units.flatMap((u) => u.facts),
]

/** Focus areas from the preferences, as an order of the software topics for Quick in. */
export const focuses: Focus[] = [
  { id: 'fresh', name: 'Keep fresh', order: ['react', 'agents', 'aws', 'saa'] },
  { id: 'ai', name: 'AI engineer', order: ['agents', 'aws', 'react', 'saa'] },
  { id: 'work', name: 'Work and AWS', order: ['aws', 'agents', 'react', 'saa'] },
  { id: 'interview', name: 'Interview', order: ['react', 'aws', 'agents', 'saa'] },
  { id: 'exam', name: 'AWS exam', order: ['saa', 'aws', 'agents', 'react'] },
]
