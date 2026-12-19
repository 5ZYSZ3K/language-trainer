import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { Category } from '../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../src/quizzes/adjective-noun-declension/governing-verbs'
import { adjectiveLines, fewestAdjectivesLines, gapLines, pruneAdjectiveList, runReport, type ReportAdjective, type SentenceReport } from './report-sentences'

/** A noun as the report reads it: its categories, and a form in each of `cases` (the nominative, if none is given). */
const noun = (prompt: string, categories: Category[], ...cases: string[]) => ({
  prompt,
  categories,
  cells: (cases.length === 0 ? ['nom'] : cases).map((caseId) => ({ id: `${caseId}-sg` })),
})
// Three people, two animals, and one noun of each other kind; banka has two categories and zdraví none.
const nouns = [
  noun('advokát', ['person']),
  noun('banka', ['group', 'building']),
  noun('dítě', ['person']),
  noun('kočka', ['animal']),
  noun('kufr', ['thing']),
  noun('pes', ['animal']),
  noun('soudce', ['person']),
  noun('zdraví', []),
]

describe('adjectiveLines', () => {
  it('says, for each adjective, how many nouns it names and how they spread over the categories, against how many nouns each category has', () => {
    expect(adjectiveLines(nouns, [{ adjective: 'hodný', nouns: ['advokát', 'pes', 'soudce'] }, { adjective: 'malý', nouns: ['dítě'] }])).toEqual([
      'hodný (3 named): person 2 of 3, animal 1 of 2',
      'malý (1 named): person 1 of 3',
    ])
  })

  it('puts the categories it names most nouns of first, the others in the order of the categories, and the nouns with no category last', () => {
    // banka is a group and a building, so it counts in both; zdraví is in no category.
    expect(adjectiveLines(nouns, [{ adjective: 'starý', nouns: ['zdraví', 'banka', 'kufr', 'pes', 'kočka'] }])).toEqual([
      'starý (5 named): animal 2 of 2, group 1 of 1, thing 1 of 1, building 1 of 1, no category 1 of 1',
    ])
  })

  it('says which categories an adjective fits, if it has any, and which of the nouns it names they do not cover', () => {
    expect(
      adjectiveLines(nouns, [
        { adjective: 'hodný', categories: ['person'], nouns: ['advokát', 'pes', 'zdraví', 'soudce'] },
        // banka is covered as a building, though no category of the adjective is group.
        { adjective: 'velký', categories: ['building', 'animal'], nouns: ['banka', 'pes'] },
        { adjective: 'lidský', categories: ['person'] },
      ]),
    ).toEqual([
      'hodný, fits person (4 named): person 2 of 3, animal 1 of 2, no category 1 of 1; its categories do not cover pes, zdraví',
      'velký, fits building, animal (2 named): animal 1 of 2, group 1 of 1, building 1 of 1; its categories cover them all',
      'lidský, fits person (none named)',
    ])
  })
})

describe('gapLines', () => {
  const CLOTHES = ['čepice', 'kalhotky', 'kožich', 'minisukně', 'oděv', 'plášť', 'šála']
  const asked = [
    noun('advokát', ['person'], 'nom', 'dat', 'ins'),
    ...CLOTHES.map((prompt) => noun(prompt, ['clothing'], 'nom', 'ins')),
    noun('kufr', ['thing'], 'nom', 'ins'),
    noun('pes', ['animal'], 'nom', 'dat'),
    noun('zdraví', [], 'nom', 'dat'),
  ]
  // The governing verbs as their module writes them.
  const verbs: GoverningVerb[] = [
    { verb: 'být', subject: 'to', case: 'nom' },
    { verb: 'pomáhat', case: 'dat', categories: ['person', 'group'] },
    { verb: 'hýbat', case: 'ins', categories: ['thing'] },
    { verb: 'mluvit', preposition: 's', case: 'ins', categories: ['person', 'animal'] },
  ]

  it('names every noun of every gap: those of the cases, then those of the positions of personal pronouns', () => {
    expect(gapLines(asked, verbs)).toEqual([
      'in dat (2): pes, zdraví',
      'in ins (7): čepice, kalhotky, kožich, minisukně, oděv, plášť, šála',
      // Only mluvit s fits advokát in the instrumental, and only hýbat fits kufr.
      'personal pronouns, in ins after the verb (1): advokát',
      'personal pronouns, in ins after a preposition (1): kufr',
      'personal pronouns, in ins at the start (1): advokát',
    ])
  })

  it('has no line while every governing verb fits every noun', () => {
    expect(gapLines(asked, verbs.map(({ categories: _none, ...verb }) => verb))).toEqual([])
  })
})

describe('fewestAdjectivesLines', () => {
  // By a category, by a name or by both: zdraví is fitted by none, banka and soudce by one, kufr by three, the rest by two.
  const adjectives: ReportAdjective[] = [
    { adjective: 'hodný', categories: ['person'], nouns: ['pes', 'advokát'] },
    { adjective: 'malý', nouns: ['dítě', 'kufr', 'kočka'] },
    { adjective: 'velký', categories: ['animal', 'thing'] },
    { adjective: 'starý', nouns: ['banka', 'kufr', 'advokát'] },
  ]

  it('names the nouns that the fewest adjectives fit, fewest first and then in the order given, each with how many fit it and which', () => {
    expect(fewestAdjectivesLines(nouns, adjectives, 8)).toEqual([
      'zdraví: 0',
      'banka: 1 (starý)',
      'soudce: 1 (hodný)',
      'advokát: 2 (hodný, starý)',
      'dítě: 2 (hodný, malý)',
      'kočka: 2 (malý, velký)',
      'pes: 2 (hodný, velký)',
      'kufr: 3 (malý, velký, starý)',
    ])
  })

  it('names only as many nouns as asked, and those that as few adjectives fit as the last of them, then counts the rest', () => {
    expect(fewestAdjectivesLines(nouns, adjectives, 2)).toEqual(['zdraví: 0', 'banka: 1 (starý)', 'soudce: 1 (hodný)', 'and 5 more nouns, with 2 or more each'])
    expect(fewestAdjectivesLines(nouns, adjectives, 4)).toEqual([
      'zdraví: 0',
      'banka: 1 (starý)',
      'soudce: 1 (hodný)',
      'advokát: 2 (hodný, starý)',
      'dítě: 2 (hodný, malý)',
      'kočka: 2 (malý, velký)',
      'pes: 2 (hodný, velký)',
      'and 1 more noun, with 3',
    ])
  })
})

describe('pruneAdjectiveList', () => {
  it('removes from each adjective the nouns it names that its categories already fit, and its nouns when none is left, and says what it removed', () => {
    const { list, removed } = pruneAdjectiveList(
      [
        { adjective: 'hodný', categories: ['person'], nouns: ['advokát', 'pes', 'zdraví', 'soudce'] },
        { adjective: 'velký', categories: ['building', 'animal'], nouns: ['banka', 'pes'] },
        { adjective: 'malý', nouns: ['dítě', 'kufr'] },
        { adjective: 'lidský', categories: ['person'] },
        { adjective: 'starý', categories: ['thing'], nouns: ['banka', 'zdraví'] },
      ],
      nouns,
    )
    expect(list).toEqual([
      { adjective: 'hodný', categories: ['person'], nouns: ['pes', 'zdraví'] },
      { adjective: 'velký', categories: ['building', 'animal'] },
      { adjective: 'malý', nouns: ['dítě', 'kufr'] },
      { adjective: 'lidský', categories: ['person'] },
      { adjective: 'starý', categories: ['thing'], nouns: ['banka', 'zdraví'] },
    ])
    expect(removed).toEqual([
      { adjective: 'hodný', nouns: ['advokát', 'soudce'] },
      { adjective: 'velký', nouns: ['banka', 'pes'] },
    ])
  })

  it('changes nothing else of an entry: its other keys stay, and every key keeps its place', () => {
    const entries: (ReportAdjective & { note: string })[] = [
      { nouns: ['advokát', 'pes'], note: 'the owner’s', adjective: 'hodný', categories: ['person'] },
      { nouns: ['advokát'], note: 'the owner’s', adjective: 'lidský', categories: ['person'] },
    ]
    expect(JSON.stringify(pruneAdjectiveList(entries, nouns).list)).toBe(
      '[{"nouns":["pes"],"note":"the owner’s","adjective":"hodný","categories":["person"]},{"note":"the owner’s","adjective":"lidský","categories":["person"]}]',
    )
  })

  it('removes nothing while no adjective has categories', () => {
    const named: ReportAdjective[] = [
      { adjective: 'hodný', nouns: ['advokát', 'pes'] },
      { adjective: 'malý', nouns: ['dítě'] },
    ]
    expect(pruneAdjectiveList(named, nouns)).toEqual({ list: named, removed: [] })
  })
})

describe('runReport', () => {
  let root: string
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'report-sentences-'))
  })
  afterEach(async () => {
    await rm(root, { recursive: true, force: true })
  })

  const NOUN_LIST = 'lists/cs/sentence-nouns.json'
  const ADJECTIVE_LIST = 'lists/cs/sentence-adjectives.json'
  const NOUN_DATASET = 'data/cs/prirucka/noun-declension.json'
  const governingVerbs: GoverningVerb[] = [
    { verb: 'být', subject: 'to', case: 'nom' },
    { verb: 'pomáhat', case: 'dat', categories: ['person'] },
    { verb: 'hýbat', case: 'ins', categories: ['thing'] },
    { verb: 'mluvit', preposition: 's', case: 'ins', categories: ['person'] },
  ]
  const czech: SentenceReport = {
    nounList: 'cs/sentence-nouns.json',
    adjectiveList: 'cs/sentence-adjectives.json',
    nouns: { language: 'cs', source: 'prirucka', quizType: 'noun-declension' },
    governingVerbs,
    joinCommand: 'npm run join:cs:adjectives',
  }

  const item = (prompt: string, ...cells: string[]) => ({ prompt, cells: cells.map((id) => ({ id, acceptedForms: [{ value: `${prompt} (${id})` }] })) })
  const nounList = [
    { noun: 'advokát', gender: 'm. živ.', categories: ['person'] },
    { noun: 'kufr', gender: 'm. neživ.', categories: ['thing'] },
    { noun: 'pes', gender: 'm. živ.', categories: ['animal'] },
    { noun: 'zdraví', gender: 's.', categories: [] },
  ]
  // dům is a noun of the noun dataset only: the noun list alone decides which nouns the report is about.
  const nounDataset = {
    language: 'cs',
    source: 'prirucka',
    quizType: 'noun-declension',
    items: [
      item('advokát', 'nom-sg', 'dat-sg', 'ins-sg'),
      item('dům', 'nom-sg', 'dat-sg', 'ins-sg'),
      item('kufr', 'nom-sg', 'ins-sg'),
      item('pes', 'nom-sg', 'dat-sg'),
      item('zdraví', 'nom-sg', 'dat-sg'),
    ],
  }
  const adjectiveList = [
    { adjective: 'hodný', categories: ['person'], nouns: ['advokát', 'pes'] },
    { adjective: 'starý', nouns: ['kufr', 'zdraví', 'pes'] },
    { adjective: 'lidský', categories: ['person'] },
  ]

  /** Makes `root` a repository with the report's three files, each as compact JSON, some of them changed. */
  const repository = async (change: { nounList?: unknown; adjectiveList?: unknown; nounDataset?: unknown } = {}) => {
    const files = {
      [NOUN_LIST]: JSON.stringify(change.nounList ?? nounList),
      [ADJECTIVE_LIST]: JSON.stringify(change.adjectiveList ?? adjectiveList),
      [NOUN_DATASET]: JSON.stringify(change.nounDataset ?? nounDataset),
    }
    for (const [path, content] of Object.entries(files)) {
      await mkdir(dirname(join(root, path)), { recursive: true })
      await writeFile(join(root, path), content)
    }
    return files
  }
  const run = async (args: string[], report: SentenceReport = czech) => {
    const lines: string[] = []
    const code = await runReport({ root, args, reports: { cs: report }, log: (line) => lines.push(line) })
    return { code, lines }
  }

  it('prints its three parts from the two lists, the noun dataset and the governing verbs, writes nothing and exits 0', async () => {
    const files = await repository()
    expect(await run(['cs'])).toEqual({
      code: 0,
      lines: [
        'Adjectives: the nouns each one names, spread over the categories, of the nouns each category has',
        '  hodný, fits person (2 named): person 1 of 1, animal 1 of 1; its categories do not cover pes',
        '  starý (3 named): animal 1 of 1, thing 1 of 1, no category 1 of 1',
        '  lidský, fits person (none named)',
        '',
        'Gaps: every noun that is never asked in a case or, in personal pronouns, in a position of a case',
        '  in dat (2): pes, zdraví',
        '  personal pronouns, in ins after the verb (1): advokát',
        '  personal pronouns, in ins after a preposition (1): kufr',
        '  personal pronouns, in ins at the start (1): advokát',
        '',
        'Nouns that the fewest adjectives fit',
        '  kufr: 1 (starý)',
        '  zdraví: 1 (starý)',
        '  advokát: 2 (hodný, lidský)',
        '  pes: 2 (hodný, starý)',
      ],
    })
    expect(await readFile(join(root, ADJECTIVE_LIST), 'utf8')).toBe(files[ADJECTIVE_LIST])
    expect(await readdir(root)).toEqual(['data', 'lists'])
  })

  it('says none under a part that has nothing to say: there is no gap while no governing verb has categories', async () => {
    await repository()
    const { code, lines } = await run(['cs'], { ...czech, governingVerbs: governingVerbs.map(({ categories: _none, ...verb }) => verb) })
    expect(code).toBe(0)
    expect(lines.slice(4, 8)).toEqual(['', 'Gaps: every noun that is never asked in a case or, in personal pronouns, in a position of a case', '  none', ''])
  })

  it('names the learned languages it has a report of, and exits 2, when asked for none, for another, or with an argument it does not know', async () => {
    const files = await repository({ adjectiveList: [{ adjective: 'hodný', categories: ['person'], nouns: ['advokát'] }] })
    for (const args of [[], ['pl'], ['--prune'], ['cs', '--force'], ['cs', '--prune', 'pl']]) {
      expect(await run(args)).toEqual({ code: 2, lines: ['Usage: tsx scripts/report-sentences.ts <language> [--prune], one of: cs'] })
    }
    expect(await readFile(join(root, ADJECTIVE_LIST), 'utf8')).toBe(files[ADJECTIVE_LIST])
  })

  describe('prints no report, lists every problem and exits 1 when', () => {
    it('a file it reads is missing or is not valid JSON, a list is not a list, or the noun dataset has no item list', async () => {
      await repository({ nounList: { noun: 'advokát' }, adjectiveList: 'hodný', nounDataset: { language: 'cs' } })
      expect(await run(['cs'])).toEqual({
        code: 1,
        lines: [
          'Nothing reported: 3 problem(s):',
          '  - lists/cs/sentence-nouns.json must be a list of nouns',
          '  - lists/cs/sentence-adjectives.json must be a list of adjectives',
          '  - data/cs/prirucka/noun-declension.json has no item list',
        ],
      })
      await rm(join(root, NOUN_LIST))
      await writeFile(join(root, ADJECTIVE_LIST), '[{')
      await rm(join(root, NOUN_DATASET))
      expect(await run(['cs'])).toEqual({
        code: 1,
        lines: [
          'Nothing reported: 3 problem(s):',
          '  - lists/cs/sentence-nouns.json is missing',
          '  - lists/cs/sentence-adjectives.json is not valid JSON',
          '  - data/cs/prirucka/noun-declension.json is missing',
        ],
      })
    })

    it('it cannot read an entry of a list, which the join of adjectives with nouns refuses too and says why', async () => {
      await repository({
        nounList: [
          nounList[0],
          'kufr',
          { noun: 'pes', gender: 'm. živ.', categories: ['dog'] },
          { noun: 'zdraví', gender: 's.' },
          // Not a noun of the noun dataset, so nothing says which cases it has a form in.
          { noun: 'hrad', gender: 'm. neživ.', categories: ['site'] },
          nounList[0],
        ],
        adjectiveList: [
          { adjective: 'hodný' },
          { nouns: ['advokát'] },
          // dům is not a noun of the noun list; pes is, though its entry cannot be read.
          { adjective: 'starý', nouns: ['advokát', 'dům'] },
          { adjective: 'lidský', categories: ['person'], nouns: ['pes'] },
          { adjective: 'lidský', nouns: ['advokát'] },
        ],
      })
      const why = '(npm run join:cs:adjectives says why)'
      expect(await run(['cs'])).toEqual({
        code: 1,
        lines: [
          'Nothing reported: 9 problem(s):',
          `  - noun list entry 2 cannot be read ${why}`,
          `  - noun "pes" cannot be read ${why}`,
          `  - noun "zdraví" cannot be read ${why}`,
          `  - noun "hrad" cannot be read ${why}`,
          `  - noun "advokát" cannot be read ${why}`,
          `  - adjective "hodný" cannot be read ${why}`,
          `  - adjective list entry 2 cannot be read ${why}`,
          `  - adjective "starý" cannot be read ${why}`,
          `  - adjective "lidský" cannot be read ${why}`,
        ],
      })
    })
  })

  describe('with --prune', () => {
    it('rewrites the adjective list without the nouns that an adjective’s categories already fit, laid out by Prettier and replaced in one step, and says what it removed', async () => {
      const files = await repository({
        adjectiveList: [
          { adjective: 'hodný', categories: ['person'], nouns: ['advokát', 'pes'] },
          { adjective: 'starý', nouns: ['kufr', 'zdraví', 'pes'] },
          { adjective: 'lidský', categories: ['person', 'animal'], nouns: ['pes', 'advokát'], note: 'kept' },
        ],
      })
      expect(await run(['cs', '--prune'])).toEqual({
        code: 0,
        lines: ['Pruned lists/cs/sentence-adjectives.json: removed 3 noun(s) from 2 adjective(s).', '  - hodný: 1', '  - lidský: 2', 'Run: npm run join:cs:adjectives'],
      })
      expect(await readFile(join(root, ADJECTIVE_LIST), 'utf8')).toBe(
        [
          '[',
          '  { "adjective": "hodný", "categories": ["person"], "nouns": ["pes"] },',
          '  { "adjective": "starý", "nouns": ["kufr", "zdraví", "pes"] },',
          '  { "adjective": "lidský", "categories": ["person", "animal"], "note": "kept" }',
          ']',
          '',
        ].join('\n'),
      )
      // Nothing is left beside it, and the other files are as they were.
      expect(await readdir(root)).toEqual(['data', 'lists'])
      expect(await readFile(join(root, NOUN_LIST), 'utf8')).toBe(files[NOUN_LIST])
      expect(await readFile(join(root, NOUN_DATASET), 'utf8')).toBe(files[NOUN_DATASET])
    })

    it('leaves the adjective list as it is, whatever its layout, when no adjective names a noun that its categories fit', async () => {
      // No adjective has categories, as in the list converted from the nouns' adjectives; or one has, and names other nouns.
      for (const list of [adjectiveList.map(({ adjective, nouns = ['kufr'] }) => ({ adjective, nouns })), [...adjectiveList.slice(1), { adjective: 'hodný', categories: ['person'], nouns: ['pes'] }]]) {
        const files = await repository({ adjectiveList: list })
        expect(await run(['cs', '--prune'])).toEqual({
          code: 0,
          lines: ['Nothing to prune in lists/cs/sentence-adjectives.json: no adjective names a noun that its categories already fit.'],
        })
        expect(await readFile(join(root, ADJECTIVE_LIST), 'utf8')).toBe(files[ADJECTIVE_LIST])
      }
    })

    it('writes nothing, lists every problem and exits 1 when it cannot read a list or one of its entries', async () => {
      const files = await repository({ adjectiveList: [{ adjective: 'hodný', categories: ['person'], nouns: ['advokát'] }, { adjective: 'starý', nouns: ['dům'] }] })
      expect(await run(['cs', '--prune'])).toEqual({
        code: 1,
        lines: ['Nothing pruned: 1 problem(s):', '  - adjective "starý" cannot be read (npm run join:cs:adjectives says why)'],
      })
      expect(await readFile(join(root, ADJECTIVE_LIST), 'utf8')).toBe(files[ADJECTIVE_LIST])
    })
  })
})
