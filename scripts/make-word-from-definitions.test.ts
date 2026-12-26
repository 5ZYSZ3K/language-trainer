import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { DefinedWord } from '../src/quizzes/word-from-definitions/items'
import { runMake } from './make-word-from-definitions'
import { MAKE_DEFINITIONS } from './words/files'
import { entry } from './words/test-support'

const DATASET = 'data/cs/wiktionary/word-from-definitions.json'
const CHANGES = 'lists/cs/vocabulary/word-quiz-changes.json'
const changes = (change: Record<string, unknown> = {}) =>
  JSON.stringify({ excludedWords: ['být'], excludedFromDefinitions: [], excludedFromSentences: [], excludedMeanings: [], excludedSentences: [], censoring: [], synonyms: [{ word: 'maminka', add: ['matka'] }], ...change })

const lines = (...values: unknown[]) => values.map((value) => JSON.stringify(value)).join('\n')
const czech = lines(
  { redirect: 'jinam' },
  entry('maminka', 'noun', { senses: ['rodič ženského pohlaví'], synonyms: ['máma'] }),
  { ...entry('koupit', 'verb', { senses: ['co jiného v cizí řeči'] }), lang_code: 'sk' },
  entry('koupit', 'verb', { senses: ['získat věc za peníze'], forms: ['koupím'] }),
  entry('být', 'verb', { senses: ['někde právě existovat'] }),
)
const english = lines({ word: 'koupit', pos: 'verb', lang_code: 'cs', forms: [{ form: 'kupovat', tags: ['imperfective'] }], senses: [{ tags: ['perfective'] }] })

describe('the command that makes words from definitions', () => {
  let root: string
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'make-words-'))
    await put('lists/cs/vocabulary/nouns.txt', 'maminka, chybějka')
    await put('lists/cs/vocabulary/verbs.txt', 'být, koupit')
    await put('lists/cs/vocabulary/adjectives.txt', '')
    await put('lists/cs/vocabulary/adverbs.txt', '')
    await put(CHANGES, changes())
    await put('exports/raw-wiktextract-data.jsonl.gz', gzipSync(czech))
    await put('exports/kaikki.org-dictionary-Czech.jsonl', english)
  })
  afterEach(() => rm(root, { recursive: true }))

  const put = async (path: string, content: string | Uint8Array) => {
    await mkdir(dirname(join(root, path)), { recursive: true })
    await writeFile(join(root, path), content)
  }
  const read = (path: string) => readFile(join(root, path), 'utf8')
  const run = async (...args: string[]) => {
    const said: string[] = []
    const fetch = vi.fn(() => Promise.reject(new Error('no test touches the network')))
    const code = await runMake({ root, args, fetch, log: (line) => said.push(line), error: (line) => said.push(line) })
    return { code, said, asked: fetch.mock.calls.length }
  }

  it('makes the dataset from the exports in the folder, without downloading, and reports what is kept and left out', async () => {
    const { code, said, asked } = await run()
    expect({ code, asked }).toEqual({ code: 0, asked: 0 })
    expect(said).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^Using raw-wiktextract-data\.jsonl\.gz, already here, from \d{4}-\d\d-\d\d$/),
        'kept: 2',
        'left out: excluded by hand: 1',
        'left out: no entry of its own in the export: 1',
        'The export has no entry of: chybějka',
      ]),
    )
    const { items, ...envelope } = JSON.parse(await read(DATASET)) as { items: DefinedWord[] }
    expect(envelope).toMatchObject({ language: 'cs', source: 'wiktionary', quizType: 'word-from-definitions' })
    expect(items).toMatchObject([
      { prompt: 'maminka', synonyms: ['máma', 'matka'] },
      { prompt: 'koupit', aspectPartners: ['kupovat'], meanings: [{ text: 'získat věc za peníze' }] },
    ])
  })

  it('makes the same file again from the same inputs, with the changes written by hand', async () => {
    await run()
    const first = await read(DATASET)
    expect((await run()).code).toBe(0)
    expect(await read(DATASET)).toBe(first)
  })

  it('writes nothing and says why when a change matches nothing or the file cannot be read', async () => {
    await run()
    const before = await read(DATASET)
    await put(CHANGES, changes({ excludedMeanings: [{ word: 'maminka', meaning: 'něco jiného' }] }))
    expect(await run()).toMatchObject({ code: 1, said: expect.arrayContaining([`  - ${CHANGES}: excludedMeanings: maminka has no meaning "něco jiného"`]) })
    await put(CHANGES, '{')
    expect(await run()).toMatchObject({ code: 1, said: ['Nothing written, 1 problem(s):', `  - ${CHANGES}: not valid JSON`] })
    expect(await read(DATASET)).toBe(before)
  })

  it('writes the report for the review where it is told to, and refuses arguments it does not know', async () => {
    const report = join(root, 'review.md')
    expect((await run('--review', report)).code).toBe(0)
    expect(await read('review.md')).toContain('| kept | 2 |')
    expect((await run('--review')).code).toBe(2)
    expect((await run('--force')).code).toBe(2)
  })

  it('is run by the npm script that check-data names', async () => {
    const { scripts } = JSON.parse(await readFile(join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json'), 'utf8')) as { scripts: Record<string, string> }
    expect(scripts[MAKE_DEFINITIONS.replace('npm run ', '')]).toBe('tsx scripts/make-word-from-definitions.ts')
  })
})
