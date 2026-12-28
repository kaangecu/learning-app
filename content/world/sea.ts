import { src } from '../sources'
import type { Unit } from '../types'

export const sea: Unit = {
  lesson: {
    id: 'world-sea', topic: 'world', title: 'Who owns the sea?', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.seaZones, src.highSeas],
    check: ['wo-se-twelve', 'wo-se-pass', 'wo-se-fish', 'wo-se-high'],
    cards: [
      { kind: 'cover', title: 'Invisible fences in the water', text: 'There are no walls in the sea, but there are borders. The further from the coast, the less a state has to say.', like: 'Music from a flat. Loud at the door, softer on the stairs, and in the park it belongs to nobody.' },
      { kind: 'text', for: 'wo-se-twelve', title: 'The first 12 miles', text: ['Up to 12 nautical miles from the coast, about 22 kilometres, lies the territorial sea. There the state is in charge, almost as on land.', 'This includes the air above it.'], like: 'The front garden. No longer the house, but still yours.' },
      { kind: 'text', for: 'wo-se-pass', title: 'But ships may pass', text: ['Foreign ships may cross the territorial sea without asking, as long as they simply sail through and disturb nobody. This is called innocent passage.', 'It does not apply to planes. They need permission.'], like: 'A path across a farmer’s field. You may walk through, but not put up a tent.' },
      { kind: 'text', for: 'wo-se-fish', title: 'Up to 200 miles: the resources', text: ['Out to 200 nautical miles, about 370 kilometres, a state can claim an exclusive economic zone. There the fish, the oil, the gas and the wind power are its to use.', 'The water itself does not belong to it. Others may sail and fly through.'], like: 'A fruit tree on common land. You alone may pick the fruit, but everybody may walk under it.' },
      { kind: 'text', for: 'wo-se-high', title: 'Beyond that: the high seas', text: ['Behind the zones begins the high seas. No state may claim them. All may sail, fly, fish and lay cables there, even countries without a coast.', 'So a small island is worth a lot: it can bring a state a large zone around it.'], like: 'A city park. Everybody may use it, and nobody may fence it in.' },
      { kind: 'recap', title: 'What to keep', points: ['Up to 12 miles, the coastal state is in charge.', 'Foreign ships may still pass through peacefully.', 'Up to 200 miles, the resources belong to the state, but not the water.', 'The high seas belong to nobody.'] },
    ],
  },
  questions: [
    {
      id: 'wo-se-twelve', topic: 'world', after: 'world-sea', kind: 'order', level: 1, know: 'new',
      prompt: 'You sail away from the coast. In which order do you cross these waters?',
      steps: ['Territorial sea', 'Exclusive economic zone', 'High seas'],
      hint: 'The state’s rights get weaker with each mile.',
      why: 'First 12 nautical miles with almost full power, then up to 200 with rights to the resources, then the sea of all.',
      like: 'Front garden, village common, open country.',
      spoils: ['w-territorial', 'w-eez', 'w-highseas'],
      source: src.seaZones,
    },
    {
      id: 'wo-se-pass', topic: 'world', after: 'world-sea', kind: 'scenario', level: 2, know: 'new',
      prompt: 'A foreign cargo ship sails past, 8 nautical miles from your coast, without stopping. May it do that?',
      options: [
        { text: 'Yes, as long as it passes peacefully', ok: true },
        { text: 'No, your country has to allow it first', no: 'This applies to planes. Ships may pass.' },
        { text: 'Yes, and it may fish there as well', no: 'Passing is all it may do. The fish belong to the coastal state.' },
        { text: 'No, foreign ships have to stay 200 miles away', no: 'Then hardly any harbour could be reached.' },
      ],
      hint: 'Remember the path across the field.',
      why: 'It is in the territorial sea, but it has the right of innocent passage. If it stopped to spy or to fish, it would lose that right.',
      like: 'You may walk through a hotel lobby. You may not sleep on the sofa.',
      spoils: ['w-innocent'],
      source: src.seaZones,
    },
    {
      id: 'wo-se-fish', topic: 'world', after: 'world-sea', kind: 'multi', level: 2, know: 'new',
      prompt: 'What may foreign ships do 100 nautical miles off a coast without asking the coastal state? Select all.',
      options: [
        { text: 'Sail through', ok: true },
        { text: 'Drill for gas', no: 'The gas is for the coastal state to use.' },
        { text: 'Catch fish', no: 'The fish are as well.' },
        { text: 'Build wind turbines', no: 'In this zone, energy from the wind belongs to the coastal state too.' },
      ],
      hint: 'Are they passing through, or taking something?',
      why: 'In the exclusive economic zone, the state owns the right to the resources, but not the sea itself. Traffic stays free.',
      like: 'You may walk through the orchard, but the apples stay on the tree.',
      spoils: ['w-eez'],
      source: src.seaZones,
    },
    {
      id: 'wo-se-high', topic: 'world', after: 'world-sea', kind: 'single', level: 2, know: 'new',
      prompt: 'Austria has no coast. May a ship under its flag sail on the high seas?',
      options: [
        { text: 'Yes, the high seas are open to all states', ok: true },
        { text: 'No, only states with a coast may', no: 'The law of the sea expressly names states without a coast.' },
        { text: 'Only with permission from the nearest state', no: 'Nobody has to be asked on the high seas.' },
      ],
      hint: 'To whom do the high seas belong?',
      why: 'They belong to nobody, and so everybody may use them. Only claiming a piece of them is forbidden.',
      like: 'You may go to the city park, even if your flat has no view of it.',
      spoils: ['w-highseas'],
      source: src.highSeas,
    },
  ],
  facts: [
    { id: 'f-wo-mile', topic: 'world', title: 'A mile that comes from the globe', text: 'A nautical mile is 1,852 metres. It is about one sixtieth of a degree of latitude, so it fits the grid on sea charts.', like: 'A ruler that is printed on the map itself.', source: src.nauticalMile },
    { id: 'f-wo-flag', topic: 'world', title: 'A floating address', text: 'On the high seas, a ship is under the law of the state whose flag it flies. That is why shipping companies think carefully about which flag they choose.', like: 'The number plate of a car. It says who is responsible for it.', source: src.highSeas },
  ],
}
