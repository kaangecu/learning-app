import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const pick: Unit = {
  lesson: {
    id: 'aws-pick', topic: 'aws', title: 'Queue, topic or bus?', minutes: 5, checked: CHECKED,
    sources: [src.pick, src.eventPattern, src.archive],
    check: ['aws-pi-three', 'aws-pi-share', 'aws-pi-bus', 'aws-pi-pattern'],
    cards: [
      { kind: 'cover', title: 'Three ways to pass a message on', text: 'SQS, SNS and EventBridge all carry messages between services. They answer different questions, and real systems often combine them.', like: 'A to-do tray, a loudspeaker and a mail room. All three pass on news, but you would not swap them.' },
      {
        kind: 'compare', title: 'Who gets the message?',
        sides: [
          { name: 'SQS queue', text: 'One worker takes it, when it has time.', example: 'Resize this photo.' },
          { name: 'SNS topic', text: 'Every subscriber gets a copy, at once.', example: 'An order was placed: mail, invoice and stock all want to know.' },
          { name: 'EventBridge bus', text: 'Rules look inside the event and choose the targets.', example: 'Only orders above €100 go to the fraud check.' },
        ],
        text: 'A queue holds work until it is done, for up to 14 days. A topic and a bus pass messages on and do not store them for a slow receiver.',
      },
      { kind: 'anim', anim: 'fanout', title: 'Watch one order spread', text: 'This is called fan-out. Each service has its own queue behind the topic. If invoicing is down for an hour, its messages wait, and nobody else notices.', like: 'A newspaper lands in every subscriber’s own letterbox. If you are away, yours waits, and the neighbours still read theirs.' },
      {
        kind: 'code', title: 'A rule that looks inside',
        lines: [
          [1, 'const pattern = {'],
          [1, '  source: ["shop.orders"],'],
          [2, '  "detail-type": ['],
          [2, '    "OrderPlaced",'],
          [2, '    "OrderChanged",'],
          [2, '  ],'],
          [3, '  detail: {'],
          [3, '    total: ['],
          [3, '      { numeric: [">", 100] },'],
          [3, '    ],'],
          [3, '  },'],
          [1, '};'],
        ],
        steps: [
          'An event pattern looks like the event itself. Each value sits in a list of what is allowed.',
          'Several values in one list mean “either of these”.',
          'Several fields mean “all of these”. So this rule wants a placed or changed order above 100.',
        ],
      },
      {
        kind: 'text', title: 'Say what happened, not what to do',
        text: [
          '“SendInvoice” is a command. The sender knows who must act, and a queue fits well.',
          '“OrderPlaced” is an event. The sender reports a fact and does not care who listens, so a topic or a bus fits.',
          'With events you can add a new service next year without touching the order service.',
        ],
        like: 'Shouting “dinner is ready” against telling each person to sit down.',
      },
      { kind: 'play', title: 'Now sort them yourself', text: 'Kinesis is new here: a stream that keeps its records, so that many can read them again.', play: 'sort-aws', round: 'messages' },
      { kind: 'recap', title: 'What to keep', points: ['One worker per message: queue.', 'A copy for everyone: topic.', 'Choose by content, across many teams: bus.', 'Put a queue in front of each service that must not miss anything.'] },
    ],
  },
  questions: [
    {
      id: 'aws-pi-three', topic: 'aws', after: 'aws-pick', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'After each order, three services must act: mail, invoice and stock. One of them may be down for an hour, and nothing may be lost. What do you build?',
      options: [
        { text: 'One SNS topic with an SQS queue for each service', ok: true },
        { text: 'One SQS queue that all three services read from', no: 'Each message goes to one reader, so two services would miss it.' },
        { text: 'Three HTTP calls from the order service, one after another', no: 'If one is down, the order service has to deal with it.' },
        { text: 'An SNS topic that calls the three services by HTTP', no: 'The topic gives up after a number of tries. No queue holds the message.' },
      ],
      hint: 'You need a copy for each service, and a place where a copy can wait.',
      why: 'The topic makes the copies, and each queue keeps its copy until that service is back.',
      like: 'Three letterboxes and one newspaper round. A full holiday letterbox bothers nobody else.',
      spoils: ['fanout', 'sns'], source: src.pick,
    },
    {
      id: 'aws-pi-share', topic: 'aws', after: 'aws-pick', kind: 'single', level: 2, know: 'known', sure: true,
      prompt: 'Two different services read from the same SQS queue. What happens to a message?',
      options: [
        { text: 'One of them gets it, and the other never sees it', ok: true },
        { text: 'Both get a copy', no: 'That is what a topic does.' },
        { text: 'It stays in the queue until both services have read it', no: 'The first one that finishes deletes it.' },
        { text: 'SQS refuses a second reader', no: 'Many readers are normal, as long as they do the same job.' },
      ],
      hint: 'A queue is shared work.',
      why: 'Readers of one queue split the messages among themselves. That is right for ten copies of one worker and wrong for two different jobs.',
      like: 'One tray of dishes and two people washing up. Each plate is washed once, by whoever takes it.',
      spoils: ['consumer', 'sns'], source: src.pick,
    },
    {
      id: 'aws-pi-bus', topic: 'aws', after: 'aws-pick', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'Eight teams send 40 kinds of events. The fraud team wants only orders above €1,000, and asks every month for something new. What fits best?',
      options: [
        { text: 'An EventBridge bus with a rule for each need', ok: true },
        { text: 'One queue for each kind of event, and code that sorts them', no: 'That is 40 queues, and you write the sorting yourself.' },
        { text: 'A shared table that all teams check every minute', no: 'It is slow, and every team depends on its columns.' },
        { text: 'A direct call from each team to the fraud service', no: 'Then eight teams must change their code for each new wish.' },
      ],
      hint: 'Who should have to change something when a wish changes?',
      why: 'The bus chooses by what is in the event. A new wish is a new rule, and the senders stay as they are.',
      like: 'Filters in your mailbox. The people who write to you do not need to know them.',
      spoils: ['eventbus', 'pattern'], source: src.pick,
    },
    {
      id: 'aws-pi-pattern', topic: 'aws', after: 'aws-pick', kind: 'output', level: 2, know: 'deeper',
      prompt: 'This event reaches a rule: source "shop.orders", type "OrderPlaced", total 80. Does it match?',
      code: 'const pattern = {\n  source: ["shop.orders", "shop.web"],\n  "detail-type": ["OrderPlaced"],\n  detail: {\n    total: [{ numeric: [">", 100] }],\n  },\n};',
      options: [
        { text: 'No, because every field must match', ok: true },
        { text: 'Yes, because two of three fields match', no: 'There is no majority vote. All of them count.' },
        { text: 'Yes, because source and type decide', no: 'Fields inside detail count just as much.' },
        { text: 'No, because source has two values', no: 'A list means either of them, so this part matches.' },
      ],
      hint: 'Lists mean “or”. What do fields mean?',
      why: 'Fields are joined with “and”, values in a list with “or”. The total of 80 is not above 100.',
      like: 'A job ad: “Berlin or Vienna, and a driving licence.” Without the licence, the city does not help.',
      spoils: ['pattern'], source: src.eventPattern,
    },
    {
      id: 'aws-pi-name', topic: 'aws', after: 'aws-pick', kind: 'multi', level: 1, know: 'deeper',
      prompt: 'Which names describe an event, and not a command? Select all.',
      options: [
        { text: 'InvoicePaid', ok: true },
        { text: 'UserSignedUp', ok: true },
        { text: 'SendReminder', no: 'It tells someone what to do.' },
        { text: 'ResizeImage', no: 'It asks for work to be done.' },
      ],
      hint: 'Which ones are already in the past?',
      why: 'Events report what has happened. Commands ask for something, so the sender must know who does it.',
      like: '“The phone rang” against “pick up the phone”.',
      source: src.pick,
    },
  ],
  facts: [
    { id: 'f-aws-replay', topic: 'aws', title: 'Play it again', text: 'EventBridge can keep an archive of events and send them again later. Handy after a bug, but events may come back in a different order.', like: 'Catch-up TV. You can watch last week again, only here the scenes within a minute may be mixed.', source: src.archive },
    { id: 'f-aws-poll', topic: 'aws', title: 'Pull or push', text: 'With SQS the reader asks for work at its own speed. SNS pushes at the sender’s speed. That is why a queue protects a slow service.', like: 'A buffet against a conveyor belt. At the buffet you eat at your own pace.', source: src.pick },
    { id: 'f-aws-bus', topic: 'aws', title: 'A day of patience', text: 'If a target does not answer, EventBridge tries again for up to 24 hours and up to 185 times, with growing pauses.', like: 'A friend who keeps ringing all day, a little less often each time.', source: src.pick },
  ],
}
