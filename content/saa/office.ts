import { src } from '../sources'
import type { Unit } from '../types'

export const office: Unit = {
  lesson: {
    id: 'saa-office', topic: 'saa', title: 'From the office to AWS', minutes: 7, checked: '2026-12-29',
    sources: [src.connectOptions, src.dxCrypt, src.dxFaq, src.peerBasics, src.tgwWhat],
    check: ['saa-of-quick', 'saa-of-steady', 'saa-of-many', 'saa-of-crypt'],
    cards: [
      { kind: 'cover', title: 'A bridge to the old house', text: 'Hardly any company starts empty. There is an office, a cellar full of servers, and now a VPC. The two should work as if they were one house. The question is what the bridge between them looks like.', like: 'You move into a new flat, but the piano is still in the old one.' },
      {
        kind: 'compare', title: 'Public road or own track?',
        sides: [
          { name: 'Site-to-Site VPN', text: 'An encrypted tunnel through the public internet. Ready in minutes and cheap. But its speed goes up and down with the internet.', example: '“Quickly”, “cheap”, “for a start”.' },
          { name: 'Direct Connect', text: 'A cable of your own, past the internet. Steady and fast, and cheaper for very large amounts of data. But it often takes weeks until it is there.', example: '“Steady”, “very much data, every day”.' },
        ],
        text: 'Two words decide: “quickly” or “steadily”.',
      },
      { kind: 'text', title: 'Your own is not the same as secret', text: ['Direct Connect is private, but it is not encrypted by itself. Private means: nobody else uses the cable. Encrypted means: somebody who listens understands nothing.', 'If the law demands encryption, you run a VPN through the cable. Then you have both.'], like: 'A private corridor with glass walls. Nobody else walks there, but you can see in.' },
      { kind: 'text', title: 'And if the cable breaks?', text: ['A single cable is a single point of failure. A second one, best at another place, is the strongest spare. It is also expensive.', 'The cheap answer is a VPN as the spare. If the cable fails, traffic goes over the internet, more slowly, but it goes.'], like: 'If the motorway is closed, you take the country road.' },
      {
        kind: 'compare', title: 'Many VPCs, many offices',
        sides: [
          { name: 'VPC peering', text: 'A direct line between two VPCs. No detour, no hub. But it does not pass on: if A knows B and B knows C, A still does not know C.', example: 'Two or three VPCs.' },
          { name: 'Transit Gateway', text: 'A hub in the middle. Everyone needs only one line to it, offices too.', example: 'Ten VPCs and three offices.' },
        ],
        text: 'Count the lines. With 10 VPCs, all connected to each other, peering needs 45. A hub needs 10.',
      },
      { kind: 'text', title: 'No two houses with the same number', text: ['Connected networks must not use the same addresses. If your office and your VPC both use 10.0.0.0/16, nobody knows which 10.0.0.5 is meant.', 'So plan the ranges before the first VPC is built. Changing them afterwards means moving house.'], like: 'Two streets with the same name in one town. The post gives up.' },
      { kind: 'explain', title: 'In your own words', ask: 'A company wants to be connected to AWS next Monday, and later move a lot of data every day. What do you suggest?', answer: 'Both, one after the other. On Monday the VPN is ready, since it only needs the internet that is there already. At the same time we order Direct Connect. When the cable is there, it takes over the large, steady traffic. The VPN stays as a spare in case the cable fails.' },
      { kind: 'recap', title: 'What to keep', points: ['Quick and cheap: VPN. Steady and a lot: Direct Connect.', 'Private is not encrypted. If you need both: VPN through the cable.', 'Few VPCs: peering. Many, and offices: Transit Gateway.', 'Peering does not pass on, and addresses must not overlap.'] },
    ],
  },
  questions: [
    {
      id: 'saa-of-quick', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 2, know: 'new',
      prompt: 'An office must reach a VPC the day after tomorrow, encrypted and for little money. It is not much data. What fits?',
      options: [
        { text: 'Site-to-Site VPN', ok: true },
        { text: 'Direct Connect', no: 'It often takes weeks, and it does not encrypt by itself.' },
        { text: 'VPC peering between the office and the VPC', no: 'It connects VPCs with each other, and the office is not one.' },
        { text: 'A public address for each server, open to the office', no: 'Then the servers stand on the internet.' },
      ],
      hint: '“The day after tomorrow” rules one out at once.',
      why: 'A VPN needs only the internet that is there already, and it is set up in minutes.',
      like: 'You take a taxi, and do not first build a track.',
      spoils: ['s2svpn'], source: src.dxFaq,
    },
    {
      id: 'saa-of-steady', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A hospital sends 20 TB of images to AWS every day. The transfer must always be equally fast, and the internet line is full already. What fits?',
      options: [
        { text: 'Direct Connect', ok: true },
        { text: 'A second Site-to-Site VPN', no: 'It uses the same crowded internet.' },
        { text: 'Transfer Acceleration', no: 'It improves the way after the internet line, but that line is full already.' },
        { text: 'A larger server in the VPC', no: 'It does not make the line wider.' },
      ],
      hint: '“Always equally fast” and “the line is full”.',
      why: 'A cable of your own does not share its room with anybody, and for such amounts the data are cheaper too.',
      like: 'Someone who moves furniture every day buys their own lorry.',
      spoils: ['s2svpn', 'accel'], source: src.connectOptions,
    },
    {
      id: 'saa-of-many', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 3, know: 'new',
      prompt: 'A company has 15 VPCs and four offices. All should reach each other, and new ones are added every month. What is the LEAST work?',
      options: [
        { text: 'A Transit Gateway in the middle', ok: true },
        { text: 'Peering between all VPCs', no: 'That would be 105 lines, and the offices would still be missing.' },
        { text: 'One very large VPC for everything', no: 'You would have to move everything, and lose the walls between the departments.' },
        { text: 'A VPN from each office to each VPC', no: 'That is 60 tunnels, and the VPCs still do not know each other.' },
      ],
      hint: 'Draw it: lines between all, or lines to one point.',
      why: 'Each network needs just one line to the hub. A new one costs one more.',
      like: 'An airport where everybody changes planes.',
      spoils: ['s2svpn'], source: src.tgwWhat,
    },
    {
      id: 'saa-of-crypt', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 4, know: 'new',
      prompt: 'A bank uses Direct Connect. An audit demands that all data on the way be encrypted. The speed should stay steady. What do you do?',
      options: [
        { text: 'Run a Site-to-Site VPN through the Direct Connect cable', ok: true },
        { text: 'Nothing, because Direct Connect is private', no: 'Private, but not encrypted by itself.' },
        { text: 'Go back to a VPN over the internet', no: 'It would be encrypted, but no longer steady.' },
        { text: 'Order a second Direct Connect', no: 'Two unencrypted cables are not safer against listeners.' },
      ],
      hint: 'What is the difference between private and encrypted?',
      why: 'The tunnel encrypts, and the cable keeps the speed steady.',
      like: 'An armoured car on your own road.',
      spoils: ['s2svpn'], source: src.dxCrypt,
    },
    {
      id: 'saa-of-chain', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 3, know: 'new',
      prompt: 'VPC A has peering with B, and B has peering with C. A server in A cannot reach C. Why?',
      options: [
        { text: 'Peering does not pass traffic on', ok: true },
        { text: 'C is too far away', no: 'Peering even works between Regions.' },
        { text: 'Peering works in one direction only', no: 'It works in both directions, but only between the two.' },
        { text: 'B needs a NAT gateway for A', no: 'That is for ways to the internet.' },
      ],
      hint: 'Is B a neighbour or a post office?',
      why: 'Each pair needs a line of its own. If there are too many, a Transit Gateway helps.',
      like: 'Your friend’s friend does not have your key.',
      spoils: ['peering'], source: src.peerBasics,
    },
    {
      id: 'saa-of-spare', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'A company depends on one Direct Connect cable. It wants a spare for as little money as possible. A slower connection is fine for a few hours. What do you suggest?',
      options: [
        { text: 'A Site-to-Site VPN over the internet as a spare', ok: true },
        { text: 'A second Direct Connect at another place', no: 'The strongest spare, but also the most expensive.' },
        { text: 'A second VPC in another zone', no: 'The office still has only one way there.' },
        { text: 'A Transit Gateway in front of the cable', no: 'A hub does not add a second road.' },
      ],
      hint: '“As little money as possible”, and “slower is fine”.',
      why: 'If the cable fails, traffic goes over the VPN by itself.',
      like: 'The country road, for the one day in the year when the motorway is closed.',
      spoils: ['s2svpn'], source: src.dxFaq,
    },
    {
      id: 'saa-of-range', topic: 'saa', after: 'saa-office', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'Two companies merge. Both have a VPC with the range 10.0.0.0/16, and want to connect them by peering. What happens?',
      options: [
        { text: 'It cannot be set up, because the addresses overlap', ok: true },
        { text: 'It works, since AWS renames the servers', no: 'AWS does not change your addresses.' },
        { text: 'It works, but more slowly', no: 'It does not work at all.' },
        { text: 'It works as long as no two servers happen to have the same address', no: 'AWS compares the ranges, and not the single servers.' },
      ],
      hint: 'Where should a packet for 10.0.0.5 go?',
      why: 'Each address may exist only once in a connected network. So ranges are planned before anything is built.',
      like: 'Two families named Smith at the same house number.',
      source: src.peerBasics,
    },
  ],
  facts: [
    { id: 'f-saa-lines', topic: 'saa', title: '45 lines or 10', text: 'If ten networks are to know each other directly, you need 45 lines. With twenty it is 190. With a hub in the middle it is 10 and then 20. That is why airlines have hubs.', like: 'Ten friends shake hands: 45 handshakes.', source: src.tgwWhat },
  ],
}
