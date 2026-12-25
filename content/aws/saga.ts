import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const saga: Unit = {
  lesson: {
    id: 'aws-saga', topic: 'aws', title: 'Undo across services', minutes: 6, checked: CHECKED,
    sources: [src.sagaOrch, src.sagaChoreo, src.sfnType, src.sfnErrors],
    check: ['aws-sa-order', 'aws-sa-half', 'aws-sa-type', 'aws-sa-timeout'],
    cards: [
      { kind: 'cover', title: 'No rollback for the real world', text: 'An order touches three services, each with its own database. If the payment fails, no single command undoes the rest. You have to plan the way back.', like: 'Booking a trip. If the hotel is full, you cancel the flight yourself.' },
      { kind: 'anim', anim: 'saga', title: 'Watch an order fail well', text: 'Each step has a partner that undoes it. When a step fails, the partners of the finished steps run in reverse. This is called a saga.', like: 'Taking off winter clothes. The boots went on last, so they come off first.' },
      {
        kind: 'compare', title: 'A conductor or a dance?',
        sides: [
          { name: 'Orchestration', text: 'One place knows the steps and calls each service.', example: 'Step Functions runs the order from start to end.' },
          { name: 'Choreography', text: 'Each service reacts to the events of the others.', example: '“PaymentFailed” makes stock put the item back.' },
        ],
        text: 'With two or three services, events are simple and keep them independent. With more steps it gets hard to see who does what, and a conductor helps.',
        like: 'An orchestra against a flock of birds.',
      },
      {
        kind: 'code', title: 'Payment, with a way back',
        lines: [
          [1, 'const Pay = {'],
          [1, '  Type: "Task",'],
          [1, '  Resource: PAY_FUNCTION,'],
          [2, '  Retry: [{'],
          [2, '    ErrorEquals: ["Unavailable"],'],
          [2, '    MaxAttempts: 3,'],
          [2, '    BackoffRate: 2,'],
          [2, '  }],'],
          [3, '  Catch: [{'],
          [3, '    ErrorEquals: ["States.ALL"],'],
          [3, '    ResultPath: "$.error",'],
          [3, '    Next: "RefundPayment",'],
          [3, '  }],'],
          [1, '  Next: "ConfirmOrder",'],
          [1, '};'],
        ],
        steps: [
          'One step in Step Functions: call the payment function, then go on to ConfirmOrder.',
          'If the function reports “Unavailable”, try again up to three times, and wait twice as long each time.',
          'If it still fails, go to the way back: refund, put the stock back, cancel the order. ResultPath keeps the order data and adds the error.',
        ],
      },
      {
        kind: 'text', title: 'Why refund a failed payment?',
        text: [
          'A timeout does not say if the money was taken. So the undo step runs even if you are not sure, and must do nothing when there is nothing to undo.',
          'Undo steps are also repeated after errors. They must be safe to run twice.',
          'And some things cannot be undone, such as a sent mail. Put them last, after everything that can fail.',
        ],
        like: 'Before a trip you check that the oven is off. If it is off already, no harm done.',
      },
      {
        kind: 'text', title: 'Others can see the middle',
        text: [
          'In one database, nobody sees a half-finished change. In a saga they do: the stock is gone, but the payment is still open.',
          'So give the order an honest status, such as “pending”, and show it. Other steps can then leave it alone.',
        ],
        like: 'The “reserved” sign on a restaurant table. Nobody sits there yet, and everyone knows why.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Each step needs an undo step.', 'Undo in reverse, and only what may have happened.', 'Undo steps must be safe to repeat.', 'Show “pending” while it runs.'] },
    ],
  },
  questions: [
    {
      id: 'aws-sa-order', topic: 'aws', after: 'aws-saga', kind: 'order', level: 3, know: 'deeper',
      prompt: 'The order was created and the stock was taken. Then the payment fails. Put the steps in order.',
      steps: ['The payment reports a failure', 'Refund, in case the money was taken', 'Put the item back in stock', 'Cancel the order'],
      hint: 'Last in, first out.',
      why: 'You go back the way you came. The order is cancelled last, so its status stays true until everything else is undone.',
      like: 'Climbing down a ladder. You start from the step you are on.',
      spoils: ['saga', 'compensate'], source: src.sagaOrch,
    },
    {
      id: 'aws-sa-half', topic: 'aws', after: 'aws-saga', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'While an order waits for its payment, the shipping service sees it and packs it. What do you change?',
      options: [
        { text: 'Mark it “pending”, and ship only confirmed orders', ok: true },
        { text: 'Lock the tables of all three services until the end', no: 'A slow payment would then stop the whole shop.' },
        { text: 'Make the payment faster', no: 'It makes the gap shorter, but it is still there.' },
        { text: 'Ship it, and ask for the parcel back if the payment fails', no: 'That is an expensive undo step. Ship after the payment.' },
      ],
      hint: 'The middle is visible. Can you make it honest?',
      why: 'A saga does not hide unfinished work. A clear status tells the other services to wait.',
      like: 'Wet paint. You cannot hide the bench, but you can put up a sign.',
      spoils: ['saga'], source: src.sagaOrch,
    },
    {
      id: 'aws-sa-type', topic: 'aws', after: 'aws-saga', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'An order can wait up to three days for a bank transfer. Which kind of Step Functions workflow do you choose?',
      options: [
        { text: 'Standard', ok: true },
        { text: 'Express', no: 'It can run for five minutes at most.' },
        { text: 'Express, started again every five minutes', no: 'You would have to keep track of the progress yourself.' },
        { text: 'Neither, because no workflow can wait that long', no: 'One of them can wait for up to a year.' },
      ],
      hint: 'Look at the time first, then at what a repeat would cost.',
      why: 'Standard runs for up to a year and performs each run exactly once, which suits payments. Express is for short jobs in large numbers.',
      like: 'A storage unit against a luggage locker at the station.',
      spoils: ['stepfn'], source: src.sfnType,
    },
    {
      id: 'aws-sa-timeout', topic: 'aws', after: 'aws-saga', kind: 'single', level: 3, know: 'deeper',
      prompt: 'The payment step runs into a timeout. What do you know about the money?',
      options: [
        { text: 'Nothing. It may or may not have been taken', ok: true },
        { text: 'It was not taken, because the payment step has failed', no: 'Only the answer is missing. The payment may have worked.' },
        { text: 'It was taken, but late', no: 'That is one possibility, not a fact.' },
        { text: 'It will be paid back by itself', no: 'Nobody does that unless you ask for it.' },
      ],
      hint: 'What is missing: the work, or the answer?',
      why: 'So the way back must include the payment. Ask for a refund that does nothing if there was no payment.',
      like: 'The call drops while you order pizza. Did they get the address?',
      source: src.sagaOrch,
    },
    {
      id: 'aws-sa-choreo', topic: 'aws', after: 'aws-saga', kind: 'single', level: 3, know: 'deeper',
      prompt: 'Nine services take part in an order and react to each other’s events. A new colleague asks: “What happens after a failed payment?” Nobody is sure. What helps most?',
      options: [
        { text: 'One workflow that calls the steps and their undo steps', ok: true },
        { text: 'More events, so that each of the services knows more about the others', no: 'More arrows make the picture harder to read.' },
        { text: 'One shared database for all nine services', no: 'Then no service can change its tables on its own any more.' },
        { text: 'A longer visibility timeout on the queues', no: 'It gives workers more time, but the path stays hidden.' },
      ],
      hint: 'Where could you read the whole path?',
      why: 'Events suit a few services. With many, a workflow in Step Functions shows the path in one place, and you can see where an order is stuck.',
      like: 'Four friends can plan a dinner in a chat. A wedding needs a planner.',
      spoils: ['orchestration', 'choreography', 'stepfn'], source: src.sagaChoreo,
    },
  ],
  facts: [
    { id: 'f-aws-saga', topic: 'aws', anim: 'saga', title: 'Plan the way back first', text: 'For every step, ask: how do we undo this? If there is no answer, move that step to the end.', like: 'A climber who checks the way down before going up.', source: src.sagaOrch },
    { id: 'f-aws-year', topic: 'aws', title: 'A year or five minutes', text: 'A Standard workflow in Step Functions can run for up to a year. An Express one stops after five minutes, but is made for huge numbers of runs.', like: 'A novel and a text message. Both are writing.', source: src.sfnType },
  ],
}
