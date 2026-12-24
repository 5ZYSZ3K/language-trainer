import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import type { Variant } from '../../src/core/cell'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { KNOWN_CATEGORIES } from '../../src/quizzes/adjective-noun-declension/test-support'
import { POSSESSIVE_TABLES, type PossessiveTable } from '../../src/quizzes/possessive-noun-declension'
import { checkJoins, readDataFiles } from '../check-data'
import { JOINS } from './index'
import { readFilesBelow } from './join'
import { czechPossessivesWithNouns, joinPossessivesWithNouns, type PossessiveNounJoinInputs } from './possessive-noun-declension'

const czech = POSSESSIVE_TABLES.cs!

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

const inputs = (change: Partial<PossessiveNounJoinInputs> = {}): PossessiveNounJoinInputs => ({
  nounList: [
    { noun: 'advokát', gender: 'm. živ.', categories: ['person'] },
    { noun: 'dítě', gender: 's.', 'plural-gender': 'ž.', categories: ['person'] },
  ],
  nouns: { name: 'cs/prirucka/noun-declension', items: [dítě, advokát, noha, vedoucí] },
  verbs: { name: 'cs/prirucka/verb-present-tense', items: verbs },
  governingVerbs,
  table: czech,
  ...change,
})
const problemsOf = (change: Partial<PossessiveNounJoinInputs>) => joinPossessivesWithNouns(inputs(change)).problems
const nounListWith = (...entries: unknown[]) => ({ nounList: entries })

describe('joinPossessivesWithNouns', () => {
  it('makes the nouns in noun list order, then the governing verbs in module order', () => {
    const { items, problems } = joinPossessivesWithNouns(inputs())
    expect(problems).toEqual([])
    expect(items.map((item) => (item.kind === 'noun' ? item.prompt : item.verb))).toEqual([
      'advokát', 'dítě', 'být', 'bát se', 'pomáhat', 'vidět', 'mluvit', 'hýbat',
    ])
  })

  it('makes the nouns of demonstratives with nouns: a gender, a plural gender only when the noun list gives one, the categories and the cells', () => {
    const [advokátItem, dítěItem] = joinPossessivesWithNouns(inputs()).items
    expect(Object.keys(advokátItem!)).toEqual(['kind', 'prompt', 'gender', 'categories', 'cells'])
    expect(dítěItem).toEqual({
      kind: 'noun',
      prompt: 'dítě',
      gender: 's.',
      pluralGender: 'ž.',
      categories: ['person'],
      cells: [cell('nom-sg', 'dítě'), cell('voc-sg', 'dítě'), cell('nom-pl', 'děti')],
    })
  })

  it('gives a noun its categories as the noun list has them, in its order, and none for a noun with no category', () => {
    const { items, problems } = joinPossessivesWithNouns(
      inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['work', 'person'] }, { noun: 'dítě', gender: 's.', categories: [] })),
    )
    expect(problems).toEqual([])
    expect(items.slice(0, 2)).toMatchObject([
      { prompt: 'advokát', categories: ['work', 'person'] },
      { prompt: 'dítě', categories: [] },
    ])
  })

  it('keeps the vocative cells, which this quiz never asks, drops the non-final variants, and keeps a dual form’s remark', () => {
    const [advokátItem] = joinPossessivesWithNouns(inputs()).items
    expect(advokátItem).toEqual(
      expect.objectContaining({ cells: [cell('nom-sg', 'advokát'), cell('dat-sg', 'advokátovi'), cell('voc-sg', 'advokáte'), cell('nom-pl', 'advokáti'), cell('voc-pl', 'advokáti'), cell('ins-pl', 'advokáty')] }),
    )
    const { items, problems } = joinPossessivesWithNouns(inputs(nounListWith({ noun: 'noha', gender: 'ž.', categories: ['body-part'] })))
    expect(problems).toEqual([])
    expect(items[0]).toEqual(expect.objectContaining({ cells: [cell('nom-sg', 'noha'), cell('ins-pl', { value: 'nohama', remarks: ['dual'] }, 'nohami')] }))
  })

  it('makes a governing verb exactly as adjectives with nouns does', () => {
    const items = joinPossessivesWithNouns(inputs()).items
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
    const { items, problems } = joinPossessivesWithNouns(inputs({ governingVerbs: withCategories }))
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
      const { items, problems } = joinPossessivesWithNouns(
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
      const { items, problems } = joinPossessivesWithNouns(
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
        ...governingVerbs.filter((entry) => !['být', 'bát se', 'pomáhat'].includes(entry.verb)),
      ] as unknown as GoverningVerb[]
      const { items, problems } = joinPossessivesWithNouns(inputs({ governingVerbs: wrong }))
      expect(items).toEqual([])
      expect(problems).toEqual([
        'governing verb "být": categories must not be empty (leave it out instead)',
        `governing verb "bát se": "human" is not a category (${KNOWN_CATEGORIES})`,
        'governing verb "pomáhat": the category "person" is there twice',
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

    it('the table gives no form, for any of the three pronouns, for a cell a noun has', () => {
      for (const missing of czech.pronouns) {
        const noPlural: PossessiveTable = {
          ...czech,
          forms: (pronoun, form) => (pronoun === missing && form.number === 'pl' ? [] : czech.forms(pronoun, form)),
        }
        expect(problemsOf({ table: noPlural }), missing).toEqual([
          `noun "advokát": the possessive pronoun has no form in nom-pl for ${missing}`,
          `noun "dítě": the possessive pronoun has no form in nom-pl for ${missing}`,
        ])
      }
      const blankDative: PossessiveTable = { ...czech, forms: (pronoun, form) => (form.caseId === 'dat' ? [{ value: ' ' }] : czech.forms(pronoun, form)) }
      expect(problemsOf({ table: blankDative })).toEqual(['noun "advokát": the possessive pronoun has no form in dat-sg for můj'])
      // A gender the table does not know: the noun dataset and the noun list agree on it, but it declines nothing.
      const oddAdvokát = { ...advokát, gender: 'm.' }
      expect(problemsOf({ ...nounListWith({ noun: 'advokát', gender: 'm.', categories: ['person'] }), nouns: { name: 'n', items: [oddAdvokát] } })).toEqual([
        'noun "advokát": the possessive pronoun has no form in nom-sg: unknown gender "m."',
      ])
    })

    it('the table gives no dual form of a pronoun for a cell where a noun has a dual form: the problem says it is the dual', () => {
      const noDual: PossessiveTable = { ...czech, forms: (pronoun, form) => (pronoun === 'tvůj' && form.dual ? [] : czech.forms(pronoun, form)) }
      expect(problemsOf({ ...nounListWith({ noun: 'noha', gender: 'ž.', categories: ['body-part'] }), table: noDual })).toEqual([
        'noun "noha": the possessive pronoun has no form in ins-pl (dual) for tvůj',
      ])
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
    it('the nouns that have a form in a case but no governing verb of that case that fits them, as every sentence quiz does', () => {
      // advokát, a person, has a dative; dítě, a person too, has none, so it lacks nothing there.
      const onlyAnimals = governingVerbs.map((entry): GoverningVerb => (entry.verb === 'pomáhat' ? { ...entry, categories: ['animal'] } : entry))
      const { items, problems, warnings } = joinPossessivesWithNouns(inputs({ governingVerbs: onlyAnimals }))
      expect(problems).toEqual([])
      expect(items).toHaveLength(8)
      expect(warnings).toEqual(['1 noun is never asked in dat: no governing verb fits it (advokát)'])
    })

    it('nothing while every governing verb fits every noun, as none has categories', () => {
      expect(joinPossessivesWithNouns(inputs()).warnings).toEqual([])
    })
  })
})

describe('check-data, on the committed Czech possessives with nouns', () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
  const FILE = 'cs/language-trainer/possessive-noun-declension.json'
  const STALE = 'data/cs/language-trainer/possessive-noun-declension.json is out of step with its inputs. Run: npm run join:cs:possessives'
  const committed = async () => ({
    data: await readDataFiles(join(root, 'data')),
    lists: await readFilesBelow(join(root, 'lists'), JOINS.flatMap((entry) => entry.lists)),
  })

  it('runs its join on every build, and finds the committed file in step with its inputs', async () => {
    expect(JOINS).toContain(czechPossessivesWithNouns)
    const { data, lists } = await committed()
    expect(data[FILE]).toBeDefined()
    expect((await checkJoins([czechPossessivesWithNouns], { data, lists }, root)).problems).toEqual([])
  })

  it('fails once the file is stale: a noun was taken off the noun list since it was joined, or the file is gone', async () => {
    const { data, lists } = await committed()
    const nounList = JSON.parse(lists['cs/sentence-nouns.json']!) as unknown[]
    const shorter = { 'cs/sentence-nouns.json': JSON.stringify(nounList.slice(1)) }
    expect((await checkJoins([czechPossessivesWithNouns], { data, lists: shorter }, root)).problems).toEqual([STALE])
    const { [FILE]: _gone, ...withoutIt } = data
    expect((await checkJoins([czechPossessivesWithNouns], { data: withoutIt, lists }, root)).problems).toEqual([STALE])
  })
})
