import { src } from '../sources'
import type { Unit } from '../types'

export const same: Unit = {
  lesson: {
    id: 'saa-same', topic: 'saa', title: 'Built the same way every time', minutes: 7, checked: '2026-12-29',
    sources: [src.cfnWelcome, src.cfnDrift, src.cfnChange, src.cfnSets, src.immutable, src.ssmSession, src.ssmPatch],
    check: ['saa-sa-region', 'saa-sa-shell', 'saa-sa-preview', 'saa-sa-why'],
    cards: [
      { kind: 'cover', title: 'The server nobody dares to touch', text: 'It has been running for three years. Somebody once changed something by hand, and nobody knows what. If it dies, nobody can build it again. This is the opposite of resilient.', like: 'Grandma’s soup. Wonderful, but the recipe was only in her head.' },
      { kind: 'text', title: 'Write it down instead of clicking', text: ['In a template you describe what you want: this network, these servers, this database. CloudFormation builds it, and the result is called a CloudFormation stack. The same template gives you the same again, in the test account or in a second Region.', 'Now your second Region is no longer a week of work. And you see in Git who changed what.'], like: 'A recipe with amounts. Anyone can cook it, and it tastes the same.' },
      {
        kind: 'compare', title: 'Three questions about a template',
        sides: [
          { name: 'What will happen?', text: 'A change set shows it before anything is changed, also what would be replaced.', example: '“Will my database be built anew?”' },
          { name: 'Did someone change it by hand?', text: 'Drift detection compares the template with reality. By itself it only reports. A special change set can then bring things back to the template.', example: '“Why is this port open?”' },
          { name: 'How do I get it everywhere?', text: 'StackSets roll one template out to many accounts and Regions.', example: '“The same basic rules in 40 accounts.”' },
        ],
        text: 'The first question is the most important one. A small change to a database can mean “throw away and build again”.',
      },
      { kind: 'text', title: 'Replace, do not repair', text: ['If you update a running server, it can get stuck halfway. And after a year every server is a little different. The answer is immutable infrastructure: build a new image with everything in it (AWS calls it an AMI), start new servers from it and throw away the old ones.', 'This only works because the servers hold nothing of their own. And it is why a group can build a new one at any time, at three in the morning too.'], like: 'You do not darn paper cups. You take a new one.' },
      {
        kind: 'compare', title: 'Two careful ways to switch',
        sides: [
          { name: 'Blue/green', text: 'A full second set stands ready. All visitors change over at once, and back again just as fast.', example: '“Back within a minute.”' },
          { name: 'Canary', text: 'A few visitors go first. If all is well, more follow.', example: '“Only 5% may notice an error.”' },
        ],
        text: 'Blue/green limits how long an error lasts. Canary limits how many people it hits.',
      },
      { kind: 'text', title: 'And if I do have to log in?', text: ['Then not with an open port and a key that lies on five laptops. Session Manager opens a session through AWS itself: no open port, no key, the rights come from IAM, and it can write down what was done.', 'It belongs to Systems Manager. Patch Manager is part of it too. It brings many servers up to date by a schedule.'], like: 'You do not need a key under the doormat if the porter lets you in and writes it down.' },
      { kind: 'explain', title: 'In your own words', ask: 'Why does it make a system more resilient when nobody changes servers by hand any more?', answer: 'What was done by hand is known to nobody after a failure. If everything is in a template and an image, any server and even a whole Region can be built again, always in the same way. And if a change goes wrong, the old version is still written down.' },
      { kind: 'recap', title: 'What to keep', points: ['CloudFormation: template in, stack out, as often as you like.', 'Look at the change set first. Drift is reported, and not repaired by itself.', 'Replace servers, do not repair them.', 'Session Manager instead of open ports and keys.'] },
    ],
  },
  questions: [
    {
      id: 'saa-sa-region', topic: 'saa', after: 'saa-same', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'A team built its system by hand in Frankfurt. Now it needs exactly the same in Dublin, and later in Tokyo. What is the best way?',
      options: [
        { text: 'Describe it in a CloudFormation template and use it in each Region', ok: true },
        { text: 'Take screenshots of all settings and click it together again there', no: 'Something gets forgotten, and in Tokyo it starts all over.' },
        { text: 'Copy the servers only', no: 'Networks, rules and rights would be missing.' },
        { text: 'Ask AWS Backup to copy the whole Region', no: 'It copies data, and not your whole system.' },
      ],
      hint: 'Three times the same. What should you write down once?',
      why: 'From one template you get as many equal stacks as you like.',
      like: 'A stencil. The tenth star looks like the first.',
      spoils: ['cfn', 'cfnstack'], source: src.cfnWelcome,
    },
    {
      id: 'saa-sa-shell', topic: 'saa', after: 'saa-same', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Administrators must log in to private EC2 servers. No port may be open to the outside, there should be no SSH keys, and all sessions have to be recorded. What fits?',
      options: [
        { text: 'Session Manager', ok: true },
        { text: 'A bastion host in the public subnet', no: 'It is one more server with an open port, and it needs keys.' },
        { text: 'Open port 22 only for the office', no: 'It is open, and the keys are still there.' },
        { text: 'Put the servers into the public subnet', no: 'Then they are even easier to reach for strangers.' },
      ],
      hint: 'Three conditions, and one service that was made for them.',
      why: 'The connection runs through AWS, the rights come from IAM, and sessions can be logged.',
      like: 'The porter knows everyone, lets them in and writes down the time.',
      spoils: ['sessionmanager'], source: src.ssmSession,
    },
    {
      id: 'saa-sa-preview', topic: 'saa', after: 'saa-same', kind: 'scenario', level: 3, know: 'new',
      prompt: 'You change one line in a template. You fear that CloudFormation will throw away the database and build it again. How do you find out first?',
      options: [
        { text: 'Create a change set and read it', ok: true },
        { text: 'Look for drift', no: 'That shows what has been changed by hand so far, and not what will happen.' },
        { text: 'Try it and watch', no: 'Then you know it when the database is gone.' },
        { text: 'Roll it out to all accounts with StackSets', no: 'Then it happens forty times.' },
      ],
      hint: 'You want to see the plan before it is carried out.',
      why: 'The change set lists what is added, changed or replaced. Nothing happens until you say so.',
      like: 'The preview before printing.',
      spoils: ['changeset', 'drift', 'stacksets'], source: src.cfnChange,
    },
    {
      id: 'saa-sa-why', topic: 'saa', after: 'saa-same', kind: 'single', level: 3, know: 'deeper',
      prompt: 'Why do many teams throw servers away instead of updating them?',
      options: [
        { text: 'All servers stay the same, and the old version is still there to go back to', ok: true },
        { text: 'New servers are always faster than those that have been running for long', no: 'They are the same kind of computer.' },
        { text: 'It costs nothing', no: 'For a short time old and new ones run side by side.' },
        { text: 'AWS does not allow updates on running servers', no: 'It does. It is only more risky.' },
      ],
      hint: 'What does a server look like after 50 small repairs?',
      why: 'Updates by hand leave small differences that nobody knows. New ones from the same image have none.',
      like: 'A printed book gets a new edition. Nobody corrects each copy with a pen.',
      spoils: ['immutable'], source: src.immutable,
    },
    {
      id: 'saa-sa-release', topic: 'saa', after: 'saa-same', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A new version must go to all visitors at the same moment. If there are problems, everybody must be back on the old one within a minute. What do you choose?',
      options: [
        { text: 'Blue/green: a complete second set, and then switch over', ok: true },
        { text: 'Canary: first 5%, then more', no: 'Then not all of them have it at the same moment.' },
        { text: 'Update the servers one after the other, starting with the quietest', no: 'For a while old and new are mixed, and going back takes as long as going forward.' },
        { text: 'Stop everything, update, start again', no: 'Visitors see nothing in the meantime, and going back takes long.' },
      ],
      hint: '“All at the same moment” and “back quickly”.',
      why: 'Both sets are ready. You change only where the visitors go.',
      like: 'A theatre with a revolving stage. The next scene is already standing.',
      spoils: ['bluegreen', 'canary'], source: src.immutable,
    },
    {
      id: 'saa-sa-drift', topic: 'saa', after: 'saa-same', kind: 'scenario', level: 4, know: 'new',
      prompt: 'CloudFormation reports drift: a security group has a port that is not in the template. What do you know now?',
      options: [
        { text: 'Someone has changed something outside the template', ok: true },
        { text: 'CloudFormation has closed the port again already', no: 'It reports, but repairs nothing by itself.' },
        { text: 'The template has an error', no: 'It is the same as before. Reality has moved.' },
        { text: 'AWS has changed the rule', no: 'Your security groups belong to you.' },
      ],
      hint: 'Two things are compared. Which of them changed?',
      why: 'Now you decide: take the port away, or put it into the template. CloudTrail tells you who it was.',
      like: 'The map shows no door, but there is one in the wall.',
      spoils: ['drift'], source: src.cfnDrift,
    },
    {
      id: 'saa-sa-patch', topic: 'saa', after: 'saa-same', kind: 'scenario', level: 2, know: 'new',
      prompt: '200 servers, some at AWS and some in your own cellar, should get security updates each Sunday night. What is the LEAST work?',
      options: [
        { text: 'Patch Manager from Systems Manager', ok: true },
        { text: 'A colleague who goes from server to server', no: '200 times each week, and one gets forgotten.' },
        { text: 'GuardDuty', no: 'It reports suspicious behaviour, but updates nothing.' },
        { text: 'A new security group', no: 'It controls who gets in, and not what is installed.' },
      ],
      hint: 'It should run by a schedule, in both places.',
      why: 'It installs updates by your rules on many servers, also outside AWS.',
      like: 'The chimney sweep who comes to all houses in the street on a fixed day.',
      spoils: ['patchmanager'], source: src.ssmPatch,
    },
  ],
  facts: [
    { id: 'f-saa-pets', topic: 'saa', title: 'Pets and cattle', text: 'A well-known saying about servers: some people treat them like pets, with names and care when they are ill. Others treat them like a herd, with numbers. Resilient systems need the herd.', like: 'A beloved mug, and the glasses in a restaurant.', source: src.immutable },
  ],
}
