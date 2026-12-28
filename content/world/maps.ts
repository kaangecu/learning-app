import { src } from '../sources'
import type { Unit } from '../types'

export const maps: Unit = {
  lesson: {
    id: 'world-maps', topic: 'world', title: 'Every map lies a little', minutes: 4, lively: true, checked: '2026-12-28',
    sources: [src.projections],
    check: ['wo-ma-flat', 'wo-ma-green', 'wo-ma-mercator', 'wo-ma-range'],
    cards: [
      { kind: 'cover', title: 'The picture of the world in your head', text: 'You have seen the world map a thousand times. Some of what you know from it is wrong, and this shapes how we see countries.', like: 'A funhouse mirror that you have looked into since you were a child.' },
      { kind: 'text', for: 'wo-ma-flat', title: 'A ball cannot be made flat', text: ['The Earth is round, and paper is flat. Whoever turns one into the other has to stretch, squeeze or cut.', 'The way in which this is done is called a projection. Each one gets something wrong: size, shape, distance or direction.'], like: 'Orange peel. Press it flat on the table, and it tears.' },
      { kind: 'text', for: 'wo-ma-green', title: 'Greenland is not that big', text: ['On many world maps, Greenland looks as large as Africa. In fact, Africa is about 14 times as large.', 'The nearer a country is to the poles, the more these maps blow it up. Countries at the equator look too small.'], like: 'A selfie. The nose is close to the camera and looks huge.' },
      { kind: 'text', for: 'wo-ma-mercator', title: 'Made for sailors', text: ['This famous map is from Gerardus Mercator, from the 16th century. He did not want to mislead anybody. On his map, a constant compass course is a straight line.', 'For steering a ship, this is priceless. For comparing countries, it is the wrong tool.'], like: 'A map of the underground. Perfect for changing trains, useless for walking.' },
      { kind: 'text', for: 'wo-ma-range', title: 'When a mistake makes politics', text: ['In 2003, The Economist showed with circles how far North Korea’s missiles could fly. But on such a map, a circle is not a true distance. The missiles reached much further than drawn.', 'So with each map, ask: what was it made for, and what does it distort?'], like: 'Drawing a circle on a crumpled cloth. Pull it smooth, and it is no circle any more.' },
      { kind: 'recap', title: 'What to keep', points: ['Every flat map distorts something.', 'On Mercator’s map, countries near the poles look too large.', 'It is good for steering, bad for comparing sizes.', 'Ask what a map was made for.'] },
    ],
  },
  questions: [
    {
      id: 'wo-ma-flat', topic: 'world', after: 'world-maps', kind: 'single', level: 1, know: 'new',
      prompt: 'Why is there no perfect world map on paper?',
      options: [
        { text: 'A round surface cannot be laid flat without distortion', ok: true },
        { text: 'The Earth has not been measured exactly enough', no: 'We know its shape very well. The paper is the problem.' },
        { text: 'The borders change all the time', no: 'True, but the mistake would be there without any borders.' },
        { text: 'The paper would have to be larger', no: 'A larger map has the same mistake, only larger.' },
      ],
      hint: 'Think of the orange.',
      why: 'Each projection has to give up something. Only a globe shows size, shape and distance correctly at the same time.',
      like: 'Wrapping a ball as a present. There are always creases.',
      spoils: ['w-projection'],
      source: src.projections,
    },
    {
      id: 'wo-ma-green', topic: 'world', after: 'world-maps', kind: 'single', level: 1, know: 'new',
      prompt: 'About how many times does Greenland fit into Africa?',
      options: [
        { text: '14 times', ok: true },
        { text: 'Once: they are about the same size', no: 'This is how it looks on Mercator’s map.' },
        { text: 'Twice', no: 'Still far too few.' },
        { text: '100 times', no: 'So small Greenland is not. It has over 2 million square kilometres.' },
      ],
      hint: 'More than you would think from the map.',
      why: 'Greenland has about 2.2 million square kilometres, Africa about 30.4 million. Greenland is close to the pole, so the map blows it up.',
      like: 'The angler’s fish, held up close to the camera.',
      source: src.projections,
    },
    {
      id: 'wo-ma-mercator', topic: 'world', after: 'world-maps', kind: 'multi', level: 2, know: 'new',
      prompt: 'What is Mercator’s map good for? Select all.',
      options: [
        { text: 'Steering a ship by compass', ok: true },
        { text: 'Comparing the size of countries', no: 'It gets exactly this wrong.' },
        { text: 'Measuring how far apart two continents are', no: 'Its scale changes from the equator to the poles.' },
      ],
      hint: 'For whom did he draw it?',
      why: 'On it, a constant compass course is a straight line. That is why it became famous, and it did its job well.',
      like: 'A bread knife is an excellent tool, but not for screws.',
      spoils: ['w-mercator'],
      source: src.projections,
    },
    {
      id: 'wo-ma-range', topic: 'world', after: 'world-maps', kind: 'scenario', level: 2, know: 'new',
      prompt: 'The news shows a flat world map with a neat circle: “Everything within it can be reached by the missile.” What should you think?',
      options: [
        { text: 'The circle is probably wrong, above all far from the equator', ok: true },
        { text: 'It is right, because a circle has the same distance everywhere', no: 'On the globe, yes. On a flat map, the scale changes.' },
        { text: 'It is right if it was drawn by a computer', no: 'The computer draws a perfect circle, on a stretched map.' },
      ],
      hint: 'Is an inch the same distance everywhere on this map?',
      why: 'A true reach looks like a strange, bulging shape on such a map. The Economist made this mistake in 2003 and corrected it.',
      like: 'Measuring with a rubber band.',
      source: src.projections,
    },
  ],
  facts: [
    { id: 'f-wo-web', topic: 'world', title: 'Mercator in your pocket', text: 'Many online maps still use Mercator’s projection. It suits maps that you drag and zoom: a small piece, such as a town, keeps its right shape.', like: 'An old recipe that is still the best for one single dish.', source: src.projections },
    { id: 'f-wo-up', topic: 'world', title: 'A map for each question', text: 'If you put the North Pole or North Korea in the middle of a map, distances from there can be shown correctly. All the rest then looks strange. A good map knows its question.', like: 'A photo that is sharp in one place only: where you want people to look.', source: src.projections },
  ],
}
