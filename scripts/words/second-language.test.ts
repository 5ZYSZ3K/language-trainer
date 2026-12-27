import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { definitionsJoin } from '../../src/quizzes/word-from-definitions/join'
import { sentencesJoin } from '../../src/quizzes/word-from-sentences/join'
import { madeUpRules } from '../../src/quizzes/word/test-support'
import { readFilesBelow } from '../joins/check'
import { runMake } from '../make-word-quizzes'
import { wordCheckOf } from './check'
import type { WordLanguage } from './language'
import { NO_CHANGES } from './test-support'
import { outOfUseBy } from './wiktionary'

// A made-up learned language brings its own rules, exports, lists and join files to the command and to check-data, and
// nothing Czech is read or changed for it.

const file = (name: string, source = 'made-up') => ({ language: 'qq', source, file: name })
const facts = file('word-facts')

/** The language with words from definitions only: no aspect partners, no sentences. */
const definitionsOnly: WordLanguage = {
  command: 'npm run make:qq:word-quizzes',
  changes: 'qq/vocabulary/changes.json',
  dictionary: { file: 'qq-entries.jsonl', url: 'https://exports.test/qq-entries.jsonl' },
  entries: {
    ...madeUpRules,
    code: 'qq',
    // A diminutive, or a form with `eks-`, is no form of the word.
    adapt: (entry) => ({
      ...entry,
      forms: entry.forms?.filter(({ form, tags = [] }) => !tags.includes('diminutive') && !form.startsWith('eks-')),
    }),
    entryUrl: (word) => `https://words.test/${word.replace(' ', '_')}`,
    meaningsIn: ({ senses = [] }) =>
      senses.map((sense) => {
        const outOfUse = outOfUseBy({ archaic: /^malnova$/ })(sense)
        return { text: sense.glosses!.join(' '), ...(outOfUse.length > 0 && { outOfUse }) }
      }),
    inflectionOf: (definition) => /^formo de (.+)$/.exec(definition)?.slice(1),
    spellingsOf: (text) => [text],
    outOfUseOf: outOfUseBy({ archaic: /^malnova$/ }),
  },
  particles: 'qq/vocabulary/adverbs.txt',
  definitions: definitionsJoin({ language: 'qq', source: 'made-up', facts, definitions: file('definitions') }, madeUpRules),
}

const withSentences: WordLanguage = {
  ...definitionsOnly,
  sentences: {
    join: sentencesJoin({ language: 'qq', source: 'tatoeba', facts, otherForms: file('other-forms'), sentences: file('example-sentences', 'tatoeba') }, madeUpRules),
    export: { file: 'qqq_sentences.tsv', url: 'https://exports.test/qqq_sentences.tsv' },
    code: 'qqq',
    crudeWords: 'qq/vocabulary/crude.txt',
    wordFamily: () => (word) => word === 'rompiĝo',
  },
}

const entries = [
  { word: 'lomi ka', lang_code: 'qq', pos: 'verb', senses: [{ glosses: ['lomi ion en du partojn'] }, { glosses: ['malaperi de tie'], raw_tags: ['malnova'] }], forms: [{ form: 'lomas ka' }, { form: 'lometi', tags: ['diminutive'] }, { form: 'eks-lomu' }, { form: 'lomis ka', tags: ['archaic'] }], synonyms: [{ word: 'rompi ka' }] },
  { word: 'lomi ka', lang_code: 'qq', pos: 'particle', senses: [{ glosses: ['[1] kiel partiklo'] }] },
  { word: 'lomi ka', lang_code: 'cs', pos: 'noun', senses: [{ glosses: ['alia lingvo'] }] },
  { word: 'rompi ka', lang_code: 'qq', pos: 'verb', forms: [{ form: 'rompas ka' }] },
  { word: 'tre', lang_code: 'qq', pos: 'particle', senses: [{ glosses: ['en alta grado'] }] },
  // Its form too, but this entry only says so.
  { word: 'lomos', lang_code: 'qq', pos: 'verb', senses: [{ glosses: ['formo de lomi ka'] }] },
]
const sentences = [
  'Li lomas ka la panon.', 'Mi volas ofte lomi ka.', 'Ŝi lomas ka la branĉon.',
  'Li lomas se la panon.', // Without its particle.
  'Ni lomas ka nefikan muron.', // Czech would take `nefikan` for the negative of a crude word.
  'Li lomas ka kruelan muron.', 'La rompiĝo lomas ka ĝin.',
]

describe('a second learned language', () => {
  let root: string
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'second-language-'))
    for (const [part, words] of Object.entries({ nouns: '', verbs: 'lomi ka', adjectives: '', adverbs: 'lomi ka, tre, manko' })) await put(`lists/qq/vocabulary/${part}.txt`, words)
    await put('lists/qq/vocabulary/changes.json', JSON.stringify(NO_CHANGES))
    await put('exports/qq-entries.jsonl', entries.map((entry, i) => (i % 2 ? JSON.stringify(entry) : JSON.stringify(entry).replaceAll('":', '": '))).join('\n'))
  })
  afterEach(() => rm(root, { recursive: true }))

  const put = async (path: string, content: string) => {
    await mkdir(dirname(join(root, path)), { recursive: true })
    await writeFile(join(root, path), content)
  }
  const itemsOf = async (path: string) => (JSON.parse(await readFile(join(root, 'data/qq', path), 'utf8')) as { items: unknown[] }).items
  const run = async (language: WordLanguage, ...args: string[]) => {
    const said: string[] = []
    const code = await runMake({ root, args, languages: { qq: language }, fetch: () => Promise.reject(new Error('no test touches the network')), log: (text) => said.push(text), error: (text) => said.push(text) })
    return { code, said: said.join('\n') }
  }
  const check = async (language: WordLanguage) => {
    const { check: problemsIn, lists } = wordCheckOf(language)
    const paths = (await readdir(join(root, 'data'), { recursive: true })).filter((path) => path.endsWith('.json'))
    return problemsIn({ data: await readFilesBelow(join(root, 'data'), paths), lists: await readFilesBelow(join(root, 'lists'), lists) })
  }

  it('may have words from definitions only, with its own exports, lists, join files and rules', async () => {
    const { code, said } = await run(definitionsOnly, 'qq', '--review', join(root, 'review.md'))
    expect({ code, said }).toMatchObject({ code: 0, said: expect.stringContaining('The export has no entry of: manko') })
    expect(said).not.toContain('sentences')
    expect(await readFile(join(root, 'review.md'), 'utf8')).not.toContain('sentences')
    expect((await readdir(join(root, 'data/qq/made-up'))).sort()).toEqual(['definitions.json', 'word-facts.json'])
    expect(await itemsOf('made-up/word-facts.json')).toEqual([
      { prompt: 'lomi ka', sourceUrl: 'https://words.test/lomi_ka', partsOfSpeech: ['verb', 'adverb'], forms: ['lomas'], furtherForms: ['lomis'], synonyms: ['rompi ka'], aspectPartners: [] },
      { prompt: 'tre', sourceUrl: 'https://words.test/tre', partsOfSpeech: ['adverb'], forms: [], furtherForms: [], synonyms: [], aspectPartners: [] },
    ])
    expect(await itemsOf('made-up/definitions.json')).toEqual([
      { prompt: 'lomi ka', meanings: [{ partOfSpeech: 'verb', text: 'lomi ion en du partojn' }, { partOfSpeech: 'verb', text: 'malaperi de tie', outOfUse: ['archaic'] }, { partOfSpeech: 'adverb', text: '[3] kiel partiklo' }] },
      { prompt: 'tre', meanings: [{ partOfSpeech: 'adverb', text: 'en alta grado' }] },
    ])
    expect(await check(definitionsOnly)).toEqual([])
  })

  it('has its changes checked against its own quizzes, and is told its own command', async () => {
    await run(definitionsOnly, 'qq')
    await put('lists/qq/vocabulary/changes.json', JSON.stringify({ ...NO_CHANGES, excludedSentences: [1] }))
    expect(await check(definitionsOnly)).toContain('lists/qq/vocabulary/changes.json: has changed since data/qq/made-up/definitions.json was made. Run: npm run make:qq:word-quizzes')
    expect(await run(definitionsOnly, 'qq')).toMatchObject({ code: 1, said: expect.stringContaining('excludedSentences: the language has no words from sentences') })
  })

  it('is told of a word with facts that its one quiz does not have', async () => {
    await run(definitionsOnly, 'qq')
    const path = 'data/qq/made-up/definitions.json'
    const made = JSON.parse(await readFile(join(root, path), 'utf8')) as { items: { prompt: string }[] }
    await put(path, JSON.stringify({ ...made, items: made.items.filter(({ prompt }) => prompt !== 'tre') }))
    expect(await check(definitionsOnly)).toEqual(['data/qq/made-up/word-facts.json: no word quiz has tre. Run: npm run make:qq:word-quizzes'])
  })

  it('may have words from sentences too, chosen by its own rules', async () => {
    await put('lists/qq/vocabulary/crude.txt', 'fikan, kruel*')
    await put('exports/qqq_sentences.tsv', sentences.map((text, i) => `${i + 1}\tqqq\t${text}\tana`).join('\n'))
    await put('exports/user_languages.csv', 'qqq\t5\tana\t\nces\t5\tjana\t\n')
    execFileSync('tar', ['-cjf', 'user_languages.tar.bz2', 'user_languages.csv'], { cwd: join(root, 'exports') })
    expect(await run(withSentences, 'qq')).toMatchObject({ code: 0, said: expect.stringContaining('Words from sentences:') })
    const [word] = (await itemsOf('tatoeba/example-sentences.json')) as { sentences: { id: number }[] }[]
    expect(word!.sentences.map(({ id }) => id).sort()).toEqual([1, 2, 3, 5])
    expect(await itemsOf('made-up/other-forms.json')).toEqual([{ prompt: 'rompi ka', forms: ['rompas'] }])
    expect(await check(withSentences)).toEqual([])
  })

  it('is one of those that the command knows, and any other is refused', async () => {
    for (const args of [[], ['cs'], ['constructor']]) expect(await run(definitionsOnly, ...args)).toMatchObject({ code: 2, said: expect.stringContaining('one of: qq') })
    expect(await run(definitionsOnly, 'qq', '--force')).toMatchObject({ code: 2, said: expect.stringContaining('npm run make:qq:word-quizzes') })
  })
})
