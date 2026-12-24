import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { runJoin } from './join'
import { joinedText, type JoinCheck } from './joins/check'

let root: string
beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'join-'))
  await mkdir(join(root, 'lists', 'cs'), { recursive: true })
})
afterEach(async () => {
  await rm(root, { recursive: true, force: true })
})

/**
 * A made-up join and its check: the words of the list `cs/words.json` and of the dataset `cs/alpha/words`, as `{ word }`
 * items. It only warns about a word that is there twice.
 */
const wordsCheck: JoinCheck = {
  join: {
    pool: { language: 'cs', source: 'beta', quizType: 'words' },
    datasets: [{ language: 'cs', source: 'alpha', quizType: 'words' }],
    lists: ['cs/words.json'],
    make: ({ datasets, lists }) => [...(lists['cs/words.json'] as string[]), ...datasets['cs/alpha/words']!].map((word) => ({ word })),
  },
  command: 'npm run join:words',
  check(inputs) {
    const items = wordsCheck.join.make(inputs) as { word: string }[]
    const words = items.map(({ word }) => word)
    const twice = [...new Set(words.filter((word, i) => words.indexOf(word) !== i))]
    return { items, problems: [], warnings: twice.map((word) => `${word} is there twice`) }
  },
}
const OUT = ['data', 'cs', 'beta', 'words.json']

const writeDataset = async (items: string[]) => {
  await mkdir(join(root, 'data', 'cs', 'alpha'), { recursive: true })
  await writeFile(join(root, 'data', 'cs', 'alpha', 'words.json'), JSON.stringify({ items }))
}

const run = async (key: string | undefined) => {
  const lines: string[] = []
  const code = await runJoin({ root, key, checks: [wordsCheck], log: (line) => lines.push(line) })
  return { code, lines }
}

describe('runJoin', () => {
  it('writes the joined dataset from its committed inputs, laid out by Prettier, and says how many items it holds', async () => {
    await writeFile(join(root, 'lists', 'cs', 'words.json'), '["pes", "kočka"]')
    await writeDataset(['myš'])

    const { code, lines } = await run('cs/beta/words')
    expect(code).toBe(0)
    const items = [{ word: 'pes' }, { word: 'kočka' }, { word: 'myš' }]
    expect(await readFile(join(root, ...OUT), 'utf8')).toBe(await joinedText(wordsCheck.join.pool, items))
    expect(lines).toEqual(['Joined data/cs/beta/words.json: 3 items.'])
    // Replaced in one step: nothing is left beside it.
    expect(await readdir(root)).toEqual(expect.not.arrayContaining(['.join-data.tmp']))
  })

  it('lists what the join only warns about after its Joined line, and writes the dataset and exits 0 all the same', async () => {
    await writeFile(join(root, 'lists', 'cs', 'words.json'), '["pes", "kočka", "pes", "myš", "kočka"]')
    await writeDataset([])

    const { code, lines } = await run('cs/beta/words')
    expect(code).toBe(0)
    expect(lines).toEqual(['Joined data/cs/beta/words.json: 5 items.', '2 warning(s):', '  - pes is there twice', '  - kočka is there twice'])
    const items = ['pes', 'kočka', 'pes', 'myš', 'kočka'].map((word) => ({ word }))
    expect(await readFile(join(root, ...OUT), 'utf8')).toBe(await joinedText(wordsCheck.join.pool, items))
  })

  it('writes nothing, lists every problem and exits 1 when the join refuses its inputs', async () => {
    await mkdir(join(root, 'data', 'cs', 'beta'), { recursive: true })
    await writeFile(join(root, ...OUT), 'before')
    await writeDataset([])
    const { code, lines } = await run('cs/beta/words')
    expect(code).toBe(1)
    expect(lines).toEqual(['Nothing written: data/cs/beta/words.json cannot be joined, 1 problem(s):', '  - lists/cs/words.json is missing'])
    expect(await readFile(join(root, ...OUT), 'utf8')).toBe('before')
  })

  it('names the joins there are, and exits 2, when asked for none or for one that does not exist', async () => {
    for (const key of [undefined, 'cs/beta/nope']) {
      const { code, lines } = await run(key)
      expect(code).toBe(2)
      expect(lines).toEqual(['Usage: tsx scripts/join.ts <language>/<source>/<quiz type>, one of: cs/beta/words'])
    }
  })
})
