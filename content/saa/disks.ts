import { src } from '../sources'
import type { Unit } from '../types'

export const disks: Unit = {
  lesson: {
    id: 'saa-disks', topic: 'saa', title: 'Files, blocks or objects', minutes: 7, checked: '2026-12-29',
    sources: [src.storagePick, src.ebsTypes, src.storeLife, src.efsWhat, src.s3Fast, src.s3Parts, src.s3Accel],
    check: ['saa-dk-share', 'saa-dk-iops', 'saa-dk-win', 'saa-dk-upload'],
    cards: [
      { kind: 'cover', title: 'Three ways to keep a thing', text: 'A disk, a shared folder and a cloakroom all keep things. But you would not run a database in a cloakroom. First ask how your program wants to reach its data, and only then which service it is.', like: 'Your desk drawer, the office cupboard and the furniture depot.' },
      {
        kind: 'compare', title: 'How do you get to the data?',
        sides: [
          { name: 'Blocks', text: 'A raw disk that belongs to one server. A program may change a few bytes in the middle, and very fast.', example: 'EBS. For databases and for the system of a server.' },
          { name: 'Files', text: 'A folder that many servers open at the same time.', example: 'EFS and FSx. For apps that expect a shared folder.' },
          { name: 'Objects', text: 'Whole items by name, over the web. You replace an item, you do not change its middle.', example: 'S3. For pictures, videos, backups, data to analyse.' },
        ],
        text: 'Two questions decide most cases: does one server need it or many? And does the program expect a disk, a folder or a web address? (With S3 Files a bucket can now be shown as a folder too, but the usual way to S3 is by name.)',
      },
      { kind: 'text', title: 'What does fast mean for a disk?', text: ['There are two kinds of fast. A database makes thousands of tiny reads each second. That is counted in IOPS. A video or a log is one long read. That is counted in megabytes per second, the throughput.', 'A disk that is good at one may be bad at the other. So ask what your program does: many small steps, or a few long ones?'], like: 'A moped with letters and a lorry with furniture. Which one is faster depends on what has to be moved.' },
      {
        kind: 'compare', title: 'Which EBS disk?',
        sides: [
          { name: 'gp3', text: 'The normal choice. You set size and speed separately.', example: 'System disks and most databases, up to 80,000 IOPS.' },
          { name: 'io2', text: 'For more than that, or when every read must take equally short.', example: 'A large, important database.' },
          { name: 'st1 and sc1', text: 'Turning disks. Cheap, for long reads. You cannot start a server from them.', example: 'Logs. sc1 for what hardly anyone reads.' },
        ],
        text: '“Many small random reads” points to gp3 or io2. “Large files, one after the other, cheap” points to st1.',
      },
      {
        kind: 'compare', title: 'Which shared folder?',
        sides: [
          { name: 'EFS', text: 'For Linux. It grows and shrinks by itself, over several zones.', example: 'Several web servers share uploaded pictures.' },
          { name: 'FSx for Windows File Server', text: 'For Microsoft Windows, with its own kind of shared folder (SMB) and Active Directory.', example: 'A moved office app.' },
          { name: 'FSx for Lustre', text: 'Extremely fast, and it can show an S3 bucket as files.', example: 'Hundreds of machines that calculate or train.' },
        ],
        text: 'Look at the system in the question: Linux, Microsoft Windows or a computing cluster.',
      },
      { kind: 'text', title: 'The fastest disk forgets', text: ['Some servers have a disk built right into the machine, the instance store. Nothing is faster. But if you stop the server, or if the machine fails, the data are gone. A restart is fine.', 'So it suits what you can make again at any time: copies, half-finished results, caches.'], like: 'A whiteboard. Quick to write on, and the cleaner wipes it at night.' },
      { kind: 'text', title: 'Large files over long ways', text: ['A file of 5 GB breaks off at 4.9 GB, and you start again. With a multipart upload, S3 takes the file in pieces, several at once, and only a lost piece is sent again. AWS advises this from 100 MB.', 'If your users sit far from the bucket, Transfer Acceleration helps. They upload to a nearby place of AWS, and the rest runs over its own network.'], like: 'Moving house with 20 boxes, and not with one giant one.' },
      { kind: 'explain', title: 'In your own words', ask: 'Three web servers should show pictures that visitors upload. Why is an EBS disk on each server the wrong choice?', answer: 'An EBS disk belongs to one server. The picture would lie on one of the three, and visitors on the other two would not see it. It has to lie where all can reach it: in S3, which is the usual choice for pictures, or in a shared folder on EFS if the app needs real files.' },
      { kind: 'recap', title: 'What to keep', points: ['One server, a disk: EBS. Many servers, a folder: EFS or FSx. By name over the web: S3.', 'Many small reads: IOPS. Few long ones: throughput.', 'Linux: EFS. Microsoft Windows: FSx for Windows. Computing cluster: Lustre.', 'Instance store is the fastest, and gone after a stop.'] },
    ],
  },
  questions: [
    {
      id: 'saa-dk-share', topic: 'saa', after: 'saa-disks', kind: 'scenario', level: 2, know: 'new',
      prompt: 'An app on five Linux servers in three zones reads and writes files in one common folder. The code must not be changed. What fits?',
      options: [
        { text: 'Amazon EFS', ok: true },
        { text: 'An EBS disk with a copy on each server', no: 'Then there are five folders that soon differ.' },
        { text: 'Amazon S3, called by name over the web', no: 'The app expects a folder, so its code would have to change. Only S3 Files shows a bucket as a folder.' },
        { text: 'Instance store', no: 'It belongs to one server and forgets everything when it stops.' },
      ],
      hint: 'One common folder, and Linux.',
      why: 'EFS is a folder that many Linux servers in several zones open at the same time.',
      like: 'One cupboard in the corridor that all offices use.',
      spoils: ['efs'], source: src.efsWhat,
    },
    {
      id: 'saa-dk-iops', topic: 'saa', after: 'saa-disks', kind: 'scenario', level: 3, know: 'new',
      prompt: 'A database on EC2 makes 120,000 small random reads per second, and each must be equally quick. Which disk?',
      options: [
        { text: 'io2', ok: true },
        { text: 'gp3', no: 'A very good disk, but it ends at 80,000 IOPS.' },
        { text: 'st1', no: 'It is made for long reads. With small random ones it is very slow.' },
        { text: 'sc1', no: 'The cheapest and slowest one, for data that rests.' },
      ],
      hint: 'Compare the number with the limit of the normal choice.',
      why: 'io2 goes far beyond 80,000 IOPS and keeps the time for each read short and even.',
      like: 'For one parcel you take the bicycle courier, and for 120,000 a courier company.',
      spoils: ['ebsio', 'ebsgp', 'ebshdd'], source: src.ebsTypes,
    },
    {
      id: 'saa-dk-win', topic: 'saa', after: 'saa-disks', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A company moves an app that stores its files in a Windows file share, with rights from Active Directory. What fits?',
      options: [
        { text: 'FSx for Windows File Server', ok: true },
        { text: 'Amazon EFS on Windows servers', no: 'EFS is not supported on Windows servers.' },
        { text: 'FSx for Lustre with an S3 bucket behind it', no: 'It is for Linux clusters that calculate.' },
        { text: 'S3 with one folder for each department', no: 'S3 is not a file share, and the app would have to be changed.' },
      ],
      hint: 'Which system stands in the question twice?',
      why: 'It is a real Windows file server that AWS runs, so rights and paths go on working.',
      like: 'A plug that fits the old socket.',
      spoils: ['fsxwin', 'efs', 'fsxlustre'], source: src.storagePick,
    },
    {
      id: 'saa-dk-upload', topic: 'saa', after: 'saa-disks', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Photographers from all continents upload files of 2 GB to one bucket in Frankfurt. It is slow and often breaks off. What helps? The bucket stays where it is.',
      options: [
        { text: 'Multipart upload together with Transfer Acceleration', ok: true },
        { text: 'A larger EC2 server that takes the files and passes them on to S3', no: 'The long way stays the same, and now one server is in the way too.' },
        { text: 'A gateway endpoint for S3', no: 'It helps servers in your VPC, and not photographers.' },
        { text: 'Versioning on the bucket', no: 'It keeps old versions. It speeds up nothing.' },
      ],
      hint: 'Two problems: large files and long ways.',
      why: 'Pieces make the upload fast and robust. The nearby entrance shortens the way over the public internet.',
      like: 'You hand in ten small parcels at the post office around the corner.',
      spoils: ['multipart', 'accel'], source: src.s3Accel,
    },
    {
      id: 'saa-dk-temp', topic: 'saa', after: 'saa-disks', kind: 'scenario', level: 3, know: 'new',
      prompt: 'A program sorts huge amounts of data and writes half-finished results. If they get lost, it simply starts again. It needs the fastest disk there is. What do you take?',
      options: [
        { text: 'The instance store of the server', ok: true },
        { text: 'An io2 disk', no: 'Fast and very safe. But here you would pay for safety that nobody needs.' },
        { text: 'EFS in several zones', no: 'A shared folder over the network is slower.' },
        { text: 'S3 in the same Region', no: 'Each access goes over the web. That is slower by far.' },
      ],
      hint: '“If they get lost” is the permission you need.',
      why: 'It is built into the machine, so nothing is nearer. That it forgets does not matter here.',
      like: 'Rough notes on the whiteboard, and not the clean copy.',
      spoils: ['instancestore'], source: src.storeLife,
    },
    {
      id: 'saa-dk-log', topic: 'saa', after: 'saa-disks', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Each night a server reads 2 TB of log files from beginning to end. It should be cheap, and nobody waits for it. Which EBS disk?',
      options: [
        { text: 'st1', ok: true },
        { text: 'io2', no: 'You would pay a lot for many small reads that do not happen.' },
        { text: 'gp3 with the highest IOPS', no: 'More IOPS do not help with one long read.' },
        { text: 'sc1', no: 'Even cheaper, but meant for data that are hardly ever read. These are read every night.' },
      ],
      hint: 'One long read, each night.',
      why: 'Turning disks are good at reading one thing after the other, and they cost little.',
      like: 'A goods train. Slow to start, but full.',
      spoils: ['ebshdd', 'ebsgp', 'ebsio'], source: src.ebsTypes,
    },
    {
      id: 'saa-dk-why', topic: 'saa', after: 'saa-disks', kind: 'single', level: 2, know: 'deeper',
      prompt: 'Why is S3 not a good place for the files of a running database?',
      options: [
        { text: 'It always replaces whole items, and a database changes small parts all the time', ok: true },
        { text: 'It loses files now and then', no: 'It keeps them extremely safely, over several zones.' },
        { text: 'It can only store pictures and videos, and nothing a program could read', no: 'It takes any kind of file.' },
        { text: 'It is too small for that', no: 'It has no upper limit for the total size.' },
      ],
      hint: 'What does the database do a thousand times per second?',
      why: 'For a changed line you would have to write the whole item again. A disk changes just the few bytes.',
      like: 'To correct one word, you would have the whole book printed again.',
      source: src.storagePick,
    },
  ],
  facts: [
    { id: 'f-saa-disk', topic: 'saa', title: 'An arm that has to move', text: 'A disk that turns has to move its arm for each new place. That is why st1 manages only 500 steps a second, and gp3 up to 80,000. But if everything lies in a row, the arm can rest, and the turning disk is quick.', like: 'A record player. Playing is easy, but finding the third song takes time.', source: src.ebsTypes },
  ],
}
