import { src } from '../sources'
import type { Unit } from '../types'

export const straits: Unit = {
  lesson: {
    id: 'world-straits', topic: 'world', title: 'Narrow waters that move the world', minutes: 5, checked: '2026-12-27',
    sources: [src.hormuz, src.malacca, src.redSea, src.chokepoints26],
    check: ['wo-na-what', 'wo-na-detour', 'wo-na-hormuz', 'wo-na-price'],
    cards: [
      { kind: 'cover', title: 'The map explains a lot', text: 'A few narrow stretches of water decide how goods and oil travel. Whoever knows them reads the news differently.', like: 'A city with only three bridges. If one is closed, the whole city is late.' },
      {
        kind: 'text', title: 'What a chokepoint is',
        text: [
          'A chokepoint is a narrow passage on a route that much of the world uses. Often it is a strait, which is a narrow piece of sea between two coasts.',
          'It matters for two reasons: a lot goes through it, and it is hard to go around.',
          'An accident, an attack or a conflict nearby can therefore be felt in countries that are far away.',
        ],
        like: 'The neck of a bottle. However big the bottle, it empties only as fast as the neck allows.',
      },
      {
        kind: 'compare', title: 'Two straits, two problems',
        sides: [
          { name: 'Strait of Hormuz', text: 'The way out of the Persian Gulf.', example: 'In 2024, about 20 million barrels of oil a day, a fifth of what the world used. Pipelines on land could replace only a small part.' },
          { name: 'Strait of Malacca', text: 'Between Indonesia, Malaysia and Singapore. The short way from the Indian Ocean to the Pacific.', example: 'About 16 million barrels a day in 2016. Ships could take other straits further south, which takes longer.' },
        ],
        text: 'One has a detour, the other hardly has any. That makes a large difference when something happens.',
        like: 'A closed motorway with a country road beside it, against the only road to a village.',
      },
      {
        kind: 'text', title: 'Going around Africa',
        text: [
          'Ships from Asia to Europe pass the strait of Bab el-Mandeb, the Red Sea and the Suez Canal.',
          'After attacks on ships from November 2023, many of them sailed around the southern tip of Africa instead. The oil shipped through Bab el-Mandeb fell by more than half: from 8.7 million barrels a day in 2023 to 4.0 in the first eight months of 2024.',
          'The goods still arrived, but the way was longer and dearer.',
        ],
        like: 'The bridge in your street is closed. You still get to work, only later and with more petrol.',
      },
      {
        kind: 'text', title: 'Why it reaches your kitchen',
        text: [
          'Oil is traded worldwide. If less of it arrives in one place, buyers there look elsewhere, and the price can rise for everyone.',
          'This happened in 2026: during the conflict with Iran, much less oil got through the straits around the Middle East in spring. In summer it was more again, according to the US energy statistics.',
          'Numbers like these change. When you read about a strait, look at the year next to the number.',
        ],
        like: 'One bakery in town closes, and suddenly there is a queue at yours.',
      },
      { kind: 'recap', title: 'What to keep', points: ['A chokepoint is narrow, busy and hard to avoid.', 'The question is always: is there another way?', 'A detour costs time and money, even if everything arrives.', 'Oil has a world price, so a distant strait can matter to you.'] },
    ],
  },
  questions: [
    {
      id: 'wo-na-what', topic: 'world', after: 'world-straits', kind: 'multi', level: 1, know: 'new',
      prompt: 'What makes a stretch of water a chokepoint? Select all.',
      options: [
        { text: 'It is narrow', ok: true },
        { text: 'A large part of world trade passes through it', ok: true },
        { text: 'It is especially deep', no: 'Depth helps ships. It does not make a passage a chokepoint.' },
        { text: 'It belongs to a rich country', no: 'It is about the place on the map, not the wealth of its owner.' },
        { text: 'There is always a war near it', no: 'Most of the time, ships pass quietly. It is the risk that counts.' },
      ],
      hint: 'Think of the neck of a bottle.',
      why: 'Narrow and widely used: together they mean that one problem in one place can hold up very much.',
      like: 'The only door of a full concert hall.',
      spoils: ['w-choke'],
      source: src.hormuz,
    },
    {
      id: 'wo-na-detour', topic: 'world', after: 'world-straits', kind: 'scenario', level: 2, know: 'new',
      prompt: 'Ships between Asia and Europe avoid the Red Sea and sail around Africa. What follows from this?',
      options: [
        { text: 'The goods arrive later, and transport costs more', ok: true },
        { text: 'Trade between Asia and Europe stops', no: 'The detour is long, but it is open.' },
        { text: 'Nothing, because the sea is free of charge', no: 'Fuel, crew and time all cost money.' },
      ],
      hint: 'There is another way. What does it cost?',
      why: 'A detour keeps trade going, at a price: more days, more fuel, and ships that are busy for longer.',
      like: 'A train with a replacement bus. You arrive, but not for dinner.',
      source: src.redSea,
    },
    {
      id: 'wo-na-hormuz', topic: 'world', after: 'world-straits', kind: 'single', level: 3, know: 'new',
      prompt: 'Why does a closed Strait of Hormuz worry oil buyers more than a closed Strait of Malacca?',
      options: [
        { text: 'There is hardly another way for most of the oil to get out', ok: true },
        { text: 'It is the only strait that oil ships use', no: 'They use many, Malacca among them.' },
        { text: 'It is much longer', no: 'What counts is not the length, but whether there is a detour.' },
        { text: 'It lies nearer to Europe', no: 'Most of this oil goes to Asia.' },
      ],
      hint: 'Compare the detours.',
      why: 'Around Malacca, ships can take other straits. The Persian Gulf has only one exit by sea, and the pipelines on land can carry only a small part.',
      like: 'A house with one door, against a house with a back door.',
      source: src.hormuz,
    },
    {
      id: 'wo-na-price', topic: 'world', after: 'world-straits', kind: 'single', level: 2, know: 'new', sure: true,
      prompt: 'A country buys no oil at all from the Persian Gulf. Can trouble there still make its petrol dearer?',
      options: [
        { text: 'Yes, because oil has a price that the whole world feels', ok: true },
        { text: 'No, because its own supply is not touched', no: 'The supply is safe, but others now want to buy from the same sellers.' },
        { text: 'Only if it shares a border with the Gulf', no: 'The price travels much further than the ships.' },
      ],
      hint: 'Where do the other buyers go now?',
      why: 'Buyers who get less oil from the Gulf look for it elsewhere. They bid against everyone else, and the price rises there too.',
      like: 'Your neighbours’ well runs dry. Now everybody stands at yours.',
      source: src.chokepoints26,
    },
    {
      id: 'wo-na-year', topic: 'world', after: 'world-straits', kind: 'scenario', level: 2, know: 'new',
      prompt: 'An article says: “20 million barrels a day pass through the Strait of Hormuz.” What do you look for first?',
      options: [
        { text: 'The year that the number is from', ok: true },
        { text: 'How many litres a barrel has', no: 'Good to know, but it does not tell you whether the number is still right.' },
        { text: 'How long the strait is', no: 'That does not change what the number means.' },
      ],
      hint: 'What happened in 2026?',
      why: 'The number is from 2024. In the spring of 2026 it was much lower. A number about the world without a year is only half a number.',
      like: 'A weather report without a date.',
      source: src.chokepoints26,
    },
  ],
  facts: [
    { id: 'f-wo-malacca', topic: 'world', title: 'Under three kilometres', text: 'At its narrowest point, the shipping lane in the Strait of Malacca is only about 2.7 kilometres wide. It is the short way between the Indian Ocean and the Pacific.', like: 'You could walk that distance in just over half an hour.', source: src.malacca },
    { id: 'f-wo-asia', topic: 'world', title: 'Where the oil goes', text: 'In 2024, about 84% of the crude oil that passed the Strait of Hormuz went to Asia.', like: 'The road runs past your door, but most of the lorries are going to the next town.', source: src.hormuz },
    { id: 'f-wo-cape', topic: 'world', title: 'The old way round', text: 'In 2024, much more oil went around the Cape of Good Hope: 9.2 million barrels a day in the first eight months, after 6.0 in 2023. Ships were avoiding the Red Sea.', like: 'When the tunnel closes, the old mountain road is full again.', source: src.redSea },
  ],
}
