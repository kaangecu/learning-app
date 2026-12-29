import { src } from '../sources'
import type { Unit } from '../types'

export const disaster: Unit = {
  lesson: {
    id: 'saa-disaster', topic: 'saa', title: 'Four plans for a disaster', minutes: 7, checked: '2026-12-29',
    sources: [src.drOptions, src.drGoals],
    check: ['saa-di-numbers', 'saa-di-pilot', 'saa-di-cheap', 'saa-di-order'],
    cards: [
      { kind: 'cover', title: 'What does an hour cost?', text: 'One day it is not a server that is gone, and not a zone, but everything you have in a Region. You cannot decide in that moment how you will go on. And the best plan is not the most expensive one.', like: 'Insurance. You do not insure your umbrella like your house.' },
      {
        kind: 'compare', title: 'Two questions for the business',
        sides: [
          { name: 'How long may it be down?', text: 'The recovery time objective, RTO. It looks forward from the failure.', example: '“The shop must be back within 4 hours.”' },
          { name: 'How much may be lost?', text: 'The recovery point objective, RPO. It looks back from the failure.', example: '“At most the orders of the last 15 minutes.”' },
        ],
        text: 'These are two different things. A backup each night means up to 24 hours of lost data, even if you restore it in ten minutes.',
      },
      { kind: 'text', title: 'The two answers choose the plan', text: ['There is no best plan, but only a cheapest one that still keeps both numbers. The shorter they are, the more has to be running already before anything happens.', 'So ask of each part: does it already exist over there? Is it switched on? Is it large enough? That is how the four plans differ.'], like: 'A spare tyre in the boot, a second car in the garage, or two cars that are both on the road.' },
      {
        kind: 'compare', title: 'Four plans, from cheap to expensive',
        sides: [
          { name: 'Backup and restore', text: 'Only copies lie over there. Everything else is built after the failure. Hours.', example: 'A report system that is needed once a week.' },
          { name: 'Pilot light', text: 'The database runs and gets all changes. The servers are switched off. Often tens of minutes.', example: 'An internal booking system.' },
          { name: 'Warm standby', text: 'Everything runs, only smaller. You just enlarge it. Minutes.', example: 'A shop with a lot of sales.' },
          { name: 'Active-active', text: 'Both places serve visitors all the time. Almost no break.', example: 'Payments that may never stop.' },
        ],
        text: 'Pilot light or warm standby? Ask whether it could serve one visitor right now. Only warm standby can.',
      },
      { kind: 'text', title: 'A plan nobody has tried', text: ['A backup that has never been restored is only a hope. Practise the switch, measure the time and compare it with your RTO.', 'And keep the switch simple. If you first have to build and change many things, you depend on many services working on the worst day of all.'], like: 'The fire drill at school. In a real fire everyone knows the way.' },
      { kind: 'explain', title: 'In your own words', ask: 'A manager says: “We want to lose nothing and never be down.” What do you answer?', answer: 'That is possible only approximately, and it costs about twice as much and makes writing data harder. So I ask back: what does an hour of downtime cost, and what do the orders of one minute cost? With these two numbers we take the cheapest plan that keeps them.' },
      { kind: 'recap', title: 'What to keep', points: ['RTO: how long down, forwards. RPO: how much lost, backwards.', 'Backup, pilot light, warm standby, active-active: ever faster, ever more expensive.', 'Pilot light cannot serve yet. Warm standby can.', 'Take the cheapest plan that keeps both numbers, and practise it.'] },
    ],
  },
  questions: [
    {
      id: 'saa-di-numbers', topic: 'saa', after: 'saa-disaster', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A backup is made every six hours. After a failure, everything is running again within one hour. Which values does this plan reach?',
      options: [
        { text: 'RPO six hours, RTO one hour', ok: true },
        { text: 'RPO one hour, RTO six hours', no: 'You have swapped them. The RPO looks back to the last backup.' },
        { text: 'Both one hour', no: 'If it fails just before the next backup, almost six hours are missing.' },
        { text: 'RPO zero, RTO one hour', no: 'For that every change would have to be copied at once.' },
      ],
      hint: 'One number looks back, the other forward.',
      why: 'In the worst case the last backup is six hours old. From the failure on it takes an hour.',
      like: 'Saved your essay at noon, power cut at six. The afternoon is gone, however fast the computer starts.',
      spoils: ['rto', 'rpo'], source: src.drGoals,
    },
    {
      id: 'saa-di-pilot', topic: 'saa', after: 'saa-disaster', kind: 'scenario', level: 3, know: 'new',
      prompt: 'In a second Region the database gets all changes all the time. The servers there are prepared, but switched off. What is this plan called?',
      options: [
        { text: 'Pilot light', ok: true },
        { text: 'Warm standby', no: 'There the servers run too, only fewer of them.' },
        { text: 'Backup and restore', no: 'There the database would not be running yet.' },
        { text: 'Active-active', no: 'There both places would serve visitors.' },
      ],
      hint: 'Could it serve one visitor right now?',
      why: 'The core, the data, is alive. The rest has to be switched on first.',
      like: 'The small flame in a gas boiler. It heats nothing, but it lights the big one at once.',
      spoils: ['pilotlight', 'warmstandby', 'activeactive'], source: src.drOptions,
    },
    {
      id: 'saa-di-cheap', topic: 'saa', after: 'saa-disaster', kind: 'scenario', level: 3, know: 'new',
      prompt: 'A report system is used once a week. If it fails, it may be down for a day, and the data of one day may be missing. What is the MOST cost-effective plan?',
      options: [
        { text: 'Backup and restore, with copies in a second Region', ok: true },
        { text: 'Pilot light', no: 'It keeps the numbers, but a database runs there all the time for nothing.' },
        { text: 'Warm standby', no: 'It would be ready in minutes, and nobody asked for that.' },
        { text: 'Active-active', no: 'The most expensive plan for a system that rests six days a week.' },
      ],
      hint: 'All four keep the numbers. What decides then?',
      why: 'If several plans keep the numbers, the cheapest wins. A daily copy is enough here.',
      like: 'You do not keep a second car for a trip once a week.',
      source: src.drOptions,
    },
    {
      id: 'saa-di-order', topic: 'saa', after: 'saa-disaster', kind: 'order', level: 2, know: 'new',
      prompt: 'Sort the four plans from the cheapest to the most expensive.',
      steps: ['Backup and restore', 'Pilot light', 'Warm standby', 'Active-active'],
      hint: 'What is already running before the failure?',
      why: 'The more that is already running, the faster you are back, and the more you pay each month.',
      like: 'From a sleeping bag in the cellar to a second flat with a made bed.',
      source: src.drOptions,
    },
    {
      id: 'saa-di-warm', topic: 'saa', after: 'saa-disaster', kind: 'scenario', level: 4, know: 'new',
      prompt: 'A shop may be down for five minutes at most. Building new servers takes 20 minutes. A full second copy is too expensive. What fits?',
      options: [
        { text: 'Warm standby: a small working copy that you enlarge', ok: true },
        { text: 'Pilot light', no: 'The servers have to start first, and that takes longer than five minutes.' },
        { text: 'Backup and restore', no: 'That takes hours.' },
        { text: 'Active-active', no: 'It would be fast enough, but it is the full copy that is too expensive.' },
      ],
      hint: 'Which plan can serve at once, but does not cost everything twice?',
      why: 'It serves visitors at once, first with few servers, and then it grows.',
      like: 'A small emergency kitchen that already has a pot on the stove.',
      spoils: ['warmstandby'], source: src.drOptions,
    },
    {
      id: 'saa-di-zone', topic: 'saa', after: 'saa-disaster', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'A company fears only the failure of a single data centre. Its app already runs in several zones with a Multi-AZ database. What does it need as well?',
      options: [
        { text: 'Good backups, because copies also copy mistakes', ok: true },
        { text: 'A warm standby of the whole app in a second Region', no: 'That helps against the loss of a Region, and that is not the worry here.' },
        { text: 'Nothing, because Multi-AZ replaces backups', no: 'If someone deletes a table, it is gone in the standby as well.' },
        { text: 'Active-active in three Regions', no: 'Far more than the worry asks for.' },
      ],
      hint: 'What do several zones not protect against?',
      why: 'The zones cover the failure of a building. Backups cover deletion and mistakes. Only for the loss of a Region do you need one of the bigger plans.',
      like: 'A second key does not help if you have thrown away the sofa.',
      source: src.drOptions,
    },
    {
      id: 'saa-di-test', topic: 'saa', after: 'saa-disaster', kind: 'single', level: 2, know: 'deeper',
      prompt: 'Why should you practise restoring, even though every backup reports “successful”?',
      options: [
        { text: 'Only then do you know whether it works and how long it takes', ok: true },
        { text: 'Because backups get faster by it', no: 'They stay the same.' },
        { text: 'Because AWS deletes copies that nobody has tested for a longer time', no: 'It does not.' },
        { text: 'Because the RPO gets shorter by it', no: 'It depends on how often you copy.' },
      ],
      hint: '“Written” is not the same as “can be read again”.',
      why: 'You find missing rights, missing keys and forgotten parts on a quiet day, and you learn your true RTO.',
      like: 'You check the lifejacket on land.',
      source: src.drGoals,
    },
  ],
  facts: [
    { id: 'f-saa-pilot', topic: 'saa', title: 'A small flame', text: 'The name pilot light comes from gas heating. A tiny flame burns all day, so that the big one can start at any moment. In the cloud the flame is your database.', like: 'A baker’s sourdough that is kept alive, even when nobody is baking.', source: src.drOptions },
  ],
}
