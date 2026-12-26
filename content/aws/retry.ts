import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const retry: Unit = {
  lesson: {
    id: 'aws-retry', topic: 'aws', title: 'Retry without making it worse', minutes: 5, checked: CHECKED,
    sources: [src.backoff, src.limitRetries, src.sdkRetry],
    check: ['aws-re-jitter', 'aws-re-layers', 'aws-re-which', 'aws-re-forever'],
    cards: [
      { kind: 'cover', title: 'Retries help, until they hurt', text: 'Most errors in a network are short, and trying again fixes them. But if a service is overloaded, every retry is one more push on someone who is already falling.', like: 'Pressing a stuck lift button again is fine. Two hundred people pressing it is not.' },
      {
        kind: 'text', title: 'First, stop waiting',
        text: [
          'Without a timeout, a slow service holds your code, your memory and your connections. Soon you are slow too.',
          'Choose the number from real data. If 99.9% of answers arrive within 300 ms, a timeout a little above that gives up on about one good call in a thousand.',
          'Too short is also bad. Then you cancel healthy calls and send them again.',
        ],
        like: 'Waiting for a friend. Twenty minutes is polite, and three hours costs you the evening.',
      },
      {
        kind: 'compare', title: 'Will it be different next time?',
        sides: [
          { name: 'Try again', text: 'The cause may pass.', example: 'Timeout, 503 “unavailable”, 429 “too many requests”.' },
          { name: 'Do not try again', text: 'The same request fails the same way.', example: '400 “bad input”, 403 “not allowed”.' },
        ],
        text: 'And retry only what is safe to run twice. A timeout does not tell you if the work was done.',
        like: 'A busy line and a wrong number. Only one of them is worth calling again.',
      },
      {
        kind: 'code', title: 'Wait longer, and not in step',
        lines: [
          [1, 'async function retry<T>('],
          [1, '  call: () => Promise<T>,'],
          [1, '): Promise<T> {'],
          [1, '  for (let n = 0; ; n++) {'],
          [1, '    try {'],
          [1, '      return await call();'],
          [1, '    } catch (e) {'],
          [2, '      if (n === 3 || !mayPass(e)) throw e;'],
          [3, '      const max ='],
          [3, '        Math.min(2000, 100 * 2 ** n);'],
          [4, '      await sleep(Math.random() * max);'],
          [1, '    }'],
          [1, '  }'],
          [1, '}'],
        ],
        steps: [
          'Try the call, and return if it works.',
          'Give up after four tries in total, or at once if the error cannot pass. mayPass is your own check.',
          'Backoff: the longest wait doubles each time, 100, 200, 400 ms, and never goes above 2 seconds. With four tries it stays far below, but with more tries this limit counts.',
          'Jitter: wait a random part of that time, so a thousand clients do not come back at the same moment.',
        ],
      },
      {
        kind: 'text', title: 'Retry in one place only',
        text: [
          'Say a request passes through five services, and each one tries three times. The database at the end can get 243 calls for one click.',
          'So choose one layer that retries, and let the others pass the error on.',
          'Check your libraries first. The AWS SDKs already retry for you.',
        ],
        like: 'Asking for a day off. If you, your lead and their boss each send three emails, HR gets 27.',
      },
      {
        kind: 'text', title: 'Stop asking for a while',
        text: [
          'If a service keeps failing, stop calling it for a moment. The part of your code that does this is a circuit breaker.',
          'Closed: calls go through. Open: they fail at once, without a call. Half-open: a few calls test whether the service is back.',
          'Your users get a quick answer, and the service gets time to recover.',
        ],
        like: 'The fuse box at home. It cuts the power before the wires burn, and you switch it on again later.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Every remote call needs a timeout.', 'Retry only errors that can pass and work that is safe to repeat.', 'Wait longer each time, with some chance in it, and stop after a few tries.', 'Let one layer retry, not all of them.'] },
    ],
  },
  questions: [
    {
      id: 'aws-re-jitter', topic: 'aws', after: 'aws-retry', kind: 'single', level: 3, know: 'deeper',
      prompt: 'A service was down for ten seconds. All clients wait exactly 1, 2 and 4 seconds between tries. It comes back and falls over again. Why?',
      options: [
        { text: 'The clients all come back at the same moments', ok: true },
        { text: 'They wait too long, so too much work piles up', no: 'Longer waits give the service more air, not less.' },
        { text: 'Doubling the wait is wrong', no: 'Growing waits are right. Something else is missing.' },
        { text: 'The clients should have had no timeout', no: 'Then they would hang, which is worse.' },
      ],
      hint: 'Picture a thousand clocks that all started together.',
      why: 'They failed together, so they retry together. A random part in each wait spreads them out.',
      like: 'Everyone leaves the stadium at the final whistle. If people left at random times, there would be no jam.',
      spoils: ['jitter', 'backoff'], source: src.backoff,
    },
    {
      id: 'aws-re-layers', topic: 'aws', after: 'aws-retry', kind: 'output', level: 3, know: 'deeper', sure: true,
      prompt: 'Three services call each other in a row, and the last one calls the database. Each tries 3 times. How many database calls can one request cause?',
      code: 'const tries = 3;\nconst layers = 3;\nconsole.log(tries ** layers);',
      options: [
        { text: '27', ok: true },
        { text: '9', no: 'That would be two layers.' },
        { text: '6', no: 'The tries multiply and do not add up.' },
        { text: '3', no: 'Only if a single layer retries.' },
      ],
      hint: 'Each try of one layer starts all the tries of the next.',
      why: '3 × 3 × 3 is 27. The database gets this extra load exactly when it is already in trouble.',
      like: 'A rumor. Tell three people, who each tell three more, who each tell three more.',
      spoils: ['retry'], source: src.backoff,
    },
    {
      id: 'aws-re-which', topic: 'aws', after: 'aws-retry', kind: 'multi', level: 2, know: 'known',
      prompt: 'Which answers are worth another try of the same request? Select all.',
      options: [
        { text: '503 Service Unavailable', ok: true },
        { text: '429 Too Many Requests, after a pause', ok: true },
        { text: '403 Forbidden', no: 'You still have no permission a second later.' },
        { text: '400 Bad Request', no: 'The same input is still wrong.' },
      ],
      hint: 'What could change without you doing anything?',
      why: 'Overload can pass on its own. A wrong request or a missing permission needs a person or a code change.',
      like: 'A shop that is full, against a shop that does not sell what you want.',
      source: src.sdkRetry,
    },
    {
      id: 'aws-re-forever', topic: 'aws', after: 'aws-retry', kind: 'bug', level: 3, know: 'deeper',
      prompt: 'The service has been down for an hour, and requests pile up in memory until your server crashes. Tap the line that causes it.',
      code: 'async function load(id) {\n  while (true) {\n    try {\n      return await fetchUser(id);\n    } catch {\n      await sleep(Math.random() * 1000);\n    }\n  }\n}',
      lines: [1],
      hint: 'When does this ever give up?',
      why: 'There is no limit, so every request waits for ever. Stop after a few tries and return an error that the caller can handle.',
      like: 'A waiting room with no closing time. People keep coming in, and nobody goes home.',
      spoils: ['retry', 'backlog'], source: src.limitRetries,
    },
    {
      id: 'aws-re-timeout', topic: 'aws', after: 'aws-retry', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A service usually answers in 40 ms, and 99.9% of its answers arrive within 300 ms. Which timeout do you start with?',
      options: [
        { text: 'About 350 ms', ok: true },
        { text: '50 ms, a little above the usual time', no: 'Many good calls take longer, and you would cancel and repeat them.' },
        { text: '30 seconds, to be on the safe side', no: 'One slow service would hold your connections for half a minute.' },
        { text: 'None, because it nearly always answers', no: 'It is the rare hanging call that blocks everything.' },
      ],
      hint: 'How many good calls are you willing to cancel?',
      why: 'Pick the share you accept losing, here about 0.1%, and read the time from real measurements. Then add a little room.',
      like: 'A shop that closes ten minutes after the last regular customer usually leaves.',
      spoils: ['p99'], source: src.backoff,
    },
  ],
  facts: [
    { id: 'f-aws-243', topic: 'aws', title: 'One click, 243 calls', text: 'Five services in a row, three tries each: that is how many calls the database at the end can get for one request.', like: 'The grains of rice on a chessboard. It looks harmless for the first few squares.', source: src.backoff },
    { id: 'f-aws-midnight', topic: 'aws', title: 'Nobody likes midnight', text: 'Jobs that all start at 00:00 create their own rush hour. Give each one a different minute.', like: 'A school that lets each class out five minutes apart.', source: src.backoff },
    { id: 'f-aws-unknown', topic: 'aws', title: 'A timeout is not a no', text: 'It means you do not know. The payment may have gone through, and only the answer got lost.', like: 'You posted a letter and heard nothing. That does not mean it never arrived.', source: src.idemApi },
  ],
}
