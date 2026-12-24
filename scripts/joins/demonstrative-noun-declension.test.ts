import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import type { Variant } from '../../src/core/cell'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { KNOWN_CATEGORIES } from '../../src/quizzes/adjective-noun-declension/test-support'
import { DEMONSTRATIVE_TABLES } from '../../src/quizzes/demonstrative-noun-declension'
import { checkJoins, readDataFiles } from '../check-data'
import { czechDemonstrativesWithNouns, joinDemonstrativesWithNouns, type DemonstrativeNounJoinInputs } from './demonstrative-noun-declension'
import { JOINS } from './index'
import { readFilesBelow } from './join'

const czech = DEMONSTRATIVE_TABLES.cs!

const cell = (id: string, ...values: (string | Variant)[]) => ({
  id,
  acceptedForms: values.map((value) => (typeof value === 'string' ? { value } : value)),
})
const advokát = {
  prompt: 'advokát',
  gender: 'm. živ.',
  cells: [
    cell('nom-sg', 'advokát'),
    cell('dat-sg', 'advokátovi', { value: 'advokátu', remarks: ['non-final'] }),
    cell('voc-sg', 'advokáte'),
    cell('nom-pl', 'advokáti'),
    cell('voc-pl', 'advokáti'),
    cell('ins-pl', 'advokáty'),
  ],
}
const dítě = { prompt: 'dítě', gender: 's.', cells: [cell('nom-sg', 'dítě'), cell('voc-sg', 'dítě'), cell('nom-pl', 'děti')] }
const noha = { prompt: 'noha', gender: 'ž.', cells: [cell('nom-sg', 'noha'), cell('ins-pl', { value: 'nohama', remarks: ['dual'] }, 'nohami')] }
const ruka = { prompt: 'ruka', gender: 'ž.', cells: [cell('nom-sg', 'ruka'), cell('ins-pl', { value: 'rukama', remarks: ['dual'] })] }
const vedoucí = { prompt: 'vedoucí', cells: [cell('nom-sg', 'vedoucí'), cell('gen-sg', 'vedoucího')] }

const verb = (prompt: string, ...forms: (string | string[])[]) => ({
  prompt,
  cells: ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'].map((id, i) => cell(id, ...[forms[i]!].flat())),
})
const verbs = [
  verb('být', 'jsem', 'jsi', ['jest', 'je'], 'jsme', 'jste', 'jsou'),
  verb('bát se', 'bojím se', 'bojíš se', 'bojí se', 'bojíme se', 'bojíte se', 'bojí se'),
  verb('pomáhat', 'pomáhám', 'pomáháš', 'pomáhá', 'pomáháme', 'pomáháte', 'pomáhají'),
  verb('vidět', 'vidím', 'vidíš', 'vidí', 'vidíme', 'vidíte', 'vidí'),
  verb('mluvit', 'mluvím', 'mluvíš', 'mluví', 'mluvíme', 'mluvíte', 'mluví'),
  verb('hýbat', 'hýbu', 'hýbeš', 'hýbe', 'hýbeme', 'hýbete', 'hýbou'),
]
const governingVerbs: GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } },
  { verb: 'bát se', case: 'gen' },
  { verb: 'pomáhat', case: 'dat' },
  { verb: 'vidět', case: 'acc' },
  { verb: 'mluvit', preposition: 'o', case: 'loc' },
  { verb: 'hýbat', case: 'ins' },
]

const inputs = (change: Partial<DemonstrativeNounJoinInputs> = {}): DemonstrativeNounJoinInputs => ({
  nounList: [
    { noun: 'advokát', gender: 'm. živ.', categories: ['person'] },
    { noun: 'dítě', gender: 's.', 'plural-gender': 'ž.', categories: ['person'] },
  ],
  nouns: { name: 'cs/prirucka/noun-declension', items: [dítě, advokát, noha, ruka, vedoucí] },
  verbs: { name: 'cs/prirucka/verb-present-tense', items: verbs },
  governingVerbs,
  table: czech,
  ...change,
})
/** The governing verbs, those named in `categories` fitting only these categories. */
const fitting = (categories: Readonly<Record<string, Category[]>>): GoverningVerb[] =>
  governingVerbs.map((entry) => (entry.verb in categories ? { ...entry, categories: categories[entry.verb]! } : entry))
const problemsOf = (change: Partial<DemonstrativeNounJoinInputs>) => joinDemonstrativesWithNouns(inputs(change)).problems
const warningsOf = (change: Partial<DemonstrativeNounJoinInputs>) => joinDemonstrativesWithNouns(inputs(change)).warnings
const nounListWith = (...entries: unknown[]) => ({ nounList: entries })

describe('joinDemonstrativesWithNouns', () => {
  it('makes the nouns in noun list order, then the governing verbs in module order', () => {
    const { items, problems } = joinDemonstrativesWithNouns(inputs())
    expect(problems).toEqual([])
    expect(items.map((item) => (item.kind === 'noun' ? item.prompt : item.verb))).toEqual([
      'advokát', 'dítě', 'být', 'bát se', 'pomáhat', 'vidět', 'mluvit', 'hýbat',
    ])
  })

  it('gives a noun its gender, its plural gender only when the noun list gives one, its categories and its cells', () => {
    const [advokátItem, dítěItem] = joinDemonstrativesWithNouns(inputs()).items
    expect(Object.keys(advokátItem!)).toEqual(['kind', 'prompt', 'gender', 'categories', 'cells'])
    expect(dítěItem).toEqual({
      kind: 'noun',
      prompt: 'dítě',
      gender: 's.',
      pluralGender: 'ž.',
      categories: ['person'],
      cells: [cell('nom-sg', 'dítě'), cell('voc-sg', 'dítě'), cell('nom-pl', 'děti')],
    })
    expect(Object.keys(dítěItem!)).toEqual(['kind', 'prompt', 'gender', 'pluralGender', 'categories', 'cells'])
  })

  it('gives a noun its categories as the noun list has them, in its order, and none for a noun with no category', () => {
    const { items, problems } = joinDemonstrativesWithNouns(
      inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['work', 'person'] }, { noun: 'dítě', gender: 's.', categories: [] })),
    )
    expect(problems).toEqual([])
    expect(items.slice(0, 2)).toMatchObject([
      { prompt: 'advokát', categories: ['work', 'person'] },
      { prompt: 'dítě', categories: [] },
    ])
  })

  it('keeps the vocative cells, which this quiz never asks, drops the non-final variants, and keeps a dual form’s remark', () => {
    const [advokátItem] = joinDemonstrativesWithNouns(inputs()).items
    expect(advokátItem).toEqual(
      expect.objectContaining({ cells: [cell('nom-sg', 'advokát'), cell('dat-sg', 'advokátovi'), cell('voc-sg', 'advokáte'), cell('nom-pl', 'advokáti'), cell('voc-pl', 'advokáti'), cell('ins-pl', 'advokáty')] }),
    )
    // A dual form keeps its remark and its place in its cell, in the instrumental plural and in any other cell.
    const dualCells = [
      cell('nom-sg', 'noha'),
      cell('gen-pl', 'noh', { value: 'nohou', remarks: ['dual'] }),
      cell('ins-pl', { value: 'nohama', remarks: ['dual'] }, 'nohami'),
    ]
    const onlyNoha = nounListWith({ noun: 'noha', gender: 'ž.', categories: ['body-part'] })
    const { items, problems } = joinDemonstrativesWithNouns(inputs({ ...onlyNoha, nouns: { name: 'n', items: [{ ...noha, cells: dualCells }] } }))
    expect(problems).toEqual([])
    expect(items[0]).toEqual(expect.objectContaining({ cells: dualCells }))
  })

  it('keeps a noun’s other remarks and its explanation, one that only a vocative variant needs too', () => {
    const explanation = { en: 'Another meaning.', cs: 'Jiný význam.' }
    const join = (...cells: ReturnType<typeof cell>[]) => {
      const { items, problems } = joinDemonstrativesWithNouns(inputs({ ...nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['person'] }), nouns: { name: 'n', items: [{ ...advokát, explanation, cells }] } }))
      expect(problems).toEqual([])
      return items[0]
    }
    const meaning = { value: 'x', remarks: ['meaning'] }
    const kept = [cell('nom-sg', 'advokát', { value: 'y', remarks: ['bookish'] }), cell('nom-pl', 'advokáti', meaning)]
    expect(join(...kept)).toMatchObject({ explanation, cells: kept })
    expect(join(cell('nom-sg', 'advokát'), cell('voc-sg', 'advokáte', meaning))).toHaveProperty('explanation', explanation)
  })

  it('reads nothing of a noun list entry but its noun, its genders and its categories: whatever else it holds, the noun is joined without it', () => {
    const { items, problems } = joinDemonstrativesWithNouns(
      inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['person'] }, { noun: 'dítě', gender: 's.', categories: ['person'], note: ['dítě', 3] })),
    )
    expect(problems).toEqual([])
    expect(Object.keys(items[1]!)).toEqual(['kind', 'prompt', 'gender', 'categories', 'cells'])
  })

  it('makes a governing verb exactly as adjectives with nouns does', () => {
    const items = joinDemonstrativesWithNouns(inputs()).items
    expect(items.find((item) => item.kind === 'verb' && item.verb === 'být')).toEqual({
      kind: 'verb',
      verb: 'být',
      subject: 'to',
      case: 'nom',
      forms: { '1sg': 'jsem', '2sg': 'jsi', '3sg': 'je', '1pl': 'jsme', '2pl': 'jste', '3pl': 'jsou' },
    })
    expect(items.find((item) => item.kind === 'verb' && item.verb === 'mluvit')).toMatchObject({ preposition: 'o', case: 'loc' })
  })

  it('gives a verb the categories of its governing verb, and none where the governing verb has none', () => {
    const withCategories = governingVerbs.map((entry): GoverningVerb => (entry.verb === 'pomáhat' ? { ...entry, categories: ['person', 'animal'] } : entry))
    const { items, problems } = joinDemonstrativesWithNouns(inputs({ governingVerbs: withCategories }))
    expect(problems).toEqual([])
    const pomáhat = items.find((item) => item.kind === 'verb' && item.verb === 'pomáhat')
    expect(pomáhat).toEqual({
      kind: 'verb',
      verb: 'pomáhat',
      case: 'dat',
      categories: ['person', 'animal'],
      forms: { '1sg': 'pomáhám', '2sg': 'pomáháš', '3sg': 'pomáhá', '1pl': 'pomáháme', '2pl': 'pomáháte', '3pl': 'pomáhají' },
    })
    expect(Object.keys(pomáhat!)).toEqual(['kind', 'verb', 'case', 'categories', 'forms'])
    expect(items.filter((item) => item.kind === 'verb' && 'categories' in item)).toEqual([pomáhat])
  })

  describe('writes nothing, and lists every problem, when', () => {
    it('a noun of the noun list is not a noun of the noun dataset, has no gender there, or a different one', () => {
      const { items, problems } = joinDemonstrativesWithNouns(
        inputs(
          nounListWith(
            { noun: 'pes', gender: 'm. živ.', categories: ['animal'] },
            { noun: 'vedoucí', gender: 'm. živ.', categories: ['person'] },
            { noun: 'dítě', gender: 'ž.', categories: ['person'] },
          ),
        ),
      )
      expect(items).toEqual([])
      expect(problems).toEqual([
        'noun "pes" is not a noun of cs/prirucka/noun-declension',
        'noun "vedoucí" has no gender in cs/prirucka/noun-declension',
        'noun "dítě" is "ž." in the noun list but "s." in cs/prirucka/noun-declension',
      ])
    })

    it('a plural gender is not one of m. živ., m. neživ., ž., s.', () => {
      expect(problemsOf(nounListWith({ noun: 'dítě', gender: 's.', 'plural-gender': 'f.', categories: ['person'] }))).toEqual([
        'noun "dítě" has the plural gender "f.", which is not one of m. živ., m. neživ., ž., s.',
      ])
    })

    it("a noun's categories are missing, not a list, hold an id that is not a category, or hold one twice", () => {
      const { items, problems } = joinDemonstrativesWithNouns(
        inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.' }, { noun: 'dítě', gender: 's.', categories: 'person' })),
      )
      expect(items).toEqual([])
      expect(problems).toEqual([
        'noun "advokát" has no categories (an empty list is a noun with no category)',
        'noun "dítě": categories must be a list of category ids',
      ])
      expect(problemsOf(nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['person', 'human', 'person'] }))).toEqual([
        `noun "advokát": "human" is not a category (${KNOWN_CATEGORIES})`,
        'noun "advokát": the category "person" is there twice',
      ])
    })

    it('a governing verb is not a verb of the verb dataset, or names a variant the verb does not have', () => {
      const wrong: GoverningVerb[] = [{ verb: 'být', case: 'nom', show: { '3sg': 'jsi' } }, ...governingVerbs.slice(1), { verb: 'pomoct', case: 'dat' }]
      expect(problemsOf({ governingVerbs: wrong })).toEqual([
        'governing verb "být" shows "jsi" for 3sg, which is not a variant of its 3sg (jest, je)',
        'governing verb "pomoct" is not a verb of cs/prirucka/verb-present-tense',
      ])
    })

    it("a governing verb's categories are empty, hold an id that is not a category, or hold one twice", () => {
      const wrong = [
        { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' }, categories: [] },
        { verb: 'bát se', case: 'gen', categories: ['person', 'human'] },
        { verb: 'pomáhat', case: 'dat', categories: ['person', 'animal', 'person'] },
        ...governingVerbs.slice(3),
      ] as unknown as GoverningVerb[]
      const { items, problems } = joinDemonstrativesWithNouns(inputs({ governingVerbs: wrong }))
      expect(items).toEqual([])
      expect(problems).toEqual([
        'governing verb "být": categories must not be empty (leave it out instead)',
        `governing verb "bát se": "human" is not a category (${KNOWN_CATEGORIES})`,
        'governing verb "pomáhat": the category "person" is there twice',
      ])
      // Listed next to the verb's other problems, also for a verb whose forms cannot be looked up.
      const twoProblems = [...governingVerbs, { verb: 'pomoct', case: 'dat', categories: [] }] as unknown as GoverningVerb[]
      expect(problemsOf({ governingVerbs: twoProblems })).toEqual([
        'governing verb "pomoct" is not a verb of cs/prirucka/verb-present-tense',
        'governing verb "pomoct": categories must not be empty (leave it out instead)',
      ])
    })

    it('a case other than the vocative has no governing verb', () => {
      const onlyThree = governingVerbs.filter((entry) => ['nom', 'dat', 'loc'].includes(entry.case))
      expect(problemsOf({ governingVerbs: onlyThree })).toEqual([
        'no governing verb is followed by the case gen',
        'no governing verb is followed by the case acc',
        'no governing verb is followed by the case ins',
      ])
    })

    it('the table gives no form for a cell a noun has', () => {
      const noPlural = { ...czech, form: (form: Parameters<typeof czech.form>[0]) => (form.number === 'pl' ? '' : czech.form(form)) }
      expect(problemsOf({ table: noPlural })).toEqual([
        'noun "advokát": the demonstrative pronoun has no form in nom-pl',
        'noun "dítě": the demonstrative pronoun has no form in nom-pl',
      ])
      // A gender the table does not know: the noun dataset and the noun list agree on it, but it declines nothing.
      const oddAdvokát = { ...advokát, gender: 'm.' }
      expect(problemsOf({ ...nounListWith({ noun: 'advokát', gender: 'm.', categories: ['person'] }), nouns: { name: 'n', items: [oddAdvokát] } })).toEqual([
        'noun "advokát": the demonstrative pronoun has no form in nom-sg: unknown gender "m."',
      ])
    })

    it('the table gives no dual form, or throws for one, for a cell where a noun has a dual form: the problem says it is the dual', () => {
      const onlyNoha = nounListWith({ noun: 'noha', gender: 'ž.', categories: ['body-part'] })
      const noDual = { ...czech, form: (form: Parameters<typeof czech.form>[0]) => (form.dual ? '' : czech.form(form)) }
      expect(problemsOf({ ...onlyNoha, table: noDual })).toEqual(['noun "noha": the demonstrative pronoun has no form in ins-pl (dual)'])
      const throwing = {
        ...czech,
        form(form: Parameters<typeof czech.form>[0]) {
          if (form.dual) throw new Error('No dual')
          return czech.form(form)
        },
      }
      expect(problemsOf({ ...onlyNoha, table: throwing })).toEqual(['noun "noha": the demonstrative pronoun has no form in ins-pl (dual): No dual'])
    })

    it('the table gives no plain form, or throws for it, for a cell where a noun has only dual forms: the page declines the pronoun in its plain form there too', () => {
      // The page tells the pronoun's dual form from its plain one (těma, but těch), so it asks for both.
      const onlyRuka = nounListWith({ noun: 'ruka', gender: 'ž.', categories: ['body-part'] })
      const isPlainInsPl = (form: Parameters<typeof czech.form>[0]) => form.caseId === 'ins' && form.number === 'pl' && !form.dual
      const noPlain = { ...czech, form: (form: Parameters<typeof czech.form>[0]) => (isPlainInsPl(form) ? '' : czech.form(form)) }
      expect(problemsOf({ ...onlyRuka, table: noPlain })).toEqual(['noun "ruka": the demonstrative pronoun has no form in ins-pl'])
      const throwing = {
        ...czech,
        form(form: Parameters<typeof czech.form>[0]) {
          if (isPlainInsPl(form)) throw new Error('No plain form')
          return czech.form(form)
        },
      }
      expect(problemsOf({ ...onlyRuka, table: throwing })).toEqual(['noun "ruka": the demonstrative pronoun has no form in ins-pl: No plain form'])
    })

    it('the noun list is not a list of nouns, or names a noun twice', () => {
      expect(problemsOf({ nounList: { noun: 'dítě' } })).toEqual(['the noun list must be a list of nouns'])
      expect(problemsOf(nounListWith('dítě', { gender: 's.' }))).toEqual([
        'noun list entry 1 must be an object with a noun, its gender and its categories',
        'noun list entry 2 has no noun',
      ])
      const dítěEntry = { noun: 'dítě', gender: 's.', categories: ['person'] }
      expect(problemsOf(nounListWith(dítěEntry, { ...dítěEntry }))).toEqual(['noun "dítě" is in the noun list twice'])
    })

    it('an input dataset item breaks its own contract, which check-data reports in full', () => {
      expect(problemsOf({ nouns: { name: 'cs/prirucka/noun-declension', items: [dítě, { ...advokát, cells: [] }] } })).toEqual([
        'noun "advokát" is not a valid item of cs/prirucka/noun-declension (npm run check-data says why)',
      ])
    })

    it("something the join makes breaks this quiz's contract", () => {
      const vocativeVerb = [...governingVerbs, { verb: 'pomáhat', preposition: 'k', case: 'voc' } as unknown as GoverningVerb]
      expect(problemsOf({ governingVerbs: vocativeVerb })).toEqual([
        'governing verb "pomáhat k": case must be one of nom, gen, dat, acc, loc, ins, found "voc"',
      ])
    })
  })

  describe('only warns, and makes the dataset all the same, about', () => {
    it('the nouns that have a form in a case but no governing verb of that case that fits them, one line per case', () => {
      // advokát, a person, has a dative and an instrumental; dítě, a person too, has neither, so it lacks nothing there.
      const { items, problems, warnings } = joinDemonstrativesWithNouns(inputs({ governingVerbs: fitting({ pomáhat: ['animal'], hýbat: ['thing', 'animal'] }) }))
      expect(problems).toEqual([])
      expect(items).toHaveLength(8)
      expect(warnings).toEqual([
        '1 noun is never asked in dat: no governing verb fits it (advokát)',
        '1 noun is never asked in ins: no governing verb fits it (advokát)',
      ])
    })

    it('with the count of such nouns and the first five of them, in noun list order', () => {
      const clothes = [
        { noun: 'čepice', gender: 'ž.' },
        { noun: 'kalhotky', gender: 'ž.' },
        { noun: 'kožich', gender: 'm. neživ.' },
        { noun: 'minisukně', gender: 'ž.' },
        { noun: 'oděv', gender: 'm. neživ.' },
        { noun: 'plášť', gender: 'm. neživ.' },
        { noun: 'šála', gender: 'ž.' },
      ]
      const worn = (count: number): Partial<DemonstrativeNounJoinInputs> => ({
        nounList: clothes.slice(0, count).map((entry) => ({ ...entry, categories: ['clothing'] })),
        nouns: {
          name: 'cs/prirucka/noun-declension',
          items: clothes.map(({ noun, gender }) => ({ prompt: noun, gender, cells: [cell('nom-sg', noun), cell('ins-sg', `${noun} (ins)`)] })),
        },
        governingVerbs: fitting({ hýbat: ['person'] }),
      })
      expect(joinDemonstrativesWithNouns(inputs(worn(7))).warnings).toEqual([
        '7 nouns are never asked in ins: no governing verb fits them (čepice, kalhotky, kožich, minisukně, oděv and 2 more)',
      ])
      expect(joinDemonstrativesWithNouns(inputs(worn(5))).warnings).toEqual([
        '5 nouns are never asked in ins: no governing verb fits them (čepice, kalhotky, kožich, minisukně, oděv)',
      ])
    })

    it('nothing while every governing verb fits every noun, as none has categories', () => {
      expect(joinDemonstrativesWithNouns(inputs()).warnings).toEqual([])
    })

    it('nothing where another governing verb of the case fits the noun: by a category they share, or, having none, as it fits every noun', () => {
      // pomáhat fits only animals, so the dative of advokát is left to a second verb of the dative, mluvit k.
      const dative = (categories?: Category[]): GoverningVerb[] => [
        ...fitting({ pomáhat: ['animal'] }),
        { verb: 'mluvit', preposition: 'k', case: 'dat', ...(categories === undefined ? {} : { categories }) },
      ]
      const GAP = ['1 noun is never asked in dat: no governing verb fits it (advokát)']
      const person = nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['work', 'person'] })
      expect(warningsOf({ ...person, governingVerbs: dative(['thing', 'group']) })).toEqual(GAP)
      expect(warningsOf({ ...person, governingVerbs: dative(['group', 'person']) })).toEqual([])
      expect(warningsOf({ ...person, governingVerbs: dative() })).toEqual([])
      // A noun with no category is fitted only by a verb with no categories.
      const uncategorised = nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: [] })
      expect(warningsOf({ ...uncategorised, governingVerbs: dative(['group', 'person']) })).toEqual(GAP)
      expect(warningsOf({ ...uncategorised, governingVerbs: dative() })).toEqual([])
    })

    it('nothing when it writes nothing: a gap is one of a dataset that was made', () => {
      const { items, problems, warnings } = joinDemonstrativesWithNouns(
        inputs({ governingVerbs: [...fitting({ pomáhat: ['animal'] }), { verb: 'pomoct', case: 'dat' }] }),
      )
      expect(items).toEqual([])
      expect(problems).toEqual(['governing verb "pomoct" is not a verb of cs/prirucka/verb-present-tense'])
      expect(warnings).toEqual([])
    })
  })
})

describe('check-data, on the committed Czech demonstratives with nouns', () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
  const FILE = 'cs/language-trainer/demonstrative-noun-declension.json'
  const STALE = 'data/cs/language-trainer/demonstrative-noun-declension.json is out of step with its inputs. Run: npm run join:cs:demonstratives'
  const committed = async () => ({
    data: await readDataFiles(join(root, 'data')),
    lists: await readFilesBelow(join(root, 'lists'), JOINS.flatMap((entry) => entry.lists)),
  })

  it('runs its join on every build, and finds the committed file in step with its inputs', async () => {
    expect(JOINS).toContain(czechDemonstrativesWithNouns)
    const { data, lists } = await committed()
    expect(data[FILE]).toBeDefined()
    expect((await checkJoins([czechDemonstrativesWithNouns], { data, lists }, root)).problems).toEqual([])
  })

  it('fails once the file is stale: a noun was taken off the noun list since it was joined, or the file is gone', async () => {
    const { data, lists } = await committed()
    const nounList = JSON.parse(lists['cs/sentence-nouns.json']!) as unknown[]
    const shorter = { 'cs/sentence-nouns.json': JSON.stringify(nounList.slice(1)) }
    expect((await checkJoins([czechDemonstrativesWithNouns], { data, lists: shorter }, root)).problems).toEqual([STALE])
    const { [FILE]: _gone, ...withoutIt } = data
    expect((await checkJoins([czechDemonstrativesWithNouns], { data: withoutIt, lists }, root)).problems).toEqual([STALE])
  })
})
