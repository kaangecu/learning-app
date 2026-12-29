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
      ],
    },
    learned: ['Deny and numbers belong to the network ACL. Memory belongs to the security group.', 'Look for the question behind the name: who, attack, weak spot or personal data.', 'A copy that follows helps when something fails. A copy that remembers helps when someone makes a mistake.'],
    check: ['saa-wa-facts', 'saa-wt-data', 'saa-co-mirror'],
  },
  {
    id: 'fix-saa', topic: 'saa', title: 'The Safe Ticket Shop', about: 'Holes to close, failures to survive', lesson: 'saa-home', source: src.secDesign,
    intro: 'Tap the parts that solve the problem. Sometimes it takes two.',
    like: 'A house check with a locksmith. Some holes need a lock, and others a lock and a light.',
    goals: [{ id: 'shop', text: 'Close all four holes in the shop' }, { id: 'survive', text: 'Get the shop through the next bad night' }],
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
      ],
    },
    learned: ['A guard helps only if every road leads past the guard.', 'Some protections work only as a pair: a door, and the rule that there is no other one.', 'A standby follows every mistake. Only a backup remembers how it was.'],
    check: ['saa-hm-stolen', 'saa-hm-over', 'saa-sv-delete'],
  },
]
