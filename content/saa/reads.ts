import { src } from '../sources'
import type { Unit } from '../types'

export const reads: Unit = {
  lesson: {
    id: 'saa-reads', topic: 'saa', title: 'Reads that never reach the database', minutes: 7, checked: '2026-12-29',
    sources: [src.cacheWays, src.daxWhat, src.ddbModes, src.rdsReplica],
    check: ['saa-re-stale', 'saa-re-dax', 'saa-re-mode', 'saa-re-which'],
    cards: [
      { kind: 'cover', title: 'The fastest question', text: 'Ten thousand people open the same concert page. The database works out the same answer ten thousand times. The fastest question is the one that nobody has to ask again.', like: 'A sign on the door saying “We open at nine” saves the shop a hundred phone calls.' },
      { kind: 'text', title: 'One copy, two new problems', text: ['A cache keeps answers in memory, close at hand. It is faster, and it protects the database. But from now on there are two truths, and the copy can be old.', 'So for each thing you ask: how old may it be? The picture of the band: a day. The number of free seats: a second. My account balance: not at all.'], like: 'A photo of the menu on your phone. Useful, until the prices change.' },
      {
        kind: 'compare', title: 'How does the copy get in?',
        sides: [
          { name: 'Lazy loading', text: 'Look in the cache first. If nothing is there, ask the database and put the answer in. Only what somebody wants gets stored.', example: 'The first visitor waits, and the copy can get old.' },
          { name: 'Write-through', text: 'At each write, update the cache too. The copy is fresh.', example: 'Each write takes longer, and much is stored that nobody reads.' },
        ],
        text: 'Most apps use the first way and add a time limit, the TTL. After that the entry is thrown away. So nothing gets older than you allow.',
      },
      {
        kind: 'compare', title: 'Which relief fits?',
        sides: [
          { name: 'ElastiCache', text: 'In front of any database. Usually your code decides what is stored. For DynamoDB there is now a way without new code too.', example: 'The same questions again and again.' },
          { name: 'DAX', text: 'Only in front of DynamoDB. The code hardly changes.', example: 'Answers in microseconds instead of milliseconds.' },
          { name: 'Read replica', text: 'A second real database for reading.', example: 'Many different questions, or large reports.' },
        ],
        text: 'The same question a thousand times: cache. A thousand different questions: read replica, since a cache would hardly ever have the answer.',
      },
      { kind: 'text', title: 'How often does it hit?', text: ['A cache is worth it if most questions find their answer in it. If 95 of 100 hit, the database gets only 5. If it drops to 90, that is 10, so twice as many.', 'That is why an empty cache after a restart is dangerous: suddenly everything goes to the database. You know this from the cloud path as “Protect the slowest part”.'], like: 'A dam. As long as it holds, the village below notices nothing.' },
      {
        kind: 'compare', title: 'How do you pay DynamoDB for speed?',
        sides: [
          { name: 'On-demand', text: 'You pay for each request. It follows the load by itself.', example: 'New apps, and load that nobody can foresee. The normal choice.' },
          { name: 'Provisioned', text: 'You reserve so many reads and writes per second and pay for them, used or not.', example: 'Steady load that you know well.' },
        ],
        text: '“Unpredictable” points to on-demand. “Steady and known, as cheap as possible” points to provisioned.',
      },
      { kind: 'explain', title: 'In your own words', ask: 'Why does a cache not help with a search field in which every visitor types something else?', answer: 'A cache helps when the same question comes again. If every question is different, almost none finds its answer there. Then each one asks the cache first and the database after that, so it takes even longer. Here a read replica or a service made for search is better.' },
      { kind: 'recap', title: 'What to keep', points: ['How old may it be? Ask it for each thing.', 'Lazy loading with a TTL is the usual way.', 'Same questions: cache. Different questions: read replica.', 'DynamoDB in microseconds: DAX. Unknown load: on-demand.'] },
    ],
  },
  questions: [
    {
      id: 'saa-re-stale', topic: 'saa', after: 'saa-reads', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'A shop caches prices with lazy loading and without a time limit. An hour after a change, customers still see the old price. What is the simplest repair?',
      options: [
        { text: 'Give each entry a TTL, for example one minute', ok: true },
        { text: 'Use a larger cache', no: 'Then the old price has even more room.' },
        { text: 'Add a read replica', no: 'The page does not ask the database at all. It asks the cache.' },
        { text: 'Restart the cache each night', no: 'Then the old price stays until night, and in the morning everything hits the database.' },
      ],
      hint: 'Who tells the cache that something has changed? Nobody.',
      why: 'After the time limit the entry is gone, and the next question fetches the new price. If it has to be right at once, update the cache with each write too.',
      like: 'The use-by date on the milk.',
      spoils: ['ttl', 'lazyload', 'writethrough'], source: src.cacheWays,
    },
    {
      id: 'saa-re-dax', topic: 'saa', after: 'saa-reads', kind: 'scenario', level: 2, know: 'new',
      prompt: 'An app reads the same popular items from DynamoDB millions of times. The answers should come in microseconds, with hardly any new code. A small delay after changes is fine. What fits?',
      options: [
        { text: 'DAX', ok: true },
        { text: 'ElastiCache', no: 'For DynamoDB it can now work without new code too, but AWS promises “under a millisecond”. Microseconds are the sign for DAX.' },
        { text: 'Another table in a second Region', no: 'It is nearer for others, but not faster than milliseconds.' },
        { text: 'Provisioned capacity with very high values', no: 'More room, but each single answer is just as fast as before.' },
      ],
      hint: 'Microseconds, and made for one database only.',
      why: 'DAX stands in front of DynamoDB and speaks its language. For reads that must be up to date it is not suitable.',
      like: 'An assistant who knows the ten most frequent questions by heart.',
      spoils: ['dax'], source: src.daxWhat,
    },
    {
      id: 'saa-re-mode', topic: 'saa', after: 'saa-reads', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A new app stores its data in DynamoDB. Nobody knows whether 100 or 100,000 people will come. Nobody wants to plan capacity. Which mode?',
      options: [
        { text: 'On-demand', ok: true },
        { text: 'Provisioned with a very high value', no: 'You would pay for it even if only 100 people come.' },
        { text: 'Provisioned with a very low value', no: 'With 100,000 people, requests would be turned away.' },
        { text: 'It does not matter, since both cost the same', no: 'They are charged in quite different ways.' },
      ],
      hint: 'What do you pay for if nobody comes?',
      why: 'You pay for each request, and the table follows the load.',
      like: 'A taxi. For someone who does not know yet how often they will drive.',
      spoils: ['ondemandec2', 'provisioned'], source: src.ddbModes,
    },
    {
      id: 'saa-re-which', topic: 'saa', after: 'saa-reads', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'Analysts send many different questions to an Aurora database, hardly ever the same one twice. The shop gets slow. What helps?',
      options: [
        { text: 'Send the analysts to a read replica', ok: true },
        { text: 'Put ElastiCache in front of it', no: 'The questions hardly ever repeat, so the cache almost never has the answer.' },
        { text: 'Put DAX in front of it', no: 'It only works with DynamoDB.' },
        { text: 'Set a longer TTL', no: 'There is no cache yet, and it would not help here.' },
      ],
      hint: 'How often is the same thing asked?',
      why: 'A read replica can answer any question. The shop has the main server to itself again.',
      like: 'For ever new questions you need a second expert, and not a list of answers.',
      spoils: ['readreplica', 'dax'], source: src.rdsReplica,
    },
    {
      id: 'saa-re-age', topic: 'saa', after: 'saa-reads', kind: 'multi', level: 2, know: 'deeper',
      prompt: 'For which of these is an answer from the cache fine that may be five minutes old? Choose two.',
      options: [
        { text: 'The description of a concert', ok: true },
        { text: 'The list of the ten best-selling concerts', ok: true },
        { text: 'The balance before a payment', no: 'Someone could spend the same money twice.' },
        { text: 'Whether seat 14 is still free when you pay', no: 'Two people would buy the same seat.' },
      ],
      hint: 'What happens in the worst case if it is wrong?',
      why: 'A wrong text is annoying, and a seat sold twice is expensive. The final check always goes to the database.',
      like: 'You can guess the weather from yesterday’s paper, but not whether the traffic light is green.',
      source: src.cacheWays,
    },
    {
      id: 'saa-re-empty', topic: 'saa', after: 'saa-reads', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A cache answers 95% of all questions. It is restarted and empty. A minute later the database gives up. Why?',
      options: [
        { text: 'It suddenly gets twenty times as many questions', ok: true },
        { text: 'The cache has sent it wrong data', no: 'An empty cache sends nothing.' },
        { text: 'Restarting a cache deletes the database', no: 'They are separate from each other.' },
        { text: 'It normally gets no questions at all, and so it was asleep', no: 'It gets 5%, and that is what it is built for.' },
      ],
      hint: '5 of 100 before. And now?',
      why: 'From 5% to 100% is a factor of 20. So warm the cache up first, or let only a few questions through at a time.',
      like: 'The dam is gone, and the whole river comes at once.',
      source: src.cacheWays,
    },
    {
      id: 'saa-re-order', topic: 'saa', after: 'saa-reads', kind: 'order', level: 2, know: 'known',
      prompt: 'Lazy loading: what happens at the first question for a page? Put it in order.',
      steps: ['The app asks the cache', 'The cache has nothing', 'The app asks the database', 'The app puts the answer into the cache', 'The next visitor gets it from the cache'],
      hint: 'Whom does the app ask first, always?',
      why: 'Only the first one pays the long way. After that everybody has it easy, until the TTL runs out.',
      like: 'The first one in the snow makes the path.',
      spoils: ['lazyload'], source: src.cacheWays,
    },
  ],
  facts: [
    { id: 'f-saa-two', topic: 'saa', title: 'The two hard things', text: 'An old joke among programmers says that there are only two hard things: throwing away old cache entries, and naming things. The first is hard because the copy does not know that the original has changed.', like: 'Your friends still have your old phone number, and nobody has told them.', source: src.cacheWays },
  ],
}
