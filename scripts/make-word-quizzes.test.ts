import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { runMake } from './make-word-quizzes'
import { changesMark } from './words/changes'
import { WORD_LANGUAGES } from './words/languages'
import { entry, NO_CHANGES } from './words/test-support'

const FACTS = 'data/cs/wiktionary/word-facts.json'
const DEFINITIONS = 'data/cs/wiktionary/definitions.json'
const OTHER_FORMS = 'data/cs/wiktionary/other-forms.json'
const SENTENCES = 'data/cs/tatoeba/example-sentences.json'
const FILES = [FACTS, DEFINITIONS, OTHER_FORMS, SENTENCES]
const CHANGES = 'lists/cs/vocabulary/word-quiz-changes.json'
const CHANGED = { ...NO_CHANGES, excludedWords: ['být'], synonyms: [{ word: 'maminka', add: ['matka'] }] }
const changes = (change: Record<string, unknown> = {}) => JSON.stringify({ ...CHANGED, ...change })

const czech = [
  { redirect: 'jinam' },
  entry('maminka', 'noun', { senses: ['rodič ženského pohlaví'], synonyms: ['máma'] }),
  { ...entry('koupit', 'verb', { senses: ['co jiného v cizí řeči'] }), lang_code: 'sk' },
  entry('koupit', 'verb', { senses: ['získat věc za peníze'], forms: ['koupil', 'koupím'], synonyms: ['pořídit'] }),
  entry('kupovat', 'verb', { forms: ['kupuji'] }),
  entry('být', 'verb', { senses: ['někde právě existovat'] }),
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

describe('the command that makes the data of the word quizzes', () => {
  let root: string
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'make-words-'))
    await put('lists/cs/vocabulary/nouns.txt', 'maminka, chybějka')
    await put('lists/cs/vocabulary/verbs.txt', 'být, koupit')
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
  const readAll = () => Promise.all(FILES.map(read))
  const run = (...args: string[]) => runFor('cs', ...args)
  const runFor = async (...args: string[]) => {
    const said: string[] = []
    const fetch = vi.fn(() => Promise.reject(new Error('no test touches the network')))
    const code = await runMake({ root, args, languages: WORD_LANGUAGES, fetch, log: (text) => said.push(text), error: (text) => said.push(text) })
    return { code, said, asked: fetch.mock.calls.length }
  }

  it('makes all four files from the exports in the folder, without downloading', async () => {
    const { code, said, asked } = await run()
    expect({ code, asked }).toEqual({ code: 0, asked: 0 })
    expect(said).toContainEqual(expect.stringMatching(/^Using raw-wiktextract-data\.jsonl\.gz, already here, from \d{4}-\d\d-\d\d$/))
    expect(said).toContainEqual(expect.stringMatching(/^Using ces_sentences_detailed\.tsv\.bz2, already here, from \d{4}-\d\d-\d\d$/))

    const mark = { changes: changesMark(CHANGED) }
    const wiktionary = { language: 'cs', source: 'wiktionary' }
    const [facts, definitions, otherForms, exampleSentences] = (await readAll()).map((text) => JSON.parse(text) as unknown)
    expect(facts).toEqual({
      ...wiktionary,
      file: 'word-facts',
      items: [
        { prompt: 'maminka', sourceUrl: 'https://cs.wiktionary.org/wiki/maminka', partsOfSpeech: ['noun'], forms: [], furtherForms: [], synonyms: ['máma', 'matka'], aspectPartners: [] },
        { prompt: 'koupit', sourceUrl: 'https://cs.wiktionary.org/wiki/koupit', partsOfSpeech: ['verb'], forms: ['koupil', 'koupím'], furtherForms: [], synonyms: ['pořídit'], aspectPartners: ['kupovat'] },
      ],
      ...mark,
    })
    expect(definitions).toEqual({
      ...wiktionary,
      file: 'definitions',
      items: [
        { prompt: 'maminka', meanings: [{ partOfSpeech: 'noun', text: 'rodič ženského pohlaví' }] },
        { prompt: 'koupit', meanings: [{ partOfSpeech: 'verb', text: 'získat věc za peníze' }] },
      ],
      ...mark,
    })
    expect(otherForms).toEqual({ ...wiktionary, file: 'other-forms', items: [{ prompt: 'kupovat', forms: ['kupuji'] }], ...mark })
    expect(exampleSentences).toEqual({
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
      ...mark,
    })
  })

  /** The lists and exports of German besides its vocabulary and its dictionary, with these sentences. */
  const putGerman = async (texts: readonly string[]) => {
    await put('lists/de/vocabulary/word-quiz-crude-words.txt', 'mord')
    await put('exports/deu_sentences_detailed.tsv', texts.map((text, i) => `${i + 1}\tdeu\t${text}\tuwe\t2010-01-01 00:00:00\t2010-01-01 00:00:00`).join('\n'))
    await put('exports/user_languages.csv', 'deu\t5\tuwe\t\nces\t5\tjana\t\n')
    execFileSync('bzip2', ['deu_sentences_detailed.tsv'], { cwd: join(root, 'exports') })
    execFileSync('tar', ['-cjf', 'user_languages.tar.bz2', 'user_languages.csv'], { cwd: join(root, 'exports') })
  }

  it('makes the five files of German, from its own exports, with the listed particles as adverbs', async () => {
    await putGerman(['Ich sehe das Haus.', 'Das Haus ist sehr alt.', 'Zwei Häuser stehen leer.'])
    for (const [part, words] of Object.entries({ nouns: 'Haus', verbs: '', adjectives: '', adverbs: 'sehr' })) await put(`lists/de/vocabulary/${part}.txt`, words)
    await put('lists/de/vocabulary/word-quiz-changes.json', JSON.stringify(NO_CHANGES))
    const german = [{ ...entry('Haus', 'noun', { senses: ['ein Gebäude zum Wohnen'], forms: ['Haus[nominative,singular]', 'Häuser[nominative,plural]'] }), tags: ['neuter'] }, entry('sehr', 'particle', { senses: ['in hohem Maße'] })]
    await put('exports/dewiktionary-raw-wiktextract-data.jsonl.gz', gzipSync(german.map((value) => JSON.stringify({ ...value, lang_code: 'de' })).join('\n')))

    expect(await runFor('de')).toMatchObject({ code: 0, asked: 0 })
    expect((await readdir(join(root, 'data'), { recursive: true })).filter((path) => path.endsWith('.json')).sort()).toEqual([
      'de/dewiktionary/definitions.json', 'de/dewiktionary/inflection.json', 'de/dewiktionary/other-forms.json', 'de/dewiktionary/word-facts.json', 'de/tatoeba/example-sentences.json',
    ])
    const [facts, definitions] = await Promise.all(['word-facts', 'definitions'].map(async (file) => JSON.parse(await read(`data/de/dewiktionary/${file}.json`)) as { items: unknown[] }))
    expect(facts!.items).toMatchObject([{ prompt: 'Haus', partsOfSpeech: ['noun'], nouns: [{ genders: ['neuter'] }] }, { prompt: 'sehr', partsOfSpeech: ['adverb'] }])
    expect(definitions!.items).toMatchObject([{ prompt: 'Haus' }, { prompt: 'sehr', meanings: [{ partOfSpeech: 'adverb', text: 'in hohem Maße' }] }])
    const [inflection, exampleSentences] = await Promise.all(['dewiktionary/inflection', 'tatoeba/example-sentences'].map(async (path) => JSON.parse(await read(`data/de/${path}.json`)) as { items: unknown[] }))
    expect(inflection!.items).toEqual([{ prompt: 'Haus', pluralOnly: ['Häuser'] }])
    expect(exampleSentences!.items).toMatchObject([{ prompt: 'Haus', sentences: [{ id: 1, author: 'uwe' }, { id: 3 }, { id: 2 }] }])
  })

  it('writes nothing and names the words while a German noun has neither a gender nor no singular, until it is given one by hand', async () => {
    await putGerman([])
    for (const [part, words] of Object.entries({ nouns: 'Haus, Türkisch, Schwarz', verbs: '', adjectives: '', adverbs: '' })) await put(`lists/de/vocabulary/${part}.txt`, words)
    const senses = ['eine Sache für sich']
    const german = [{ ...entry('Haus', 'noun', { senses }), tags: ['neuter'] }, entry('Türkisch', 'noun', { senses }), { ...entry('Schwarz', 'noun', { senses }), tags: ['neuter'] }, entry('Schwarz', 'noun', { senses })]
    await put('exports/dewiktionary-raw-wiktextract-data.jsonl.gz', gzipSync(german.map((value) => JSON.stringify({ ...value, lang_code: 'de' })).join('\n')))
    const given = (genders: unknown[]) => put('lists/de/vocabulary/word-quiz-changes.json', JSON.stringify({ ...NO_CHANGES, genders }))

    await given([])
    expect(await runFor('de')).toMatchObject({
      code: 1,
      said: expect.arrayContaining([
        'Nothing written, 2 problem(s):',
        '  - data/de/dewiktionary/word-facts.json: "Türkisch": noun 1 must have either a gender or no singular',
        '  - data/de/dewiktionary/word-facts.json: "Schwarz": noun 2 must have either a gender or no singular',
      ]),
    })
    expect(await readdir(root)).not.toContain('data')

    await given(['Türkisch', 'Schwarz'].map((word) => ({ word, gender: 'neuter' })))
    expect((await runFor('de')).code).toBe(0)
    expect((JSON.parse(await read('data/de/dewiktionary/word-facts.json')) as { items: unknown[] }).items).toMatchObject(
      ['Haus', 'Türkisch', 'Schwarz'].map((prompt) => ({ prompt, nouns: [{ genders: ['neuter'] }] })),
    )
  })

  it('reports what each quiz keeps and leaves out', async () => {
    const { said } = await run()
    const [definitions, ofSentences] = ['Words from definitions:', 'Words from sentences:'].map((quiz) => said.indexOf(quiz))
    expect(said.slice(definitions, ofSentences)).toEqual(expect.arrayContaining(['  kept: 2', '  left out: excluded by hand: 1', '  left out: no entry of its own in the export: 1', '  all: 4']))
    expect(said.slice(ofSentences)).toEqual(expect.arrayContaining(['  kept: 1', '  left out: excluded by hand: 1', '  all: 4', 'The export has no entry of: chybějka']))
  })

  it('keeps Tatoeba’s text out of Wikislovník’s files, and the other way round, for the licences', async () => {
    await run()
    for (const path of [FACTS, DEFINITIONS, OTHER_FORMS]) expect(await read(path), path).not.toMatch(/sentences"|stůl/)
    expect(await read(SENTENCES)).not.toMatch(/kupovat|sourceUrl|peníze/)
  })

  it('makes the same files again from the same inputs, and leaves nothing else behind', async () => {
    await run()
    const first = await readAll()
    expect((await run()).code).toBe(0)
    expect(await readAll()).toEqual(first)
    expect((await readdir(root)).sort()).toEqual(['data', 'exports', 'lists'])
  })

  it('writes none of the files and says why when a change for either quiz matches nothing, or a list is missing or cannot be read', async () => {
    await run()
    const before = await readAll()
    const excludedFromDefinitions = ['koupit'] // Would change three of the files, were it not for the other change.
    const refused = async (change: Record<string, unknown>, problem: string) => {
      await put(CHANGES, changes({ excludedFromDefinitions, ...change }))
      expect(await run()).toMatchObject({ code: 1, said: expect.arrayContaining(['Nothing written, 1 problem(s):', `  - ${CHANGES}: ${problem}`]) })
      expect(await readAll()).toEqual(before)
    }
    await refused({ excludedFromSentences: ['koupiti'] }, 'excludedFromSentences: koupiti is not a word of the vocabulary')
    await refused({ excludedSentences: [99] }, 'excludedSentences: no word would have the sentence 99')
    await refused({ synonyms: [{ word: 'být', add: ['existovat'] }] }, 'synonyms: být is not a word that a word quiz has')

    await put(CHANGES, '{')
    expect(await run()).toMatchObject({ code: 1, said: ['Nothing written, 1 problem(s):', `  - ${CHANGES}: not valid JSON`] })
    await rm(join(root, 'lists/cs/vocabulary/word-quiz-crude-words.txt'))
    await put(CHANGES, changes())
    expect(await run()).toMatchObject({ code: 1, said: ['Nothing written, 1 problem(s):', '  - lists/cs/vocabulary/word-quiz-crude-words.txt: missing'] })
    expect(await readAll()).toEqual(before)
  })

  it('writes the report for the review of both quizzes where it is told to, and refuses arguments it does not know', async () => {
    expect((await run('--review', join(root, 'review.md'))).code).toBe(0)
    const report = await read('review.md')
    expect(report).toMatch(/## Words from definitions\n[^#]*\| kept \| 2 \|/)
    expect(report).toMatch(/## Words from sentences\n[^#]*\| kept \| 1 \|/)
    expect((await run('--review')).code).toBe(2)
    expect((await run('--force')).code).toBe(2)
  })

  it('is run by the npm script that check-data names, for each learned language', async () => {
    const { scripts } = JSON.parse(await readFile(join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json'), 'utf8')) as { scripts: Record<string, string> }
    for (const [id, { command }] of Object.entries(WORD_LANGUAGES)) expect(scripts[command.replace('npm run ', '')]).toBe(`tsx scripts/make-word-quizzes.ts ${id}`)
  })
})
