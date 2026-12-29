import { src } from '../sources'
import type { Unit } from '../types'

export const copies: Unit = {
  lesson: {
    id: 'saa-copies', topic: 'saa', title: 'Copies you can trust', minutes: 7, checked: '2026-12-29',
    sources: [src.s3Versions, src.s3Lock, src.s3Replicate, src.s3NotReplicated, src.backupWhat, src.backupLock, src.rdsBackups],
    check: ['saa-co-table', 'saa-co-lock', 'saa-co-region', 'saa-co-many'],
    cards: [
      { kind: 'cover', title: 'A mirror is not a photo', text: 'A copy that follows every change also follows every mistake. If somebody deletes all orders by accident, they are gone in the mirror a moment later. You also need something that remembers yesterday.', like: 'A mirror shows you the stain on your shirt. A photo shows how it looked before.' },
      {
        kind: 'compare', title: 'Two kinds of copies',
        sides: [
          { name: 'Copy that follows', text: 'Helps when hardware fails. It is up to date, with every error.', example: 'Standby, read replica, replication.' },
          { name: 'Copy that remembers', text: 'Helps when people make mistakes or an attacker deletes. It is older, but clean.', example: 'Backups, versions.' },
        ],
        text: 'You need both. Whenever a question says “deleted by accident”, the mirror does not help.',
      },
      { kind: 'text', title: 'Back to 14:32', text: ['RDS makes a backup each day and also keeps the log of all changes. So you can go back to any second within the kept days, up to 35. It always creates a new database, and the old one stays as it is.', 'These automatic backups can go when you delete the database. A copy that you make by hand stays until you delete it.'], like: 'A video recording of the day. You wind back to just before the vase fell.' },
      { kind: 'text', title: 'S3 remembers, if you ask it', text: ['With versioning, S3 keeps the old version whenever you overwrite a file. If you delete it, S3 only puts a delete marker on top that says “gone”. Take the marker away, and the file is back.', 'Every old version costs as much as a new one. So use a rule that clears up old versions after some time.'], like: 'A pile of paper on a desk. Whoever writes something new puts it on top, and nothing is thrown away.' },
      {
        kind: 'compare', title: 'When nobody may delete it',
        sides: [
          { name: 'Governance mode', text: 'Nobody deletes before the time is up, except people with a special right.', example: 'Protection against mistakes in your own team.' },
          { name: 'Compliance mode', text: 'Nobody at all, not even the root user. The time cannot be made shorter.', example: '“By law, seven years.”' },
          { name: 'Legal hold', text: 'Locked without an end date, until someone lifts it.', example: 'A running court case.' },
        ],
        text: 'All three belong to Object Lock in S3. The word to listen for is “nobody, not even an administrator”.',
      },
      { kind: 'text', title: 'One plan for everything', text: ['You have databases, disks and file systems. AWS Backup makes one plan for all of them: how often, how long, and for everything with a certain tag. It can put copies into another Region and into another account.', 'The other account is the part that counts against attackers. Someone who has taken over your account can delete everything in it, but not what lies elsewhere.'], like: 'You do not keep the spare key to the safe in the safe.' },
      { kind: 'explain', title: 'In your own words', ask: 'Your data lie in three zones, and there is a copy in a second Region. A colleague says you no longer need backups. What do you say?', answer: 'All these copies follow the original. If an error or an attacker changes or deletes data, the change soon arrives in all of them. A backup shows how it was before. It should lie where the same person cannot delete it.' },
      { kind: 'recap', title: 'What to keep', points: ['Copies that follow help against failures. Copies that remember help against mistakes.', 'RDS can go back to any second within the kept days.', 'S3: versioning against mistakes, Object Lock against deletion.', 'AWS Backup: one plan for many services, also into another account.'] },
    ],
  },
  questions: [
    {
      id: 'saa-co-table', topic: 'saa', after: 'saa-copies', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'At 14:33 somebody deletes the orders table in an RDS database with Multi-AZ. What helps?',
      options: [
        { text: 'Restore the database to 14:32 from the automatic backups', ok: true },
        { text: 'Switch to the standby, which still has the table in the other zone', no: 'It received the deletion as well, and at once.' },
        { text: 'Read the data from a read replica', no: 'The deletion arrived there too, a moment later.' },
        { text: 'Start the database again', no: 'It starts without the table.' },
      ],
      hint: 'Which of the copies still knows 14:32?',
      why: 'Only the backup remembers. You restore into a new database and then fetch the table from it.',
      like: 'You cannot get the vase back from the mirror, but from the recording you know what it looked like.',
      spoils: ['pitr'], source: src.rdsBackups,
    },
    {
      id: 'saa-co-lock', topic: 'saa', after: 'saa-copies', kind: 'scenario', level: 3, know: 'new',
      prompt: 'A bank must keep records in S3 for seven years. Nobody may delete them earlier, not even the root user. What do you set up?',
      options: [
        { text: 'Object Lock in compliance mode', ok: true },
        { text: 'Object Lock in governance mode', no: 'People with a special right could still delete them.' },
        { text: 'Versioning alone', no: 'A person with the right may delete old versions for good.' },
        { text: 'A bucket policy that forbids deleting for everybody', no: 'Whoever may change the policy can lift the ban.' },
      ],
      hint: '“Not even the root user” leaves only one.',
      why: 'In compliance mode nobody can delete early or shorten the time.',
      like: 'A time lock on a safe. It does not open, even for the director.',
      spoils: ['objectlock', 'compliancemode', 'governancemode'], source: src.s3Lock,
    },
    {
      id: 'saa-co-region', topic: 'saa', after: 'saa-copies', kind: 'scenario', level: 3, know: 'new',
      prompt: 'New files in an S3 bucket should be copied by themselves to a bucket in another Region. What do you need?',
      options: [
        { text: 'Versioning on both buckets, and a replication rule', ok: true },
        { text: 'Only a replication rule', no: 'Replication does not work without versioning.' },
        { text: 'Object Lock on both buckets', no: 'It protects against deletion and copies nothing.' },
        { text: 'Nothing, because S3 copies all files into all Regions by itself', no: 'It spreads data over zones, but never leaves the Region by itself.' },
      ],
      hint: 'There is a condition for replication.',
      why: 'The rule copies whatever is written from now on. Files that are already there need an extra job.',
      like: 'Forwarding at the post office. It counts from the day you apply, and not for last year’s letters.',
      spoils: ['crr'], source: src.s3Replicate,
    },
    {
      id: 'saa-co-many', topic: 'saa', after: 'saa-copies', kind: 'scenario', level: 3, know: 'new',
      prompt: 'A company has RDS databases, EBS disks and DynamoDB tables in ten accounts. All should be backed up by the same rules, with copies in a separate account. What is the LEAST work?',
      options: [
        { text: 'AWS Backup with one plan for all accounts', ok: true },
        { text: 'A script in each account that runs every night', no: 'You would have to write it, run it and check it ten times.' },
        { text: 'Switch on backups in each service by hand', no: 'Then you have many rules, and no common view.' },
        { text: 'S3 versioning', no: 'It protects files in S3, but no databases.' },
      ],
      hint: 'Many services, many accounts, one rule.',
      why: 'AWS Backup works for many services, chooses by tags and copies into other accounts.',
      like: 'One caretaker with a plan for all houses, and not ten with ten notes.',
      spoils: ['awsbackup'], source: src.backupWhat,
    },
    {
      id: 'saa-co-marker', topic: 'saa', after: 'saa-copies', kind: 'scenario', level: 4, know: 'new',
      prompt: 'In a bucket with versioning someone has deleted a file in the normal way. What is true now?',
      options: [
        { text: 'A marker lies on top, and the older versions are still there', ok: true },
        { text: 'The file is gone for good', no: 'Only someone who deletes a certain version does that.' },
        { text: 'The file is in a recycle bin for 30 days, and then it is gone for good', no: 'S3 has no such thing. The versions stay until you delete them.' },
        { text: 'The file is locked', no: 'That would be Object Lock.' },
      ],
      hint: 'What does S3 do so that it can keep its promise to keep everything?',
      why: 'Remove the marker, and the file is visible again.',
      like: 'A note saying “sold” on a picture that still hangs there.',
      spoils: ['deletemarker', 'versioning'], source: src.s3Versions,
    },
    {
      id: 'saa-co-attack', topic: 'saa', after: 'saa-copies', kind: 'multi', level: 4, know: 'deeper',
      prompt: 'You fear that an attacker takes over your account and deletes the data and the backups. What helps? Choose two.',
      options: [
        { text: 'Copies of the backups in another account', ok: true },
        { text: 'A lock on the backups that nobody can lift', ok: true },
        { text: 'More zones for the database', no: 'The attacker deletes the database, however many zones it has.' },
        { text: 'Backups every hour instead of every day', no: 'They would delete those too, just more of them.' },
      ],
      hint: 'What does the attacker not reach, and what can they not do?',
      why: 'One takes away the reach, the other the possibility. AWS Backup can do both, the second one with Vault Lock.',
      like: 'The jewels are at the bank, and the safe there has a time lock.',
      spoils: ['vaultlock'], source: src.backupLock,
    },
    {
      id: 'saa-co-mirror', topic: 'saa', after: 'saa-copies', kind: 'single', level: 2, know: 'deeper',
      prompt: 'Which copy also protects you against a wrong UPDATE without WHERE?',
      options: [
        { text: 'Yesterday’s backup', ok: true },
        { text: 'The standby in the second zone', no: 'It carries out the same UPDATE.' },
        { text: 'The read replica', no: 'It does so too, a little later.' },
        { text: 'The six copies of Aurora', no: 'All six show how it is now.' },
      ],
      hint: 'Which one does not follow?',
      why: 'All the others exist to be as equal as possible. That is good when a disk fails, and bad when a person errs.',
      like: 'You ask your diary, and not your mirror image.',
      source: src.rdsBackups,
    },
  ],
  facts: [
    { id: 'f-saa-marker', topic: 'saa', title: 'Deleting that adds something', text: 'In a bucket with versioning, S3 does not take anything away when you delete a file. It puts something on top: a small marker. So after “delete” there is one more entry than before.', like: 'A thick cloth over an old mirror. You see nothing, and the mirror is still there.', source: src.s3Versions },
  ],
}
