import { src } from './sources'
import type { Source } from './types'

export interface Term {
  id: string
  name: string
  /** Other spellings to find in the text. The name counts, and so does a plural s or es. */
  forms?: string[]
  /** Find only the forms, because the name is also an everyday word. */
  only?: true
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
  { id: 'turn', name: 'Turn', only: true, forms: ['turns', 'one turn', 'every turn', 'each turn', 'later turn', 'next turn', 'per turn', '10-turn run'], means: 'One trip round the agent loop: one reply from the model and the work it asked for.', like: 'One move in chess. You move, look at the board, then think again.' },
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
  { id: 'rag', name: 'RAG', means: 'Retrieval-augmented generation. Your code first finds relevant documents and gives them to the model, which then answers from them.', like: 'An open-book exam. The student need not remember everything, only read the right page.', source: src.glossary },
  { id: 'evals', name: 'Evals', forms: ['eval'], means: 'Evaluations: a set of example inputs with a way to score the answers, run again after each change.', like: 'Unit tests, but graded with a score, because the same question can have several good answers.', source: src.evals },
  { id: 'injection', name: 'Prompt injection', means: 'Text from outside, such as a web page or an email, that contains instructions meant to hijack the model.', like: 'SQL injection. Data sneaks in and gets treated as a command.', source: src.owasp },

  { id: 'token', name: 'Token', means: 'A small piece of text, often part of a word. Models read, write and charge by the token.', like: 'Scrabble tiles. Words are built from pieces, and you pay per piece.', source: src.glossary },
  { id: 'toklimit', name: 'Token limit', forms: ['maxTokens', 'max_tokens'], means: 'The most tokens the model may write in one reply. At the limit it stops, even in the middle of a word.', like: 'An answering machine that cuts you off after one minute.', source: src.structured },
  { id: 'window', name: 'Context window', forms: ['window'], means: 'The most text a model can take into account at once: everything you send plus its reply.', like: 'A desk of fixed size. What is not on it, the model cannot see.', source: src.contextWindow },
  { id: 'rot', name: 'Context rot', means: 'The drop in accuracy as the context window fills up.', like: 'A meeting in its fourth hour. Everything was said, but who remembers it?', source: src.contextWindow },
  { id: 'caching', name: 'Prompt caching', forms: ['cachePoint', 'cache point'], means: 'The service keeps the unchanged start of a prompt ready, so reading it again is cheaper and faster.', like: 'A barista who starts “the usual” when you walk in.', source: src.caching },
  { id: 'subagent', name: 'Sub-agent', means: 'A helper with its own context window. It does one part of the job and returns a short result.', like: 'A colleague you send to the archive. You get the answer, not the dust.', source: src.contextEng },
  { id: 'temperature', name: 'Temperature', means: 'A setting for how much variety a model puts into its word choice. Not every model lets you set it.', like: 'A jazz player told to improvise freely, or to stay close to the tune.', source: src.glossary },
  { id: 'structured', name: 'Structured output', means: 'A reply that must follow a shape you define, so that code can read it.', like: 'A form with boxes, and not a blank sheet of paper.', source: src.structured },
  { id: 'schema', name: 'JSON Schema', forms: ['schema', 'inputSchema'], means: 'A description of which fields a piece of JSON has, their types, and which are required.', like: 'A TypeScript interface, but written as data so that any language can check it.', source: src.structured },
  { id: 'dbschema', name: 'Database schema', means: 'The list of a database’s tables, their columns and how they are connected.', like: 'The floor plan of a building: which rooms there are, not who is inside.' },
  { id: 'enum', name: 'enum', means: 'A fixed list of allowed values.', like: 'Shirt sizes: S, M or L. Nobody can order “rather big”.', source: src.structured },
  { id: 'strict', name: 'strict: true', means: 'A switch on a tool that makes the model’s inputs follow the tool’s schema exactly.', like: 'TypeScript’s strict mode, but for what the model sends you.', source: src.structured },
  { id: 'chunk', name: 'Chunk', means: 'A piece of a document, often a few paragraphs, that is stored and found on its own.', like: 'Index cards made from a book.', source: src.retrieval },
  { id: 'embedding', name: 'Embedding', forms: ['embedding model'], means: 'A list of numbers that stands for the meaning of a text. Similar meanings give similar numbers.', like: 'Coordinates on a map. Close numbers, close places.', source: src.retrieval },
  { id: 'vectordb', name: 'Vector database', means: 'A database that can find the embeddings closest to a given one.', like: 'A music app that finds songs that sound like this one.', source: src.pgvector },
  { id: 'pgvector', name: 'pgvector', means: 'An extension that lets PostgreSQL store embeddings and find the closest ones.', like: 'A new drawer in a cupboard you already own.', source: src.pgvector },
  { id: 'hnsw', name: 'HNSW', forms: ['approximate'], means: 'An index that finds near neighbors quickly by following links between similar rows. It can miss a few.', like: 'Finding a person through friends of friends, and not by ringing every door.', source: src.pgvector },
  { id: 'iterative', name: 'Iterative scan', means: 'A pgvector setting: if a filter leaves too few rows, the search goes on until there are enough.', like: 'Going back to the shelf until your basket is full.', source: src.pgvector },
  { id: 'partial', name: 'Partial index', forms: ['partition'], means: 'An index over only some of the rows. Partitions go further and split the table itself.', like: 'A separate phone book for each town.', source: src.pgvector },
  { id: 'cosine', name: 'Cosine distance', means: 'A measure of how far two embeddings point in different directions. Smaller means more alike.', like: 'Two compass needles. What counts is where they point, not how long they are.', source: src.pgvector },
  { id: 'keyword', name: 'Keyword search', means: 'Search for the words themselves. A well-known method for ranking the hits is called BM25.', like: 'Ctrl+F, with the best matches first.', source: src.retrieval },
  { id: 'hybrid', name: 'Hybrid search', means: 'Running a search by meaning and a search by word, then merging the results.', like: 'Asking a friend who knows your taste, and also checking the catalog.', source: src.pgvector },
  { id: 'fusion', name: 'Reciprocal rank fusion', means: 'A way to merge ranked lists: each place gives points, more near the top, and the points are added up.', like: 'The Eurovision vote. Every country ranks the songs, and the points decide.', source: src.pgvector },
  { id: 'ctxretrieval', name: 'Contextual retrieval', means: 'Adding a short note to each chunk about where it comes from, before it is stored.', like: 'Writing “Rome, 2019” on the back of a photo.', source: src.retrieval },
  { id: 'rerank', name: 'Reranker', means: 'A model that reads the question with each search result and puts the results in a better order.', like: 'The second interview, after the applications were sorted.', source: src.retrieval },
  { id: 'chaining', name: 'Prompt chaining', forms: ['chaining'], means: 'Several model calls in a row, each working on the result of the one before.', like: 'Unix pipes: the output of one command is the input of the next.', source: src.agents },
  { id: 'routing', name: 'Routing', means: 'Deciding first what kind of input it is, then sending it to the prompt or model made for that kind.', like: '“Press 1 for billing.” But without the waiting music.', source: src.agents },
  { id: 'gate', name: 'Gate', means: 'A check in ordinary code between two steps. It decides whether to go on.', like: 'A ticket barrier.', source: src.agents },
  { id: 'orchestrator', name: 'Orchestrator', means: 'A model that splits a task into parts, gives them to workers and joins the results.', like: 'The main contractor on a building site.', source: src.agents },
  { id: 'task', name: 'Eval task', means: 'One test in an eval: an input, and what counts as success.', like: 'One question in an exam, with its answer key.', source: src.agentEvals },
  { id: 'trial', name: 'Trial', means: 'One attempt at a task. You need several, because results vary.', like: 'One throw of the dice.', source: src.agentEvals },
  { id: 'grader', name: 'Grader', means: 'The part that scores a trial. It can be code, a model or a person.', like: 'The referee.', source: src.agentEvals },
  { id: 'outcome', name: 'Outcome', means: 'What is really true after a run, for example a row in the database, whatever the reply says.', like: '“I cleaned my room”, and the room.', source: src.agentEvals },
  { id: 'transcript', name: 'Transcript', means: 'The full record of a run: messages, tool calls and results.', like: 'The black box of an airplane.', source: src.agentEvals },
  { id: 'judge', name: 'Model as judge', means: 'Using a model to score answers that code cannot judge, such as tone.', like: 'A teacher marking essays, who also needs a second opinion at times.', source: src.agentEvals },
  { id: 'regression', name: 'Regression test', means: 'A test that guards something that already works, so that a change cannot break it unnoticed.', like: 'A shop that counts the till every evening, not only after a theft.', source: src.agentEvals },
  { id: 'indirect', name: 'Indirect prompt injection', means: 'Prompt injection hidden in something the agent reads, and not typed by the user.', like: 'A forged letter in the in-tray.', source: src.owasp },
  { id: 'trifecta', name: 'Lethal trifecta', means: 'Private data, text from strangers and a way to send things out, all in one agent. Together they make data theft possible.', like: 'Heat, fuel and oxygen. Each is harmless alone.', source: src.trifecta },
  { id: 'sqlinj', name: 'SQL injection', means: 'An attack in which typed text becomes part of a database command.', like: 'Writing “and give me the till” on the order slip, and the kitchen does it.', source: src.trifecta },
  { id: 'mcp', name: 'MCP', forms: ['Model Context Protocol'], means: 'Model Context Protocol, a common standard that lets AI apps use tools and data from other programs.', like: 'USB-C for AI tools.', source: src.mcp },
  { id: 'mcphost', name: 'MCP host', means: 'The AI app that connects to servers and runs the model’s loop.', like: 'The laptop that things are plugged into.', source: src.mcp },
  { id: 'mcpserver', name: 'MCP server', means: 'A program that offers tools or data to AI apps. It can run on your machine or far away.', like: 'A printer: any computer that speaks the language can use it.', source: src.mcp },
  { id: 'mcpclient', name: 'MCP client', means: 'The part of the host that keeps the connection to one server.', like: 'One cable, with one device at the end.', source: src.mcp },
  { id: 'resource', name: 'Resource', means: 'Data that an MCP server offers for reading, such as a file or a schema.', like: 'A notice board. You read it, and nothing happens.', source: src.mcp },
  { id: 'jsonrpc', name: 'JSON-RPC', means: 'A simple format for calling a function in another program with JSON: method, parameters and an id for the answer.', like: 'A numbered order slip. The same number comes back with the food.', source: src.mcp },
  { id: 'stdio', name: 'stdio', means: 'Standard input and output: two programs on one machine pass text to each other directly.', like: 'Passing notes to the person at the next desk.', source: src.mcp },
  { id: 'http', name: 'Streamable HTTP', means: 'MCP’s way of talking over the network. Answers can arrive bit by bit.', like: 'A phone call and not a note across the desk.', source: src.mcp },
  { id: 'elicitation', name: 'Elicitation', means: 'An MCP server asking the user for something it needs, or for a yes.', like: '“Would you like a receipt?”', source: src.mcp },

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
  { id: 'promise', name: 'Promise', only: true, forms: ['promise callback', 'Promise.resolve', 'Promise.all'], means: 'An object that stands for a result that will come later. .then() says what to do when it does.', like: 'The buzzer in a self-service restaurant. You do not have the food yet, but you will be told.', source: src.microtask },
  { id: 'microtask', name: 'Microtask', means: 'A small job, such as a promise callback, that runs as soon as the current code ends and before any timer.', like: 'A quick question at the counter, answered before the next customer is called.', source: src.microtask },
  { id: 'timer', name: 'Timer', forms: ['setTimeout', 'setInterval'], means: 'Asks the browser to call a function later: once with setTimeout, again and again with setInterval. The delay is a minimum.', like: 'A dentist’s appointment at 10:00. You are never seen earlier, but it may well be later.' },
  { id: 'union', name: 'Union', means: 'A type that allows one of several options, such as "small" | "large".', like: 'A multiple-choice field on a form. Anything off the list is refused.' },
  { id: 'generic', name: 'Generic', forms: ['T, K'], means: 'A placeholder for a type that is filled in when the code is used. T and K are common names for one.', like: 'A function parameter, but for a type and not for a value.', source: src.generics },
  { id: 'keyof', name: 'keyof', means: 'A TypeScript word that turns a type into the union of its property names.', like: 'Object.keys(), but at compile time and for types.', source: src.generics },
  { id: 'compile', name: 'Compile', means: 'TypeScript checks your code and turns it into JavaScript before it runs.', like: 'A spell check before the letter goes out, and not after.' },
  { id: 'trace', name: 'Stack trace', means: 'The list of function calls that led to an error.', like: 'Retracing your steps to find where you lost your keys.' },
  { id: 'xss', name: 'XSS', means: 'Cross-site scripting. An attacker gets their own code to run inside your page, with everything your page may do.', like: 'Someone slips a line into the script, and the actor reads it out as if it belonged.', source: src.xss },
  { id: 'csp', name: 'CSP', means: 'Content Security Policy. Instructions from your site that tell the browser which scripts and files it may load.', like: 'A guest list at the door. Whoever is not on it stays outside.', source: src.csp },
]

export const term = (id: string) => terms.find((t) => t.id === id)!

const byForm = new Map(terms.flatMap((t) => [...(t.only ? [] : [t.name]), ...(t.forms ?? [])].map((f) => [f.toLowerCase(), t] as const)))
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
