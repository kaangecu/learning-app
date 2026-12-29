import { src } from '../sources'
import type { Unit } from '../types'

export const whichdb: Unit = {
  lesson: {
    id: 'saa-whichdb', topic: 'saa', title: 'Which database?', minutes: 7, checked: '2026-12-29',
    sources: [src.dbPick, src.analyticsPick],
    check: ['saa-db-graph', 'saa-db-cart', 'saa-db-mongo', 'saa-db-house'],
    cards: [
      { kind: 'cover', title: 'Ask your questions first', text: '“Which database is the best?” has no answer. “Which questions will I ask it?” has one. A database is fast at the questions it was built for, and slow at the others.', like: 'A dictionary is quick if you know the word. Try to find all words with seven letters in it.' },
      { kind: 'text', title: 'Two ways to store the same thing', text: ['A relational database keeps facts apart: customers here, orders there. When you ask, it joins them. So you may ask questions that nobody thought of when it was built.', 'A key-value database stores things together under one key, just as they will be read. That is very fast at any size. But you must know the question beforehand.'], like: 'A kitchen with ingredients, or a freezer with finished meals. In the first you can cook anything. The second is ready in three minutes.' },
      {
        kind: 'compare', title: 'One customer or all of them?',
        sides: [
          { name: 'Everyday work', text: 'Many small questions: show this order, change this address. It counts how fast one line is found.', example: 'Aurora, RDS, DynamoDB.' },
          { name: 'Analysis', text: 'A few huge questions: revenue by country for five years. It reads millions of lines, but only two columns of them.', example: 'Redshift.' },
        ],
        text: 'Do not mix the two. One big report on the shop database slows down every customer.',
      },
      {
        kind: 'compare', title: 'The normal cases',
        sides: [
          { name: 'RDS or Aurora', text: 'Relations, joins, rules that must always be true.', example: 'Orders, bookings, accounts.' },
          { name: 'DynamoDB', text: 'You look things up by key, at any size, always within a few milliseconds.', example: 'Baskets, sessions, game scores.' },
          { name: 'Redshift', text: 'Large analyses over years.', example: 'Reports for the management.' },
        ],
        text: 'Most questions end here. The special ones on the next page have one clear sign each.',
      },
      {
        kind: 'compare', title: 'The special ones and their signs',
        sides: [
          { name: 'Neptune', text: 'It is about connections: who knows whom?', example: 'Friends of friends, fraud.' },
          { name: 'DocumentDB', text: '“MongoDB”, or documents with changing fields.', example: 'A product catalogue.' },
          { name: 'Keyspaces', text: '“Cassandra”.', example: 'An app that moves.' },
          { name: 'MemoryDB or ElastiCache', text: 'Answers from memory. MemoryDB may be the only copy. ElastiCache usually stands in front of another database, though newer versions can store data safely too.', example: 'Leaderboards.' },
          { name: 'Timestream', text: 'Values with a time. New customers get the version for InfluxDB.', example: 'Sensors.' },
        ],
        text: 'If the name of an old product stands in the question, look for the service that speaks its language.',
      },
      { kind: 'text', title: 'Size and spread', text: ['A relational database usually has one server that writes. You can make it larger, and add readers. But at some point the largest machine is reached.', 'DynamoDB spreads the items over many machines by their key. That works if the keys are spread too. If everybody wants the same key, one machine does all the work. That is called a hot partition.'], like: 'Twenty checkouts, and everybody stands in line at number three.' },
      { kind: 'explain', title: 'In your own words', ask: 'Why can DynamoDB answer in a few milliseconds even with a billion items, and why does it have trouble with “all customers who bought in May”?', answer: 'It calculates from the key on which machine the item lies and goes straight there, however many there are. For “bought in May” there is no such key, so it would have to look at every item, unless you have prepared an index for this question.' },
      { kind: 'recap', title: 'What to keep', points: ['First the questions, then the database.', 'Joins and rules: RDS or Aurora. By key at any size: DynamoDB. Huge analyses: Redshift.', 'Connections: Neptune. MongoDB: DocumentDB. Cassandra: Keyspaces.', 'Spread the keys, or one machine does all the work.'] },
    ],
  },
  questions: [
    {
      id: 'saa-db-graph', topic: 'saa', after: 'saa-whichdb', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A bank looks for fraud: which accounts are connected through shared phone numbers and addresses, over five steps? Which database?',
      options: [
        { text: 'Neptune', ok: true },
        { text: 'RDS with many joins', no: 'It works for one or two steps. With five it gets very slow.' },
        { text: 'DynamoDB with the phone number as its key', no: 'It finds one item by key, but does not follow connections.' },
        { text: 'Redshift', no: 'It adds up millions of lines, but it is not made for paths.' },
      ],
      hint: 'The question is about the lines between the points.',
      why: 'A graph database stores the connections themselves, so it can simply follow them.',
      like: 'A map of the underground, and not a list of stations.',
      spoils: ['neptune'], source: src.dbPick,
    },
    {
      id: 'saa-db-cart', topic: 'saa', after: 'saa-whichdb', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'A shop stores baskets. They are always read by customer number, and on some days there are a hundred times as many. The answer must always come in a few milliseconds. What fits?',
      options: [
        { text: 'DynamoDB', ok: true },
        { text: 'RDS on one large server', no: 'It works on a normal day. At a hundred times the load, the one server that writes is too small.' },
        { text: 'Redshift with one table for each day', no: 'It is for large analyses, and not for single baskets.' },
        { text: 'Neptune', no: 'Nobody asks about connections here.' },
      ],
      hint: 'How is the basket found?',
      why: 'Always the same question with a key, at any size. That is just what it is built for.',
      like: 'A cloakroom number. You get your coat, whether 10 or 10,000 hang there.',
      source: src.dbPick,
    },
    {
      id: 'saa-db-mongo', topic: 'saa', after: 'saa-whichdb', kind: 'scenario', level: 1, know: 'new',
      prompt: 'An app uses MongoDB. It should move to a managed service with as few changes as possible. Which one?',
      options: [
        { text: 'DocumentDB', ok: true },
        { text: 'Keyspaces', no: 'It speaks the language of Cassandra.' },
        { text: 'DynamoDB', no: 'It is good for documents too, but the app would have to talk to it in another way.' },
        { text: 'Aurora', no: 'It speaks MySQL or PostgreSQL.' },
      ],
      hint: 'Which service speaks the same language?',
      why: 'DocumentDB understands the commands of MongoDB, so the app stays almost as it is.',
      like: 'You move to a country where they speak your language.',
      spoils: ['documentdb', 'keyspaces'], source: src.dbPick,
    },
    {
      id: 'saa-db-house', topic: 'saa', after: 'saa-whichdb', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'The management wants to compare revenue of ten years, by country and month, with many people asking at once. The shop runs on Aurora and must not get slower. What do you build?',
      options: [
        { text: 'Bring the data into Redshift and ask there', ok: true },
        { text: 'Ask Aurora directly, but only at night', no: 'People want to ask by day, and Aurora is not made for such questions.' },
        { text: 'Copy everything into DynamoDB', no: 'It cannot add up millions of items well.' },
        { text: 'Put ElastiCache in front of Aurora', no: 'It helps with the same questions again and again, but these are new ones each time.' },
      ],
      hint: 'Everyday work or analysis?',
      why: 'A data warehouse stores columns together, so it reads only the ones it needs. And the shop does not notice.',
      like: 'The bookkeeper works from copies in the back office, and not at the till.',
      spoils: ['redshift', 'warehouse'], source: src.analyticsPick,
    },
    {
      id: 'saa-db-hot', topic: 'saa', after: 'saa-whichdb', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A DynamoDB table uses the date as its key. On the day of a sale it turns requests away, although the table as a whole has plenty of capacity. Why?',
      options: [
        { text: 'All requests of the day go to the same part of the table', ok: true },
        { text: 'The table is too large', no: 'Size is no problem if the keys are spread.' },
        { text: 'DynamoDB needs a break after many writes', no: 'It does not.' },
        { text: 'The date is a text, and in every table a text makes a slow key', no: 'The kind does not matter. It matters how many different values are asked for.' },
      ],
      hint: 'How many different keys are asked for today?',
      why: 'Each part can only do so much. This is a hot partition. With a key such as the order number, the load would be spread.',
      like: 'All guests of the hotel want room 12.',
      spoils: ['hotpartition'], source: src.ddbKeys,
    },
    {
      id: 'saa-db-ask', topic: 'saa', after: 'saa-whichdb', kind: 'single', level: 2, know: 'deeper',
      prompt: 'What should you find out first when you choose a database?',
      options: [
        { text: 'Which questions the app will ask, and how often', ok: true },
        { text: 'Which database is the newest', no: 'New does not mean suitable.' },
        { text: 'How many gigabytes there are today', no: 'That matters too, but the same size can suit very different databases.' },
        { text: 'Which one the team has heard most about in the last months', no: 'Knowledge helps, but it does not make slow questions fast.' },
      ],
      hint: 'What is a database built around?',
      why: 'The questions decide the shape of the data, and the shape decides the database.',
      like: 'You choose the screwdriver after you have seen the screw.',
      source: src.dbPick,
    },
    {
      id: 'saa-db-rules', topic: 'saa', after: 'saa-whichdb', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'A booking system: customers, events, seats and payments belong together, and new kinds of reports are asked for all the time. The load is moderate. What do you choose?',
      options: [
        { text: 'Aurora or RDS', ok: true },
        { text: 'DynamoDB', no: 'You would have to know all questions beforehand. Here new ones keep coming.' },
        { text: 'ElastiCache as the only place for the bookings', no: 'It finds things by their key. It cannot join customers, seats and payments for a new report.' },
        { text: 'Timestream', no: 'It is for values with a time, such as from sensors.' },
      ],
      hint: '“New kinds of reports all the time” is the sign.',
      why: 'A relational database joins the tables as you like, also for questions that nobody knew at the start.',
      like: 'With ingredients you can also cook the dish that a guest invents today.',
      source: src.dbPick,
    },
  ],
  facts: [
    { id: 'f-saa-column', topic: 'saa', title: 'Read two of fifty', text: 'Your shop reads one whole line: this order with everything in it. An analysis reads two columns out of fifty, but from every line. So Redshift stores columns together and skips the other 48.', like: 'If you only want the prices, you read down the right-hand side of the menu.', source: src.analyticsPick },
  ],
}
