import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import type { Variant } from '../../src/core/cell'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { KNOWN_CATEGORIES } from '../../src/quizzes/adjective-noun-declension/test-support'
import { PERSONAL_PRONOUN_TABLES, type PersonalPronounTable } from '../../src/quizzes/personal-pronoun-declension'
import { checkJoins, readDataFiles } from '../check-data'
import { JOINS } from './index'
import { readFilesBelow } from './join'
import { czechPersonalPronouns, joinPersonalPronouns, positionGaps, type PersonalPronounJoinInputs } from './personal-pronoun-declension'

const czech = PERSONAL_PRONOUN_TABLES.cs!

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
  verb('všimnout si', 'všimnu si', 'všimneš si', 'všimne si', 'všimneme si', 'všimnete si', 'všimnou si'),
  verb('pomáhat', 'pomáhám', 'pomáháš', 'pomáhá', 'pomáháme', 'pomáháte', 'pomáhají'),
  verb('dívat se', 'dívám se', 'díváš se', 'dívá se', 'díváme se', 'díváte se', 'dívají se'),
  verb('mluvit', 'mluvím', 'mluvíš', 'mluví', 'mluvíme', 'mluvíte', 'mluví'),
  verb('hýbat', 'hýbu', 'hýbeš', 'hýbe', 'hýbeme', 'hýbete', 'hýbou'),
]
const governingVerbs: GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } },
  { verb: 'bát se', case: 'gen' },
  { verb: 'všimnout si', case: 'gen' },
  { verb: 'pomáhat', case: 'dat' },
  { verb: 'dívat se', preposition: 'na', case: 'acc' },
  { verb: 'mluvit', preposition: 'o', case: 'loc' },
  { verb: 'hýbat', case: 'ins' },
]

const inputs = (change: Partial<PersonalPronounJoinInputs> = {}): PersonalPronounJoinInputs => ({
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
/** The governing verbs, those named in `categories` fitting only these categories. */
const fitting = (categories: Readonly<Record<string, Category[]>>): GoverningVerb[] =>
  governingVerbs.map((entry) => (entry.verb in categories ? { ...entry, categories: categories[entry.verb]! } : entry))
const problemsOf = (change: Partial<PersonalPronounJoinInputs>) => joinPersonalPronouns(inputs(change)).problems
const warningsOf = (change: Partial<PersonalPronounJoinInputs>) => joinPersonalPronouns(inputs(change)).warnings
const nounListWith = (...entries: unknown[]) => ({ nounList: entries })
const verbItem = (name: string) => joinPersonalPronouns(inputs()).items.find((item) => item.kind === 'verb' && item.verb === name)

describe('joinPersonalPronouns', () => {
  it('makes the nouns in noun list order, then the governing verbs in module order', () => {
    const { items, problems } = joinPersonalPronouns(inputs())
    expect(problems).toEqual([])
    expect(items.map((item) => (item.kind === 'noun' ? item.prompt : item.verb))).toEqual([
      'advokát', 'dítě', 'být', 'bát se', 'všimnout si', 'pomáhat', 'dívat se', 'mluvit', 'hýbat',
    ])
  })

  it('makes a noun as demonstratives with nouns does: its categories, no vocative cells, no non-final variants, a dual form’s remark kept', () => {
    const [advokátItem, dítěItem] = joinPersonalPronouns(inputs()).items
    expect(advokátItem).toEqual({
      kind: 'noun',
      prompt: 'advokát',
      gender: 'm. živ.',
      categories: ['person'],
      cells: [cell('nom-sg', 'advokát'), cell('dat-sg', 'advokátovi'), cell('nom-pl', 'advokáti'), cell('ins-pl', 'advokáty')],
    })
    expect(dítěItem).toEqual({
      kind: 'noun',
      prompt: 'dítě',
      gender: 's.',
      pluralGender: 'ž.',
      categories: ['person'],
      cells: [cell('nom-sg', 'dítě'), cell('nom-pl', 'děti')],
    })
    // Its dataset keeps a dual form's remark too, though the page never shows the noun's forms.
    const { items, problems } = joinPersonalPronouns(inputs(nounListWith({ noun: 'noha', gender: 'ž.', categories: ['body-part'] })))
    expect(problems).toEqual([])
    expect(items[0]).toEqual(expect.objectContaining({ cells: [cell('nom-sg', 'noha'), cell('ins-pl', { value: 'nohama', remarks: ['dual'] }, 'nohami')] }))
  })

  it('gives a noun its categories as the noun list has them, in its order, and none for a noun with no category', () => {
    const { items, problems } = joinPersonalPronouns(
      inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['work', 'person'] }, { noun: 'dítě', gender: 's.', categories: [] })),
    )
    expect(problems).toEqual([])
    expect(items.slice(0, 2)).toMatchObject([
      { prompt: 'advokát', categories: ['work', 'person'] },
      { prompt: 'dítě', categories: [] },
    ])
  })

  it("keeps a reflexive verb's particle apart, cut off the end of every form: bát se → bojím, všimnout si → všimnu", () => {
    const bátSe = verbItem('bát se')
    expect(bátSe).toEqual({
      kind: 'verb',
      verb: 'bát se',
      reflexive: 'se',
      case: 'gen',
      forms: { '1sg': 'bojím', '2sg': 'bojíš', '3sg': 'bojí', '1pl': 'bojíme', '2pl': 'bojíte', '3pl': 'bojí' },
    })
    expect(Object.keys(bátSe!)).toEqual(['kind', 'verb', 'reflexive', 'case', 'forms'])
    expect(verbItem('všimnout si')).toMatchObject({ reflexive: 'si', forms: { '1sg': 'všimnu', '3pl': 'všimnou' } })
    expect(verbItem('dívat se')).toMatchObject({ reflexive: 'se', preposition: 'na', forms: { '1sg': 'dívám' } })
  })

  it('makes any other governing verb exactly as the other sentence quizzes do, without a reflexive particle', () => {
    expect(verbItem('být')).toEqual({
      kind: 'verb',
      verb: 'být',
      subject: 'to',
      case: 'nom',
      forms: { '1sg': 'jsem', '2sg': 'jsi', '3sg': 'je', '1pl': 'jsme', '2pl': 'jste', '3pl': 'jsou' },
    })
    expect(Object.keys(verbItem('mluvit')!)).toEqual(['kind', 'verb', 'preposition', 'case', 'forms'])
  })

  it('gives a verb the categories of its governing verb, and none where the governing verb has none', () => {
    const withCategories = governingVerbs.map((entry): GoverningVerb => (entry.verb === 'pomáhat' ? { ...entry, categories: ['person', 'animal'] } : entry))
    const { items, problems } = joinPersonalPronouns(inputs({ governingVerbs: withCategories }))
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

  it("keeps a reflexive verb's categories too, before its forms", () => {
    const withCategories = governingVerbs.map((entry): GoverningVerb => (entry.verb === 'bát se' ? { ...entry, categories: ['person', 'trouble'] } : entry))
    const bátSe = joinPersonalPronouns(inputs({ governingVerbs: withCategories })).items.find((item) => item.kind === 'verb' && item.verb === 'bát se')
    expect(bátSe).toMatchObject({ reflexive: 'se', categories: ['person', 'trouble'], forms: { '1sg': 'bojím' } })
    expect(Object.keys(bátSe!)).toEqual(['kind', 'verb', 'reflexive', 'case', 'categories', 'forms'])
  })

  describe('writes nothing, and lists every problem, when', () => {
    it("a reflexive verb's form does not end with its particle", () => {
      const odd = verbs.map((item) =>
        item.prompt === 'bát se' ? verb('bát se', 'bojím', 'bojíš se', 'bojí se', 'bojíme se', 'bojíte se', 'bojíse') : item,
      )
      const { items, problems } = joinPersonalPronouns(inputs({ verbs: { name: 'cs/prirucka/verb-present-tense', items: odd } }))
      expect(items).toEqual([])
      expect(problems).toEqual([
        'governing verb "bát se": its 1sg, "bojím", does not end with its reflexive particle "se"',
        'governing verb "bát se": its 3pl, "bojíse", does not end with its reflexive particle "se"',
      ])
    })

    it('a noun of the noun list is not a noun of the noun dataset, has no gender there, or a different one', () => {
      expect(
        problemsOf(
          nounListWith(
            { noun: 'pes', gender: 'm. živ.', categories: ['animal'] },
            { noun: 'vedoucí', gender: 'm. živ.', categories: ['person'] },
            { noun: 'dítě', gender: 'ž.', categories: ['person'] },
          ),
        ),
      ).toEqual([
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
      const { items, problems } = joinPersonalPronouns(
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
      const { items, problems } = joinPersonalPronouns(inputs({ governingVerbs: wrong }))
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

    it('the table gives no form for a cell a noun has, in some position', () => {
      const noPlural: PersonalPronounTable = { ...czech, forms: (form, afterPreposition) => (form.number === 'pl' ? [] : czech.forms(form, afterPreposition)) }
      expect(problemsOf({ table: noPlural })).toEqual([
        'noun "advokát": the personal pronoun has no form in nom-pl after the verb',
        'noun "dítě": the personal pronoun has no form in nom-pl after the verb',
      ])
      const onlyUnstressed: PersonalPronounTable = { ...czech, forms: () => [{ value: 'mu', remarks: ['unstressed-not-sentence-initial'] }] }
      expect(problemsOf({ table: onlyUnstressed })).toEqual([
        'noun "advokát": the personal pronoun has no form in nom-sg at the start',
        'noun "dítě": the personal pronoun has no form in nom-sg at the start',
      ])
      // A gender the table does not know: the noun dataset and the noun list agree on it, but it declines nothing.
      const oddAdvokát = { ...advokát, gender: 'm.' }
      expect(problemsOf({ ...nounListWith({ noun: 'advokát', gender: 'm.', categories: ['person'] }), nouns: { name: 'n', items: [oddAdvokát] } })).toEqual([
        'noun "advokát": the personal pronoun has no form in nom-sg: unknown gender "m."',
      ])
    })

    it('the table gives no dual form for a cell where a noun has a dual form, in some position: the problem says it is the dual', () => {
      const noDual: PersonalPronounTable = { ...czech, forms: (form, afterPreposition) => (form.dual ? [] : czech.forms(form, afterPreposition)) }
      expect(problemsOf({ ...nounListWith({ noun: 'noha', gender: 'ž.', categories: ['body-part'] }), table: noDual })).toEqual([
        'noun "noha": the personal pronoun has no form in ins-pl (dual) after the verb',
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
    it('the nouns with a governing verb that fits them in a case, but none that allows a position of that case, one line per case and position', () => {
      // pomáhat has a noun after the verb or at the start, mluvit k after its preposition. advokát is no animal, so only
      // mluvit k is left to him; dítě has no dative, so it lacks nothing there.
      const dative: GoverningVerb[] = [...fitting({ pomáhat: ['animal'] }), { verb: 'mluvit', preposition: 'k', case: 'dat' }]
      const { items, problems, warnings } = joinPersonalPronouns(inputs({ governingVerbs: dative }))
      expect(problems).toEqual([])
      expect(items).toHaveLength(10)
      expect(warnings).toEqual([
        '1 noun is never asked in dat after the verb: no governing verb that fits it allows the position (advokát)',
        '1 noun is never asked in dat at the start: no governing verb that fits it allows the position (advokát)',
      ])
    })

    it('the nouns that no governing verb of a case fits, as every sentence quiz does, first: they are in no gap of a position', () => {
      expect(warningsOf({ governingVerbs: fitting({ pomáhat: ['animal'] }) })).toEqual(['1 noun is never asked in dat: no governing verb fits it (advokát)'])
      // In the instrumental hýbat fits only things, and mluvit s, which fits advokát, has him after its preposition.
      const instrumental: GoverningVerb[] = [...fitting({ pomáhat: ['animal'], hýbat: ['thing'] }), { verb: 'mluvit', preposition: 's', case: 'ins' }]
      expect(warningsOf({ governingVerbs: instrumental })).toEqual([
        '1 noun is never asked in dat: no governing verb fits it (advokát)',
        '1 noun is never asked in ins after the verb: no governing verb that fits it allows the position (advokát)',
        '1 noun is never asked in ins at the start: no governing verb that fits it allows the position (advokát)',
      ])
    })

    it('with the count of such nouns and the first five of them, in noun list order', () => {
      const clothes = ['čepice', 'kalhotky', 'minisukně', 'sukně', 'šála', 'košile']
      const { warnings } = joinPersonalPronouns(
        inputs({
          nounList: clothes.map((noun) => ({ noun, gender: 'ž.', categories: ['clothing'] })),
          nouns: {
            name: 'cs/prirucka/noun-declension',
            items: clothes.map((noun) => ({ prompt: noun, gender: 'ž.', cells: [cell('nom-sg', noun), cell('dat-sg', `${noun} (dat)`)] })),
          },
          governingVerbs: [...fitting({ pomáhat: ['person'] }), { verb: 'mluvit', preposition: 'k', case: 'dat' }],
        }),
      )
      expect(warnings).toEqual([
        '6 nouns are never asked in dat after the verb: no governing verb that fits them allows the position (čepice, kalhotky, minisukně, sukně, šála and 1 more)',
        '6 nouns are never asked in dat at the start: no governing verb that fits them allows the position (čepice, kalhotky, minisukně, sukně, šála and 1 more)',
      ])
    })

    it('nothing while every governing verb fits every noun: a position that no verb of a case allows is no gap', () => {
      // Nothing is said of the nominative at the start (být has a subject), nor of the locative after the verb (mluvit o).
      expect(warningsOf({})).toEqual([])
    })

    it('nothing when it writes nothing', () => {
      const { problems, warnings } = joinPersonalPronouns(
        inputs({ governingVerbs: [...fitting({ pomáhat: ['animal'] }), { verb: 'mluvit', preposition: 'k', case: 'dat' }, { verb: 'pomoct', case: 'dat' }] }),
      )
      expect(problems).toEqual(['governing verb "pomoct" is not a verb of cs/prirucka/verb-present-tense'])
      expect(warnings).toEqual([])
    })
  })
})

describe('positionGaps', () => {
  const noun = (prompt: string, categories: Category[], ...cells: string[]) => ({ prompt, categories, cells: cells.map((id) => ({ id })) })
  const CLOTHES = ['čepice', 'kalhotky', 'kožich', 'minisukně', 'oděv', 'plášť', 'šála']
  const nouns = [
    noun('advokát', ['person'], 'nom-sg', 'dat-sg', 'ins-sg'),
    ...CLOTHES.map((prompt) => noun(prompt, ['clothing'], 'nom-sg', 'dat-sg', 'ins-sg')),
    noun('zdraví', [], 'nom-sg', 'dat-sg'),
  ]
  // The governing verbs as their module writes them: an entry is read as an item of a dataset is.
  const entries: GoverningVerb[] = [
    { verb: 'být', subject: 'to', case: 'nom' },
    { verb: 'pomáhat', case: 'dat', categories: ['person'] },
    { verb: 'jít', preposition: 'k', case: 'dat', categories: ['person', 'clothing'] },
    { verb: 'hýbat', case: 'ins', categories: ['clothing'] },
    { verb: 'mluvit', preposition: 's', case: 'ins', categories: ['person'] },
  ]

  it('gives, for each case and each position some verb of it allows, every noun that a verb of the case fits but none in that position', () => {
    expect(positionGaps(nouns, entries)).toEqual([
      // Nothing of the nominative: být fits every noun, and no verb of it allows another position than after the verb.
      // Nothing of zdraví in the dative either: no verb of the dative fits it, which is the gap of the case.
      { case: 'dat', position: 'after-verb', nouns: CLOTHES },
      { case: 'dat', position: 'start', nouns: CLOTHES },
      { case: 'ins', position: 'after-verb', nouns: ['advokát'] },
      { case: 'ins', position: 'after-preposition', nouns: CLOTHES },
      { case: 'ins', position: 'start', nouns: ['advokát'] },
    ])
  })

  it('has no gap while every verb fits every noun: each position of a case is then allowed by a verb that fits', () => {
    const withoutCategories: GoverningVerb[] = entries.map(({ categories: _categories, ...entry }) => entry)
    expect(positionGaps(nouns, withoutCategories)).toEqual([])
  })
})

describe('check-data, on the committed Czech personal pronouns', () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
  const FILE = 'cs/language-trainer/personal-pronoun-declension.json'
  const STALE = 'data/cs/language-trainer/personal-pronoun-declension.json is out of step with its inputs. Run: npm run join:cs:personal-pronouns'
  const committed = async () => ({
    data: await readDataFiles(join(root, 'data')),
    lists: await readFilesBelow(join(root, 'lists'), JOINS.flatMap((entry) => entry.lists)),
  })

  it('runs its join on every build, and finds the committed file in step with its inputs', async () => {
    expect(JOINS).toContain(czechPersonalPronouns)
    const { data, lists } = await committed()
    expect(data[FILE]).toBeDefined()
    expect((await checkJoins([czechPersonalPronouns], { data, lists }, root)).problems).toEqual([])
  })

  it('fails once the file is stale: a noun was taken off the noun list since it was joined, or the file is gone', async () => {
    const { data, lists } = await committed()
    const nounList = JSON.parse(lists['cs/sentence-nouns.json']!) as unknown[]
    const shorter = { 'cs/sentence-nouns.json': JSON.stringify(nounList.slice(1)) }
    expect((await checkJoins([czechPersonalPronouns], { data, lists: shorter }, root)).problems).toEqual([STALE])
    const { [FILE]: _gone, ...withoutIt } = data
    expect((await checkJoins([czechPersonalPronouns], { data: withoutIt, lists }, root)).problems).toEqual([STALE])
  })
})
