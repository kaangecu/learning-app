import { src } from '../sources'
import type { Unit } from '../types'

export const toll: Unit = {
  lesson: {
    id: 'saa-toll', topic: 'saa', title: 'The price of a packet', minutes: 7, checked: '2026-12-29',
    sources: [src.transferCosts, src.natPrice, src.vpcPrice, src.cfIntro, src.gwEndpoint],
    check: ['saa-to-nat', 'saa-to-out', 'saa-to-zone', 'saa-to-order'],
    cards: [
      { kind: 'cover', title: 'The toll that nobody sees', text: 'You find servers and databases in your drawing. The arrows between them look free. But on many bills the arrows are the largest surprise.', like: 'The flight was cheap. The suitcase was not.' },
      { kind: 'text', title: 'Three rules for the toll', text: ['In is free. Whatever comes from the internet into AWS costs nothing. Out costs money: every gigabyte that goes to the internet. The first 100 GB a month are free.', 'And the farther, the dearer. Within a zone it is free by private address. Between zones it costs a little, between Regions more, and to the internet most.'], like: 'A museum. Going in is free, but you pay for whatever you take from the shop.' },
      {
        kind: 'compare', title: 'Two ways to S3',
        sides: [
          { name: 'Through the NAT gateway', text: 'You pay for every hour and for every gigabyte. In the USA it is 0.045 dollars each, at the end of 2026.', example: '10 TB a month cost about 450 dollars, plus the hours.' },
          { name: 'Through a gateway endpoint', text: 'Costs nothing, neither per hour nor per gigabyte.', example: 'The same 10 TB: 0 dollars.' },
        ],
        text: 'You know the endpoint from the safe networks. Here it is the best trick for saving, too. It works for S3 and DynamoDB.',
      },
      { kind: 'text', title: 'Near, but not careless', text: ['If a server in zone A always talks to a database in zone B, each packet costs. The same is true if the servers in B use a NAT gateway in A.', 'You could put everything into one zone. That saves the toll, but one power cut takes everything with it. So: keep the zones, but let each zone have its own NAT gateway, and let what talks a lot stay close together.'], like: 'You shop in your own village, but you do not close the road to the next one.' },
      { kind: 'text', title: 'The cheaper exit', text: ['Traffic from S3 or a load balancer to CloudFront is free. CloudFront then sends it to the visitor, and what it has already copied, it does not fetch again.', 'So CloudFront makes a site not only faster, but often cheaper too.'], like: 'One lorry brings the goods to the shop, and not each customer drives to the factory.' },
      {
        kind: 'compare', title: 'Small tolls that add up',
        sides: [
          { name: 'Public IPv4 addresses', text: 'Each one costs 0.005 dollars an hour, used or not.', example: '100 forgotten ones: about 365 dollars a month.' },
          { name: 'Interface endpoints', text: 'Cost per hour and per gigabyte, but usually less than a NAT gateway.', example: 'For services other than S3 and DynamoDB.' },
          { name: 'Transit Gateway', text: 'Costs per connection and per gigabyte. Peering has no such fee.', example: 'Two VPCs that talk a lot: peering.' },
        ],
        text: 'You do not learn the numbers. You learn where to look.',
      },
      { kind: 'explain', title: 'In your own words', ask: 'Why can a design with more parts, such as an endpoint and CloudFront, be cheaper than one with fewer?', answer: 'Because you pay for the ways too, and not only for the parts. The endpoint costs nothing and takes the whole traffic to S3 away from the NAT gateway. CloudFront sends each file to many visitors, but fetches it from us only once. So look at the arrows, and not just at the boxes.' },
      { kind: 'recap', title: 'What to keep', points: ['In is free, out costs, and farther costs more.', 'S3 and DynamoDB: gateway endpoint, and not through NAT.', 'Do not give up a second zone to save the toll.', 'CloudFront is often the cheaper exit.'] },
    ],
  },
  questions: [
    {
      id: 'saa-to-nat', topic: 'saa', after: 'saa-toll', kind: 'scenario', level: 2, know: 'deeper',
      prompt: 'Private servers fetch 20 TB a month from S3 in the same Region. The bill for the NAT gateway is huge. What is the MOST cost-effective change?',
      options: [
        { text: 'A gateway endpoint for S3', ok: true },
        { text: 'A second NAT gateway', no: 'Now you pay for two, and for the same gigabytes.' },
        { text: 'An interface endpoint for S3', no: 'It is cheaper than NAT, but it costs per hour and per gigabyte.' },
        { text: 'Public addresses for the servers', no: 'It would save the NAT, but open the servers to the internet.' },
      ],
      hint: 'There is a way that costs nothing at all.',
      why: 'The traffic goes straight to S3, past the NAT gateway, without any fee.',
      like: 'The back door to the warehouse, and not the long way over the toll road.',
      spoils: ['gwendpoint', 'ifendpoint'], source: src.transferCosts,
    },
    {
      id: 'saa-to-out', topic: 'saa', after: 'saa-toll', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A site delivers the same large videos from S3 to visitors all over the world. The costs for traffic to the internet are high. What helps, and makes it faster as well?',
      options: [
        { text: 'CloudFront in front of the bucket', ok: true },
        { text: 'A larger server that delivers the videos', no: 'The traffic to the internet stays the same, and the server costs extra.' },
        { text: 'A copy of the bucket in five Regions', no: 'You pay for five times the space, and still for the way out.' },
        { text: 'A NAT gateway', no: 'It is for calls from private servers to the outside.' },
      ],
      hint: 'Who fetches the video, and how often?',
      why: 'From S3 to CloudFront it is free, and there each video is copied once and delivered many times.',
      like: 'One lorry to the shop, and not a thousand customers to the factory.',
      source: src.cfIntro,
    },
    {
      id: 'saa-to-zone', topic: 'saa', after: 'saa-toll', kind: 'scenario', level: 4, know: 'deeper',
      prompt: 'To save the toll between zones, a colleague wants to put all servers and the database into one zone. The shop must survive the loss of a zone. What do you say?',
      options: [
        { text: 'No, that breaks a must. We look for savings elsewhere', ok: true },
        { text: 'Yes, because the cheapest design is always the best one', no: 'Only among designs that keep all the musts.' },
        { text: 'Yes, but with a larger server', no: 'It lies in the same zone, and is gone as well.' },
        { text: 'No, because traffic between zones is free', no: 'It does cost something. It is just worth it.' },
      ],
      hint: 'Is surviving a must or a wish?',
      why: '“Cheapest” always means: cheapest of those that do everything that is asked. The toll between zones is the price of resilience.',
      like: 'You do not sell the brakes to make the car cheaper.',
      source: src.transferCosts,
    },
    {
      id: 'saa-to-order', topic: 'saa', after: 'saa-toll', kind: 'order', level: 3, know: 'new',
      prompt: 'One gigabyte travels. Sort the ways from the cheapest to the most expensive.',
      steps: ['Within one zone, by private address', 'To another zone', 'To another Region nearby', 'Out to the internet'],
      hint: 'The farther, the dearer.',
      why: 'Inside the zone it is free. Then it goes up with the distance, and the way out is usually the most expensive.',
      like: 'Calling out to the next room, a local call, long distance, abroad.',
      source: src.transferCosts,
    },
    {
      id: 'saa-to-each', topic: 'saa', after: 'saa-toll', kind: 'scenario', level: 4, know: 'new',
      prompt: 'Servers in zones A and B use one NAT gateway in zone A. A lot of traffic comes from B. What do you gain with a second NAT gateway in B?',
      options: [
        { text: 'No more toll between the zones, and B survives if A fails', ok: true },
        { text: 'Half the price per gigabyte', no: 'The price per gigabyte stays the same.' },
        { text: 'Servers that can be reached from the internet', no: 'A NAT gateway lets nobody in.' },
        { text: 'Free traffic to S3', no: 'A gateway endpoint does that.' },
      ],
      hint: 'Where does a packet from B go today?',
      why: 'It first crosses to A, and that costs. And if A fails, B has no way out. Whether it pays off depends on the amount, since the second gateway costs per hour as well.',
      like: 'Each village gets its own petrol station.',
      spoils: ['nat'], source: src.natPrice,
    },
    {
      id: 'saa-to-in', topic: 'saa', after: 'saa-toll', kind: 'single', level: 1, know: 'new',
      prompt: 'What does it cost to upload 10 TB from your office to S3 over the internet?',
      options: [
        { text: 'Nothing for the traffic, only the space afterwards', ok: true },
        { text: 'As much as downloading 10 TB', no: 'Out costs, in does not.' },
        { text: 'It is free only for the first 100 GB', no: 'That is the rule for the way out.' },
        { text: 'A fee for each file, depending on how far away you are', no: 'The distance does not matter for the way in.' },
      ],
      hint: 'In or out?',
      why: 'AWS is glad when data come. Only the way out costs money.',
      like: 'It is easy to check in to the hotel. The bill comes when you leave.',
      source: src.transferCosts,
    },
    {
      id: 'saa-to-peer', topic: 'saa', after: 'saa-toll', kind: 'scenario', level: 5, know: 'new',
      prompt: 'Two VPCs in the same Region exchange very large amounts of data. Today it goes through a Transit Gateway. There are no other networks. What would be cheaper?',
      options: [
        { text: 'VPC peering', ok: true },
        { text: 'A second Transit Gateway', no: 'Then you pay the fee twice.' },
        { text: 'A VPN between the two', no: 'You would pay for the connection and lose speed.' },
        { text: 'Both through the internet, with public addresses', no: 'The way out is the most expensive of all.' },
      ],
      hint: 'Which one charges for each gigabyte that passes the hub?',
      why: 'With only two VPCs you need no hub. Peering has no fee of its own, only the usual toll between zones.',
      like: 'Two neighbours do not need a sorting centre between them.',
      spoils: ['peering', 'transitgw'], source: src.transferCosts,
    },
  ],
  facts: [
    { id: 'f-saa-toll', topic: 'saa', title: '450 dollars or nothing', text: '10 TB to S3 through a NAT gateway cost about 450 dollars just for passing through, at US prices at the end of 2026. Through a gateway endpoint they cost nothing. The difference is one line in a route table.', like: 'Two roads to the same village, and only one has a toll booth.', source: src.vpcPrice },
  ],
}
