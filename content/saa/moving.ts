import { src } from '../sources'
import type { Unit } from '../types'

export const moving: Unit = {
  lesson: {
    id: 'saa-moving', topic: 'saa', title: 'Moving in', minutes: 7, checked: '2026-12-29',
    sources: [src.dataSyncWhat, src.sgwWhat, src.transferWhat, src.snowEnd, src.dmsWhat, src.mgnWhat],
    check: ['saa-mo-sum', 'saa-mo-gateway', 'saa-mo-dms', 'saa-mo-sftp'],
    cards: [
      { kind: 'cover', title: 'The house is full', text: 'A company has 80 TB of files, 60 servers and a database that must not stand still. All of it should go to AWS. Where do you begin? With a calculation.', like: 'You order the removal van after you have counted the boxes.' },
      { kind: 'text', title: 'First calculate', text: ['100 TB over a line with 1 gigabit per second: that is 800,000 gigabits, so 800,000 seconds, or more than nine days. And that only if the line does nothing else.', 'With 100 megabits it would be three months. So the first question is always: how much, how wide is the line, and how much time is there?'], like: 'How often do you have to drive with a small car until the flat is empty?' },
      {
        kind: 'compare', title: 'Move, or live in both?',
        sides: [
          { name: 'DataSync', text: 'Copies files quickly over the network, checks them, and can repeat it by a schedule. For NFS, SMB and other clouds.', example: '“80 TB have to go into S3 or EFS.”' },
          { name: 'Storage Gateway', text: 'Your programs at home go on writing into a normal folder, disk or tape. Behind it lies S3.', example: '“The office keeps working as before, but the space is in the cloud.”' },
          { name: 'Transfer Family', text: 'Partners go on sending files by SFTP or FTPS. They land in S3 or EFS.', example: '“Our customers cannot change anything.”' },
        ],
        text: 'DataSync is the removal van. Storage Gateway is a door between two houses. Transfer Family is a letter box.',
      },
      { kind: 'text', title: 'The box that came by post', text: ['For very large amounts AWS used to send a rugged box, the Snowball. You filled it and sent it back. The exam guide still lists the Snow Family.', 'But AWS stopped selling it on 7 November 2025. New customers now take DataSync, or carry their own disks to a Data Transfer Terminal. For the exam, know the idea: too much data for the line and too little time means moving it physically.'], like: 'A lorry full of disks on the motorway is still a very wide line.' },
      {
        kind: 'compare', title: 'Databases and servers',
        sides: [
          { name: 'Database Migration Service (DMS)', text: 'Copies a database while it goes on working, and keeps sending the changes until you switch over.', example: '“Hardly any downtime.”' },
          { name: 'Schema Conversion', text: 'Translates tables and code, if the new database speaks another language.', example: 'From Oracle to PostgreSQL.' },
          { name: 'Application Migration Service (MGN)', text: 'Copies whole servers just as they are, and starts them as EC2. Since June 2026 it is called AWS Transform MGN, but the exam guide keeps the old name.', example: '“60 servers, no changes.”' },
        ],
        text: 'Same kind of database: DMS is enough. Another kind: first translate, then DMS.',
      },
      { kind: 'text', title: 'Moving is not rebuilding', text: ['You can take a server just as it is. That is quick, but the old problems come along. Or you rebuild it for the cloud. That takes longer, and it gets cheaper and better afterwards.', 'Often both make sense, one after the other: first move out before the contract ends, then tidy up.'], like: 'First everything into the new flat, and then you see which cupboard no longer fits.' },
      { kind: 'explain', title: 'In your own words', ask: 'How can a database move to another place without the shop closing for a day?', answer: 'First everything is copied while the shop goes on selling. Meanwhile, new orders arrive in the old one. So each change is sent along until both are the same. Then you stop for a moment, let the last changes through, and point the shop to the new database. The break is minutes and not a day.' },
      { kind: 'recap', title: 'What to keep', points: ['Calculate first: amount, line, time.', 'Copy files: DataSync. Keep working as before: Storage Gateway. SFTP for partners: Transfer Family.', 'Databases: DMS, and before it Schema Conversion if the kind changes.', 'Whole servers as they are: MGN.'] },
    ],
  },
  questions: [
    {
      id: 'saa-mo-sum', topic: 'saa', after: 'saa-moving', kind: 'single', level: 3, know: 'new',
      prompt: '50 TB have to go over a line with 1 gigabit per second, which is otherwise empty. How long does it take, roughly?',
      options: [
        { text: 'Between four and five days', ok: true },
        { text: 'About an hour', no: 'Then the line would have to be more than a hundred times as wide.' },
        { text: 'About 14 hours', no: 'You have mixed up bits and bytes. A byte has eight bits.' },
        { text: 'Three months', no: 'That would be right for a line ten times narrower and even more data.' },
      ],
      hint: 'Turn terabytes into gigabits first.',
      why: '50 TB are 400,000 gigabits. That is 400,000 seconds, and a day has 86,400.',
      like: 'Whoever measures in litres and pours in glasses has to convert.',
      source: src.dataSyncWhat,
    },
    {
      id: 'saa-mo-gateway', topic: 'saa', after: 'saa-moving', kind: 'scenario', level: 2, know: 'new',
      prompt: 'An office saves its files on a shared drive that is nearly full. The programs must not be changed, and frequently used files should open quickly. The space should come from S3. What fits?',
      options: [
        { text: 'Storage Gateway as a File Gateway', ok: true },
        { text: 'DataSync every night', no: 'It copies, but the drive in the office stays full.' },
        { text: 'Transfer Family', no: 'It is for partners who send files by SFTP.' },
        { text: 'S3 directly from each program', no: 'Then the programs would have to be changed.' },
      ],
      hint: 'It should go on looking like a shared drive.',
      why: 'The gateway shows a normal folder, puts everything into S3 and keeps the frequently used files nearby.',
      like: 'A cupboard with a back door to a huge cellar.',
      spoils: ['storagegateway', 'datasync', 'transferfamily'], source: src.sgwWhat,
    },
    {
      id: 'saa-mo-dms', topic: 'saa', after: 'saa-moving', kind: 'scenario', level: 3, know: 'new',
      prompt: 'An Oracle database in the company’s own data centre should become Aurora PostgreSQL. The shop may stand still for a few minutes only. What do you use?',
      options: [
        { text: 'Schema Conversion, and then DMS with ongoing changes', ok: true },
        { text: 'DataSync for the files of the database', no: 'The files of Oracle are of no use to PostgreSQL.' },
        { text: 'MGN for the database server', no: 'Then you have Oracle on EC2, and not PostgreSQL.' },
        { text: 'A backup on Friday evening, restored in Aurora by Monday morning', no: 'That is a whole weekend, and in the wrong format.' },
      ],
      hint: 'Two problems: another language, and hardly any break.',
      why: 'First the tables and the code are translated. Then DMS copies the data and sends each change along until you switch over.',
      like: 'An interpreter, and then movers who keep fetching what has just been delivered.',
      spoils: ['dms', 'mgn'], source: src.dmsWhat,
    },
    {
      id: 'saa-mo-sftp', topic: 'saa', after: 'saa-moving', kind: 'scenario', level: 2, know: 'new',
      prompt: '200 partners send files by SFTP every night. The old server should go, and the files should land in S3. The partners must not notice. What fits?',
      options: [
        { text: 'Transfer Family', ok: true },
        { text: 'A new EC2 server with SFTP', no: 'It works, but you have to look after it again.' },
        { text: 'Storage Gateway', no: 'It connects your own office to S3, and not 200 partners.' },
        { text: 'Give the partners access to the bucket', no: 'Then all 200 would have to change their programs.' },
      ],
      hint: 'Who speaks SFTP and has no server for you to look after?',
      why: 'The partners keep the same name and the same way. Behind it lies S3.',
      like: 'The letter box stays on the wall, although behind it there is a new building.',
      spoils: ['transferfamily', 'storagegateway'], source: src.transferWhat,
    },
    {
      id: 'saa-mo-servers', topic: 'saa', after: 'saa-moving', kind: 'scenario', level: 2, know: 'new',
      prompt: '60 servers, some with Linux and some with other systems, have to move to EC2 in two months. Nobody has time to change anything. What helps most?',
      options: [
        { text: 'Application Migration Service (MGN)', ok: true },
        { text: 'DMS', no: 'It moves databases, and not whole servers.' },
        { text: 'Rebuild everything with Lambda and DynamoDB', no: 'That may be the goal later, but not in two months.' },
        { text: 'Elastic Beanstalk', no: 'It starts new apps from code. It does not copy servers.' },
      ],
      hint: 'Just as they are.',
      why: 'It copies the disks all the time while the servers go on running. On the day of the move, only a short break is left.',
      like: 'The whole room is lifted into the new house, with the pictures on the walls.',
      spoils: ['mgn', 'dms'], source: src.mgnWhat,
    },
    {
      id: 'saa-mo-repeat', topic: 'saa', after: 'saa-moving', kind: 'scenario', level: 2, know: 'new',
      prompt: 'Until the move is finished, a file server with 30 TB should be copied to EFS every night, but only what has changed. It should also check that nothing was damaged. What fits?',
      options: [
        { text: 'DataSync with a schedule', ok: true },
        { text: 'A script with a copy command', no: 'It works, until it breaks off one night and nobody notices.' },
        { text: 'Storage Gateway', no: 'It shows S3 as a folder. It does not copy to EFS.' },
        { text: 'Transfer Acceleration', no: 'It speeds up uploads to S3 over long distances.' },
      ],
      hint: 'Copy, check, repeat.',
      why: 'It recognises what is new, checks the copy and can run by a schedule.',
      like: 'A removal firm that ticks off each box, and comes again tomorrow for the rest.',
      spoils: ['datasync', 'storagegateway', 'accel'], source: src.dataSyncWhat,
    },
    {
      id: 'saa-mo-why', topic: 'saa', after: 'saa-moving', kind: 'single', level: 4, know: 'deeper',
      prompt: 'Why do many companies first move their servers unchanged, although rebuilding would be cheaper in the end?',
      options: [
        { text: 'Moving is quick, and they can rebuild afterwards without time pressure', ok: true },
        { text: 'Servers that nobody has changed are always cheaper to run at AWS', no: 'Often they are even dearer, until someone tidies up.' },
        { text: 'AWS only takes servers that have not been changed', no: 'It takes both.' },
        { text: 'Rebuilt apps cannot use a database at AWS', no: 'They can use it even better.' },
      ],
      hint: 'What happens if the contract for the old building ends in March?',
      why: 'Two hard things at once are harder than one after the other. But the second step must not be forgotten, or the old costs just come along.',
      like: 'You do not renovate while the movers are carrying the piano.',
      source: src.mgnWhat,
    },
  ],
  facts: [
    { id: 'f-saa-lorry', topic: 'saa', title: '210 terabytes in a box', text: 'The last and largest Snowball held about 210 terabytes. Over a line with 1 gigabit per second, that amount takes almost three weeks. A courier with the box was faster.', like: 'A lorry full of books beats a fax machine.', source: src.snowEnd },
  ],
}
