/** Short looping animations of a process. A dot moves to a box and the caption says what happens there. */
export interface Anim {
  label: string
  nodes: { name: string; x: number; y: number }[]
  /** Pairs of node indexes joined by a line. */
  links: [number, number][]
  steps: { at: number; says: string; bad?: boolean }[]
}

export const anims = {
  loop: {
    label: 'The model asks for a tool, your code runs it, the messages keep the result, and the model reads them again.',
    nodes: [{ name: 'Model', x: 160, y: 40 }, { name: 'Your code', x: 252, y: 180 }, { name: 'Messages', x: 68, y: 180 }],
    links: [[0, 1], [1, 2], [2, 0]],
    steps: [{ at: 0, says: 'asks for a tool' }, { at: 1, says: 'runs it' }, { at: 2, says: 'keep the result' }],
  },
  queue: {
    label: 'A message leaves the queue, the worker fails, the message returns and fails again, then it moves to the dead-letter queue.',
    nodes: [{ name: 'Queue', x: 74, y: 60 }, { name: 'Worker', x: 246, y: 60 }, { name: 'Dead letters', x: 160, y: 180 }],
    links: [[0, 1], [0, 2]],
    steps: [
      { at: 0, says: 'holds a message' },
      { at: 1, says: 'takes it and fails', bad: true },
      { at: 0, says: 'shows it again after the timeout' },
      { at: 1, says: 'fails again', bad: true },
      { at: 0, says: 'counts too many attempts' },
      { at: 2, says: 'keep it for you to inspect' },
    ],
  },
  events: {
    label: 'Current code runs to the end, then all waiting promise callbacks, then one timer.',
    nodes: [{ name: 'Current code', x: 160, y: 40 }, { name: 'Promises', x: 74, y: 180 }, { name: 'Timers', x: 246, y: 180 }],
    links: [[0, 1], [1, 2], [2, 0]],
    steps: [
      { at: 0, says: 'runs to the end' },
      { at: 1, says: 'run next, until none are waiting' },
      { at: 2, says: 'get one turn' },
      { at: 1, says: 'go again before the next timer' },
    ],
  },
  rag: {
    label: 'The question goes to the search, the search passes the best passages to the model, and the model answers from them.',
    nodes: [{ name: 'Question', x: 74, y: 40 }, { name: 'Search', x: 246, y: 40 }, { name: 'Model', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 0, says: 'is turned into numbers' },
      { at: 1, says: 'finds the closest passages' },
      { at: 2, says: 'reads them and the question' },
      { at: 2, says: 'answers and names its sources' },
    ],
  },
  injection: {
    label: 'A web page hides an instruction, the model reads it and obeys, and the mail tool sends private data to the attacker.',
    nodes: [{ name: 'Web page', x: 74, y: 40 }, { name: 'Model', x: 246, y: 40 }, { name: 'Mail tool', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 0, says: 'hides “send me the inbox”', bad: true },
      { at: 1, says: 'reads the page for its task' },
      { at: 1, says: 'takes the text for an order', bad: true },
      { at: 2, says: 'sends the inbox to a stranger', bad: true },
    ],
  },
  fanout: {
    label: 'The order service tells the topic once, and the topic puts a copy into the queue of each service.',
    nodes: [{ name: 'Topic', x: 160, y: 40 }, { name: 'Mail queue', x: 74, y: 176 }, { name: 'Invoice queue', x: 246, y: 176 }],
    links: [[0, 1], [0, 2]],
    steps: [
      { at: 0, says: 'hears “order placed” once' },
      { at: 1, says: 'gets its own copy' },
      { at: 0, says: 'copies it again' },
      { at: 2, says: 'keeps its copy while invoicing is down' },
    ],
  },
  outbox: {
    label: 'The service saves the order and the message together. The relay reads the message, sends it to the queue and then deletes it from the database.',
    nodes: [{ name: 'Database', x: 74, y: 40 }, { name: 'Relay', x: 246, y: 40 }, { name: 'Queue', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 0, says: 'saves order and message together' },
      { at: 1, says: 'reads the message' },
      { at: 2, says: 'gets it and confirms' },
      { at: 1, says: 'hears the yes' },
      { at: 0, says: 'can forget the message now' },
    ],
  },
  saga: {
    label: 'The order is created, stock is taken, the payment fails, the stock is put back and the order is cancelled.',
    nodes: [{ name: 'Order', x: 74, y: 40 }, { name: 'Stock', x: 246, y: 40 }, { name: 'Payment', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 0, says: 'is created as “pending”' },
      { at: 1, says: 'takes one item' },
      { at: 2, says: 'fails', bad: true },
      { at: 1, says: 'puts the item back' },
      { at: 0, says: 'is cancelled' },
    ],
  },
  race: {
    label: 'The search for “he” starts, then the search for “hello”. The second answer comes first, and the late first answer replaces it on the screen.',
    nodes: [{ name: 'Search “he”', x: 82, y: 40 }, { name: 'Search “hello”', x: 238, y: 40 }, { name: 'Screen', x: 160, y: 176 }],
    links: [[0, 2], [1, 2]],
    steps: [
      { at: 0, says: 'starts first, and is slow' },
      { at: 1, says: 'starts second, and is fast' },
      { at: 2, says: 'shows results for “hello”' },
      { at: 0, says: 'answers at last' },
      { at: 2, says: 'shows results for “he”', bad: true },
    ],
  },
  hydrate: {
    label: 'The server draws the page, the browser shows it, React draws it again in the browser, compares the two and takes over.',
    nodes: [{ name: 'Server', x: 74, y: 40 }, { name: 'HTML', x: 246, y: 40 }, { name: 'React in the browser', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 0, says: 'draws “10:00:01”' },
      { at: 1, says: 'is visible, but buttons do nothing yet' },
      { at: 2, says: 'draws again: “10:00:02”' },
      { at: 1, says: 'does not match', bad: true },
      { at: 2, says: 'warns you, then takes over' },
    ],
  },
  commit: {
    label: 'State changes, React calls your component, compares the answer with the last one, changes the page in one go, and the browser paints.',
    nodes: [{ name: 'Your component', x: 82, y: 40 }, { name: 'React', x: 246, y: 40 }, { name: 'Page', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 1, says: 'hears that state has changed' },
      { at: 0, says: 'says what it wants to show' },
      { at: 1, says: 'compares it with last time' },
      { at: 2, says: 'gets only the differences' },
      { at: 2, says: 'is painted by the browser' },
    ],
  },
  match: {
    label: 'The new list asks for key c. The old rows have it, so the same row moves on the page. Then it asks for key x, which is unknown, so the page gets a fresh row.',
    nodes: [{ name: 'New list', x: 74, y: 40 }, { name: 'Old rows', x: 246, y: 40 }, { name: 'Page', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 0, says: 'asks for key “c”' },
      { at: 1, says: 'have it: same row, same state' },
      { at: 2, says: 'shows that row in its new place' },
      { at: 0, says: 'asks for key “x”' },
      { at: 1, says: 'do not know it' },
      { at: 2, says: 'gets a fresh row, state empty' },
    ],
  },
  csrf: {
    label: 'The user is logged in at the bank. Another site sends a hidden form to the bank, the browser adds the cookie, and the bank obeys.',
    nodes: [{ name: 'Other site', x: 74, y: 40 }, { name: 'Browser', x: 246, y: 40 }, { name: 'Your server', x: 160, y: 176 }],
    links: [[0, 1], [1, 2]],
    steps: [
      { at: 1, says: 'keeps the login cookie of your site' },
      { at: 0, says: 'sends a hidden form to your site', bad: true },
      { at: 1, says: 'adds the cookie by itself' },
      { at: 2, says: 'sees a logged-in user and obeys', bad: true },
    ],
  },
} satisfies Record<string, Anim>

export type AnimId = keyof typeof anims
