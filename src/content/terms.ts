import { src } from './sources'
import type { Source } from './types'

export interface Term {
  id: string
  name: string
  /** Other spellings to find in the text. The name counts, and so does a plural s or es. */
  forms?: string[]
  /** One or two plain sentences, with no unexplained word in them. */
  means: string
  /** The same idea from daily life or from another technology. */
  like: string
  source?: Source
}

export const terms: Term[] = [
  // AI agents
  { id: 'model', name: 'Model', means: 'Here, a large language model (LLM) such as Claude. It reads text and predicts what text should come next.', like: 'A well-read colleague who answers only by letter. They know a lot, but they cannot open your systems.', source: src.agents },
  { id: 'agent', name: 'Agent', means: 'A program in which a model decides the next step, uses tools, and looks at the result before it decides again.', like: 'A plumber you call for a leak. You name the goal, and they choose what to check first.', source: src.agents },
  { id: 'workflow', name: 'Workflow', means: 'A program in which your code fixes the steps in advance. A model may do some of the steps, but it does not choose the path.', like: 'A CI pipeline: build, test, deploy, always in that order.', source: src.agents },
  { id: 'loop', name: 'Agent loop', forms: ['agent run'], means: 'The repeating cycle in which the model asks for something, your code does it, and the model reads the result.', like: 'Cooking by taste: add salt, taste, decide, and go round again until it is right.', source: src.agents },
  { id: 'turn', name: 'Turn', means: 'One trip round the agent loop: one reply from the model and the work it asked for.', like: 'One move in chess. You move, look at the board, then think again.' },
  { id: 'limit', name: 'Turn limit', means: 'The highest number of turns you allow before your code ends the run.', like: 'A taxi budget. When the meter reaches it, you get out, even if you have not arrived.', source: src.agents },
  { id: 'tool', name: 'Tool', forms: ['tool call'], means: 'A function in your code that the model may ask for by name, such as “look up an order”. Your code runs it, not the model.', like: 'A restaurant menu. The guest can order only what is listed, and the kitchen does the cooking.', source: src.converse },
  { id: 'toolresult', name: 'Tool result', forms: ['toolResult'], means: 'What your function returned, sent back to the model so that it can carry on.', like: 'The plate that comes back from the kitchen, or a note saying “we are out of fish”.', source: src.converse },
  { id: 'toolconfig', name: 'toolConfig', forms: ['tool description'], means: 'The part of a Bedrock request that lists the tools: name, purpose and expected inputs.', like: 'An OpenAPI file for your API, except that the reader is a model.', source: src.converse },
  { id: 'messages', name: 'Message list', means: 'Everything said so far, sent again with every call. The model keeps nothing between calls.', like: 'Stateless HTTP. The server forgets you, so each request carries all it needs.', source: src.converse },
  { id: 'role', name: 'Message role', forms: ['role: "user"', 'role: "assistant"', 'role "user"'], means: 'A label on each message that says which side it came from: "assistant" for the model, "user" for everything sent to it.', like: 'The From line of an email.', source: src.converse },
  { id: 'prompt', name: 'Prompt', means: 'The text you give a model: instructions, background and the question.', like: 'A briefing for a freelancer. They work from what it says, and guess at what it leaves out.' },
  { id: 'bedrock', name: 'Amazon Bedrock', forms: ['Bedrock'], means: 'The AWS service that lets your code call models from several companies.', like: 'A food court: many kitchens, one place to pay.' },
  { id: 'converse', name: 'Converse API', forms: ['ConverseCommand', 'Converse'], means: 'The Bedrock call for chatting with a model. It has the same shape for every model that supports it.', like: 'A universal travel adapter. The wall socket changes, your plug does not.', source: src.converse },
  { id: 'stopreason', name: 'stopReason', means: 'A field in the reply that says why the model stopped writing, for example because it finished or because it wants a tool.', like: 'How a phone call ends: “that is all, bye” is different from “hold on, can you check something?”', source: src.converse },
  { id: 'rag', name: 'RAG', means: 'Retrieval-augmented generation. Your code first finds relevant documents and gives them to the model, which then answers from them.', like: 'An open-book exam. The student need not remember everything, only read the right page.' },
  { id: 'evals', name: 'Evals', forms: ['eval'], means: 'Evaluations: a set of example inputs with a way to score the answers, run again after each change.', like: 'Unit tests, but graded with a score, because the same question can have several good answers.', source: src.evals },
  { id: 'injection', name: 'Prompt injection', means: 'Text from outside, such as a web page or an email, that contains instructions meant to hijack the model.', like: 'SQL injection. Data sneaks in and gets treated as a command.' },

  // Cloud and AWS
  { id: 'lambda', name: 'Lambda', forms: ['Lambda function'], means: 'An AWS service that runs your function when something happens. You manage no server and pay for the time it runs.', like: 'A taxi and not your own car. It comes when called, and you pay only for the ride.' },
  { id: 's3', name: 'S3', means: 'The AWS service for storing files of any kind.', like: 'A cloakroom. You hand over an item under a label and ask for it back by that label.' },
  { id: 'bucket', name: 'Bucket', forms: ['S3 bucket'], means: 'A named container for files in S3. Access is often granted per bucket.', like: 'One locker in the cloakroom, with its own lock.' },
  { id: 'getobject', name: 's3:GetObject', means: 'The permission to read a file from S3. S3 calls each stored file an object.', like: 'A library card that lets you read books, but not add, change or remove them.', source: src.lambdaRole },
  { id: 'ec2', name: 'EC2', means: 'Rented virtual servers on AWS. You choose the size and look after the system yourself.', like: 'Renting a flat. Nobody else uses it, but you do the cleaning.' },
  { id: 'cron', name: 'Cron job', means: 'A task that runs on a schedule, such as every five minutes, whether there is work or not.', like: 'Checking the letterbox every hour, while a doorbell would tell you at once.' },
  { id: 'queue', name: 'Queue', means: 'A waiting line for work. One side adds messages, and the other takes them when it has time.', like: 'Order slips on a kitchen rail. Waiters keep adding, and cooks take the next one when free.', source: src.pick },
  { id: 'sqs', name: 'SQS', forms: ['SQS queue'], means: 'Simple Queue Service, the ready-made queue on AWS. Your code collects messages from it.', like: 'A post office box. Letters wait inside until you come for them.', source: src.pick },
  { id: 'fifo', name: 'FIFO queue', forms: ['FIFO', 'first-in, first-out'], means: 'First in, first out. A stricter SQS queue that keeps messages in order.', like: 'A bakery with numbered tickets: 41 is always served before 42.', source: src.sqsTypes },
  { id: 'dlq', name: 'Dead-letter queue', means: 'A second queue for messages that failed too many times, so that a person can look at them.', like: 'The shelf for undeliverable parcels. After a few attempts the courier stops trying and sets the parcel aside.', source: src.sqsDlq },
  { id: 'atleast', name: 'At least once', means: 'A delivery promise: every message arrives, but now and then one arrives twice.', like: 'A friend who is unsure the text went through and sends it again.', source: src.sqsTypes },
  { id: 'idempotent', name: 'Safe to run twice', forms: ['idempotent', 'idempotency'], means: 'Doing the same thing again changes nothing more. The technical word is idempotent.', like: 'A lift button. Pressing it five times still calls one lift.' },
  { id: 'visibility', name: 'Visibility timeout', means: 'After a worker takes a message, SQS hides it from others for a set time. If the message is not deleted by then, it shows up again.', like: 'A library loan. Not returned as “done” in time? Then it goes to the next person.', source: src.visibility },
  { id: 'consumer', name: 'Consumer', means: 'The program that takes messages from a queue and does the work. Also called a worker.', like: 'The cook who takes the next slip from the rail.', source: src.pick },
  { id: 'backlog', name: 'Backlog', means: 'Work that has arrived but has not been done yet.', like: 'The pile in your inbox after a holiday.' },
  { id: 'handler', name: 'Handler', means: 'The function that is called to deal with one event or one batch of messages.', like: 'An onClick function in React, except that the click may be a message or an uploaded file.' },
  { id: 'eventbus', name: 'Event bus', forms: ['event buses'], means: 'A service that receives events and passes each one on to every target whose rule matches. On AWS this is EventBridge.', like: 'A mail room that reads the label on each letter and sends copies to the right desks.', source: src.pick },
  { id: 'execrole', name: 'Execution role', means: 'The set of permissions that a Lambda function works with. AWS gives it short-lived credentials for them.', like: 'A visitor badge that opens only certain doors and stops working tonight.', source: src.lambdaRole },
  { id: 'credentials', name: 'Credentials', forms: ['access key', 'temporary credentials'], means: 'Secret values that prove who is calling. Access keys are the long-lived kind, and temporary credentials expire.', like: 'A house key against a hotel key card. Only one of them stops working at checkout.', source: src.lambdaRole },
  { id: 'admin', name: 'AdministratorAccess', means: 'A ready-made AWS permission set that allows almost everything in the account.', like: 'Running every command with sudo.' },
  { id: 'env', name: 'Environment variables', means: 'Settings handed to a program from outside its code.', like: 'The dials on a washing machine. The machine stays the same, the settings change.' },
  { id: 'tracing', name: 'Tracing', means: 'Following one request through all the services it touches, with the time spent in each.', like: 'Parcel tracking: every stop, with a time beside it.' },

  // JavaScript, TypeScript and React
  { id: 'state', name: 'State', forms: ['useState'], means: 'Data that a component remembers between renders. Setting it asks React to draw the component again.', like: 'The score on a scoreboard. Change the number and the board is redrawn.', source: src.snapshot },
  { id: 'render', name: 'Render', means: 'React calls your component function to work out what the screen should show.', like: 'One frame of a film. Each is drawn from how things stand at that moment.', source: src.snapshot },
  { id: 'snapshot', name: 'Snapshot', means: 'A fixed copy of values at one moment. Later changes do not reach it.', like: 'A photo of a clock. It keeps showing 3:00 while the real clock moves on.', source: src.snapshot },
  { id: 'updater', name: 'Updater form', means: 'Passing a function to a state setter, as in setN(x => x + 1). React hands it the latest value.', like: '“Add one to whatever is on the board” against “write 1 on the board”.', source: src.snapshot },
  { id: 'effect', name: 'Effect', forms: ['useEffect'], means: 'Code that React runs after drawing, to connect with something outside React such as a timer or a server.', like: 'Plugging in a lamp once the furniture is in place, and unplugging it before you move out.', source: src.effect },
  { id: 'deps', name: 'Dependencies', means: 'The list at the end of useEffect. React runs the effect again when a value in it changes.', like: 'A smoke alarm’s sensors. It reacts only to what it is wired to notice.', source: src.effect },
  { id: 'callback', name: 'Callback', means: 'A function you hand over so that it can be called later.', like: 'Leaving your number with a busy shop: “call me when it is ready”.' },
  { id: 'promise', name: 'Promise', means: 'An object that stands for a result that will come later. .then() says what to do when it does.', like: 'The buzzer in a self-service restaurant. You do not have the food yet, but you will be told.', source: src.microtask },
  { id: 'microtask', name: 'Microtask', means: 'A small job, such as a promise callback, that runs as soon as the current code ends and before any timer.', like: 'A quick question at the counter, answered before the next customer is called.', source: src.microtask },
  { id: 'timer', name: 'Timer', forms: ['setTimeout', 'setInterval'], means: 'Asks the browser to call a function later: once with setTimeout, again and again with setInterval. The delay is a minimum.', like: 'A dentist’s appointment at 10:00. You are never seen earlier, but it may well be later.' },
  { id: 'union', name: 'Union', means: 'A type that allows one of several options, such as "small" | "large".', like: 'A multiple-choice field on a form. Anything off the list is refused.' },
  { id: 'generic', name: 'Generic', forms: ['<T, K'], means: 'A placeholder for a type that is filled in when the code is used. T and K are common names for one.', like: 'A function parameter, but for a type and not for a value.', source: src.generics },
  { id: 'keyof', name: 'keyof', means: 'A TypeScript word that turns a type into the union of its property names.', like: 'Object.keys(), but at compile time and for types.', source: src.generics },
  { id: 'compile', name: 'Compile', means: 'TypeScript checks your code and turns it into JavaScript before it runs.', like: 'A spell check before the letter goes out, and not after.' },
  { id: 'trace', name: 'Stack trace', means: 'The list of function calls that led to an error.', like: 'Retracing your steps to find where you lost your keys.' },
  { id: 'xss', name: 'XSS', means: 'Cross-site scripting. An attacker gets their own code to run inside your page, with everything your page may do.', like: 'Someone slips a line into the script, and the actor reads it out as if it belonged.', source: src.xss },
  { id: 'csp', name: 'CSP', means: 'Content Security Policy. Instructions from your site that tell the browser which scripts and files it may load.', like: 'A guest list at the door. Whoever is not on it stays outside.', source: src.csp },
]

export const term = (id: string) => terms.find((t) => t.id === id)!

const byForm = new Map(terms.flatMap((t) => [t.name, ...(t.forms ?? [])].map((f) => [f.toLowerCase(), t] as const)))
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Longest first, so “dead-letter queue” wins over “queue”.
const FIND = new RegExp(`(?<![\\w-])(${[...byForm.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?:e?s)?(?!\\w)`, 'gi')

export type Piece = string | { term: Term; text: string }

/** Splits text at its terms. Each term is marked once, and those in `skip` stay plain. */
export function split(text: string, skip: Iterable<string> = []): Piece[] {
  const seen = new Set(skip)
  const out: Piece[] = []
  let at = 0
  for (const m of text.matchAll(FIND)) {
    const t = byForm.get(m[1].toLowerCase())!
    if (seen.has(t.id)) continue
    seen.add(t.id)
    if (m.index > at) out.push(text.slice(at, m.index))
    out.push({ term: t, text: m[0] })
    at = m.index + m[0].length
  }
  if (at < text.length) out.push(text.slice(at))
  return out
}

/** The ids of the terms used in some texts, in order of appearance. */
export const used = (...texts: (string | undefined)[]) => split(texts.filter(Boolean).join('\n')).flatMap((p) => (typeof p === 'string' ? [] : [p.term.id]))
