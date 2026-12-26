import { src } from '../sources'
import type { Play } from '../types'

export const awsGames: Play[] = [
  {
    id: 'sort-aws', topic: 'aws', title: 'The Sorting Office', about: 'Put each job into the service that fits', lesson: 'aws-pick', source: src.integration,
    intro: 'Drag each card into its box, or tap the box. The card waits for you.',
    like: 'A mail room. The words on the envelope tell you which tray it goes in.',
    goals: [
      { id: 'messages', text: 'Sort the messages: queue, topic, bus or stream?' },
      { id: 'storage', text: 'Sort the storage: which place keeps what?' },
      { id: 'code', text: 'Sort the code: which service does each snippet talk to?' },
    ],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'messages', name: 'Messages',
          bins: [
            { name: 'SQS', is: 'A line of jobs. Each is done once, then deleted.' },
            { name: 'SNS', is: 'One shout. Every subscriber hears it at once.' },
            { name: 'EventBridge', is: 'Looks inside each event, chooses who gets it, and has a clock.' },
            { name: 'Kinesis', is: 'A diary of a constant flow. Many can read it, and read it again.' },
          ],
          cards: [
            { text: 'One worker takes each order, *then it is deleted*', bin: 0 },
            { text: 'Jobs *wait in line* while all workers are busy', bin: 0 },
            { text: 'The same alert goes out *by email and by text message*', bin: 1 },
            { text: 'Tell *every subscriber at once*, whatever is inside', bin: 1 },
            { text: 'Eight teams send 40 kinds of events, and *rules decide who gets which*', bin: 2 },
            { text: 'Start a function *every night at two*', bin: 2 },
            { text: 'Thousands of sensor values a second. *Three teams read the same ones, again and again*', bin: 3 },
            { text: 'A nonstop flood of clicks, *each reader at its own pace*', bin: 3 },
          ],
        },
        {
          id: 'storage', name: 'Storage',
          bins: [
            { name: 'S3', is: 'Files of any kind and size.' },
            { name: 'DynamoDB', is: 'Finds one item by its key, fast, however many there are.' },
            { name: 'Aurora', is: 'Tables that belong together, with SQL.' },
            { name: 'ElastiCache', is: 'A short memory that answers in less than a millisecond.' },
          ],
          cards: [
            { text: '*Photos and videos* that users upload', bin: 0 },
            { text: 'Ten years of *log files*, stored cheaply', bin: 0 },
            { text: 'Fetch one shopping cart *by its key*, among millions', bin: 1 },
            { text: 'Millions of items, *each with other fields*, found by ID', bin: 1 },
            { text: 'Invoices *joined with* customers and payments', bin: 2 },
            { text: 'Questions that change every week, *asked in SQL*', bin: 2 },
            { text: 'Keep the answer to a slow query *for one minute*', bin: 3 },
            { text: 'Spare the database: *hold popular results in memory*', bin: 3 },
          ],
        },
        {
          id: 'code', name: 'Code',
          bins: [
            { name: 'SQS', is: 'A line of jobs. Each is done once, then deleted.' },
            { name: 'SNS', is: 'One shout. Every subscriber hears it at once.' },
            { name: 'EventBridge', is: 'Looks inside each event and chooses who gets it.' },
            { name: 'DynamoDB', is: 'Finds one item by its key, fast.' },
          ],
          cards: [
            { code: 'new ReceiveMessageCommand({\n  QueueUrl,\n  WaitTimeSeconds: 20,\n})', text: 'A worker asks a queue for work, and waits up to 20 seconds for some to arrive.', bin: 0 },
            { code: 'new DeleteMessageCommand({\n  QueueUrl,\n  ReceiptHandle,\n})', text: 'The job is done, so the worker takes it out of the queue.', bin: 0 },
            { code: 'new PublishCommand({\n  TopicArn,\n  Message: "Order 17 paid",\n})', text: 'Published to a topic. Every subscriber gets a copy.', bin: 1 },
            { code: 'new SubscribeCommand({\n  TopicArn,\n  Protocol: "sqs",\n  Endpoint: queueArn,\n})', text: 'A queue subscribes to a topic, so it gets a copy of each message.', bin: 1 },
            { code: 'new PutEventsCommand({\n  Entries: [{\n    Source: "shop.orders",\n    DetailType: "OrderPlaced",\n    Detail,\n  }],\n})', text: 'A source and a type, so that rules can choose who gets the event.', bin: 2 },
            { code: '{\n  source: ["shop.orders"],\n  detail: {\n    total: [{ numeric: [">", 100] }],\n  },\n}', text: 'An event pattern. A rule looks inside and lets only large orders through.', bin: 2 },
            { code: 'new GetItemCommand({\n  TableName: "carts",\n  Key: { userId: { S: "u-7" } },\n})', text: 'One item, found by its key.', bin: 3 },
            { code: 'new PutItemCommand({\n  TableName: "orders",\n  Item,\n  ConditionExpression:\n    "attribute_not_exists(id)",\n})', text: 'Saves an item, but only if none with this ID exists.', bin: 3 },
          ],
        },
      ],
    },
    learned: ['A queue for work, a topic for a shout, a bus for choosing, a stream for reading again.', 'Files, one item by its key, linked tables, or a short memory: four different places.', 'The names in the code say it: QueueUrl, TopicArn, Source, Key.'],
    check: ['aws-pi-three', 'aws-pi-share'],
  },
  {
    id: 'fix-aws', topic: 'aws', title: 'The Repair Desk', about: 'Messy problems that need several parts', lesson: 'aws-protect', source: src.sqsDlq,
    intro: 'The problems are below. Drag parts onto one, or tap a part and then the problem. Most need more than one part.',
    like: 'A repair shop. A bike with a flat tyre and no brakes needs two different things, and a new bell helps with neither.',
    goals: [
      { id: 'queue', text: 'Repair three systems that lose or repeat work.' },
      { id: 'load', text: 'Repair three systems that break under load.' },
    ],
    game: {
      kind: 'fix',
      rounds: [
        {
          id: 'queue', name: 'Lost work',
          parts: [
            { id: 'queue', name: 'Queue', is: 'Holds work until someone has time for it.' },
            { id: 'topic', name: 'Topic', is: 'Gives every subscriber a copy.' },
            { id: 'dlq', name: 'Dead-letter queue', is: 'A place aside for messages that failed too often.' },
            { id: 'key', name: 'Idempotency key', is: 'Lets the receiver recognise work it has done already.' },
            { id: 'retry', name: 'Retry', is: 'Tries again after an error.' },
            { id: 'cdn', name: 'CDN', is: 'Keeps copies of files near the visitors.' },
          ],
          problems: [
            {
              text: 'Mail, invoice and stock must all hear of each order. Any of them may be down for an hour.', needs: ['topic', 'queue'],
              still: { topic: 'The work waits safely now. But one queue gives each message to one reader, and three need it.', queue: 'All three get a copy now. But whoever is down at that moment misses it.' },
              done: 'The topic copies the order, and a queue for each service keeps its copy until the service is back.',
            },
            {
              text: 'The network drops one payment call in a hundred. Those orders are never paid, and nobody may pay twice.', needs: ['retry', 'key'],
              still: { retry: 'Paying twice is impossible now. But the lost call is still lost, because nobody sends it again.', key: 'The call is sent again now. But if only the answer was lost, the customer pays twice.' },
              done: 'You try again, and the key tells the payment service that it is the same order.',
            },
            {
              text: 'Uploads arrive in bursts and get lost. One broken file is tried again for days and holds up the rest.', needs: ['queue', 'dlq'],
              still: { queue: 'The broken file has a place to go. But nothing holds the burst, so uploads still get lost.', dlq: 'The burst waits in line now. But the broken file comes back again and again.' },
              done: 'The queue holds the burst. After a few failed tries, the broken file moves aside for a person to look at.',
            },
            {
              text: 'A queue delivers one message twice, and the customer gets two parcels.', needs: ['key'],
              still: { key: 'The second delivery still looks like a new order.' },
              done: 'The receiver sees that it has done this order already, and skips it.',
            },
          ],
        },
        {
          id: 'load', name: 'Too much load',
          parts: [
            { id: 'backoff', name: 'Backoff', is: 'Waits longer after each failed try.' },
            { id: 'jitter', name: 'Jitter', is: 'Adds a bit of chance to each wait.' },
            { id: 'queue', name: 'Queue', is: 'Holds work until someone has time for it.' },
            { id: 'maxconc', name: 'Maximum concurrency', is: 'Limits how many copies of a function read a queue at once.' },
            { id: 'cache', name: 'Cache', is: 'Remembers an answer for a while.' },
            { id: 'timeout', name: 'Timeout', is: 'Stops waiting after a fixed time.' },
          ],
          problems: [
            {
              text: 'A server comes back after an outage. 5,000 clients call it every second, all in step, and it falls again.', needs: ['backoff', 'jitter'],
              still: { backoff: 'They are out of step now. But they still come back almost at once, thousands every second.', jitter: 'The waits grow now. But everyone waits equally long, so they all return together.' },
              done: 'The waits grow and differ, so the clients come back a few at a time.',
            },
            {
              text: 'Every sale starts hundreds of function copies, and the database runs out of connections. The work may take longer, but none may be lost.', needs: ['queue', 'maxconc'],
              still: { queue: 'A limit alone needs a place where the rest can wait. Without one there is nothing to limit.', maxconc: 'The work waits in line now. But hundreds of copies still take it out at once.' },
              done: 'The work waits, and only a few copies at a time go to the database.',
            },
            {
              text: 'The same price list is asked for 900 times a second. When the slow price service hangs, every page hangs with it.', needs: ['cache', 'timeout'],
              still: { cache: 'A page gives up quickly now. But the service still gets every one of the 900 calls.', timeout: 'Most pages get the remembered list. But a page that must ask still hangs as long as the service does.' },
              done: 'Most requests never reach the service, and those that do give up in time.',
            },
            {
              text: 'A partner’s service is often slow or down for a minute. Your calls hang, then all your servers try again at the same moment, without a pause.', needs: ['timeout', 'backoff', 'jitter'],
              still: { timeout: 'A call that hangs is still never given up, so the next try never starts.', backoff: 'After an error, the next try still comes almost at once.', jitter: 'All your servers still wait equally long and return together.' },
              done: 'Give up in time, wait longer after each try, and not in step with the others.',
            },
          ],
        },
      ],
    },
    learned: ['Real problems often need two parts: one alone moves the trouble somewhere else.', 'Ask of each part what it changes. If the symptom stays, something is still missing.', 'Retry and idempotency key belong together, and so do backoff and jitter.'],
    check: ['aws-tw-key', 'aws-pr-db'],
  },
  {
    id: 'shape-aws', topic: 'aws', title: 'Shape Sorter: where can it run?', about: 'One job can fit several services', lesson: 'aws-protect', source: src.lambdaLimits,
    intro: 'Drop each job into every hole it fits. Many fit more than one. When you have found them all, say so.',
    like: 'The toy with holes for blocks. The question is not which hole is best, but which ones the block can pass at all.',
    goals: [
      { id: 'compute', text: 'Find every place where each job can run.' },
      { id: 'data', text: 'Find every store that can do what is asked.' },
    ],
    game: {
      kind: 'shape',
      rounds: [
        {
          id: 'compute', name: 'Where it runs',
          holes: [
            { name: 'Lambda', is: 'Your function, started by an event. At most 30 minutes and 10 GB of memory.' },
            { name: 'Fargate', is: 'Your container, with no server to look after. Runs as long as you like.' },
            { name: 'EC2', is: 'A whole computer in the cloud. You choose everything and look after everything.' },
          ],
          pieces: [
            { text: 'A video job that runs for three hours without a pause', fits: [1, 2], why: ['Lambda stops a function after 30 minutes. On Lambda Managed Instances it is 90.', 'A container has no fixed time limit.', 'The computer is yours, so it runs as long as you want.'] },
            { text: 'Make a small picture after each upload, in two seconds', fits: [0, 1, 2], why: ['Short, and started by an event. Made for this.', 'It works, but a container waits and costs money between uploads.', 'It works, but you look after a computer for two seconds of work.'] },
            { text: 'A program that needs its own changes to the operating system', fits: [2], why: ['AWS looks after the system, and you cannot change it.', 'You choose what is in the container, but the system under it is not yours.', 'Full control of the system. This is what EC2 is for.'] },
            { text: 'A web address that gets five requests a day and must answer at once. In between it must cost nothing.', fits: [0], why: ['You pay while the code runs, and nothing for waiting.', 'To answer at once, a task has to run all day, and you pay for it.', 'To answer at once, the computer has to be on, and you pay for that.'] },
            { text: 'One task that needs 60 GB of memory', fits: [1, 2], why: ['A function gets at most 10 GB.', 'A task can have up to 244 GB.', 'You choose a computer that is large enough.'] },
          ],
        },
        {
          id: 'data', name: 'Where it lives',
          holes: [
            { name: 'S3', is: 'Files of any kind and size.' },
            { name: 'DynamoDB', is: 'Finds one item by its key, fast. An item holds up to 400 KB.' },
            { name: 'Aurora', is: 'Tables that belong together, with SQL.' },
          ],
          pieces: [
            { text: 'A video of 2 GB', fits: [0], why: ['Large files are its everyday work.', 'An item holds at most 400 KB. Keep the file in S3 and its address here.', 'A table is the wrong place for a file this large. Keep it in S3 and its address here.'] },
            { text: 'Get one user’s settings by user ID', fits: [0, 1, 2], why: ['One small file per user works, though it is not the fastest.', 'One item by its key. Made for this.', 'One row by its key. Any SQL database does this well.'] },
            { text: 'Change two accounts together, or neither of them', fits: [1, 2], why: ['Each file is written on its own. Two cannot change as one.', 'A DynamoDB transaction writes several items, or none.', 'A transaction changes several rows, or none.'] },
            { text: 'Join orders, customers and payments in a new way every week', fits: [2], why: ['It keeps files and does not join them.', 'It has no joins. You plan the questions before you store the data.', 'Joining tables in new ways is what SQL is for.'] },
          ],
        },
      ],
    },
    learned: ['A hard limit decides first: 30 minutes and 10 GB rule Lambda out.', 'If several services fit, compare what waiting costs and what you must look after.', 'A key finds one item in any store. Joining in new ways needs SQL.'],
    check: ['aws-burst', 'aws-run-long'],
  },
  {
    id: 'brew-aws', topic: 'aws', title: 'Cloud Alchemy', about: 'Two services make a new thing', lesson: 'aws-pick', source: src.serverless,
    intro: 'Read the order first. Then put the two things that make it into the pot. You have three tries.',
    like: 'Cooking to order. You do not throw everything into the pot. You read the order and take what it needs.',
    goals: [
      { id: 'basics', text: 'Make the six basics.' },
      { id: 'more', text: 'Build on what you made.' },
    ],
    game: {
      kind: 'brew',
      things: [
        { id: 's3', name: 'S3', icon: '🗂️', is: 'Stores files, and can report each new one.' },
        { id: 'fn', name: 'Lambda', icon: '⚡', is: 'Runs your code when something happens.' },
        { id: 'q', name: 'SQS', icon: '📥', is: 'Holds jobs until someone takes them.' },
        { id: 'cdn', name: 'CloudFront', icon: '🌍', is: 'Keeps copies close to every visitor.' },
        { id: 'clock', name: 'Scheduler', icon: '⏰', is: 'Starts something at a fixed time.' },
        { id: 'db', name: 'DynamoDB', icon: '🔑', is: 'Finds one item by its key, fast.' },
        { id: 'api', name: 'API Gateway', icon: '🚪', is: 'Takes requests from the web and passes them on.' },
        { id: 'topic', name: 'SNS', icon: '📣', is: 'Gives every subscriber a copy.' },
        { id: 'site', name: 'Fast website', icon: '🖼️', is: 'Files in one place, with copies near every visitor.' },
        { id: 'thumb', name: 'Picture shrinker', icon: '🤏', is: 'A new file wakes the function that makes a small version.' },
        { id: 'night', name: 'Night job', icon: '🌙', is: 'A clock wakes a function.' },
        { id: 'worker', name: 'Patient worker', icon: '👷', is: 'Work waits in line, and a function takes it out.' },
        { id: 'fanout', name: 'Fan-out', icon: '🪭', is: 'Each receiver has a queue with its own copy.' },
        { id: 'endpoint', name: 'Web endpoint', icon: '🛎️', is: 'A request from the web runs your function.' },
        { id: 'service', name: 'Small web service', icon: '🏪', is: 'Takes requests, runs code and remembers data.' },
        { id: 'cached', name: 'Service with a cache', icon: '🏎️', is: 'Repeated questions are answered near the visitor.' },
        { id: 'safe', name: 'Worker with a safety net', icon: '🛟', is: 'Messages that keep failing move aside.' },
        { id: 'pipeline', name: 'Order pipeline', icon: '🏭', is: 'Every team gets each order and works at its own speed.' },
      ],
      rounds: [
        {
          id: 'basics', name: 'Basics', shelf: ['s3', 'fn', 'q', 'cdn', 'clock', 'api', 'topic'],
          orders: [
            { need: 'Every photo that is uploaded gets a small version, by itself.', mix: ['s3', 'fn'], makes: 'thumb', why: 'S3 reports the new file, and the report starts the function. Save the small version elsewhere, or it starts the function again.' },
            { need: 'A website of plain files that opens fast in Tokyo and in Vienna.', mix: ['s3', 'cdn'], makes: 'site', why: 'S3 holds the files. The first visitor in a region fills the copy there, and the next ones get it from nearby.' },
            { need: 'Every night at two, old accounts are cleaned up.', mix: ['clock', 'fn'], makes: 'night', why: 'The clock starts the function. No server sits idle for the rest of the day.' },
            { need: 'Heavy work arrives in bursts. It may wait, but none may be lost.', mix: ['q', 'fn'], makes: 'worker', why: 'The queue holds the burst, and the function takes the work out in small batches.' },
            { need: 'Three teams each need every order, even a team that is down right now.', mix: ['topic', 'q'], makes: 'fanout', why: 'The topic makes the copies, and a queue for each team keeps its copy safe.' },
            { need: 'A phone app sends a request, and your code answers it.', mix: ['api', 'fn'], makes: 'endpoint', why: 'API Gateway is the door to the web, and behind it a function runs for each request.' },
          ],
        },
        {
          id: 'more', name: 'Build on it', shelf: ['endpoint', 'worker', 'fanout', 'db', 'cdn', 'q'],
          orders: [
            { need: 'The endpoint forgets everything. It should remember each user’s cart.', mix: ['endpoint', 'db'], makes: 'service', why: 'A function keeps nothing for sure between two requests. The table does, and finds a cart by its key.' },
            { need: 'Thousands ask your new service for the same product list. Most should not reach your code at all.', mix: ['service', 'cdn'], makes: 'cached', why: 'CloudFront also works in front of a web service. A repeated question gets the copy.' },
            { need: 'One broken message comes back to the worker forever.', mix: ['worker', 'q'], makes: 'safe', why: 'A second queue takes in what failed too often. That is a dead-letter queue.' },
            { need: 'Every team should get each order and work through it at its own speed.', mix: ['fanout', 'worker'], makes: 'pipeline', why: 'The copies wait in each team’s queue, and each team’s function takes them out when it can.' },
          ],
        },
      ],
    },
    learned: ['Most cloud designs are small pairs: something that starts the work, and something that does it.', 'The words of the order name the pair: “every night” is a clock, “may wait” is a queue.', 'Pairs join into larger systems, and each part still does its one job.'],
    check: ['aws-burst', 'aws-pi-three'],
  },
  {
    id: 'door-aws', topic: 'aws', title: 'The Bouncer', about: 'You are the policy. Who may come in?', lesson: 'aws-pick', source: src.iamLogic,
    intro: 'The rule is on the door. Look at each guest and decide as AWS would. Nothing else gives permission here.',
    like: 'A bouncer with two lists: who may come in, and who may never.',
    goals: [
      { id: 'policy', text: 'Check requests against a policy.' },
      { id: 'pattern', text: 'Check events against an event pattern.' },
    ],
    game: {
      kind: 'door',
      rounds: [
        {
          id: 'policy', name: 'A policy', rule: 'Allow  s3:GetObject\n       photos/*\nDeny   s3:*\n       photos/private/*', says: 'Read files in the photos bucket, but do nothing at all under private.',
          guests: [
            { code: 'Read\nphotos/cat.jpg', ok: true, why: 'The first part allows reading, and no part forbids it.' },
            { code: 'Write\nphotos/cat.jpg', ok: false, why: 'Nothing allows writing. What is not allowed is refused.' },
            { code: 'Read\nphotos/private/id.jpg', ok: false, why: 'One part allows it and one forbids it. A Deny always wins.' },
            { code: 'Read\nphotos/2026/may/cat.jpg', ok: true, why: 'The star also covers folders inside folders.' },
            { code: 'Read\nmusic/song.mp3', ok: false, why: 'This is another bucket, and nothing allows it.' },
            { code: 'List all files in\nphotos', ok: false, why: 'Listing is a permission of its own, s3:ListBucket. Reading a file does not include it.' },
            { code: 'Read\nphotos/privateer.jpg', ok: true, why: 'The Deny ends with “private/”. This name only begins in the same way.' },
          ],
        },
        {
          id: 'pattern', name: 'A pattern', rule: '{\n  source: ["shop.orders"],\n  "detail-type":\n    ["OrderPlaced", "OrderChanged"],\n  detail: {\n    total: [{ numeric: [">", 100] }],\n  },\n}', says: 'Orders that were placed or changed, with a total above 100.',
          guests: [
            { code: 'shop.orders, OrderPlaced\n{ total: 250 }', ok: true, why: 'Source, type and total all fit.' },
            { code: 'shop.orders, OrderPlaced\n{ total: 100 }', ok: false, why: '100 is not above 100.' },
            { code: 'shop.orders, OrderCanceled\n{ total: 250 }', ok: false, why: 'This type is not in the list.' },
            { code: 'shop.orders, OrderChanged\n{ total: 101 }', ok: true, why: 'Several values in one list mean “either of these”.' },
            { code: 'shop.orders, OrderPlaced\n{ total: 250, country: "AT" }', ok: true, why: 'The pattern looks only at the fields it names. Others may be there.' },
            { code: 'shop.returns, OrderPlaced\n{ total: 250 }', ok: false, why: 'The source is another one. Every named field has to fit.' },
            { code: 'shop.orders, OrderPlaced\n{ country: "AT" }', ok: false, why: 'The pattern asks for a total, and there is none.' },
          ],
        },
      ],
    },
    learned: ['What no policy allows is refused, and a Deny beats every Allow.', 'In an event pattern, values in one list mean “or”, and several fields mean “and”.', 'A pattern ignores extra fields, so events can grow without breaking rules.'],
    check: ['aws-role', 'aws-pi-pattern'],
  },
  {
    id: 'change-aws', topic: 'aws', title: 'Flip the Answer', about: 'Change one fact, and another service wins', lesson: 'aws-pick', source: src.integration,
    intro: 'Tap one fact to change it, so that the wanted service becomes the right answer. Only one fact is changed at a time.',
    like: 'A judge who knows which one detail would turn the verdict.',
    goals: [
      { id: 'messages', text: 'Turn SQS into three other answers.' },
      { id: 'run', text: 'Turn Lambda into three other answers.' },
    ],
    game: {
      kind: 'change',
      rounds: [
        {
          id: 'messages', name: 'Messages', start: 'Right answer: SQS. One reader, work that is done once, and a place to wait.',
          parts: [
            { text: 'Orders come in, about ten a minute.', to: 'Orders come in, about a thousand a second.', gives: 'Still SQS. It copes with far more than that, so volume alone decides nothing.' },
            { text: 'One service packs them.', to: 'Packing, invoices and mail each need every order.', gives: 'Now SNS, with a queue for each service. One queue gives each message to only one of them.' },
            { text: 'Once an order is packed, nobody needs its message again.', to: 'Next week, someone wants to read all messages again from the start.', gives: 'Now Kinesis. A queue deletes what is done, and a stream keeps its records for up to a year.' },
            { text: 'Every order is treated the same.', to: 'Some orders go to customs and some to the fraud team, by rules that change often.', gives: 'Now EventBridge. Its rules look inside each event and choose who gets it.' },
          ],
          wants: [
            { text: 'Make Kinesis the right answer.', part: 2 },
            { text: 'Make SNS the right answer.', part: 1 },
            { text: 'Make EventBridge the right answer.', part: 3 },
          ],
        },
        {
          id: 'run', name: 'Running code', start: 'Right answer: Lambda. Short jobs now and then, and nothing to pay in between.',
          parts: [
            { text: 'Each job takes 20 seconds.', to: 'Each job takes three hours in one go.', gives: 'Now Fargate. A Lambda function stops after 30 minutes, and a container may go on.' },
            { text: 'A few jobs come each hour.', to: 'A few hundred jobs come each hour.', gives: 'Still Lambda. It starts more copies when more work comes.' },
            { text: 'The code needs only Node.js.', to: 'The code needs a driver of its own in the operating system.', gives: 'Now EC2. Only there the operating system is yours to change.' },
            { text: 'If a job fails, it simply runs again.', to: 'A job has five steps. If one fails, the earlier ones must be undone.', gives: 'Now Step Functions, with a function for each step. It knows where the job is and what to undo. Lambda durable functions can do this too, all in code.' },
          ],
          wants: [
            { text: 'Make EC2 the right answer.', part: 2 },
            { text: 'Make Step Functions the right answer.', part: 3 },
            { text: 'Make Fargate the right answer.', part: 0 },
          ],
        },
      ],
    },
    learned: ['Usually one fact decides: who reads, how often it is read, how long it runs.', 'More volume alone rarely changes the answer.', 'In an interview, name the fact that would change your mind. It shows that you know why.'],
    check: ['aws-pi-bus', 'aws-pi-three'],
  },
  {
    id: 'group-aws', topic: 'aws', title: 'Four Hidden Groups', about: 'Sixteen words, four things in common', lesson: 'aws-cqrs', source: src.cqrs,
    intro: 'Each group has four that belong together. Tap four and check. Some look as if they fit twice.',
    like: 'Sorting a box of keys. Some look alike, but they open different doors.',
    goals: [
      { id: 'names', text: 'Find four groups of services and patterns.' },
      { id: 'cures', text: 'Find four groups of troubles with the same cure.' },
    ],
    game: {
      kind: 'group',
      rounds: [
        {
          id: 'names', name: 'Names',
          groups: [
            { name: 'Pass messages on', why: 'A queue, a topic, a bus and a stream.', items: ['SQS', 'SNS', 'EventBridge', 'Kinesis'] },
            { name: 'Keep data', why: 'Files, items by key, linked tables, and a short memory.', items: ['S3', 'DynamoDB', 'Aurora', 'ElastiCache'] },
            { name: 'Run code', why: 'A function, two ways to run containers, and a whole computer.', items: ['Lambda', 'Fargate', 'ECS', 'EC2'] },
            { name: 'Patterns, not services', why: 'You build these yourself from services. Event sourcing sounds like EventBridge, but it is a way to store data.', items: ['Saga', 'Outbox', 'CQRS', 'Event sourcing'] },
          ],
        },
        {
          id: 'cures', name: 'Cures',
          groups: [
            { name: 'A queue helps', why: 'The work can wait, and the sender does not have to.', items: ['Burst at noon', 'Worker down for an hour', 'Fast sender, slow reader', 'Pictures to shrink later'] },
            { name: 'A cache helps', why: 'The same answer again and again, and it may be a little old.', items: ['Same question 900 times', 'Price list, new once a day', 'Logo on every page', 'Article everyone reads'] },
            { name: 'An idempotency key helps', why: 'The same work comes twice, and may count only once.', items: ['“Pay” tapped twice', 'Message came twice', 'Retry after a lost answer', 'Points added twice'] },
            { name: 'A timeout helps', why: 'Someone waits for an answer that never comes.', items: ['Call that never returns', 'One slow service hangs all', 'Spinner without an end', 'All connections waiting'] },
          ],
        },
      ],
    },
    learned: ['Services are things you rent. Saga, outbox and CQRS are ways to put them together.', 'Troubles that look different can have the same cure.', 'Ask: may it wait, does it repeat, or does nobody answer?'],
    check: ['aws-tw-natural', 'aws-re-timeout'],
  },
]
