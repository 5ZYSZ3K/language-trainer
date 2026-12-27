import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { QUIZ_TYPES, type QuizType } from '../src/quizzes'
import { SOURCES, type Credits, type Source } from '../src/sources'
import { checkCredits, checkData, checkJoins, checkSourceMaterial, readDataFiles, runCheckData } from './check-data'
import { JOIN_CHECKS } from './joins'
import type { JoinCheck } from './joins/check'
import { WORD_CHECKS, type WordCheck } from './words/check'

/** A made-up quiz type whose items are `{ n: number }`, so that these tests do not depend on a real contract. */
const numbers: QuizType<unknown> = {
  id: 'numbers',
  group: 'word-forms',
  contract: {
    validateItem: (value) => ((value as { n?: unknown } | null)?.n === undefined ? ['n is missing'] : typeof (value as { n: unknown }).n === 'number' ? [] : ['n must be a number']),
    keyOf: (item) => String((item as { n: number }).n),
  },
  meters: [{ id: 'answers', label: 'meter.answers' }],
  mainMeter: 'answers',
  texts: { en: { title: '', name: '', intro: '', empty: '' }, cs: { title: '', name: '', intro: '', empty: '' }, de: { title: '', name: '', intro: '', empty: '' } },
  mount: () => ({ applyTexts: () => {} }),
}
const credits: Credits = { en: ['Made up.'], cs: ['Vymyšleno.'], de: ['Ausgedacht.'] }
type Provided = Source['provides'][number]
/** A made-up source. Its datasets have the credits above, unless they come with their own. */
const source = (id: string, provides: readonly (Omit<Provided, 'credits'> & Partial<Pick<Provided, 'credits'>>)[]): Source => ({
  id,
  name: id,
  url: `https://${id}.test/`,
  trust: 'trusted',
  terms: { en: [], cs: [], de: [] },
  provides: provides.map((entry) => ({ credits, ...entry })),
})
const bundled = { kind: 'bundled' } as const
const registries = {
  sources: [source('alpha', [{ language: 'cs', quizType: 'numbers', delivery: bundled }])],
  quizTypes: [numbers],
}

const file = (items: unknown[], head: Record<string, unknown> = {}) =>
  JSON.stringify({ language: 'cs', source: 'alpha', quizType: 'numbers', items, ...head })
const OK_PATH = 'cs/alpha/numbers.json'
const run = (files: Record<string, string>, regs = registries) => checkData(regs, files)

describe('checkData', () => {
  it('has no problems for a dataset that satisfies its contract, and counts its items', () => {
    expect(run({ [OK_PATH]: file([{ n: 1 }, { n: 2 }]) })).toEqual({ problems: [], items: 2 })
  })

  it('reports a bundled dataset without a file', () => {
    const { problems } = run({})
    expect(problems.join('\n')).toMatch(/data\/cs\/alpha\/numbers\.json.*missing/)
  })

  it('does not require a file for a dataset with another delivery, but checks one that exists', () => {
    const regs = {
      ...registries,
      sources: [
        source('alpha', [
          { language: 'cs', quizType: 'numbers', delivery: bundled },
          { language: 'de', quizType: 'numbers', delivery: { kind: 'github' } },
        ]),
      ],
    }
    expect(run({ [OK_PATH]: file([{ n: 1 }]) }, regs).problems).toEqual([])
    const withBadFile = run({ [OK_PATH]: file([{ n: 1 }]), 'de/alpha/numbers.json': file([{ n: 'x' }], { language: 'de' }) }, regs)
    expect(withBadFile.problems.join('\n')).toMatch(/de\/alpha\/numbers\.json.*item 1.*n must be a number/)
  })

  it('reports a file for a joined dataset, which has none, and a joined dataset whose quiz type is not registered', () => {
    const joined = { kind: 'joined' } as const
    const regs = {
      ...registries,
      sources: [...registries.sources, source('beta', [{ language: 'cs', quizType: 'numbers', delivery: joined }, { language: 'cs', quizType: 'words', delivery: joined }])],
    }
    expect(run({ [OK_PATH]: file([{ n: 1 }]) }, regs).problems).toEqual(['cs/beta/words: quiz type "words" is not registered'])
    expect(run({ [OK_PATH]: file([{ n: 1 }]), 'cs/beta/numbers.json': file([{ n: 1 }], { source: 'beta' }) }, regs).problems).toEqual([
      'cs/beta/words: quiz type "words" is not registered',
      'data/cs/beta/numbers.json: must not be there: beta provides it with joined delivery, so its join makes it',
    ])
  })

  it('reports files that no source provides, whatever they are', () => {
    const files = { [OK_PATH]: file([{ n: 1 }]), 'cs/beta/numbers.json': file([]), 'cs/alpha/notes.txt': 'x', 'stray.json': '{}' }
    const text = run(files).problems.join('\n')
    expect(text).toMatch(/data\/cs\/beta\/numbers\.json.*not provided by any source/)
    expect(text).toMatch(/data\/cs\/alpha\/notes\.txt.*not provided by any source/)
    expect(text).toMatch(/data\/stray\.json.*not provided by any source/)
  })

  it('wants the notice of a source with a licence beside its datasets, and takes it for no dataset', () => {
    const licensed = { ...registries, sources: registries.sources.map((alpha) => ({ ...alpha, license: { name: 'CC BY-SA 4.0', url: 'https://licence.test/' } })) }
    const files = { [OK_PATH]: file([{ n: 1 }]), 'cs/alpha/LICENSE.md': 'where it comes from' }
    expect(run(files, licensed)).toEqual({ problems: [], items: 1 })
    expect(run({ [OK_PATH]: file([{ n: 1 }]) }, licensed).problems).toEqual(['data/cs/alpha/LICENSE.md: missing, but the data of alpha is under CC BY-SA 4.0, which asks for a notice'])
    expect(run({ ...files, 'cs/alpha/LICENSE.md': ' ' }, licensed).problems).toHaveLength(1)
    expect(run(files).problems).toEqual(['data/cs/alpha/LICENSE.md: not provided by any source'])
  })

  it('accepts beside the datasets of a source without a licence a notice that says so, and only there', () => {
    const files = { [OK_PATH]: file([{ n: 1 }]), 'cs/alpha/NOTICE.md': 'no licence' }
    expect(run(files)).toEqual({ problems: [], items: 1 })
    const licensed = { ...registries, sources: registries.sources.map((alpha) => ({ ...alpha, license: { name: 'CC0', url: 'https://licence.test/' } })) }
    expect(run({ ...files, 'cs/alpha/LICENSE.md': 'where it comes from' }, licensed).problems).toEqual(['data/cs/alpha/NOTICE.md: not provided by any source'])
  })

  it.each([
    ['language', { language: 'de' }],
    ['source', { source: 'beta' }],
    ['quizType', { quizType: 'words' }],
  ])('reports an envelope whose %s differs from the file location', (field, head) => {
    const text = run({ [OK_PATH]: file([{ n: 1 }], head) }).problems.join('\n')
    expect(text).toMatch(new RegExp(`data/cs/alpha/numbers\\.json.*${field}`))
  })

  describe('of a join file, which belongs to no pool', () => {
    const join = { pool: { language: 'cs', source: 'alpha', quizType: 'joined' }, datasets: [], files: [{ language: 'cs', source: 'beta', file: 'extra' }], lists: [], make: () => [] }
    const license = { name: 'CC BY 2.0 FR', url: 'https://licence.test/' }
    const regs = { ...registries, sources: [...registries.sources, { ...source('beta', []), license }] }
    const extra = (head: Record<string, unknown> = {}) => JSON.stringify({ language: 'cs', source: 'beta', file: 'extra', items: [{}], ...head })
    const check = (files: Record<string, string>) => checkData(regs, { [OK_PATH]: file([{ n: 1 }]), ...files }, [join])

    it('takes it as the join’s, and does not count its items', () => {
      expect(check({ 'cs/beta/extra.json': extra(), 'cs/beta/LICENSE.md': 'By others.' })).toEqual({ problems: [], items: 1 })
    })

    it('reports an envelope that does not match its place', () => {
      expect(check({ 'cs/beta/extra.json': extra({ file: 'other' }), 'cs/beta/LICENSE.md': 'By others.' }).problems).toEqual([
        'data/cs/beta/extra.json: file is "other" but the file location says "extra"',
      ])
    })

    it('wants the notice of its source’s licence beside it, though that source has no dataset with a file', () => {
      expect(check({ 'cs/beta/extra.json': extra() }).problems).toEqual(['data/cs/beta/LICENSE.md: missing, but the data of beta is under CC BY 2.0 FR, which asks for a notice'])
    })
  })

  it('reports a file that is not valid JSON', () => {
    expect(run({ [OK_PATH]: '{"language":' }).problems.join('\n')).toMatch(/numbers\.json.*not valid JSON/)
  })

  it('reports a file that is not a JSON object', () => {
    expect(run({ [OK_PATH]: '[]' }).problems[0]).toBe('data/cs/alpha/numbers.json: must be a JSON object with language, source, quizType and items')
  })

  it('reports an envelope without an items list', () => {
    expect(run({ [OK_PATH]: JSON.stringify({ language: 'cs', source: 'alpha', quizType: 'numbers' }) }).problems.join('\n')).toMatch(
      /numbers\.json.*items must be a list/,
    )
  })

  it('reports every item that violates the contract, with its number and the contract\'s own message', () => {
    const { problems } = run({ [OK_PATH]: file([{ n: 1 }, { n: 'two' }, {}, { n: 4 }]) })
    expect(problems).toEqual([
      'data/cs/alpha/numbers.json: item 2: n must be a number',
      'data/cs/alpha/numbers.json: item 3: n is missing',
    ])
  })

  it('reports a valid item whose key repeats an earlier one, but does not key an invalid item', () => {
    const { problems } = run({ [OK_PATH]: file([{ n: 1 }, { n: 2 }, { n: 1 }, {}, {}]) })
    expect(problems).toEqual([
      'data/cs/alpha/numbers.json: item 3: repeats the key "1" of an earlier item',
      'data/cs/alpha/numbers.json: item 4: n is missing',
      'data/cs/alpha/numbers.json: item 5: n is missing',
    ])
  })

  it('reports an empty site: no dataset holds any item', () => {
    const { problems } = run({ [OK_PATH]: file([]) })
    expect(problems.join('\n')).toMatch(/no dataset holds any item/)
  })

  it('accepts a dataset with zero items as long as another one has items', () => {
    const regs = {
      ...registries,
      sources: [source('alpha', [{ language: 'cs', quizType: 'numbers', delivery: bundled }]), source('beta', [{ language: 'cs', quizType: 'numbers', delivery: bundled }])],
    }
    const files = { [OK_PATH]: file([{ n: 1 }]), 'cs/beta/numbers.json': file([], { source: 'beta' }) }
    expect(run(files, regs)).toEqual({ problems: [], items: 1 })
  })

  it('does not call a dataset with only invalid items empty', () => {
    const { problems } = run({ [OK_PATH]: file([{}]) })
    expect(problems.join('\n')).not.toMatch(/no dataset holds any item/)
  })

  it('lists all problems at once instead of stopping at the first', () => {
    const regs = {
      ...registries,
      sources: [source('alpha', [{ language: 'cs', quizType: 'numbers', delivery: bundled }, { language: 'de', quizType: 'numbers', delivery: bundled }])],
    }
    const { problems } = run({ [OK_PATH]: file([{ n: 'x' }]), 'cs/stray/numbers.json': '{}' }, regs)
    expect(problems).toEqual([
      'data/de/alpha/numbers.json: missing, but alpha provides it with bundled delivery',
      'data/cs/alpha/numbers.json: item 1: n must be a number',
      'data/cs/stray/numbers.json: not provided by any source',
    ])
  })

  it('reports a dataset whose quiz type is not registered', () => {
    const regs = { ...registries, sources: [source('alpha', [{ language: 'cs', quizType: 'words', delivery: bundled }])] }
    const text = run({ 'cs/alpha/words.json': file([{ n: 1 }], { quizType: 'words' }) }, regs).problems.join('\n')
    expect(text).toMatch(/words\.json.*quiz type "words" is not registered/)
  })
})

describe('checkCredits', () => {
  /** The problems of a source `alpha` whose one dataset has these credits. */
  const check = (given: unknown, more: Partial<Source> = {}) =>
    checkCredits([{ ...source('alpha', [{ language: 'cs', quizType: 'numbers', delivery: bundled, credits: given as Credits }]), ...more }], [])

  it('has no problems when every pool has its credits in every UI language', () => {
    expect(check(credits)).toEqual([])
  })

  it('reports a pool without credits', () => {
    expect(check(undefined)).toEqual(['cs/alpha/numbers: has no credits'])
  })

  it('reports a UI language that the credits lack, or have no text in', () => {
    expect(check({ en: credits.en, de: credits.de })).toEqual(['cs/alpha/numbers: has no credits in the UI language cs'])
    expect(check({ en: [], cs: [' ', { text: '', url: 'https://alpha.test/' }], de: credits.de })).toEqual([
      'cs/alpha/numbers: has no credits in the UI language en',
      'cs/alpha/numbers: has no credits in the UI language cs',
    ])
  })

  describe('of a source with a licence', () => {
    const license = { name: 'CC BY-SA 4.0', url: 'https://licence.test/' }
    const alpha = { text: 'Alpha', url: 'https://alpha.test/' }
    const licence = { text: 'CC BY-SA 4.0', url: 'https://licence.test/' }
    const full = ['From ', alpha, ', ', licence, '.']

    it('has no problems when the credits link the source, and name and link its licence, in every UI language', () => {
      expect(check({ en: full, cs: full, de: full }, { license })).toEqual([])
    })

    it('reports a licence that is not named, or named but not linked, in a UI language', () => {
      const problem = 'cs/alpha/numbers: the credits in the UI language cs do not name and link CC BY-SA 4.0, the licence of alpha'
      for (const cs of [['Z ', alpha], ['Z ', alpha, ', CC BY-SA 4.0'], ['Z ', alpha, ', ', { ...licence, text: 'licence' }], ['Z ', alpha, ', ', { ...licence, url: 'https://other.test/' }]]) {
        expect(check({ en: full, cs, de: full }, { license }), JSON.stringify(cs)).toEqual([problem])
      }
    })

    it('reports a source that is not linked in a UI language', () => {
      expect(check({ en: ['From Alpha, ', licence], cs: full, de: full }, { license })).toEqual(['cs/alpha/numbers: the credits in the UI language en do not link alpha, whose data is under CC BY-SA 4.0'])
    })

    it('reports a source whose link has no text, so that nothing shows it', () => {
      expect(check({ en: ['From ', { ...alpha, text: ' ' }, ', ', licence], cs: full, de: full }, { license })).toEqual([
        'cs/alpha/numbers: the credits in the UI language en do not link alpha, whose data is under CC BY-SA 4.0',
      ])
    })

    it('reports a joined dataset that is made from its data and does not credit it', () => {
      const pool = { language: 'cs', source: 'beta', quizType: 'numbers' }
      const joins = [{ pool, datasets: [{ ...pool, source: 'alpha' }], lists: [], make: () => [] }]
      const sources = (given: Credits) => [
        { ...source('alpha', []), license },
        source('beta', [{ language: 'cs', quizType: 'numbers', delivery: { kind: 'joined' }, credits: given }]),
      ]
      expect(checkCredits(sources({ en: full, cs: full, de: full }), joins)).toEqual([])
      expect(checkCredits(sources({ en: full, cs: credits.cs, de: full }), joins)).toEqual([
        'cs/beta/numbers: the credits in the UI language cs do not link alpha, whose data is under CC BY-SA 4.0',
        'cs/beta/numbers: the credits in the UI language cs do not name and link CC BY-SA 4.0, the licence of alpha',
      ])
    })
  })
})

describe('checkSourceMaterial', () => {
  const MATERIAL = 'cs/alpha/numbers.json'
  const DICTIONARIES = 'cs/alpha/numbers.dictionaries.json'
  const envelope = { language: 'cs', source: 'alpha', quizType: 'numbers' }
  const dataFiles = { [OK_PATH]: file([{ n: 1 }, { n: 2 }]) }
  const entry = (prompt: string, lineFootnotes: string[] = [], cellFootnotes: Record<string, string[]> = {}) => ({
    prompt,
    lines: [{ label: 'dělení', html: '…', footnotes: lineFootnotes }],
    cellFootnotes,
  })
  const material = (items: unknown[], footnotes: Record<string, string> = {}, head: Record<string, unknown> = {}) =>
    JSON.stringify({ ...envelope, items, footnotes, ...head })
  const dictionaries = (items: unknown[], head: Record<string, unknown> = {}) => JSON.stringify({ ...envelope, items, ...head })
  const check = (sideFiles: Record<string, string>, data: Record<string, string> = dataFiles, regs = registries) =>
    checkSourceMaterial(regs, data, sideFiles)

  it('is fine with no side files at all, as before any scrape kept source material', () => {
    expect(check({})).toEqual({ problems: [], files: 0 })
  })

  it('has no problems for side files whose words are items of their dataset and whose articles are all there', () => {
    const sideFiles = {
      [MATERIAL]: material([entry('1', ['135'], { 'nom-sg': ['220'] }), entry('2')], { '135': '<h1>…</h1>', '220': '<h1>…</h1>' }),
      [DICTIONARIES]: dictionaries([{ prompt: '2', entries: { ssc: '…' } }]),
    }
    expect(check(sideFiles)).toEqual({ problems: [], files: 2 })
  })

  it('is fine with one side file and not the other', () => {
    expect(check({ [DICTIONARIES]: dictionaries([{ prompt: '1', entries: {} }]) }).problems).toEqual([])
    expect(check({ [MATERIAL]: material([entry('1')]) }).problems).toEqual([])
  })

  it.each([
    ['language', { language: 'de' }],
    ['source', { source: 'beta' }],
    ['quizType', { quizType: 'words' }],
  ])('reports a side file whose %s differs from its location', (field, head) => {
    const { problems } = check({ [MATERIAL]: material([], {}, head), [DICTIONARIES]: dictionaries([], head) })
    expect(problems).toHaveLength(2)
    expect(problems[0]).toMatch(new RegExp(`^source-material/cs/alpha/numbers\\.dictionaries\\.json: ${field} is`))
    expect(problems[1]).toMatch(new RegExp(`^source-material/cs/alpha/numbers\\.json: ${field} is`))
  })

  it('reports a word of either side file that is not an item of its dataset', () => {
    const { problems } = check({
      [MATERIAL]: material([entry('1'), entry('7')]),
      [DICTIONARIES]: dictionaries([{ prompt: '8', entries: {} }]),
    })
    expect(problems).toEqual([
      'source-material/cs/alpha/numbers.dictionaries.json: item 1: "8" is not an item of data/cs/alpha/numbers.json',
      'source-material/cs/alpha/numbers.json: item 2: "7" is not an item of data/cs/alpha/numbers.json',
    ])
  })

  it('reports an article that a line or a cell leads to but that is not in the footnotes', () => {
    const { problems } = check({
      [MATERIAL]: material([entry('1', ['135', '699'], { 'nom-sg': ['135'], 'dat-sg': ['224'] })], { '135': '…', unused: '…' }),
    })
    expect(problems).toEqual([
      'source-material/cs/alpha/numbers.json: item 1 ("1"): line 1 (dělení) leads to article 699, which is not in footnotes',
      'source-material/cs/alpha/numbers.json: item 1 ("1"): cell dat-sg leads to article 224, which is not in footnotes',
    ])
  })

  it('reports a side file that cannot be read: not JSON, no items, items without a prompt, footnotes that are no object', () => {
    const { problems } = check({
      [MATERIAL]: material([{ lines: [], cellFootnotes: {} }, entry('1')], undefined, { footnotes: [] }),
      [DICTIONARIES]: '{"language":',
    })
    expect(problems).toEqual([
      'source-material/cs/alpha/numbers.dictionaries.json: not valid JSON',
      'source-material/cs/alpha/numbers.json: footnotes must be an object of articles by id',
      'source-material/cs/alpha/numbers.json: item 1 has no prompt',
    ])
    expect(check({ [MATERIAL]: JSON.stringify(envelope) }).problems).toEqual(['source-material/cs/alpha/numbers.json: items must be a list'])
  })

  it('reports an item whose lines or cell footnotes cannot be read', () => {
    const { problems } = check({ [MATERIAL]: material([{ prompt: '1', lines: [{ label: 'x' }], cellFootnotes: { 'nom-sg': '135' } }]) })
    expect(problems).toEqual([
      'source-material/cs/alpha/numbers.json: item 1 ("1"): line 1 must have a list of footnotes',
      'source-material/cs/alpha/numbers.json: item 1 ("1"): cell nom-sg must have a list of footnotes',
    ])
  })

  it('reports a file under source-material/ that is not a side file of a scraped dataset', () => {
    const regs = { ...registries, sources: [source('alpha', [{ language: 'cs', quizType: 'numbers', delivery: bundled, manual: true }])] }
    const sideFiles = { 'cs/beta/numbers.json': material([]), 'cs/alpha/numbers.notes.json': '{}', 'stray.txt': 'x' }
    expect(check(sideFiles).problems).toEqual([
      'source-material/cs/alpha/numbers.notes.json: not a side file of any dataset a source scrapes',
      'source-material/cs/beta/numbers.json: not a side file of any dataset a source scrapes',
      'source-material/stray.txt: not a side file of any dataset a source scrapes',
    ])
    // A hand-written dataset has no page to keep anything from.
    expect(check({ [MATERIAL]: material([]) }, dataFiles, regs).problems).toEqual([
      'source-material/cs/alpha/numbers.json: not a side file of any dataset a source scrapes',
    ])
  })

  it('says once that the words cannot be checked when the dataset itself cannot be read', () => {
    const sideFiles = { [MATERIAL]: material([entry('1'), entry('2')]) }
    expect(check(sideFiles, {}).problems).toEqual([
      'source-material/cs/alpha/numbers.json: its dataset data/cs/alpha/numbers.json cannot be read, so its words cannot be checked',
    ])
    expect(check(sideFiles, { [OK_PATH]: '{' }).problems).toHaveLength(1)
  })
})

/** A made-up join and its check: the numbers of the list `cs/numbers.json`, as `{ n }` items. It only warns about a negative one. */
const numbersCheck: JoinCheck = {
  join: {
    pool: { language: 'cs', source: 'beta', quizType: 'numbers' },
    datasets: [],
    lists: ['cs/numbers.json'],
    make: ({ lists }) => (lists['cs/numbers.json'] as number[]).map((n) => ({ n })),
  },
  check(inputs) {
    const bad = (inputs.lists['cs/numbers.json'] as unknown[]).filter((n) => typeof n !== 'number')
    if (bad.length > 0) return { items: [], problems: bad.map((n) => `${JSON.stringify(n)} is not a number`), warnings: [] }
    const items = numbersCheck.join.make(inputs) as { n: number }[]
    return { items, problems: [], warnings: items.filter(({ n }) => n < 0).map(({ n }) => `${n} is negative`) }
  },
}
/** A second made-up check, of a join of the same list: it warns about what the first one does, and about something of its own. */
const twinsCheck: JoinCheck = {
  join: { ...numbersCheck.join, pool: { language: 'cs', source: 'beta', quizType: 'twins' } },
  check(inputs) {
    const result = numbersCheck.check(inputs)
    return result.problems.length > 0 ? result : { ...result, warnings: [...result.warnings, 'the twins are the numbers again'] }
  },
}

describe('checkJoins', () => {
  const check = (list: string) => checkJoins([numbersCheck], { data: {}, lists: { 'cs/numbers.json': list } })

  it('has no problems when no check finds one, and counts the items made', () => {
    expect(check('[1, 2]')).toEqual({ problems: [], warnings: [], items: 2 })
  })

  it('reports every problem the check of a join finds, with the dataset it cannot make', () => {
    expect(check('[1, "x", "y"]')).toEqual({
      problems: ['cs/beta/numbers cannot be joined: "x" is not a number', 'cs/beta/numbers cannot be joined: "y" is not a number'],
      warnings: [],
      items: 0,
    })
  })

  it('reports an input that cannot be read: missing, not valid JSON or, a dataset, without an item list', () => {
    const reading: JoinCheck = {
      ...numbersCheck,
      join: { ...numbersCheck.join, datasets: ['one', 'two', 'three'].map((quizType) => ({ language: 'cs', source: 'alpha', quizType })), lists: ['cs/a.json', 'cs/b.json'] },
    }
    const data = { 'cs/alpha/two.json': '{"items":', 'cs/alpha/three.json': '{"items": 3}' }
    expect(checkJoins([reading], { data, lists: { 'cs/b.json': '[' } })).toEqual({
      problems: [
        'lists/cs/a.json is missing',
        'lists/cs/b.json is not valid JSON',
        'data/cs/alpha/one.json is missing',
        'data/cs/alpha/two.json is not valid JSON',
        'data/cs/alpha/three.json has no item list',
      ].map((problem) => `cs/beta/numbers cannot be joined: ${problem}`),
      warnings: [],
      items: 0,
    })
  })

  it('gives a join the words of a word list, in their order, and reports one that is missing', () => {
    const path = 'cs/vocabulary/verbs.txt'
    const reading: JoinCheck = {
      join: { ...numbersCheck.join, lists: [path] },
      check: ({ lists }) => ({ items: lists[path] as string[], problems: [], warnings: lists[path] as string[] }),
    }
    expect(checkJoins([reading], { data: {}, lists: { [path]: 'mít, bát  se,\nbýt\n' } })).toEqual({ problems: [], warnings: ['mít', 'bát se', 'být'], items: 3 })
    expect(checkJoins([reading], { data: {}, lists: {} }).problems).toEqual([`cs/beta/numbers cannot be joined: lists/${path} is missing`])
  })

  it('gives what the checks only warn about, as it is and each distinct warning once, and no problem for it', () => {
    expect(checkJoins([numbersCheck, twinsCheck], { data: {}, lists: { 'cs/numbers.json': '[1, -2, -3]' } })).toEqual({
      problems: [],
      warnings: ['-2 is negative', '-3 is negative', 'the twins are the numbers again'],
      items: 6,
    })
  })
})

describe('runCheckData', () => {
  let root: string
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'check-data-run-'))
  })
  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })
  /** Makes `root` a repository with these files, by path from it. */
  const repository = async (files: Record<string, string>) => {
    for (const [path, content] of Object.entries(files)) {
      await mkdir(dirname(join(root, path)), { recursive: true })
      await writeFile(join(root, path), content)
    }
  }
  /** What it printed, in order, each line after the stream it went to (`out` for `log`, `err` for `error`), and its exit code. */
  const run = async (checks: readonly JoinCheck[], regs = registries, wordChecks: readonly WordCheck[] = []) => {
    const lines: string[] = []
    const code = await runCheckData({ root, registries: regs, checks, wordChecks, log: (line) => lines.push(`out ${line}`), error: (line) => lines.push(`err ${line}`) })
    return { code, lines }
  }

  /** A repository with the dataset of `alpha`, which has one item, and the list the joins read. */
  const withList = (list: string) => repository({ [`data/${OK_PATH}`]: file([{ n: 1 }]), 'lists/cs/numbers.json': list })
  const joined = (...quizTypes: string[]) => ({
    sources: [...registries.sources, source('beta', quizTypes.map((quizType) => ({ language: 'cs', quizType, delivery: { kind: 'joined' }, manual: true })))],
    quizTypes: [numbers, { ...numbers, id: 'twins' }],
  })

  it('says that the data is fine, with its counts, and exits 0', async () => {
    await withList('[1, 2]')
    expect(await run([numbersCheck], joined('numbers'))).toEqual({
      code: 0,
      lines: ['out Data OK: 1 items in 1 dataset file(s), 2 items in 1 joined dataset(s), 0 source-material file(s).'],
    })
  })

  it('lists every problem of its checks, and exits 1', async () => {
    await repository({ [`data/${OK_PATH}`]: file([{}]), 'lists/cs/numbers.json': '[1, "x"]' })
    expect(await run([numbersCheck], joined('numbers'))).toEqual({
      code: 1,
      lines: [
        'err Data check failed, 2 problem(s):',
        'err   - data/cs/alpha/numbers.json: item 1: n is missing',
        'err   - cs/beta/numbers cannot be joined: "x" is not a number',
      ],
    })
  })

  it('lists the problems of the credits, those of a joined dataset by what its join reads too', async () => {
    await withList('[1]')
    const { sources, quizTypes } = joined('numbers')
    const license = { name: 'CC0', url: 'https://licence.test/' }
    const reading: JoinCheck = { ...numbersCheck, join: { ...numbersCheck.join, datasets: [{ language: 'cs', source: 'alpha', quizType: 'numbers' }] } }
    await repository({ 'data/cs/alpha/LICENSE.md': 'where it comes from' })
    const { code, lines } = await run([reading], { sources: sources.map((entry) => (entry.id === 'alpha' ? { ...entry, license } : entry)), quizTypes })
    expect(code).toBe(1)
    expect(lines).toContain('err   - cs/alpha/numbers: the credits in the UI language en do not link alpha, whose data is under CC0')
    expect(lines).toContain('err   - cs/beta/numbers: the credits in the UI language en do not link alpha, whose data is under CC0')
  })

  it('lists the problems of the checks of the word quizzes, which read the data and their own lists', async () => {
    await withList('[1]')
    const words: WordCheck = { lists: ['cs/numbers.json'], check: ({ data, lists }) => [`${Object.keys(data).join()} and ${lists['cs/numbers.json']}`] }
    expect(await run([], registries, [words])).toEqual({ code: 1, lines: ['err Data check failed, 1 problem(s):', `err   - ${OK_PATH} and [1]`] })
  })

  it('lists what the checks of the joins only warn about after Data OK, each distinct warning once, and exits 0 all the same', async () => {
    await withList('[1, -2]')
    expect(await run([numbersCheck, twinsCheck], joined('numbers', 'twins'))).toEqual({
      code: 0,
      lines: [
        'out Data OK: 1 items in 1 dataset file(s), 4 items in 2 joined dataset(s), 0 source-material file(s).',
        'out 2 warning(s):',
        'out   - -2 is negative',
        'out   - the twins are the numbers again',
      ],
    })
  })

  it('lists them after the problems of a check that fails too, and exits 1 for the problems alone', async () => {
    await repository({ [`data/${OK_PATH}`]: file([{}]), 'lists/cs/numbers.json': '[1, -2]' })
    expect(await run([numbersCheck], joined('numbers'))).toEqual({
      code: 1,
      lines: ['err Data check failed, 1 problem(s):', 'err   - data/cs/alpha/numbers.json: item 1: n is missing', 'out 1 warning(s):', 'out   - -2 is negative'],
    })
  })
})

describe('runCheckData, on the committed data', () => {
  // No governing verb names categories yet, so every verb fits every noun and there is no gap. Once the owner gives the
  // verbs their categories (#32), a gap may be meant: then this test lists the warnings that are.
  // It reads and checks every committed dataset, which takes seconds, and more while the other test files run.
  it('has nothing to warn about: it says Data OK and nothing else', async () => {
    const lines: string[] = []
    const code = await runCheckData({
      root: resolve(dirname(fileURLToPath(import.meta.url)), '..'),
      registries: { sources: SOURCES, quizTypes: QUIZ_TYPES },
      checks: JOIN_CHECKS,
      wordChecks: WORD_CHECKS,
      log: (line) => lines.push(`out ${line}`),
      error: (line) => lines.push(`err ${line}`),
    })
    expect(lines).toEqual([expect.stringMatching(/^out Data OK: \d+ items in \d+ dataset file\(s\), \d+ items in 7 joined dataset\(s\), \d+ source-material file\(s\)\.$/)])
    expect(code).toBe(0)
  }, 30_000)
})

describe('readDataFiles', () => {
  let dirs: string[] = []
  afterEach(async () => {
    await Promise.all(dirs.map((dir) => rm(dir, { recursive: true, force: true })))
    dirs = []
  })
  const make = async (files: Record<string, string>) => {
    const dir = await mkdtemp(join(tmpdir(), 'check-data-test-'))
    dirs.push(dir)
    for (const [path, content] of Object.entries(files)) {
      await mkdir(dirname(join(dir, path)), { recursive: true })
      await writeFile(join(dir, path), content)
    }
    return dir
  }

  it('reads every file below the folder, keyed by its slash-separated path from the folder', async () => {
    const dir = await make({ 'cs/alpha/numbers.json': '[1]', 'top.json': '{}' })
    expect(await readDataFiles(dir)).toEqual({ 'cs/alpha/numbers.json': '[1]', 'top.json': '{}' })
  })

  it('ignores dotfiles such as .DS_Store', async () => {
    const dir = await make({ 'cs/alpha/numbers.json': '[1]', '.DS_Store': 'x', 'cs/.DS_Store': 'x' })
    expect(Object.keys(await readDataFiles(dir))).toEqual(['cs/alpha/numbers.json'])
  })

  it('treats a missing folder as having no files', async () => {
    const dir = await make({})
    expect(await readDataFiles(join(dir, 'data'))).toEqual({})
  })
})
