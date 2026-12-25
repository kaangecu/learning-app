import { expect, test } from 'vitest'
import * as content from '../content'
import { divide, join } from './files'

const files = divide(content)

test('the app gets back exactly what was written', async () => {
  const { units: _, ...written } = content
  // Through text and back, as when the files are saved and downloaded.
  const got = await join(async (name) => JSON.parse(JSON.stringify(files[name])))
  expect(got).toEqual(written)
})
test('every lesson has a file of its own', () => {
  for (const l of content.lessons) expect(files[`lesson-${l.id}.json`]).toMatchObject({ lesson: { id: l.id } })
})
test('a missing file is an error and not a gap', async () => {
  await expect(join(async (name) => { if (name === 'words.json') throw new Error('404'); return files[name] })).rejects.toThrow('404')
})
