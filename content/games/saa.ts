import { src } from '../sources'
import type { Play } from '../types'

export const saaGames: Play[] = [
  {
    id: 'sort-saa', topic: 'saa', title: 'The Guard Room', about: 'Which guard is on duty here?', lesson: 'saa-watch', source: src.sra,
    intro: 'Drag each card into its box, or tap the box. The card waits for you.',
    like: 'A big building with many guards. Each has one job, and a call to the wrong one costs time.',
    goals: [
      { id: 'walls', text: 'Sort the walls: security group or network ACL?' },
      { id: 'watch', text: 'Sort the watchers: who answers which question?' },
      { id: 'copies', text: 'Sort the copies: does it follow, or does it remember?' },
      { id: 'disks', text: 'Sort the data: disk, folder or bucket?' },
      { id: 'cold', text: 'Sort the files: how often, and how fast?' },
      { id: 'names', text: 'Sort the wishes: who is on duty?' },
    ],
    game: {
      kind: 'sort',
      rounds: [
        {
          id: 'walls', name: 'Two walls',
          bins: [
            { name: 'Security group', is: 'Stands around a server.' },
            { name: 'Network ACL', is: 'Stands around a subnet.' },
          ],
          cards: [
            { text: 'Block *one single address*', bin: 1 },
            { text: 'Let in *everything that belongs to the app servers*', bin: 0 },
            { text: 'Its rules are *read from the lowest number*', bin: 1 },
            { text: 'It *remembers the question*, so the answer may pass', bin: 0 },
            { text: 'The answer needs *a rule of its own*', bin: 1 },
            { text: 'It *knows only Allow*', bin: 0 },
            { text: 'It counts for *every server in the subnet*', bin: 1 },
            { text: 'Open one port for *this one database*', bin: 0 },
          ],
        },
        {
          id: 'watch', name: 'The watchers',
          bins: [
            { name: 'CloudTrail', is: 'Who did what, and when?' },
            { name: 'GuardDuty', is: 'Is someone attacking us?' },
            { name: 'Inspector', is: 'Do we have known weak spots?' },
            { name: 'Macie', is: 'Where do personal data lie?' },
          ],
          cards: [
            { text: '*Who switched off* the server last night?', bin: 0 },
            { text: 'A server *talks to a known criminal address*', bin: 1 },
            { text: 'An image contains a *library with a known hole*', bin: 2 },
            { text: 'There may be *card numbers in old S3 files*', bin: 3 },
            { text: '*From which user* did this change come?', bin: 0 },
            { text: 'Someone uses a key *from a strange country, at an odd hour*', bin: 1 },
            { text: 'The system on a server has *missed security updates*', bin: 2 },
            { text: 'Find *names and addresses* in 400 buckets', bin: 3 },
          ],
        },
        {
          id: 'copies', name: 'Mirror or memory',
          bins: [
            { name: 'It follows', is: 'Always up to date. Helps when something fails.' },
            { name: 'It remembers', is: 'How it was before. Helps when someone makes a mistake.' },
          ],
          cards: [
            { text: 'The *standby* of a Multi-AZ database', bin: 0 },
            { text: 'Going *back to 14:32* with RDS', bin: 1 },
            { text: 'A *read replica* for the reports', bin: 0 },
            { text: 'Old *versions of a file* in S3', bin: 1 },
            { text: 'The *six copies* that Aurora writes', bin: 0 },
            { text: 'The *monthly copy* that AWS Backup keeps for a year', bin: 1 },
            { text: 'An Aurora *Global Database* in Asia', bin: 0 },
          ],
        },
        {
          id: 'disks', name: 'Disk, folder, bucket',
          bins: [
            { name: 'EBS', is: 'A disk for one server.' },
            { name: 'EFS or FSx', is: 'A folder for many servers.' },
            { name: 'S3', is: 'Whole items, by name, over the web.' },
          ],
          cards: [
            { text: 'A database that *changes a few bytes* all the time', bin: 0 },
            { text: '*Five Linux servers* write into the same folder', bin: 1 },
            { text: 'Millions of *pictures for a website*', bin: 2 },
            { text: 'The *system disk* of a server', bin: 0 },
            { text: 'A *Windows file share*, with rights from Active Directory', bin: 1 },
            { text: 'Raw data that *Athena* will ask questions about', bin: 2 },
            { text: 'Hundreds of machines *calculate on the same files*', bin: 1 },
            { text: 'One server needs *120,000 IOPS*', bin: 0 },
            { text: 'Videos that *CloudFront* fetches and copies', bin: 2 },
          ],
        },
        {
          id: 'cold', name: 'Shelf or cellar',
          bins: [
            { name: 'S3 Standard', is: 'Opened often.' },
            { name: 'Glacier Instant Retrieval', is: 'Hardly ever, but then at once.' },
            { name: 'Glacier Deep Archive', is: 'Hardly ever, and a day of waiting is fine.' },
            { name: 'Intelligent-Tiering', is: 'Nobody knows how often.' },
          ],
          cards: [
            { text: 'Tax papers that *the law wants for ten years*', bin: 2 },
            { text: 'The *logo* on the start page', bin: 0 },
            { text: 'X-ray pictures: *four times a year, and then at once*', bin: 1 },
            { text: 'Videos from users: *some popular, some never watched*', bin: 3 },
            { text: 'Old recordings, *back within two days is enough*', bin: 2 },
            { text: 'Pictures of *this week’s concerts*', bin: 0 },
            { text: 'Files of a new app, *nobody knows the pattern yet*', bin: 3 },
            { text: 'Insurance photos: *seldom, but the customer is on the phone*', bin: 1 },
          ],
        },
        {
          id: 'names', name: 'Who is on duty?',
          bins: [
            { name: 'Transcribe', is: 'Sound becomes text.' },
            { name: 'Textract', is: 'Paper becomes data.' },
            { name: 'Rekognition', is: 'Sees what is in a picture.' },
            { name: 'Comprehend', is: 'Understands what a text means.' },
          ],
          cards: [
            { text: '*Subtitles* for a video', bin: 0 },
            { text: 'Read the *table on a scanned invoice*', bin: 1 },
            { text: 'Is there *a dog in this photo*?', bin: 2 },
            { text: 'Is this *review friendly or angry*?', bin: 3 },
            { text: 'Write down *what was said in a call*', bin: 0 },
            { text: 'Take *name and date from a form*', bin: 1 },
            { text: 'Find *forbidden scenes* in uploaded videos', bin: 2 },
            { text: 'Which *places and people* does this article mention?', bin: 3 },
          ],
        },
      ],
    },
    learned: ['Deny and numbers belong to the network ACL. Memory belongs to the security group.', 'Look for the question behind the name: who, attack, weak spot or personal data.', 'A copy that follows helps when something fails. A copy that remembers helps when someone makes a mistake.', 'One server: a disk. Many servers: a folder. By name over the web: a bucket.', 'Cheap to keep means dear or slow to fetch.'],
    check: ['saa-wa-facts', 'saa-wt-data', 'saa-co-mirror', 'saa-dk-why', 'saa-co2-quarter'],
  },
  {
    id: 'fix-saa', topic: 'saa', title: 'The Safe Ticket Shop', about: 'Holes, failures, a rush and a bill', lesson: 'saa-home', source: src.secDesign,
    intro: 'Tap the parts that solve the problem. Sometimes it takes two.',
    like: 'A house check with a locksmith. Some holes need a lock, and others a lock and a light.',
    goals: [{ id: 'shop', text: 'Close all four holes in the shop' }, { id: 'survive', text: 'Get the shop through the next bad night' }, { id: 'rush', text: 'Let 50,000 visitors in at ten' }, { id: 'half', text: 'Cut the bill without breaking a must' }],
    game: {
      kind: 'fix',
      rounds: [
        {
          id: 'shop', name: 'The ticket shop',
          parts: [
            { id: 'waf', name: 'AWS WAF', is: 'Reads web requests at the load balancer and blocks bad ones.' },
            { id: 'sg', name: 'Security group rule', is: 'Lets in only what comes from the load balancer.' },
            { id: 'role', name: 'IAM role', is: 'Gives a server credentials that expire.' },
            { id: 'secret', name: 'Secrets Manager', is: 'Keeps a password and changes it by itself.' },
            { id: 'endpoint', name: 'Gateway endpoint', is: 'A private way from the VPC to S3.' },
            { id: 'bucket', name: 'Bucket policy with a Deny', is: 'Refuses everything that does not come through the endpoint.' },
            { id: 'trail', name: 'CloudTrail', is: 'Writes down who did what.' },
          ],
          problems: [
            {
              text: 'Attacks hide in the search field. Some attackers also know the servers’ addresses and go around the front door.', needs: ['waf', 'sg'],
              still: { waf: 'Everyone has to use the front door now. But nobody reads what they bring with them.', sg: 'Requests at the front door are read now. But the side door is still open.' },
              done: 'All visitors come through one door, and there every request is read.',
            },
            {
              text: 'The servers have an access key in a file, for S3. The database password has not changed for three years.', needs: ['role', 'secret'],
              still: { role: 'The password changes now. But the access key in the file still works for ever.', secret: 'The access key is gone. But two former colleagues still know the database password.' },
              done: 'Nothing on the server works for ever any more. What leaks is soon worthless.',
            },
            {
              text: 'On Saturday someone deleted a network. All three developers say that it was not them.', needs: ['trail'],
              still: { trail: 'Nobody can say who it was, because nobody wrote it down.' },
              done: 'The record shows the user, the time and the address. This time it was an old script.',
            },
            {
              text: 'Private servers fetch the PDF tickets from S3 over the internet. A leaked key could read the same files from anywhere.', needs: ['endpoint', 'bucket'],
              still: { endpoint: 'The bucket now accepts only one door, and that door does not exist yet. Nobody can read the tickets.', bucket: 'Your servers have a private way now. But the bucket still answers calls from everywhere.' },
              done: 'The servers use the private way, and the bucket refuses every other one.',
            },
          ],
        },
        {
          id: 'survive', name: 'The next bad night',
          parts: [
            { id: 'multi', name: 'Multi-AZ', is: 'A standby of the database in another zone.' },
            { id: 'group', name: 'Auto Scaling group', is: 'Replaces dead servers, over two zones.' },
            { id: 'basket', name: 'Shared basket store', is: 'Keeps the baskets outside the servers.' },
            { id: 'backup', name: 'Automatic backups', is: 'Go back to any second of the last weeks.' },
            { id: 'account', name: 'Second account', is: 'A place that the usual login cannot reach.' },
            { id: 'lock', name: 'Vault Lock', is: 'Nobody can delete the copies early.' },
            { id: 'template', name: 'CloudFormation template', is: 'Builds everything again in the same way.' },
          ],
          problems: [
            {
              text: 'The power fails in the zone with the database. The servers in the other zone are fine, and still nothing works.', needs: ['multi'],
              still: { multi: 'All servers wait for a database that is not there.' },
              done: 'The standby takes over in a minute or two. The servers connect again, and the sale goes on.',
            },
            {
              text: 'Every night a server dies. Someone has to get up and build a new one, and some visitors lose their basket.', needs: ['group', 'basket'],
              still: { group: 'The baskets survive now. But the dead server stays dead until someone gets up.', basket: 'A new server comes by itself now. But the baskets still die with the old one.' },
              done: 'A new server comes by itself, and nobody notices that the old one is gone.',
            },
            {
              text: 'At 14:33 someone deletes the price list. The standby has deleted it as well.', needs: ['backup'],
              still: { backup: 'All copies that follow have followed. Nobody remembers the old prices.' },
              done: 'You go back to 14:32 in a new database and fetch the price list from it.',
            },
            {
              text: 'A tester shows it: with one stolen administrator login they could delete the shop and all its backups. A copy elsewhere could also be deleted by its own owner.', needs: ['account', 'lock'],
              still: { account: 'The copies cannot be deleted early now. But they still lie in the account that the thief controls, and could be cut off with it.', lock: 'The thief no longer reaches the copies. But a mistake in the second account can still delete them.' },
              done: 'One login no longer reaches everything, and nobody can delete the copies early.',
            },
          ],
        },
        {
          id: 'rush', name: 'Ten o’clock',
          parts: [
            { id: 'cdn', name: 'CloudFront', is: 'Copies of the page and its pictures near the visitors.' },
            { id: 'cache', name: 'ElastiCache', is: 'Keeps an answer in memory for a second.' },
            { id: 'plan', name: 'Scheduled scaling', is: 'More servers at a time that you set.' },
            { id: 'track', name: 'Target tracking', is: 'Adds servers when the load is higher than wanted.' },
            { id: 'cond', name: 'Write with a condition', is: 'Only writes if the seat is still free.' },
            { id: 'line', name: 'SQS queue', is: 'Keeps orders until someone has time for them.' },
            { id: 'big', name: 'Larger database', is: 'More power, all year long.' },
          ],
          problems: [
            {
              text: 'Visitors in Brazil wait four seconds for the poster of the band. It is the same picture for everybody.', needs: ['cdn'],
              still: { cdn: 'Each picture still travels across the ocean, for every single visitor.' },
              done: 'The first visitor fetches the picture, and all others get it from around the corner.',
            },
            {
              text: 'Every look at the seat map makes the database count 20,000 seats, and 50,000 people keep looking.', needs: ['cache'],
              still: { cache: 'The database still counts the same seats again for each visitor.' },
              done: 'The map is worked out once a second, and everybody sees the same copy.',
            },
            {
              text: 'The sale starts at ten sharp, and servers need five minutes to start. And nobody knows whether 50,000 or 80,000 will come.', needs: ['plan', 'track'],
              still: { plan: 'The group grows with the load now. But at ten it is still small, and the first five minutes are lost.', track: 'At ten enough servers are ready for 50,000. But if more come, nobody adds any.' },
              done: 'The servers are ready before ten, and if more people come, more servers follow.',
            },
            {
              text: 'Two people get the same seat. And the payment company takes only 50 payments a second, so orders get lost.', needs: ['cond', 'line'],
              still: { cond: 'No order gets lost now. But two of them are still for the same seat.', line: 'Each seat is sold once now. But the orders that the payment company cannot take are gone.' },
              done: 'Each seat has one owner, and each order waits safely for its turn.',
            },
          ],
        },
        {
          id: 'half', name: 'The red pencil',
          parts: [
            { id: 'sleep', name: 'Off at night', is: 'Stops a system by schedule when nobody needs it.' },
            { id: 'endpoint', name: 'Gateway endpoint', is: 'A free way from the VPC to S3.' },
            { id: 'age', name: 'Lifecycle rule', is: 'Moves files to a cheaper place by their age.' },
            { id: 'size', name: 'Smaller servers', is: 'As large as they need to be.' },
            { id: 'plan', name: 'Savings Plan', is: 'A promise for a year, and a discount for it.' },
            { id: 'spot', name: 'Spot', is: 'Very cheap, but can be taken back at any time.' },
            { id: 'one', name: 'Only one zone', is: 'Saves the standby.' },
          ],
          problems: [
            {
              text: 'The test system runs day and night. Its three users work from nine to five.', needs: ['sleep'],
              still: { sleep: 'It is still running at three in the morning, all alone.' },
              done: 'It is off for about 70% of the week, and nobody has noticed.',
            },
            {
              text: 'Two servers always run. They use 8% of their CPU, and are paid for by the second.', needs: ['size', 'plan'],
              still: { size: 'You have promised a year for servers that are far too large. Now the waste is fixed for a year.', plan: 'They have the right size now. But for something that always runs you still pay the full price.' },
              done: 'First shrunk, then promised. That is the right order.',
            },
            {
              text: 'Ten years of tickets lie in S3 Standard. And each night they travel through the NAT gateway to be checked.', needs: ['age', 'endpoint'],
              still: { age: 'The way is free now. But files that nobody opens still lie in the most expensive place.', endpoint: 'The old tickets lie in a cheap place now. But the new ones still pay the toll each night.' },
              done: 'The old ones sleep cheaply, and the rest travel for free.',
            },
            {
              text: 'Every night a job makes 50,000 small preview pictures. It may stop and go on at any time.', needs: ['spot'],
              still: { spot: 'It works, but at the full price, although nobody is waiting for it.' },
              done: 'It takes the empty seats. If one is taken away, it goes on elsewhere.',
            },
          ],
        },
      ],
    },
    learned: ['A guard helps only if every road leads past the guard.', 'Some protections work only as a pair: a door, and the rule that there is no other one.', 'A standby follows every mistake. Only a backup remembers how it was.', 'Do not make the bottleneck wider. Send less through it.', 'A saving that breaks a must is not a saving.'],
    check: ['saa-hm-stolen', 'saa-hm-over', 'saa-sv-delete', 'saa-ru-why', 'saa-hf-cut'],
  },
]
