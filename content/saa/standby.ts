import { src } from '../sources'
import type { Unit } from '../types'

export const standby: Unit = {
  lesson: {
    id: 'saa-standby', topic: 'saa', title: 'A database that survives', minutes: 7, checked: '2026-12-29',
    sources: [src.rdsStandby, src.rdsFailover, src.rdsReplica, src.rdsCluster, src.auroraHa, src.auroraGlobal],
    check: ['saa-st-which', 'saa-st-lag', 'saa-st-app', 'saa-st-global'],
    cards: [
      { kind: 'cover', title: 'The hardest part to double', text: 'Servers are easy to double, because they hold nothing. The database holds everything. Two copies raise a question that never goes away: what if they do not agree?', like: 'Two calendars in one family. Sooner or later one of them has the dentist and the other does not.' },
      {
        kind: 'compare', title: 'Wait, or do not wait?',
        sides: [
          { name: 'Synchronous copy', text: 'A write only counts once the copy has it too. Nothing is lost. But each write waits for the way there and back.', example: 'Between zones, because they are near.' },
          { name: 'Asynchronous copy', text: 'The write counts at once, and the copy follows. Fast, but the copy is always a little behind.', example: 'Between Regions, because they are far apart.' },
        ],
        text: 'All names in this lesson come from this one choice. If the first copy dies, ask: did the second one have the last write?',
      },
      {
        kind: 'compare', title: 'Survive or read more?',
        sides: [
          { name: 'Multi-AZ with a standby', text: 'A synchronous copy in another zone. It takes over by itself, usually in one or two minutes. Nobody can read from it.', example: '“The database must survive the loss of a zone.”' },
          { name: 'Read replica', text: 'An asynchronous copy for reading. It may be a little behind.', example: '“The reports make the shop slow.”' },
        ],
        text: 'This pair is one of the most frequent traps. Failure: standby. Too many reads: replica. If both are asked for, take both.',
      },
      { kind: 'text', title: 'What the app notices', text: ['The address of the database stays the same. After the switch, its name simply points to the other computer. But open connections break.', 'So the app has to connect again and must not remember the old IP address for long. A good database is of no use if the app gives up after the first error.'], like: 'Your doctor is on holiday. The number stays the same, and another one picks up. You just have to call again.' },
      { kind: 'text', title: 'Aurora takes it apart', text: ['Aurora separates computing and storage. The data lie six times in three zones, whatever you do. Up to 15 readers use the same storage, and each of them can take over, often within 30 seconds.', 'So with Aurora, one copy does both: it serves reads, and it is the spare. RDS has something similar for MySQL and PostgreSQL: a Multi-AZ DB cluster with two readable copies.'], like: 'A library with one stock of books and many reading rooms. If one room closes, the books are still there.' },
      { kind: 'text', title: 'Farther than a Region', text: ['An Aurora Global Database copies into other Regions, usually in less than a second. People there read from nearby. If your Region fails, you make another one the main one.', 'The copy is asynchronous, so the last second may be missing. An RDS read replica in another Region does the same more simply and more slowly.'], like: 'A newspaper that is printed in three cities. The text is written in one place.' },
      { kind: 'explain', title: 'In your own words', ask: 'Why does a standby in another zone lose nothing, while a copy in another Region may lose the last second?', answer: 'Between zones the way is short, so the database can wait until the copy has the write too. To another Region each write would wait much longer. So it does not wait, and whatever was on the way at the moment of the failure is missing.' },
      { kind: 'recap', title: 'What to keep', points: ['Synchronous: nothing lost, but it waits. Asynchronous: fast, but behind.', 'Survive a zone: Multi-AZ. Read more: read replica.', 'The standby of a Multi-AZ instance cannot be read.', 'The app has to connect again.', 'Several Regions with little delay: Aurora Global Database.'] },
    ],
  },
  questions: [
    {
      id: 'saa-st-which', topic: 'saa', after: 'saa-standby', kind: 'scenario', level: 3, know: 'new',
      prompt: 'An RDS database for PostgreSQL must survive the loss of a zone, without losing data and without anybody having to act. Reading speed is fine. What do you choose?',
      options: [
        { text: 'Multi-AZ with a standby', ok: true },
        { text: 'A read replica in another zone', no: 'It may be a little behind, and somebody has to make it the main one.' },
        { text: 'A daily backup', no: 'You would lose up to a day, and restoring takes time.' },
        { text: 'A larger server', no: 'It is still in one zone.' },
      ],
      hint: 'Nothing lost, and nobody acts.',
      why: 'The standby is copied synchronously and takes over by itself.',
      like: 'A co-pilot. They follow every move and can take over at once.',
      spoils: ['multiaz', 'readreplica'], source: src.rdsStandby,
    },
    {
      id: 'saa-st-lag', topic: 'saa', after: 'saa-standby', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'Customers change their address and then see the old one for a second. Since last week the app reads from a read replica. Why does this happen?',
      options: [
        { text: 'The replica is copied asynchronously and is a little behind', ok: true },
        { text: 'The replica is broken', no: 'It does what it is made for.' },
        { text: 'The write was lost', no: 'A second later it is there.' },
        { text: 'The standby has taken over and has not caught up yet', no: 'Then there would have been a break, and not an old address.' },
      ],
      hint: 'Which way does the write take, and which way the read?',
      why: 'The write goes to the main database, the read to the copy. What someone has just changed, you read from the main one. For lists and reports the copy is fine.',
      like: 'You tell your partner something, and ten seconds later the children still do not know.',
      spoils: ['asynccopy'], source: src.rdsReplica,
    },
    {
      id: 'saa-st-app', topic: 'saa', after: 'saa-standby', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A Multi-AZ database has switched to its standby after one minute. The app shows errors for half an hour, until someone restarts it. What was wrong?',
      options: [
        { text: 'The app kept the old IP address instead of asking for the name again', ok: true },
        { text: 'The standby had no data', no: 'It is copied synchronously, so it had everything.' },
        { text: 'Multi-AZ needs about 30 minutes until the new one is ready', no: 'It usually takes one to two minutes.' },
        { text: 'The address of the database has changed', no: 'The name stays the same. Only the IP address behind it is new.' },
      ],
      hint: 'What does the name point to now, and who does not know yet?',
      why: 'At the switch the name gets a new IP address. The app has to look it up again and connect again.',
      like: 'You drive to the old office, although the new address has been on the website for weeks.',
      source: src.rdsFailover,
    },
    {
      id: 'saa-st-global', topic: 'saa', after: 'saa-standby', kind: 'scenario', level: 4, know: 'new',
      prompt: 'A game has players in Europe and Asia. Both should read quickly from a relational database. If Europe fails, Asia should take over and lose about a second at most. What fits?',
      options: [
        { text: 'Aurora Global Database', ok: true },
        { text: 'RDS Multi-AZ', no: 'It covers several zones of one Region. Players in Asia would still read from Europe.' },
        { text: 'A backup that is copied to Asia every hour', no: 'Nobody can read from it quickly, and more than a second would be lost.' },
        { text: 'A larger database in Europe', no: 'The way to Asia does not get shorter.' },
      ],
      hint: 'Two Regions, reads nearby, hardly any loss.',
      why: 'It copies to other Regions, usually in less than a second, and one of them can become the main one.',
      like: 'A band with a full second set of instruments on the other continent.',
      spoils: ['globaldb', 'multiaz'], source: src.auroraGlobal,
    },
    {
      id: 'saa-st-report', topic: 'saa', after: 'saa-standby', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'Every evening a large report makes the shop slow, because it reads the whole database. The report may be a few seconds old. What helps?',
      options: [
        { text: 'Run the report on a read replica', ok: true },
        { text: 'Run it on the standby of Multi-AZ', no: 'Nobody can read from this standby.' },
        { text: 'Run it on the main database, but with more memory', no: 'It costs more, and the report still gets in the way.' },
        { text: 'Switch off the shop in the evening', no: 'Then it is not slow, but closed.' },
      ],
      hint: '“May be a few seconds old” is the key to the answer.',
      why: 'The copy takes over the heavy reading, and the main database serves the shop.',
      like: 'You make a photocopy, so that others can go on writing in the original.',
      spoils: ['readreplica'], source: src.rdsReplica,
    },
    {
      id: 'saa-st-aurora', topic: 'saa', after: 'saa-standby', kind: 'multi', level: 3, know: 'new',
      prompt: 'What is true of Aurora? Choose two.',
      options: [
        { text: 'A reader can take over if the main server fails', ok: true },
        { text: 'The data are copied over several zones, even with only one server', ok: true },
        { text: 'Readers are copied by nightly backups', no: 'They use the same storage.' },
        { text: 'You need a separate standby that nobody can read from', no: 'Here each reader is also the spare.' },
      ],
      hint: 'Computing and storage are separate.',
      why: 'The storage takes care of the copies. The servers in front of it can be swapped.',
      like: 'One kitchen and several waiters. If one falls ill, the kitchen does not lose a dish.',
      source: src.auroraHa,
    },
    {
      id: 'saa-st-sync', topic: 'saa', after: 'saa-standby', kind: 'single', level: 3, know: 'new',
      prompt: 'Why are copies to another Region usually asynchronous?',
      options: [
        { text: 'Every write would have to wait for the long way there and back', ok: true },
        { text: 'Regions are not allowed to exchange data', no: 'They are, if you set it up.' },
        { text: 'Asynchronous copies are safer', no: 'Safer against loss is the synchronous one.' },
        { text: 'Because there is no encryption between Regions', no: 'There is. It has nothing to do with waiting.' },
      ],
      hint: 'What does a synchronous copy cost at each write?',
      why: 'Between zones it is a few milliseconds. Between continents it can be more than a hundred, for each single write.',
      like: 'A chess game by letter. If you wait for the answer after each move, it takes a year.',
      spoils: ['synccopy', 'asynccopy'], source: src.rdsReplica,
    },
  ],
  facts: [
    { id: 'f-saa-six', topic: 'saa', title: 'Six copies, whether you like it or not', text: 'Aurora writes every piece of data to six places in several zones, even if you run only one small database server. You pay for the data once.', like: 'A baker who puts six loaves aside for each one sold, at no extra charge.', source: src.auroraHa },
  ],
}
