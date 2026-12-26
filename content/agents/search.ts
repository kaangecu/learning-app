import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const search: Unit = {
  lesson: {
    id: 'agent-search', topic: 'agents', title: 'Find the right passage', minutes: 6, checked: CHECKED,
    sources: [src.retrieval, src.pgvector],
    check: ['ag-se-code', 'ag-se-fuse', 'ag-se-filter', 'ag-se-rerank'],
    cards: [
      { kind: 'cover', title: 'Most bad answers start as bad searches', text: 'The model can only be as good as the passages it gets. This lesson is about the search in front of it.', like: 'A detective with the wrong files. Brilliant thinking, wrong suspect.' },
      {
        kind: 'compare', title: 'By meaning or by word?',
        sides: [
          { name: 'Embeddings', text: 'Find similar meaning.', example: '“money back” finds “refund”. “Error TS-999” may find any error.' },
          { name: 'Keyword search', text: 'Finds the same words.', example: '“TS-999” finds exactly that. “money back” misses “refund”.' },
        ],
        text: 'Each is strong where the other is weak. Hybrid search runs both and merges the results.',
        like: 'Finding a person by “tall, friendly, red coat” or by passport number. You want both ways.',
      },
      {
        kind: 'code', title: 'Merge two result lists',
        lines: [
          [1, 'function fuse(lists: string[][], k = 60) {'],
          [1, '  const score = new Map<string, number>();'],
          [2, '  for (const ids of lists)'],
          [2, '    ids.forEach((id, i) => {'],
          [3, '      const old = score.get(id) ?? 0;'],
          [3, '      score.set(id, old + 1 / (k + i + 1));'],
          [2, '    });'],
          [4, '  return [...score.keys()].sort('],
          [4, '    (a, b) => score.get(b)! - score.get(a)!,'],
          [4, '  );'],
          [1, '}'],
        ],
        steps: [
          'This is reciprocal rank fusion. It takes ranked lists of IDs. 60 is a common value for k.',
          'Go through every list, best result first.',
          'A place near the top adds more. The two searches score on different scales, so only the place counts, not the score.',
          'Sort by the sum. A passage that both searches like rises to the top.',
        ],
      },
      {
        kind: 'text', title: 'A chunk can forget where it came from',
        text: [
          '“Revenue grew by 3%.” Which company? Which quarter? Once cut out, the passage no longer says.',
          'Contextual retrieval adds a sentence before storing it: “From the 2023 second-quarter report of ACME.”',
          'In Anthropic’s tests, doing this for both searches cut failed searches from 5.7% to 2.9%.',
        ],
        like: 'A photo without a caption. Write place and year on the back before it goes in the box.',
      },
      {
        kind: 'text', title: 'Search wide, then choose well',
        text: [
          'A fast search is good at finding 100 candidates, but not at putting the very best one first.',
          'A reranker reads the question together with each candidate and sorts them again. You keep the top 20.',
          'With this step added, failed searches fell to 1.9%. The price is a little more time and money for each question.',
        ],
        like: 'Hiring. Software filters a thousand applications, and a person reads the last twenty.',
      },
      {
        kind: 'text', title: 'Filters can empty your results',
        text: [
          'A pgvector index such as HNSW is approximate: it looks at a small set of near neighbours, and that is why it is fast.',
          'A WHERE condition is applied after that. If one row in ten belongs to the customer, 40 neighbours leave about 4.',
          'Turn on iterative scans, or use a partial index or partitions, so that the search goes on until it has enough.',
        ],
        like: 'Asking the 40 people nearest to you who speaks Finnish. Few hands go up, although the city has thousands.',
      },
      { kind: 'play', title: 'Build one yourself', text: 'Each order needs two things from the shelf. What you make joins the shelf. The last order uses evals: the same test questions, asked again after each change.', play: 'brew-agents', round: 'search' },
      { kind: 'recap', title: 'What to keep', points: ['Use meaning and keywords together.', 'Merge by place in the list, not by score.', 'Store each chunk with a line about where it is from.', 'Rerank a wide first search, and watch what filters remove.'] },
    ],
  },
  questions: [
    {
      id: 'ag-se-code', topic: 'agents', after: 'agent-search', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Users paste error codes such as “E-4417”, and your embedding search returns pages about other errors. What do you add?',
      options: [
        { text: 'Keyword search, with the two result lists merged', ok: true },
        { text: 'Larger chunks', no: 'The code would be buried in even more text.' },
        { text: 'More results from the same search, so the right one is in there', no: 'More of the wrong pages.' },
        { text: 'A larger model for the answer', no: 'It still never sees the right page.' },
      ],
      hint: 'A code has no meaning, only letters.',
      why: 'Embeddings can miss exact matches. Keyword search finds the code itself, and merging keeps the strengths of both.',
      like: 'You find a parcel by its tracking number, not by describing the parcel.',
      source: src.retrieval,
    },
    {
      id: 'ag-se-fuse', topic: 'agents', after: 'agent-search', kind: 'output', level: 4, know: 'new',
      prompt: 'fuse adds 1 / (60 + place) for each list. Which ID comes first?',
      code: 'fuse([\n  ["a", "b", "c"],\n  ["b", "d", "a"],\n]);',
      options: [
        { text: 'b', ok: true },
        { text: 'a', no: 'First and third is slightly less than second and first.' },
        { text: 'd', no: 'It appears in only one list.' },
        { text: 'a and b tie', no: 'Close, but their places differ: 1 and 3 against 2 and 1.' },
      ],
      hint: 'Compare places 2 and 1 with places 1 and 3.',
      why: 'b gets 1/62 + 1/61, and a gets 1/61 + 1/63. Being near the top of both lists wins.',
      like: 'A series of sailing races. Only your place in each race counts, not your time. Second and first beats first and third.',
      spoils: ['fusion'],
      source: src.pgvector,
    },
    {
      id: 'ag-se-filter', topic: 'agents', after: 'agent-search', kind: 'single', level: 5, know: 'new',
      prompt: 'You ask pgvector for 20 chunks of one customer and get 3, although hundreds exist. There is an HNSW index. Why?',
      options: [
        { text: 'The filter runs after the index has picked its nearest rows', ok: true },
        { text: 'The customer’s chunks are so similar that most of them were dropped', no: 'Similar chunks would all be returned.' },
        { text: 'HNSW cannot be used together with a WHERE condition on a column', no: 'It can, but the order of the steps matters.' },
        { text: 'The embedding has too many numbers', no: 'That affects size and speed, not this count.' },
      ],
      hint: 'Which happens first?',
      why: 'The index offers about 40 neighbours from all customers, and the filter keeps the few that fit. Iterative scans keep looking.',
      like: 'Ordering the first 40 dishes on the menu and then removing everything with meat.',
      source: src.pgvector,
    },
    {
      id: 'ag-se-rerank', topic: 'agents', after: 'agent-search', kind: 'single', level: 3, know: 'new',
      prompt: 'Why use a reranker after the first search, and not alone?',
      options: [
        { text: 'It is too slow to run on every document', ok: true },
        { text: 'It finds only exact words, so it needs help with meaning', no: 'That is keyword search. A reranker reads the question and the chunk together.' },
        { text: 'It returns the results in an order that nobody can predict', no: 'It exists to put them in a better order.' },
        { text: 'It works only for short questions', no: 'Length is not the reason.' },
      ],
      hint: 'Think of a million chunks, each read together with the question.',
      why: 'The first search is fast and rough. The reranker is slower and more careful, so it gets only the shortlist.',
      like: 'Airport security: everyone walks through the gate, and only a few bags are opened.',
      spoils: ['rerank'],
      source: src.retrieval,
    },
    {
      id: 'ag-se-context', topic: 'agents', after: 'agent-search', kind: 'single', level: 2, know: 'new',
      prompt: 'What does contextual retrieval add to a chunk before it is stored?',
      options: [
        { text: 'A note on where the chunk comes from', ok: true },
        { text: 'The user’s question', no: 'Nobody has asked yet when chunks are stored.' },
        { text: 'The whole document', no: 'Then it would no longer be a chunk.' },
        { text: 'Links to the chunks that are most similar to it', no: 'The search finds those by itself.' },
      ],
      hint: '“Revenue grew by 3%.” What is missing?',
      why: 'The note gives back what cutting took away. In Anthropic’s tests this clearly lowered the number of failed searches.',
      like: 'A label on a moving box: “Kitchen, glasses”.',
      spoils: ['ctxretrieval'],
      source: src.retrieval,
    },
  ],
  facts: [
    { id: 'f-se-exact', topic: 'agents', title: 'Without an index it is exact', text: 'By default pgvector compares your question with every row. An index makes it fast, but it may miss a few neighbours.', like: 'Reading a whole phone book, or opening it at roughly the right letter.', source: src.pgvector },
    { id: 'f-se-numbers', topic: 'agents', title: 'From 5.7% to 1.9%', text: 'Context notes, keyword search and reranking together cut failed searches by 67% in Anthropic’s tests. No bigger model was involved.', like: 'Better tyres often help a car more than a bigger engine.', source: src.retrieval },
    { id: 'f-se-ops', topic: 'agents', title: 'Three arrows, three distances', text: 'In pgvector, <=> is cosine distance, <-> is straight-line distance and <#> is the negative inner product. An index helps only the one it was built for.', like: 'By road, by air or by travel time: “nearest” depends on how you measure.', source: src.pgvector },
  ],
}
