import { src } from '../sources'
import type { Unit } from '../types'

export const closer: Unit = {
  lesson: {
    id: 'saa-closer', topic: 'saa', title: 'Closer to the visitor', minutes: 6, checked: '2026-12-29',
    sources: [src.cfIntro, src.gaWhat, src.gaFaq, src.s3Accel],
    check: ['saa-cl-game', 'saa-cl-pictures', 'saa-cl-static', 'saa-cl-why'],
    cards: [
      { kind: 'cover', title: 'Light is too slow', text: 'From Frankfurt to Sydney and back, even light in a glass fibre takes about a sixth of a second. For one page a browser asks several times. No faster server helps against that. You have to be nearer.', like: 'You can bake as quickly as you like. If the customer lives 16,000 km away, the bread arrives cold.' },
      { kind: 'text', title: 'Two ways to be nearer', text: ['You can put a copy near the visitor. Then the question does not have to travel at all. That works for everything that is the same for many people.', 'Or you shorten the bad part of the way. The visitor enters the network of AWS nearby, and from there it goes along its own lines, and not across the crowded public internet. That works for everything, even if it cannot be copied.'], like: 'A branch around the corner, or a motorway entrance around the corner.' },
      {
        kind: 'compare', title: 'Two services, two ideas',
        sides: [
          { name: 'CloudFront', text: 'Copies answers to hundreds of places. For HTTP and HTTPS. Even pages that cannot be copied get faster, since the way is better.', example: 'Websites, pictures, videos, downloads.' },
          { name: 'Global Accelerator', text: 'Copies nothing. It gives you two fixed addresses for the whole world and sends traffic to the nearest healthy Region.', example: 'Games, calls over the internet, TCP and UDP.' },
        ],
        text: 'Ask: is it a web page or something else? And does anyone need fixed addresses?',
      },
      { kind: 'text', title: 'How the copy gets there', text: ['The first visitor in Sydney waits: the place there has nothing yet and fetches the file from your origin, for example from S3. The second one gets it at once. By default a copy lives for 24 hours.', 'If you change a picture, others may still see the old one. The clean trick: give the new file a new name. Then nobody can mix them up.'], like: 'The village library orders a book for the first reader. For the second one it is on the shelf.' },
      { kind: 'text', title: 'What else you gain', text: ['Whatever CloudFront answers does not reach your servers. So it also protects them on the day of the sale. And data from S3 or from your load balancer to CloudFront cost nothing.', 'The door can also be guarded there: WAF and Shield work at these outer places, far from your servers.'], like: 'A receptionist who answers most questions, so that you can work.' },
      { kind: 'explain', title: 'In your own words', ask: 'A game sends tiny packets with UDP, and each one is different. Why does CloudFront not help here, but Global Accelerator does?', answer: 'CloudFront is for web requests, and its main strength is keeping copies. In a game each packet is new, so there is nothing to copy, and it does not travel by HTTP. Global Accelerator does not need copies. It takes the packets in nearby and carries them over the better network to the nearest Region.' },
      { kind: 'recap', title: 'What to keep', points: ['Distance costs time, and no faster server helps.', 'Web content: CloudFront. TCP, UDP or fixed addresses: Global Accelerator.', 'A copy lives for 24 hours unless you say otherwise.', 'New content, new file name.'] },
    ],
  },
  questions: [
    {
      id: 'saa-cl-game', topic: 'saa', after: 'saa-closer', kind: 'scenario', level: 2, know: 'new',
      prompt: 'An online game uses UDP and runs in three Regions. Players should reach the nearest one quickly. If a Region fails, they should be moved within a minute. What fits?',
      options: [
        { text: 'AWS Global Accelerator', ok: true },
        { text: 'Amazon CloudFront', no: 'It works for web requests, and not for a game with UDP.' },
        { text: 'Transfer Acceleration for each Region', no: 'It speeds up uploads to S3.' },
        { text: 'Route 53 with a TTL of one day', no: 'It would choose the nearest, but for a day many would still go to the failed one.' },
      ],
      hint: 'UDP, nearest Region, quick change.',
      why: 'It takes the packets in nearby, sends them to the nearest healthy Region, and its addresses stay the same. So no old DNS answer gets in the way.',
      like: 'One phone number for the whole world, and the nearest office picks up.',
      spoils: ['globalacc'], source: src.gaFaq,
    },
    {
      id: 'saa-cl-pictures', topic: 'saa', after: 'saa-closer', kind: 'scenario', level: 1, know: 'deeper',
      prompt: 'A website in Frankfurt shows many large pictures from S3. Visitors in Brazil wait for a long time. What is the simplest help?',
      options: [
        { text: 'CloudFront in front of the bucket', ok: true },
        { text: 'A larger server in Frankfurt', no: 'The way to Brazil stays just as long.' },
        { text: 'Global Accelerator in front of the website', no: 'It improves the way, but each picture still travels the whole distance each time.' },
        { text: 'A copy of the whole website in São Paulo', no: 'It would help, but only Brazil, and it is much more work.' },
      ],
      hint: 'The pictures are the same for everybody.',
      why: 'The first visitor in Brazil fetches the picture, and the rest get it from nearby.',
      like: 'A newspaper that is printed locally, and not flown in.',
      spoils: ['globalacc'], source: src.cfIntro,
    },
    {
      id: 'saa-cl-static', topic: 'saa', after: 'saa-closer', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Large customers only allow fixed IP addresses in their firewalls. Your HTTPS app runs behind Application Load Balancers in two Regions. What do you put in front?',
      options: [
        { text: 'Global Accelerator', ok: true },
        { text: 'A CNAME that points to both load balancers', no: 'Behind the name, the addresses still change.' },
        { text: 'A NAT gateway in each Region', no: 'It gives servers a fixed address for calls to the outside, and not for visitors.' },
        { text: 'A second Application Load Balancer in each Region', no: 'It has changing addresses too.' },
      ],
      hint: 'Two Regions, and yet addresses that never change.',
      why: 'You get two fixed addresses for the whole app, whatever stands behind them.',
      like: 'A post box number. You may move house as often as you like.',
      spoils: ['globalacc'], source: src.gaWhat,
    },
    {
      id: 'saa-cl-why', topic: 'saa', after: 'saa-closer', kind: 'single', level: 2, know: 'new',
      prompt: 'Why does a faster server in Frankfurt hardly help a visitor in Sydney?',
      options: [
        { text: 'Most of the time is lost on the way, and not in the server', ok: true },
        { text: 'Servers are slower at night, when it is day in Sydney', no: 'They do not sleep.' },
        { text: 'Sydney is not allowed to reach Frankfurt directly', no: 'It is, it just takes time.' },
        { text: 'A faster server only answers visitors from its own Region faster', no: 'It works equally fast for all. The way is what differs.' },
      ],
      hint: 'Where does the second go?',
      why: 'If the server needs 20 milliseconds and the way 300, a server twice as fast saves you 10.',
      like: 'The train journey takes five hours. Walking faster to the station saves two minutes.',
      source: src.cfIntro,
    },
    {
      id: 'saa-cl-old', topic: 'saa', after: 'saa-closer', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'You have replaced logo.png. Half of the visitors still see the old one. What is the cleanest way, now and in future?',
      options: [
        { text: 'Give the new file a new name, such as logo-2.png', ok: true },
        { text: 'Wait, since after a day it is all right again', no: 'That is true, but you will have the same trouble next time.' },
        { text: 'Switch CloudFront off for a while', no: 'Then everything is slow, and your servers get the whole load.' },
        { text: 'Ask the visitors to empty their browsers', no: 'Nobody does that.' },
      ],
      hint: 'How does a cache tell two things apart?',
      why: 'By name. A new name is not in any cache, so everybody fetches the new file.',
      like: 'A new edition gets a new number, and nobody mixes them up.',
      source: src.cfIntro,
    },
    {
      id: 'saa-cl-dynamic', topic: 'saa', after: 'saa-closer', kind: 'scenario', level: 4, know: 'new',
      prompt: 'A page shows each visitor their own data, so it cannot be cached. Visitors are spread over the world. Is CloudFront of any use?',
      options: [
        { text: 'Yes, the way from the nearby place runs over the better network', ok: true },
        { text: 'No, it only helps with files that never change', no: 'Its main strength is copies, but it speeds up the way as well.' },
        { text: 'Yes, because it then calculates the page itself', no: 'It passes the question on to your server.' },
        { text: 'No, since it would show your data to others', no: 'Only if you told it to keep these answers.' },
      ],
      hint: 'Think of the second way to be nearer.',
      why: 'The connection is made with a place nearby, and from there it goes over the network of AWS to your server.',
      like: 'No branch, but a motorway entrance around the corner.',
      source: src.cfIntro,
    },
    {
      id: 'saa-cl-both', topic: 'saa', after: 'saa-closer', kind: 'multi', level: 2, know: 'new',
      prompt: 'Which statements are right? Choose two.',
      options: [
        { text: 'CloudFront keeps copies, and Global Accelerator does not', ok: true },
        { text: 'Global Accelerator gives you two fixed addresses', ok: true },
        { text: 'Global Accelerator works only for websites', no: 'It works for TCP and UDP in general.' },
        { text: 'CloudFront needs a server of yours in each country', no: 'AWS runs these places.' },
      ],
      hint: 'One is a shelf, the other a road.',
      why: 'If it can be copied, take the shelf. If not, or if fixed addresses are needed, take the road.',
      like: 'A corner shop and a tunnel.',
      spoils: ['globalacc'], source: src.gaFaq,
    },
  ],
  facts: [
    { id: 'f-saa-light', topic: 'saa', title: 'A sixth of a second', text: 'Light in glass fibre covers about 200,000 km per second. To Sydney and back it is about 33,000 km. So physics alone takes some 160 milliseconds, and cables are never straight.', like: 'Even the fastest courier cannot be faster than the road.', source: src.cfIntro },
  ],
}
