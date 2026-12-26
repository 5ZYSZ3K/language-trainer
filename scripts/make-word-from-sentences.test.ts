import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { runMake } from './make-word-from-sentences'
import { MAKE_SENTENCES } from './words/files'
import { entry } from './words/test-support'

const SENTENCES = 'data/cs/tatoeba/example-sentences.json'
const WORDS = 'data/cs/wiktionary/example-sentence-words.json'
const CHANGES = 'lists/cs/vocabulary/word-quiz-changes.json'
const changes = (change: Record<string, unknown> = {}) =>
  JSON.stringify({ excludedWords: [], excludedFromDefinitions: [], excludedFromSentences: [], excludedMeanings: [], excludedSentences: [], censoring: [], synonyms: [], ...change })

const czech = [
  entry('koupit', 'verb', { forms: ['koupil', 'koupím'], synonyms: ['pořídit'] }),
  entry('kupovat', 'verb', { forms: ['kupuji'] }),
  entry('pes', 'noun', { forms: ['psa'] }),
]
const english = { word: 'koupit', pos: 'verb', lang_code: 'cs', forms: [{ form: 'kupovat', tags: ['imperfective'] }], senses: [{ tags: ['perfective'] }] }
const line = (id: number, text: string, author = 'jana') => `${id}\tces\t${text}\t${author}\t2010-01-01 00:00:00\t2010-01-01 00:00:00`
const sentences = [
  line(12, 'Musím koupit nové kolo.'),
  line(5, 'Koupil jsem nový stůl.'),
  line(9, 'Zítra ti koupím dárek.'),
  line(3, 'Včera jsem koupil chleba.', 'petr'),
  line(4, 'Koupil si hnusnou zbraň.'),
]

describe('the command that makes words from sentences', () => {
  let root: string
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'make-sentences-'))
    await put('lists/cs/vocabulary/nouns.txt', 'pes')
    await put('lists/cs/vocabulary/verbs.txt', 'koupit, chybět')
    await put('lists/cs/vocabulary/adjectives.txt', '')
    await put('lists/cs/vocabulary/adverbs.txt', '')
    await put('lists/cs/vocabulary/word-quiz-crude-words.txt', 'hnusn*')
    await put(CHANGES, changes())
    await put('exports/raw-wiktextract-data.jsonl.gz', gzipSync(czech.map((value) => JSON.stringify(value)).join('\n')))
    await put('exports/kaikki.org-dictionary-Czech.jsonl', JSON.stringify(english))
    await put('exports/ces_sentences_detailed.tsv', sentences.join('\n'))
    await put('exports/user_languages.csv', 'ces\t5\tjana\t\nces\t3\tpetr\t\n')
    execFileSync('bzip2', ['ces_sentences_detailed.tsv'], { cwd: join(root, 'exports') })
    execFileSync('tar', ['-cjf', 'user_languages.tar.bz2', 'user_languages.csv'], { cwd: join(root, 'exports') })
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
    const code = await runMake({ root, args, fetch, log: (text) => said.push(text), error: (text) => said.push(text) })
    return { code, said, asked: fetch.mock.calls.length }
  }

  it('makes both files from the exports in the folder, without downloading, and reports what is kept and left out', async () => {
    const { code, said, asked } = await run()
    expect({ code, asked }).toEqual({ code: 0, asked: 0 })
    expect(said).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^Using ces_sentences_detailed\.tsv\.bz2, already here, from \d{4}-\d\d-\d\d$/),
        'kept: 1',
        'left out: no entry of its own in the export: 1',
        'The export has no entry of: chybět',
      ]),
    )
    expect(JSON.parse(await read(SENTENCES))).toEqual({
      language: 'cs',
      source: 'tatoeba',
      file: 'example-sentences',
      items: [
        {
          prompt: 'koupit',
          sentences: [
            { id: 5, author: 'jana', text: 'Koupil jsem nový stůl.' },
            { id: 9, author: 'jana', text: 'Zítra ti koupím dárek.' },
            { id: 12, author: 'jana', text: 'Musím koupit nové kolo.' },
          ],
        },
      ],
      changes: expect.any(String),
    })
    expect(JSON.parse(await read(WORDS))).toMatchObject({
      language: 'cs',
      source: 'wiktionary',
      file: 'example-sentence-words',
      items: [{ prompt: 'koupit', synonyms: ['pořídit'], aspectPartners: ['kupovat'], synonymAndPartnerForms: { kupovat: ['kupuji'] } }],
    })
  })

  it('keeps Tatoeba’s text out of Wikislovník’s file, and the other way round, for the licences', async () => {
    await run()
    expect(await read(WORDS)).not.toMatch(/sentences"|stůl/)
    expect(await read(SENTENCES)).not.toMatch(/kupovat|sourceUrl/)
  })

  it('makes the same files again from the same inputs', async () => {
    await run()
    const first = [await read(SENTENCES), await read(WORDS)]
    expect((await run()).code).toBe(0)
    expect([await read(SENTENCES), await read(WORDS)]).toEqual(first)
  })

  it('writes nothing and says why when a change matches nothing, or a list is missing', async () => {
    await run()
    const before = await read(SENTENCES)
    await put(CHANGES, changes({ excludedSentences: [99] }))
    expect(await run()).toMatchObject({ code: 1, said: expect.arrayContaining([`  - ${CHANGES}: excludedSentences: no word would have the sentence 99`]) })
    await rm(join(root, 'lists/cs/vocabulary/word-quiz-crude-words.txt'))
    expect(await run()).toMatchObject({ code: 1, said: ['Nothing written, 1 problem(s):', '  - lists/cs/vocabulary/word-quiz-crude-words.txt: missing'] })
    expect(await read(SENTENCES)).toBe(before)
  })

  it('writes the report for the review where it is told to', async () => {
    expect((await run('--review', join(root, 'review.md'))).code).toBe(0)
    expect(await read('review.md')).toContain('| kept | 1 |')
  })

  it('is run by the npm script that check-data names', async () => {
    const { scripts } = JSON.parse(await readFile(join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json'), 'utf8')) as { scripts: Record<string, string> }
    expect(scripts[MAKE_SENTENCES.replace('npm run ', '')]).toBe('tsx scripts/make-word-from-sentences.ts')
  })
})
