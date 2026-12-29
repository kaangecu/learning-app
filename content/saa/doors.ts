import { src } from '../sources'
import type { Unit } from '../types'

export const doors: Unit = {
  lesson: {
    id: 'saa-doors', topic: 'saa', title: 'Front doors and older queues', minutes: 7, checked: '2026-12-29',
    sources: [src.apiKinds, src.apiThrottle, src.apiWelcome, src.sqsTypes, src.mqWhat],
    check: ['saa-do-order', 'saa-do-old', 'saa-do-limit', 'saa-do-live'],
    cards: [
      { kind: 'cover', title: 'How work comes in', text: 'From the cloud path you know why a queue makes a system calmer: whoever hands in the work does not wait for whoever does it. This lesson is about the cases where the usual choice does not fit.', like: 'Four doors into the same house: the main entrance, the letter box, the counter with numbers and the cat flap.' },
      { kind: 'text', title: 'When the order matters', text: ['A standard SQS queue takes almost any amount. In return it may deliver a message twice, or in another order. So your code must cope with doubles, as you know from “Pay only once”.', 'Sometimes the order carries the meaning: first “open account”, then “pay in”. For this there is the FIFO queue. It keeps the order and drops doubles, but it handles less per second.'], like: 'Numbered tickets at the office, or a crowd at the bar.' },
      { kind: 'text', title: 'Order, but only where needed', text: ['If everything had to wait in one line, one slow order would stop all customers. So each message in a FIFO queue names its message group, for example the account number.', 'Within a group the order holds. Different groups run side by side. So ask: order of what?'], like: 'Several checkouts. In each one it goes in order, and none waits for the others.' },
      {
        kind: 'compare', title: 'New or moved in?',
        sides: [
          { name: 'SQS', text: 'No servers, and hardly any limits. Your code talks to it in the way of AWS.', example: 'You build something new.' },
          { name: 'Amazon MQ', text: 'ActiveMQ or RabbitMQ, run by AWS. Your old code goes on speaking its language, such as AMQP or JMS.', example: '“Move the app without rewriting it.”' },
        ],
        text: 'The word to listen for is “without changing the code”. Then the more modern service is the wrong one.',
      },
      {
        kind: 'compare', title: 'Doors for programs',
        sides: [
          { name: 'HTTP API', text: 'Cheap and simple. Enough for most apps.', example: 'A Lambda function behind an address, with login by JWT.' },
          { name: 'REST API', text: 'More functions: keys and limits for each customer, stored answers, WAF, private access.', example: 'You sell your API to partners.' },
          { name: 'WebSocket API', text: 'The line stays open, and the server may speak first.', example: 'Chat, live seat map.' },
        ],
        text: 'All three belong to API Gateway. Take the simplest one that can do everything you need.',
      },
      { kind: 'text', title: 'The door also protects', text: ['API Gateway can limit how many requests get in. Whoever sends too many gets the answer 429, “too many requests”, and should try again later.', 'That is better than letting everybody in until the database gives up. Some get a “later”, and the rest get their answer.'], like: 'The doorman of a club. Better 300 people who can dance than 600 who cannot breathe.' },
      { kind: 'explain', title: 'In your own words', ask: 'Someone suggests: “Let us always use FIFO queues. Order is always better.” What do you say?', answer: 'Order has a price. What must be in order cannot run side by side, so a FIFO queue handles less, and one stuck message holds up its group. I would ask which messages really belong together. Often there are none, and then a standard queue is right, with code that copes with doubles.' },
      { kind: 'recap', title: 'What to keep', points: ['Order matters: FIFO, with small message groups.', 'Old code with AMQP or JMS: Amazon MQ.', 'API: HTTP for simple, REST for more functions, WebSocket for live.', 'A limit at the door protects everything behind it.'] },
    ],
  },
  questions: [
    {
      id: 'saa-do-order', topic: 'saa', after: 'saa-doors', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'The bookings of one account must be handled in order. Different accounts have nothing to do with each other. It should stay fast. What do you build?',
      options: [
        { text: 'A FIFO queue with the account number as the message group', ok: true },
        { text: 'A FIFO queue with one group for all', no: 'The order holds, but every account waits for all the others.' },
        { text: 'A standard queue', no: 'It does not promise the order.' },
        { text: 'A standard queue of its own for each single account', no: 'It would work, but with a million accounts nobody can manage it.' },
      ],
      hint: 'Order of what?',
      why: 'Within an account the order holds, and the accounts run side by side.',
      like: 'One line per checkout, and not one line for the whole shopping centre.',
      spoils: ['msggroup', 'fifo'], source: src.sqsTypes,
    },
    {
      id: 'saa-do-old', topic: 'saa', after: 'saa-doors', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A company moves an old app to AWS. It speaks to its queue with JMS and ActiveMQ. The code must not be changed. What fits?',
      options: [
        { text: 'Amazon MQ', ok: true },
        { text: 'SQS with a standard queue', no: 'A good service, but the code would have to speak to it in another way.' },
        { text: 'SNS', no: 'It speaks the way of AWS too, and it is not a queue.' },
        { text: 'EventBridge', no: 'You would have to rebuild the app for it.' },
      ],
      hint: '“The code must not be changed” decides.',
      why: 'Amazon MQ runs ActiveMQ and RabbitMQ for you. The app only gets a new address.',
      like: 'You take your old washing machine with you, since the connection fits.',
      spoils: ['mq'], source: src.mqWhat,
    },
    {
      id: 'saa-do-limit', topic: 'saa', after: 'saa-doors', kind: 'scenario', level: 4, know: 'new',
      prompt: 'You offer an API to partners. Each partner gets their own key and their own limit per second. What do you take in API Gateway?',
      options: [
        { text: 'A REST API with usage plans', ok: true },
        { text: 'An HTTP API', no: 'It is cheaper, but it has no keys and limits for each customer.' },
        { text: 'A WebSocket API', no: 'It keeps lines open. Nobody asked for that.' },
        { text: 'A Network Load Balancer', no: 'It knows addresses and ports, and no customers.' },
      ],
      hint: 'Which one has more functions?',
      why: 'Usage plans connect keys with limits, and only the REST API has them. The limits are a good target, but not a promise to the last request.',
      like: 'A gym with membership cards. The green one may come twice a week, and the gold one daily.',
      spoils: ['restapi', 'httpapi'], source: src.apiKinds,
    },
    {
      id: 'saa-do-live', topic: 'saa', after: 'saa-doors', kind: 'scenario', level: 2, know: 'new',
      prompt: 'On the seat map of the ticket shop, a seat should turn grey for everybody as soon as someone buys it. Which door?',
      options: [
        { text: 'A WebSocket API', ok: true },
        { text: 'An HTTP API that the browser asks once an hour', no: 'For an hour people would click on sold seats.' },
        { text: 'An SQS queue in the browser', no: 'A message goes to one receiver, and not to all of them.' },
        { text: 'A FIFO queue', no: 'It keeps the order, but does not reach a browser.' },
      ],
      hint: 'Who has to speak first here, the browser or the server?',
      why: 'The line stays open, so the server can report at once.',
      like: 'A phone call that goes on, and not a letter every hour.',
      spoils: ['websocket'], source: src.apiWelcome,
    },
    {
      id: 'saa-do-price', topic: 'saa', after: 'saa-doors', kind: 'single', level: 2, know: 'deeper',
      prompt: 'What do you give up with a standard queue, so that it can take almost any amount?',
      options: [
        { text: 'A firm order, and the promise that each message comes only once', ok: true },
        { text: 'The safety of the messages, since each one is stored in only one place', no: 'They are stored several times.' },
        { text: 'The possibility to try again', no: 'Messages come back if nobody confirms them.' },
        { text: 'Encryption', no: 'It has that too.' },
      ],
      hint: 'Think of “Pay only once”.',
      why: 'The queue lies on many computers. To keep an exact order they would have to agree each time, and that costs speed.',
      like: 'Many letter boxes in the city. It is quick to post something, but nobody knows whose letter arrives first.',
      source: src.sqsTypes,
    },
    {
      id: 'saa-do-429', topic: 'saa', after: 'saa-doors', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'Since this morning a partner has been getting the answer 429 from your API now and then. What should their program do?',
      options: [
        { text: 'Wait a little, longer each time, and try again', ok: true },
        { text: 'Try again at once, as often as possible, until it works', no: 'Then there are even more requests, and more of them are turned away.' },
        { text: 'Report that your server is broken', no: 'It works. It has only said “too many”.' },
        { text: 'Send the request to another address', no: 'The limit counts for the key.' },
      ],
      hint: 'You know this from “Retry storm”.',
      why: '429 means “later”. Waiting times that grow, with a little chance in them, spread out the load.',
      like: 'The line is busy. You do not press redial for ten minutes without a break.',
      source: src.apiThrottle,
    },
    {
      id: 'saa-do-why', topic: 'saa', after: 'saa-doors', kind: 'multi', level: 3, know: 'deeper',
      prompt: 'Which statements about a limit at the door are right? Choose two.',
      options: [
        { text: 'It protects the slowest part behind it', ok: true },
        { text: 'Some visitors are turned away, so that the others get an answer', ok: true },
        { text: 'It makes the database faster', no: 'It only stops it from drowning.' },
        { text: 'With it you no longer need a queue', no: 'It turns work away. A queue keeps it for later.' },
      ],
      hint: 'What happens to the work that is too much?',
      why: 'A limit says no, and a queue says later. For a search, no is fine. For an order that is paid, take the queue.',
      like: 'The doorman and the cloakroom ticket. One sends you home, the other gives you a turn.',
      source: src.apiThrottle,
    },
  ],
  facts: [
    { id: 'f-saa-429', topic: 'saa', title: '418 is a teapot, 429 is a doorman', text: 'The answer 429 means “Too Many Requests”. It often comes with a hint how long you should wait. So it is not an error of the server, but a polite “not now”.', like: '“We are full. Please come back in ten minutes.”', source: src.apiThrottle },
  ],
}
