// Lives in scripts/ rather than src/: it checks the scraper's adapters too, which src/ must never import.
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { JOINS } from '../src/datasets/joins'
import { loadDataset } from '../src/datasets/load'
import { poolKey, type Pool } from '../src/datasets/pool'
import { LANGUAGES } from '../src/languages'
import { UI_LANGUAGES } from '../src/i18n'
import { QUIZ_GROUPS, QUIZ_TYPES } from '../src/quizzes'
import { defaultPool } from '../src/selection'
import { SOURCES, type Source } from '../src/sources'
import { ADAPTERS, SCRAPER_SOURCES } from '../scraper/harness/registry'
import { WORD_RULES } from '../src/quizzes/word/word-rules'
import { CZECH_ADJECTIVE_LIST } from '../src/quizzes/sentence/joins.cs'
import { JOIN_CHECKS } from './joins'
import { CZECH_PRUNE } from './joins/adjective-noun-declension'
import { WORD_LANGUAGES } from './words/languages'
import { CHECK_DATA, SENTENCE_REPORTS } from './report-sentences'

const duplicates = (values: string[]) => values.filter((value, i) => values.indexOf(value) !== i)

/** The npm scripts of package.json, by name. */
function npmScripts(): Record<string, string> {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  return (JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { scripts: Record<string, string> }).scripts
}

describe('registries', () => {
  it('have unique ids', () => {
    expect(duplicates(LANGUAGES.map((l) => l.id))).toEqual([])
    expect(duplicates(SOURCES.map((s) => s.id))).toEqual([])
    expect(duplicates(QUIZ_TYPES.map((q) => q.id))).toEqual([])
  })

  it('give each quiz type unique meter ids', () => {
    for (const quizType of QUIZ_TYPES) expect(duplicates(quizType.meters.map((m) => m.id)), quizType.id).toEqual([])
  })

  it('put every quiz type in a quiz group', () => {
    const groupIds: string[] = QUIZ_GROUPS.map((group) => group.id)
    for (const quizType of QUIZ_TYPES) expect(groupIds, quizType.id).toContain(quizType.group)
  })

  it('give every quiz type a main meter that is one of its meters: the answers, or the sentences where a round asks two', () => {
    for (const quizType of QUIZ_TYPES) expect(quizType.meters.map((m) => m.id), quizType.id).toContain(quizType.mainMeter)
    expect(Object.fromEntries(QUIZ_TYPES.map((quizType) => [quizType.id, quizType.mainMeter]))).toMatchObject({
      'verb-present-tense': 'cells',
      'noun-declension': 'cells',
      numerals: 'numbers',
      'personal-pronoun-declension': 'pronouns',
      'word-from-definitions': 'words',
      'word-from-sentences': 'words',
      'adjective-noun-declension': 'sentences',
      'demonstrative-noun-declension': 'sentences',
      'possessive-noun-declension': 'sentences',
    })
  })

  it('give every note a quiz type adds to the typing shortcuts a text in each UI language', () => {
    for (const quizType of QUIZ_TYPES) {
      for (const note of quizType.shortcutNotes ?? []) {
        for (const uiLanguage of UI_LANGUAGES) expect(quizType.texts[uiLanguage][note], `${quizType.id} ${uiLanguage} ${note}`).toBeTruthy()
      }
    }
  })

  it('give every note a quiz type adds to its intro for a learned language that is provided a text in each UI language', () => {
    for (const { id, introNotes = {}, texts } of QUIZ_TYPES) {
      for (const [language, notes] of Object.entries(introNotes)) {
        expect(SOURCES.some(({ provides }) => provides.some((provided) => provided.language === language && provided.quizType === id)), `${id} ${language}`).toBe(true)
        for (const note of notes) for (const uiLanguage of UI_LANGUAGES) expect(texts[uiLanguage][note], `${id} ${uiLanguage} ${note}`).toBeTruthy()
      }
    }
  })

  it('have every provides entry name an existing language and quiz type', () => {
    const languageIds = new Set(LANGUAGES.map((l) => l.id))
    const quizTypeIds = new Set(QUIZ_TYPES.map((q) => q.id))
    for (const source of SOURCES) {
      for (const { language, quizType } of source.provides) {
        expect(languageIds.has(language), `${source.id} provides unknown language ${language}`).toBe(true)
        expect(quizTypeIds.has(quizType), `${source.id} provides unknown quiz type ${quizType}`).toBe(true)
      }
    }
  })

  it('give a source at most one dataset per language and quiz type', () => {
    for (const source of SOURCES) {
      expect(duplicates(source.provides.map((p) => `${p.language}/${p.quizType}`)), source.id).toEqual([])
    }
  })

  it('use ids that are safe as folder and file names', () => {
    const safe = /^[a-z0-9]+(-[a-z0-9]+)*$/
    for (const id of [...LANGUAGES, ...SOURCES, ...QUIZ_TYPES].map((entry) => entry.id)) expect(id).toMatch(safe)
  })

  it('open the page on a pool that exists', () => {
    const pool = defaultPool({ languages: LANGUAGES, sources: SOURCES, quizTypes: QUIZ_TYPES })
    expect(pool).toEqual({ language: 'cs', source: 'prirucka', quizType: 'verb-present-tense' })
  })
})

describe('scraper registry', () => {
  /** The pool of one `provides` entry of a source. */
  const poolOf = (source: Source, entry: Source['provides'][number]): Pool => ({
    language: entry.language,
    source: source.id,
    quizType: entry.quizType,
  })

  it('has every non-manual provides entry produced by an adapter, and every adapter by a provides entry', () => {
    const provided = SOURCES.flatMap((source) => source.provides.filter((entry) => !entry.manual).map((entry) => poolKey(poolOf(source, entry))))
    const adapted = ADAPTERS.map(poolKey)
    expect(provided.filter((entry) => !adapted.includes(entry)), 'provided without an adapter').toEqual([])
    const declared = SOURCES.flatMap((source) => source.provides.map((entry) => poolKey(poolOf(source, entry))))
    expect(adapted.filter((entry) => !declared.includes(entry)), 'adapters without a provides entry').toEqual([])
  })

  it('has one adapter per dataset, and each one in its own source', () => {
    expect(duplicates(ADAPTERS.map(poolKey))).toEqual([])
    for (const source of SCRAPER_SOURCES) {
      for (const adapter of source.adapters) expect(adapter.source, source.id).toBe(source.id)
    }
  })

  it('has a request policy for registered sources only, once each', () => {
    const sourceIds = SOURCES.map((s) => s.id)
    expect(SCRAPER_SOURCES.map((s) => s.id).filter((id) => !sourceIds.includes(id))).toEqual([])
    expect(duplicates(SCRAPER_SOURCES.map((s) => s.id))).toEqual([])
  })
})

describe('joins', () => {
  const provided = SOURCES.flatMap((source) => source.provides.map((entry) => ({ ...entry, key: poolKey({ ...entry, source: source.id }) })))

  it('are one for each dataset provided with joined delivery, exactly, and no other dataset', () => {
    const joined = provided.filter((entry) => entry.delivery.kind === 'joined').map((entry) => entry.key)
    expect(JOINS.map((join) => poolKey(join.pool)).sort()).toEqual(joined.sort())
    expect(duplicates(JOINS.map((join) => poolKey(join.pool)))).toEqual([])
  })

  it('make datasets that no adapter makes (manual), from datasets with a file (bundled)', () => {
    const keysOf = (test: (entry: (typeof provided)[number]) => boolean) => provided.filter(test).map((entry) => entry.key)
    expect(keysOf((entry) => entry.delivery.kind === 'joined' && !entry.manual)).toEqual([])
    const bundled = keysOf((entry) => entry.delivery.kind === 'bundled')
    expect(JOINS.flatMap((join) => join.datasets.map(poolKey)).filter((key) => !bundled.includes(key))).toEqual([])
  })

  it('read join files of registered sources, under names that no quiz type has', () => {
    const files = JOINS.flatMap((join) => join.files ?? [])
    expect(files.map(({ source }) => source).filter((id) => !SOURCES.some((source) => source.id === id))).toEqual([])
    expect(files.map(({ file }) => file).filter((name) => QUIZ_TYPES.some((quizType) => quizType.id === name))).toEqual([])
  })

  it('are each checked by check-data, once', () => {
    expect(JOIN_CHECKS.map((entry) => entry.join)).toEqual(JOINS)
  })
})

describe('the learned languages of the word quizzes', () => {
  it('have their data made and checked by the rules that the page has, for joins that are registered', () => {
    for (const [id, { entries, definitions, sentences }] of Object.entries(WORD_LANGUAGES)) {
      const rules = WORD_RULES[id]!
      expect(entries, id).toMatchObject(rules)
      for (const join of [definitions, ...(sentences ? [sentences.join] : [])]) {
        expect(join.pool.language, id).toBe(id)
        expect(join.rules, id).toBe(rules)
        expect(JOINS).toContain(join)
      }
    }
  })

  it('take their particles from a file of their vocabulary, if they have any', () => {
    for (const [id, { particles, vocabulary }] of Object.entries(WORD_LANGUAGES)) {
      if (particles !== undefined) expect(vocabulary, id).toContain(particles)
    }
  })
})

describe('the reports of the sentence quizzes', () => {
  /** What an npm script that prints the report of a learned language runs. */
  const reportOf = (language: string) => `tsx scripts/report-sentences.ts ${language}`

  it('each have an npm script, which runs scripts/report-sentences.ts on their learned language, and no such script is without a report', () => {
    const run = Object.values(npmScripts()).filter((script) => script.includes('scripts/report-sentences.ts'))
    expect([...run].sort()).toEqual(Object.keys(SENTENCE_REPORTS).map(reportOf).sort())
  })

  it('name the npm script that checks the data, which says why an entry cannot be read and checks a pruned list', () => {
    expect(npmScripts()[CHECK_DATA.replace('npm run ', '')]).toBe('tsx scripts/check-data.ts')
  })

  it('have the npm script that the prune command of the Czech adjectives with nouns names, with --prune, for the list it is about', () => {
    const script = /^npm run (\S+) -- --prune$/.exec(CZECH_PRUNE)?.[1]
    expect(script, CZECH_PRUNE).toBeDefined()
    expect(npmScripts()[script!], CZECH_PRUNE).toBe(reportOf('cs'))
    expect(SENTENCE_REPORTS.cs).toMatchObject({ adjectiveList: CZECH_ADJECTIVE_LIST })
  })
})

describe('data delivery', () => {
  it('has no source that uses a delivery kind without a loader', () => {
    for (const source of SOURCES) {
      for (const { language, quizType, delivery } of source.provides) {
        expect(delivery.kind, `${source.id} ${language}/${quizType}`).toMatch(/^(bundled|joined)$/)
      }
    }
  })

  // It loads every dataset, which takes seconds while the other test files run.
  it('gives the items of every provided pool, from its file or from the inputs of its join, all of them bundled', async () => {
    for (const source of SOURCES) {
      for (const { language, quizType } of source.provides) {
        const pool = { language, source: source.id, quizType }
        const data = await loadDataset(pool)
        expect({ language: data.language, source: data.source, quizType: data.quizType }, poolKey(pool)).toEqual(pool)
        expect(data.items.length, poolKey(pool)).toBeGreaterThan(0)
      }
    }
  }, 30_000)
})
