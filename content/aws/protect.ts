import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const protect: Unit = {
  lesson: {
    id: 'aws-protect', topic: 'aws', title: 'Protect the slowest part', minutes: 6, checked: CHECKED,
    sources: [src.concurrency, src.sqsScaling, src.rdsProxy, src.batch, src.visibility],
    check: ['aws-pr-count', 'aws-pr-db', 'aws-pr-batch', 'aws-pr-swallow'],
    cards: [
      { kind: 'cover', title: 'Lambda grows faster than your database', text: 'A burst of messages can start hundreds of Lambda functions in a minute or two. Your database has a fixed number of connections. Something has to slow down, and you should choose what.', like: 'A motorway that ends in a village street. The traffic jam is certain, and only its place is up to you.' },
      {
        kind: 'text', title: 'How many run at once?',
        text: [
          'Concurrency is the number of function copies that work at the same moment.',
          'Requests per second times seconds per request. 200 requests a second that take half a second each give 100.',
          'If the database gets slower, each request takes longer, and the number rises. So trouble feeds itself.',
        ],
        like: 'People in a café: guests per hour times how long they stay. If everyone stays longer, the café is full.',
      },
      {
        kind: 'compare', title: 'Two brakes',
        sides: [
          { name: 'Maximum concurrency', text: 'Set on the link between the queue and the function.', example: 'At most 20 at a time. The other messages wait in the queue.' },
          { name: 'Reserved concurrency', text: 'Set on the function, for all its callers.', example: 'Never above 20, and those 20 are always kept free for it.' },
        ],
        text: 'For a queue, use the first. With only the second, the queue keeps asking and is turned away, and messages can use up their tries without ever being handled.',
        like: 'A host who lets in one group at a time, against a locked door that people keep knocking on.',
      },
      {
        kind: 'text', title: 'Share the connections',
        text: [
          'Each copy of your function opens its own database connection. 500 copies want 500, and PostgreSQL gets slow long before that.',
          'RDS Proxy sits in between and keeps a small pool. It lends a connection for one transaction and then gives it to the next copy.',
          'Keep transactions short, and never wait for another service inside one.',
        ],
        like: 'Taxis at a station. Ten cars can serve hundreds of people, as long as nobody keeps one waiting.',
      },
      {
        kind: 'text', title: 'Hidden, back, then set aside',
        text: [
          'When a worker takes a message from SQS, the queue hides it for a while. This time is the visibility timeout. If the work succeeds, the message is deleted. If not, it shows up again, and someone else tries.',
          'If the time is too short, two workers do the same job. For a Lambda function, AWS recommends at least six times the function’s own timeout.',
          'A message that always fails would come back until it expires. So you choose how many tries it gets. After that it moves to a dead-letter queue, where a person can look at it.',
        ],
        like: 'Tickets on a board. You take one down to work on it. If you give up, it goes back on the board, and after three people have failed it goes to the manager.',
      },
      {
        kind: 'code', title: 'One bad message, not ten',
        lines: [
          [1, 'export async function handler(event) {'],
          [2, '  const failed = [];'],
          [1, '  for (const r of event.Records) {'],
          [2, '    try {'],
          [1, '      await work(JSON.parse(r.body));'],
          [2, '    } catch (e) {'],
          [2, '      console.error(r.messageId, e);'],
          [2, '      failed.push('],
          [2, '        { itemIdentifier: r.messageId });'],
          [2, '    }'],
          [1, '  }'],
          [3, '  return { batchItemFailures: failed };'],
          [1, '}'],
        ],
        steps: [
          'Lambda hands over messages in batches. If one throws here, the whole batch comes back, also the ones that worked.',
          'So catch the error for each message, and remember which ones failed.',
          'Report only those. The rest are deleted. Turn on ReportBatchItemFailures for this, or the answer is ignored.',
        ],
      },
      { kind: 'play', title: 'Repair three systems', text: 'You know these parts from here and from the lesson on retries.', play: 'fix-aws', round: 'load' },
      { kind: 'recap', title: 'What to keep', points: ['Find the slowest part, and limit the work in front of it.', 'Let the queue be the place where work waits.', 'Share database connections through a proxy.', 'Watch the age of the oldest message. If it grows, you are falling behind.'] },
    ],
  },
  questions: [
    {
      id: 'aws-pr-count', topic: 'aws', after: 'aws-protect', kind: 'output', level: 2, know: 'deeper',
      prompt: 'A slow database makes each request take 2 seconds, and before it was 0.1. How many copies of the function now run at once?',
      code: 'const perSecond = 100;\nconst seconds = 2;\nconsole.log(perSecond * seconds);',
      options: [
        { text: '200', ok: true },
        { text: '10', no: 'That was before, at 0.1 seconds.' },
        { text: '100', no: 'Only if each took exactly one second.' },
        { text: '50', no: 'You multiply here and do not divide.' },
      ],
      hint: 'How many have started and not finished?',
      why: 'The traffic is the same, but 20 times as many copies are open, and all of them want a database connection.',
      like: 'The same number of guests, but each stays 20 times as long. Soon there is no free table.',
      spoils: ['concurrency'], source: src.concurrency,
    },
    {
      id: 'aws-pr-db', topic: 'aws', after: 'aws-protect', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A queue sends work to a Lambda function that writes to PostgreSQL. At every sale the database runs out of connections. The work may take a few minutes. What do you do first?',
      options: [
        { text: 'Limit how many copies read from the queue at once', ok: true },
        { text: 'Give the function more memory', no: 'It may run faster, but nothing limits the number of copies.' },
        { text: 'Remove the queue, so that the work can start sooner and end sooner', no: 'The queue is what gives you time.' },
        { text: 'Raise the number of retries for each message', no: 'More tries mean more connections at the worst moment.' },
      ],
      hint: 'The work is allowed to wait. Where?',
      why: 'With a maximum concurrency on the queue, the rest of the messages wait there safely. A connection proxy is a good second step.',
      like: 'A ticket machine at the post office. The hall may be full, but the counters stay calm.',
      spoils: ['maxconc', 'concurrency', 'backlog'], source: src.sqsScaling,
    },
    {
      id: 'aws-pr-batch', topic: 'aws', after: 'aws-protect', kind: 'single', level: 3, know: 'deeper',
      prompt: 'A function gets 10 messages. Number 7 throws an error that you do not catch. What does SQS show again?',
      options: [
        { text: 'All 10', ok: true },
        { text: 'Only number 7', no: 'That needs partial batch responses, which you must turn on.' },
        { text: 'Numbers 7 to 10', no: 'SQS does not know how far you got.' },
        { text: 'None, because they were delivered', no: 'Messages are deleted only when the function succeeds.' },
      ],
      hint: 'What does Lambda know about the first six?',
      why: 'One error counts for the whole batch, so the first six run twice. Report the failed ones by ID, and keep the work safe to repeat.',
      like: 'One wrong item in a parcel, and the shop wants the whole parcel back.',
      spoils: ['partialbatch'], source: src.batch,
    },
    {
      id: 'aws-pr-swallow', topic: 'aws', after: 'aws-protect', kind: 'bug', level: 4, know: 'deeper',
      prompt: 'Partial batch responses are turned on. Failed messages disappear and are never tried again. Tap the line to change.',
      code: 'const failed = [];\nfor (const r of event.Records) {\n  try {\n    await work(r.body);\n  } catch (e) {\n    console.error(e);\n  }\n}\nreturn { batchItemFailures: failed };',
      lines: [5],
      hint: 'What does the last line return after an error?',
      why: 'The error is written to the log, but failed stays empty. For Lambda that means “all good”, and it deletes the messages. Add the message ID to failed there.',
      like: 'Sweeping the broken glass under the carpet and reporting a clean kitchen.',
      spoils: ['partialbatch'], source: src.batch,
    },
    {
      id: 'aws-pr-visible', topic: 'aws', after: 'aws-protect', kind: 'single', level: 3, know: 'deeper',
      prompt: 'Your function has a timeout of 30 seconds and reads from SQS. Which visibility timeout does AWS recommend as a minimum?',
      options: [
        { text: '3 minutes', ok: true },
        { text: '30 seconds', no: 'The message could show up again just before you finish.' },
        { text: '10 seconds', no: 'Others would get the message while you still work on it.' },
        { text: '12 hours', no: 'It is allowed, but after a crash the message would be hidden for half a day.' },
      ],
      hint: 'AWS suggests a multiple of the function’s timeout.',
      why: 'At least six times the function’s timeout: 6 × 30 seconds. That leaves room for tries that are turned away under load.',
      like: 'Booking a meeting room. You add some time, because meetings run over.',
      source: src.sqsLambda,
    },
  ],
  facts: [
    { id: 'f-aws-thirty', topic: 'aws', title: 'Fifteen minutes is old news', text: 'A Lambda function may run for 30 minutes since November 2026. For years the limit was 15, so many articles and interviewers still say that. Some kinds of function, such as those behind Amazon MQ, still have a shorter limit.', like: 'A speed limit that was raised. The new sign is up, but many drivers still go by the old one.', source: src.lambda30 },
    { id: 'f-aws-zero', topic: 'aws', title: 'The emergency brake', text: 'Something is wrong, and you want the work on a queue to stop. Switch off the link between the queue and the function. Lambda stops reading, and the messages wait. Reserved concurrency 0 stops the function too, but the queue is still read, and messages can end up among the failed ones.', like: 'The red button on an escalator. Know where it is before you need it.', source: src.mapping },
    { id: 'f-aws-1250', topic: 'aws', title: 'From five to 1,250', text: 'With a full queue, Lambda starts with five copies and adds up to 300 a minute, to a maximum of 1,250. Ask your database how it feels about that.', like: 'Inviting five friends, who each bring friends, to a flat with one bathroom.', source: src.sqsScaling },
    { id: 'f-aws-age', topic: 'aws', title: 'How old is the oldest?', text: 'The number of waiting messages says little. The age of the oldest one tells you if you are keeping up.', like: 'A queue at the bakery. Its length scares you, but what counts is how long you wait.', source: src.metrics },
  ],
}
