import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const outbox: Unit = {
  lesson: {
    id: 'aws-outbox', topic: 'aws', title: 'Save it and say it', minutes: 5, checked: CHECKED,
    sources: [src.outbox, src.sagaChoreo],
    check: ['aws-ob-lost', 'aws-ob-inside', 'aws-ob-relay', 'aws-ob-dup'],
    cards: [
      { kind: 'cover', title: 'Two writes, one crash in between', text: 'You save an order in the database and send “OrderPlaced” to a queue. These are two systems, and your server can stop between them.', like: 'You book the restaurant, and your phone dies before you tell your friends.' },
      {
        kind: 'compare', title: 'Neither order is safe',
        sides: [
          { name: 'Save, then send', text: 'A crash in between loses the message.', example: 'The order exists, but no invoice is ever written.' },
          { name: 'Send, then save', text: 'A failed save leaves a false message.', example: 'An invoice goes out for an order that does not exist.' },
        ],
        text: 'This is the dual write problem. A try/catch does not solve it, because after a crash no code runs at all.',
      },
      { kind: 'anim', anim: 'outbox', title: 'Watch the outbox work', text: 'Write the message into the same database, in the same transaction as the order. A separate program, the relay, sends it on.', like: 'The out-tray on a desk. You sign the letter and put it in the tray in one go, and the post round takes it from there.' },
      {
        kind: 'code', title: 'Order and message together',
        lines: [
          [1, 'try {'],
          [1, '  await db.query("BEGIN");'],
          [2, '  await db.query('],
          [2, '    "INSERT INTO orders VALUES ($1, $2)",'],
          [2, '    [order.id, order.total]);'],
          [3, '  await db.query('],
          [3, '    "INSERT INTO outbox (event, order_id)" +'],
          [3, '    " VALUES ($1, $2)",'],
          [3, '    ["OrderPlaced", order.id]);'],
          [4, '  await db.query("COMMIT");'],
          [1, '} catch (e) {'],
          [1, '  await db.query("ROLLBACK");'],
          [1, '  throw e;'],
          [1, '}'],
        ],
        steps: [
          'Open a transaction. If anything fails, everything in it is undone. db must be one single connection.',
          'Save the order.',
          'Save the message in a table called outbox. Nothing has left the database yet.',
          'Now both become real at the same moment. If the server stops before this line, neither exists.',
        ],
      },
      {
        kind: 'text', title: 'Who empties the tray?',
        text: [
          'A small relay reads the oldest rows, sends them, and deletes them only after the queue has said yes.',
          'If it stops after sending and before deleting, the message goes out again. So readers must cope with repeats.',
          'DynamoDB can do without the extra table. Its stream lists every change in order, and a Lambda function passes the changes on.',
        ],
        like: 'A courier who crosses a parcel off after handing it in. If they forget, they bring it again, but they never lose it.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Two systems cannot be changed in one step.', 'Write the message next to the data, in one transaction.', 'A relay sends first and deletes afterwards.', 'Messages can repeat, but none is lost.'] },
    ],
  },
  questions: [
    {
      id: 'aws-ob-lost', topic: 'aws', after: 'aws-outbox', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'About once a week an order has no invoice. The code saves the order and then sends a message. The logs show no error. What is the best fix?',
      options: [
        { text: 'Store the message in the same transaction as the order', ok: true },
        { text: 'Put a try/catch around the send, and log every error with its order', no: 'If the server stops, no catch block runs.' },
        { text: 'Send the message first, and then save the order', no: 'Then you get invoices for orders that were never saved.' },
        { text: 'Try the send up to ten times', no: 'It helps with errors, but not when the program itself is gone.' },
      ],
      hint: 'What if the server is restarted between the two lines?',
      why: 'With both in one transaction, the order and its message exist together. A relay can send the message later, as often as it takes.',
      like: 'Writing the thank-you card before you put the gift away, not “some time later”.',
      spoils: ['outbox', 'dualwrite'], source: src.outbox,
    },
    {
      id: 'aws-ob-inside', topic: 'aws', after: 'aws-outbox', kind: 'bug', level: 4, know: 'deeper',
      prompt: 'Now and then an invoice is sent for an order that does not exist. Tap the line that makes this possible.',
      code: 'await db.query("BEGIN");\nawait insertOrder(db, order);\nawait queue.send({ orderId: order.id });\nawait updateStock(db, order);\nawait db.query("COMMIT");',
      lines: [2],
      hint: 'Which line cannot be taken back?',
      why: 'If the stock update fails, the order is undone, but the message is already out. Write a row into an outbox table there.',
      like: 'Announcing the wedding date before the other person has said yes.',
      spoils: ['outbox', 'dualwrite', 'rollback'], source: src.outbox,
    },
    {
      id: 'aws-ob-relay', topic: 'aws', after: 'aws-outbox', kind: 'order', level: 3, know: 'deeper',
      prompt: 'Put the work of the relay in the order that never loses a message.',
      steps: ['Read the oldest rows from the outbox', 'Send them to the queue', 'Wait until the queue confirms', 'Delete the rows'],
      hint: 'When is it safe to forget a message?',
      why: 'Delete last. If the relay stops earlier, the row is still there and goes out again. A repeat is harmless, and a loss is not.',
      like: 'Moving house: check that the box is in the new flat before you hand back the old keys.',
      spoils: ['relay'], source: src.outbox,
    },
    {
      id: 'aws-ob-dup', topic: 'aws', after: 'aws-outbox', kind: 'single', level: 3, know: 'deeper',
      prompt: 'You now use an outbox. What must the services that read the messages still handle?',
      options: [
        { text: 'The same message arriving twice', ok: true },
        { text: 'Messages for orders that were undone', no: 'The message is undone together with the order.' },
        { text: 'Messages that were lost on the way', no: 'The row stays until the queue has confirmed it.' },
        { text: 'Nothing at all, because the outbox takes care of it', no: 'The relay can stop between sending and deleting.' },
      ],
      hint: 'What if the relay stops right after sending?',
      why: 'The row is still there, so it is sent again. An outbox promises at least once, not exactly once.',
      like: 'A careful friend who asks “did I tell you this already?” and tells you anyway.',
      spoils: ['atleast', 'relay'], source: src.outbox,
    },
    {
      id: 'aws-ob-stream', topic: 'aws', after: 'aws-outbox', kind: 'single', level: 3, know: 'deeper',
      prompt: 'Your orders are in DynamoDB. What can take the place of a separate outbox table?',
      options: [
        { text: 'DynamoDB Streams with a Lambda function', ok: true },
        { text: 'A second Lambda function that writes to both systems', no: 'That moves the two writes, and the gap between them, somewhere else.' },
        { text: 'A daily export of the table to S3', no: 'You could compare the data, but a day late.' },
        { text: 'A larger write capacity for the table', no: 'It makes writes faster, but does not tell anyone about them.' },
      ],
      hint: 'The database already knows what has changed.',
      why: 'The stream contains only changes that were really saved, in order for each item. The function passes them on.',
      like: 'Git hooks. The commit itself triggers the message, so you cannot forget it.',
      spoils: ['ddbstream'], source: src.outbox,
    },
  ],
  facts: [
    { id: 'f-aws-outbox', topic: 'aws', anim: 'outbox', title: 'The letter is in the tray', text: 'Save the message with the data, and send it later. A crash can delay it, but cannot lose it.', like: 'A draft in your outbox while you are on a plane. It goes out when you land.', source: src.outbox },
    { id: 'f-aws-dual', topic: 'aws', title: 'Look for “and then”', text: '“We save it, and then we send it.” When you hear that in a design talk, ask what happens if the server stops at “and”.', like: 'A relay race. The baton is dropped at the handover, not on the straight.', source: src.outbox },
  ],
}
