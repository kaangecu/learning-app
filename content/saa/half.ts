import { src } from '../sources'
import type { Unit } from '../types'

export const half: Unit = {
  lesson: {
    id: 'saa-half', topic: 'saa', title: 'Design case: the shop for half the price', minutes: 8, checked: '2026-12-29',
    sources: [src.pillars, src.ec2Pay, src.transferCosts, src.s3Lifecycle, src.costPick, src.rdsStop],
    check: ['saa-hf-first', 'saa-hf-cut', 'saa-hf-test', 'saa-hf-keep'],
    cards: [
      { kind: 'cover', title: 'The bill is on the table', text: 'The shop is safe, it survives failures, and it is fast at ten. Now the owners have seen the bill: 6,000 dollars a month. “Can it be half?”', like: 'The house is finished, and it is lovely. And then the first heating bill arrives.' },
      { kind: 'text', title: 'What the owners say', text: ['“We earn money on a few Fridays. In between it is quiet. What have we got that nobody needs?”', '“But nothing that we have built may get worse. A lost zone, the rush at ten, the safe data: all of that has to stay. And old tickets have to be kept for ten years, but nobody looks at them.”'], like: '“Make the car cheaper” does not mean “take out the brakes”.' },
      {
        kind: 'compare', title: 'Musts and wishes',
        sides: [
          { name: 'Musts', text: 'They rule savings out.', example: 'Survive the loss of a zone. Ready at ten. Nothing public that is private today. Tickets for ten years.' },
          { name: 'Wishes', text: 'They choose between what is left.', example: '3,000 dollars or less. Little work for three people.' },
        ],
        text: 'Saving is a design question like any other. First the musts, and then the price.',
      },
      {
        kind: 'code', title: 'Where the money goes',
        lines: [
          [1, '1,900   servers, large and always on'],
          [2, '1,300   test system, day and night'],
          [3, '1,100   NAT gateway, mostly to S3'],
          [4, '  900   database'],
          [5, '  800   ten years of tickets, S3 Standard'],
        ],
        steps: [
          'Servers are the largest line. They are sized for Friday, but it is Tuesday most of the time.',
          'The test system is a full copy of the shop. The three developers use it in office hours.',
          'The tickets travel from S3 through the NAT gateway. This is a toll for nothing.',
          'The database is steady, and it has a standby. The standby is a must.',
          'Files that nobody opens lie in the most expensive place.',
        ],
      },
      {
        kind: 'compare', title: 'What we change',
        sides: [
          { name: 'Servers', text: 'Smaller, two always on with a Savings Plan, more by schedule on Fridays.', example: '1,900 becomes about 900.' },
          { name: 'Test system', text: 'Off at night and at weekends, and without a standby.', example: '1,300 becomes about 350.' },
          { name: 'Toll and tickets', text: 'A gateway endpoint, and a lifecycle rule to Deep Archive.', example: '1,900 becomes about 450.' },
          { name: 'Database', text: 'Stays as it is, with a promise for a year.', example: '900 becomes about 650.' },
        ],
        text: 'Together about 2,350, and not one must is broken. The numbers are made up for this example. The way of thinking is real.',
      },
      {
        kind: 'compare', title: 'Two savings that we refuse',
        sides: [
          { name: 'Only one zone', text: 'Would save the standby and some toll.', example: 'Breaks a must. One power cut on a Friday costs more than a year of standby.' },
          { name: 'Everything on Spot', text: 'Would make servers up to 90% cheaper.', example: 'If they are taken back at ten, the sale is over. For converting pictures at night it is fine.' },
        ],
        text: 'What you do not cut belongs in the design as well, with a reason.',
      },
      { kind: 'play', title: 'Cut the bill', text: 'Five lines, one red pencil. Find the saving that hurts nobody.', play: 'fix-saa', round: 'half' },
      { kind: 'explain', title: 'Defend your design', ask: 'The owners ask: “Why do we pay for a second database that does nothing all day?” What do you answer?', answer: 'It does something: it writes down every order as well, at the same moment. If the first one fails, it takes over in a minute or two. You said that no paid ticket may be lost, and that a lost building must not stop the shop. This is the price for it. We have saved in places where nobody will notice.' },
      { kind: 'recap', title: 'What to keep', points: ['First see where the money goes, then cut.', 'Switch off, shrink, move, and only then promise.', 'A saving that breaks a must is not a saving.', 'Write down what you did not cut, and why.'] },
    ],
  },
  questions: [
    {
      id: 'saa-hf-first', topic: 'saa', after: 'saa-half', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'You have a day to save as much as possible, without any risk for customers. Where do you begin?',
      options: [
        { text: 'With the test system that also runs at night and at weekends', ok: true },
        { text: 'With the standby of the database', no: 'That is the insurance against a lost zone.' },
        { text: 'With the backups, which nobody has needed so far this year', no: 'That is the insurance against mistakes.' },
        { text: 'With CloudFront', no: 'It makes the site faster and often even cheaper.' },
      ],
      hint: 'Who notices it if it is off at three in the morning?',
      why: 'Nobody misses a test system at night. It is off about 70% of the time, and customers never see it.',
      like: 'You first switch off the light in the empty room.',
      source: src.rdsStop,
    },
    {
      id: 'saa-hf-cut', topic: 'saa', after: 'saa-half', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'Which of these savings breaks a must of the shop?',
      options: [
        { text: 'Put the database into a single zone', ok: true },
        { text: 'Move old tickets to Deep Archive', no: 'They have to be kept, and nobody looks at them. That is exactly what it is for.' },
        { text: 'Reach S3 through a gateway endpoint', no: 'It is even safer than before, and free.' },
        { text: 'Run two servers instead of six on Tuesdays', no: 'In two zones that is enough for a quiet day.' },
      ],
      hint: '“A lost zone must not stop the shop.”',
      why: 'Without a standby, one power cut would stop the sale, just as in the night of the power cut.',
      like: 'You cancel the newspaper, and not the fire insurance.',
      source: src.pillars,
    },
    {
      id: 'saa-hf-test', topic: 'saa', after: 'saa-half', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'The test system has a Multi-AZ database, just like the real one. Is that sensible?',
      options: [
        { text: 'No, if it fails for an hour, only three developers wait', ok: true },
        { text: 'Yes, because test and reality must always be exactly equal', no: 'The same template helps. But a standby costs double and protects nobody here.' },
        { text: 'Yes, because test data must never be lost', no: 'They can be made again.' },
        { text: 'No, because Multi-AZ is forbidden in test systems', no: 'It is allowed. It is just not worth it.' },
      ],
      hint: 'Which worry does a standby answer, and does the test system have it?',
      why: 'For a test of the switch itself, you turn it on for one afternoon.',
      like: 'You do not hire a bodyguard for the shop-window dummy.',
      spoils: ['multiaz'], source: src.rdsStandby,
    },
    {
      id: 'saa-hf-keep', topic: 'saa', after: 'saa-half', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'The servers run on Fridays with 20 machines for two hours, otherwise two are enough. How do you pay most sensibly?',
      options: [
        { text: 'Two with a Savings Plan, the rest On-Demand by schedule', ok: true },
        { text: '20 with a Savings Plan', no: '18 of them would stand idle for 166 hours a week.' },
        { text: 'All of them on Spot', no: 'At ten on a Friday nobody may take them away.' },
        { text: '20 On-Demand, all week long', no: 'The most expensive way of all.' },
      ],
      hint: 'What is certain, and what comes only on Fridays?',
      why: 'You promise only what always runs. 18 servers for two hours cost little, even at the full price.',
      like: 'Two permanent staff, and helpers for the festival.',
      spoils: ['savingsplan', 'spot'], source: src.ec2Pay,
    },
    {
      id: 'saa-hf-tickets', topic: 'saa', after: 'saa-half', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'Tickets are opened often in the week before the concert, and afterwards never again. They have to be kept for ten years. What do you set up?',
      options: [
        { text: 'A lifecycle rule: Deep Archive after 90 days, delete after ten years', ok: true },
        { text: 'Deep Archive from the first day', no: 'In the week of the concert people would wait for hours.' },
        { text: 'Delete them after the concert', no: '“Ten years” is a must.' },
        { text: 'Intelligent-Tiering for all', no: 'Not bad, but you know the pattern, so the rule is cheaper.' },
      ],
      hint: 'The pattern is known.',
      why: 'While they are needed they are ready at once. Afterwards they lie in the cheapest place.',
      like: 'After the holidays the skis go to the attic.',
      spoils: ['lifecycle', 'inttier', 'deeparchive'], source: src.s3Lifecycle,
    },
    {
      id: 'saa-hf-toll', topic: 'saa', after: 'saa-half', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'The bill shows 1,100 dollars for a NAT gateway. Most of the traffic goes to S3. What do you do with the NAT gateway?',
      options: [
        { text: 'Add an endpoint for S3, and keep the gateway for the small rest', ok: true },
        { text: 'Delete it, and give all of the servers public addresses', no: 'That breaks a must: nothing private may become public.' },
        { text: 'Delete it, and see what happens', no: 'The payment company can no longer be reached, and nobody can buy.' },
        { text: 'Replace it with a larger one', no: 'You do not choose a size for it, and it is not the problem.' },
      ],
      hint: 'Not all traffic goes to S3.',
      why: 'The large part takes the free road. For calls to the payment company the servers still need a way out.',
      like: 'You take the parcels off the taxi, but you still need a taxi now and then.',
      spoils: ['gwendpoint', 'nat'], source: src.transferCosts,
    },
    {
      id: 'saa-hf-why', topic: 'saa', after: 'saa-half', kind: 'single', level: 4, know: 'deeper',
      prompt: 'Why should you write down which savings you refused?',
      options: [
        { text: 'So that nobody makes them in a year without knowing the price', ok: true },
        { text: 'So that the bill gets smaller from one month to the next', no: 'Notes do not save money by themselves.' },
        { text: 'Because AWS demands it', no: 'It does not.' },
        { text: 'So that the owners see how much work it was', no: 'That is not the reason. It is about the next decision.' },
      ],
      hint: 'Who will look at the standby in a year and wonder?',
      why: 'A decision without its reason looks like a mistake. With the reason, others can check whether it is still true.',
      like: 'A note on the fuse box: “Do not switch off, freezer!”',
      source: src.pillars,
    },
  ],
  facts: [
    { id: 'f-saa-friday', topic: 'saa', title: 'Two hours out of 168', text: 'If you size a system for its best two hours, it is too large for the other 166. That is the reason why the cloud can be cheaper than your own servers, and why it is dearer if you never switch anything off.', like: 'A marquee for the wedding, and not a banquet hall for the garden.', source: src.costPick },
  ],
}
