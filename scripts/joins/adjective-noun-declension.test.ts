import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import type { Variant } from '../../src/core/cell'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import { ADJECTIVE_DECLENSION_GENERATORS, type AdjectiveDeclensionGenerator } from '../../src/quizzes/adjective-noun-declension/generators'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { KNOWN_CATEGORIES } from '../../src/quizzes/adjective-noun-declension/test-support'
import { checkJoins, readDataFiles } from '../check-data'
import { czechAdjectivesWithNouns, joinAdjectivesWithNouns, namedNounsAlreadyFitted, type AdjectiveNounJoinInputs } from './adjective-noun-declension'
import { JOINS } from './index'
import { readFilesBelow } from './join'

const czech = ADJECTIVE_DECLENSION_GENERATORS.cs!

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
    cell('nom-pl', 'advokáti'),
    cell('ins-pl', 'advokáty'),
  ],
}
const soudce = { prompt: 'soudce', gender: 'm. živ.', cells: [cell('nom-sg', 'soudce'), cell('gen-sg', 'soudce'), cell('nom-pl', 'soudci')] }
const dítě = { prompt: 'dítě', gender: 's.', cells: [cell('nom-sg', 'dítě'), cell('nom-pl', 'děti')] }
const kufr = { prompt: 'kufr', gender: 'm. neživ.', cells: [cell('nom-sg', 'kufr'), cell('nom-pl', 'kufry')] }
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
  verb('stát se', 'stanu se', 'staneš se', 'stane se', 'staneme se', 'stanete se', 'stanou se'),
]
const governingVerbs: GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } },
  { verb: 'bát se', case: 'gen' },
  { verb: 'pomáhat', case: 'dat' },
  { verb: 'vidět', case: 'acc' },
  { verb: 'mluvit', preposition: 'o', case: 'loc' },
  { verb: 'stát se', case: 'ins' },
]

// The entries of the two lists: the nouns as the noun list has them, and adjectives that name the nouns they fit, as the
// adjective list does, or fit them by a category (lidský fits both nouns, which are people).
const advokátEntry = { noun: 'advokát', gender: 'm. živ.', categories: ['person'] }
const dítěEntry = { noun: 'dítě', gender: 's.', 'plural-gender': 'ž.', categories: ['person'] }
const nohaEntry = { noun: 'noha', gender: 'ž.', categories: ['body-part'] }
const rukaEntry = { noun: 'ruka', gender: 'ž.', categories: ['body-part'] }
const kufrEntry = { noun: 'kufr', gender: 'm. neživ.', categories: ['thing'] }
const dobrý = { adjective: 'dobrý', nouns: ['advokát'] }
const chytrý = { adjective: 'chytrý', nouns: ['advokát'] }
const malý = { adjective: 'malý', nouns: ['dítě'] }
const lidský = { adjective: 'lidský', categories: ['person'] }

const inputs = (change: Partial<AdjectiveNounJoinInputs> = {}): AdjectiveNounJoinInputs => ({
  nounList: [advokátEntry, dítěEntry],
  adjectiveList: [dobrý, chytrý, malý],
  nouns: { name: 'cs/prirucka/noun-declension', items: [dítě, advokát, soudce, noha, ruka, vedoucí, kufr] },
  verbs: { name: 'cs/prirucka/verb-present-tense', items: verbs },
  governingVerbs,
  generator: czech,
  pruneCommand: 'npm run report:cs:sentences -- --prune',
  ...change,
})
const problemsOf = (change: Partial<AdjectiveNounJoinInputs>) => joinAdjectivesWithNouns(inputs(change)).problems
const nounListWith = (...entries: unknown[]) => ({ nounList: entries })
const adjectiveListWith = (...entries: unknown[]) => ({ adjectiveList: entries })

describe('joinAdjectivesWithNouns', () => {
  it('makes the nouns in noun list order, then the adjectives in adjective list order, then the governing verbs in module order', () => {
    const { items, problems } = joinAdjectivesWithNouns(inputs())
    expect(problems).toEqual([])
    expect(items.map((item) => (item.kind === 'noun' ? item.prompt : item.kind === 'adjective' ? item.adjective : item.verb))).toEqual([
      'advokát', 'dítě', 'dobrý', 'chytrý', 'malý', 'být', 'bát se', 'pomáhat', 'vidět', 'mluvit', 'stát se',
    ])
    expect(items.map((item) => item.kind)).toEqual(['noun', 'noun', 'adjective', 'adjective', 'adjective', 'verb', 'verb', 'verb', 'verb', 'verb', 'verb'])
  })

  it('gives a noun its gender from the noun dataset, its plural gender only when the noun list gives one, its categories and its cells, and no adjectives', () => {
    const [advokátItem, dítěItem] = joinAdjectivesWithNouns(inputs()).items
    expect(advokátItem).toEqual({ kind: 'noun', prompt: 'advokát', gender: 'm. živ.', categories: ['person'], cells: expect.any(Array) })
    expect(dítěItem).toEqual({
      kind: 'noun',
      prompt: 'dítě',
      gender: 's.',
      pluralGender: 'ž.',
      categories: ['person'],
      cells: [cell('nom-sg', 'dítě'), cell('nom-pl', 'děti')],
    })
    expect(Object.keys(dítěItem!)).toEqual(['kind', 'prompt', 'gender', 'pluralGender', 'categories', 'cells'])
  })

  it('gives an adjective its base form, and the categories it fits and the nouns it names as the adjective list has them, whichever it has', () => {
    const { items, problems } = joinAdjectivesWithNouns(
      inputs(
        adjectiveListWith(
          { nouns: ['dítě'], adjective: 'hodný', categories: ['person', 'animal'], note: 'the join reads nothing else of an entry' },
          { adjective: 'chytrý', categories: ['thing', 'person'] },
          { adjective: 'dobrý', nouns: ['dítě', 'advokát'] },
        ),
      ),
    )
    expect(problems).toEqual([])
    const adjectives = items.filter((item) => item.kind === 'adjective')
    expect(adjectives).toEqual([
      { kind: 'adjective', adjective: 'hodný', categories: ['person', 'animal'], nouns: ['dítě'] },
      { kind: 'adjective', adjective: 'chytrý', categories: ['thing', 'person'] },
      { kind: 'adjective', adjective: 'dobrý', nouns: ['dítě', 'advokát'] },
    ])
    expect(Object.keys(adjectives[0]!)).toEqual(['kind', 'adjective', 'categories', 'nouns'])
  })

  it('gives a noun its categories as the noun list has them, in its order, and none for a noun with no category', () => {
    const { items, problems } = joinAdjectivesWithNouns(
      inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['work', 'person'] }, { noun: 'dítě', gender: 's.', categories: [] })),
    )
    expect(problems).toEqual([])
    expect(items.slice(0, 2)).toMatchObject([
      { prompt: 'advokát', categories: ['work', 'person'] },
      { prompt: 'dítě', categories: [] },
    ])
  })

  it('keeps every cell of a noun, but drops its non-final variants, and keeps a dual form’s remark', () => {
    const [advokátItem] = joinAdjectivesWithNouns(inputs()).items
    expect(advokátItem).toEqual(
      expect.objectContaining({ cells: [cell('nom-sg', 'advokát'), cell('dat-sg', 'advokátovi'), cell('nom-pl', 'advokáti'), cell('ins-pl', 'advokáty')] }),
    )
    // A dual form keeps its remark and its place in its cell, in the instrumental plural and in any other cell.
    const dualCells = [
      cell('nom-sg', 'noha'),
      cell('gen-pl', 'noh', { value: 'nohou', remarks: ['dual'] }),
      cell('ins-pl', { value: 'nohama', remarks: ['dual'] }, 'nohami'),
    ]
    const onlyNoha = { nounList: [nohaEntry], adjectiveList: [{ adjective: 'dlouhý', nouns: ['noha'] }] }
    const { items, problems } = joinAdjectivesWithNouns(inputs({ ...onlyNoha, nouns: { name: 'n', items: [{ ...noha, cells: dualCells }] } }))
    expect(problems).toEqual([])
    expect(items[0]).toEqual(expect.objectContaining({ cells: dualCells }))
  })

  const explanation = { en: '<em>Sna</em> only after <em>ze</em>.', cs: '<em>Sna</em> jen po <em>ze</em>.' }
  /** The join of one noun, `sen`, with these `cells` and, unless it is undefined, an explanation. */
  const joinSen = (cells: ReturnType<typeof cell>[], own: typeof explanation | undefined = explanation) =>
    joinAdjectivesWithNouns(
      inputs({
        nounList: [{ noun: 'sen', gender: 'm. neživ.', categories: [] }],
        adjectiveList: [{ adjective: 'krásný', nouns: ['sen'] }],
        nouns: { name: 'n', items: [{ prompt: 'sen', gender: 'm. neživ.', ...(own && { explanation: own }), cells }] },
      }),
    )
  const remarked = (value: string, ...remarks: string[]) => ({ value, remarks })

  it('drops the variants of a set phrase with no preposition, and keeps every other one in its place with its remarks', () => {
    const { items, problems } = joinSen([
      cell('nom-sg', 'sen', remarked('b', 'bookish')),
      cell('gen-sg', remarked('sna', 'set-phrase:z'), 'snu', remarked('m', 'meaning', 'archaic')),
      cell('dat-sg', remarked('n', 'non-final'), remarked('c', 'colloquial'), 'snu'),
      cell('voc-sg', remarked('e', 'expressive'), 'sne'),
      cell('ins-sg', 'snem', remarked('p', 'set-phrase')),
      cell('nom-pl', remarked('l', 'less-commonly-used'), 'sny'),
      cell('ins-pl', remarked('d', 'dual', 'colloquial'), 'sny'),
    ])
    expect(problems).toEqual([])
    expect(items[0]).toEqual({
      kind: 'noun',
      prompt: 'sen',
      gender: 'm. neživ.',
      categories: [],
      explanation,
      cells: [
        cell('nom-sg', 'sen', remarked('b', 'bookish')),
        cell('gen-sg', remarked('sna', 'set-phrase:z'), 'snu', remarked('m', 'meaning', 'archaic')),
        cell('dat-sg', remarked('c', 'colloquial'), 'snu'),
        cell('voc-sg', remarked('e', 'expressive'), 'sne'),
        cell('ins-sg', 'snem'),
        cell('nom-pl', remarked('l', 'less-commonly-used'), 'sny'),
        cell('ins-pl', remarked('d', 'dual', 'colloquial'), 'sny'),
      ],
    })
    expect(Object.keys(items[0]!)).toEqual(['kind', 'prompt', 'gender', 'categories', 'explanation', 'cells'])
  })

  it('keeps a noun’s explanation only when the noun keeps a variant with a meaning or a set phrase with its preposition', () => {
    const explanationWith = (remark: string) => {
      const { items, problems } = joinSen([cell('nom-sg', 'sen'), cell('gen-sg', remarked('sna', remark), 'snu')])
      expect(problems, remark).toEqual([])
      return (items[0] as { explanation?: unknown }).explanation
    }
    for (const remark of ['meaning', 'set-phrase:z']) expect(explanationWith(remark), remark).toEqual(explanation)
    for (const remark of ['set-phrase', 'non-final', 'dual', 'bookish']) expect(explanationWith(remark), remark).toBeUndefined()
  })

  it('refuses a noun with a cell that has no variant left, naming both', () => {
    const left = (id: string) => `noun "sen": no variant of its ${id} is left: each is right only before another noun or in a set phrase`
    expect(joinSen([cell('nom-sg', 'sen'), cell('ins-sg', remarked('a', 'set-phrase'), remarked('b', 'non-final'))])).toEqual({
      items: [],
      problems: [left('ins-sg')],
      warnings: [],
    })
    // Nor is one with a preposition enough: a sentence without it would have no right form.
    expect(joinSen([cell('nom-sg', 'sen'), cell('gen-sg', remarked('sna', 'set-phrase:z'))]).problems).toEqual([left('gen-sg')])
  })

  it('gives a verb its subject and its preposition when it has them, its case, and the first variant of each person unless the entry names another', () => {
    const items = joinAdjectivesWithNouns(inputs()).items
    expect(items.find((item) => item.kind === 'verb' && item.verb === 'být')).toEqual({
      kind: 'verb',
      verb: 'být',
      subject: 'to',
      case: 'nom',
      forms: { '1sg': 'jsem', '2sg': 'jsi', '3sg': 'je', '1pl': 'jsme', '2pl': 'jste', '3pl': 'jsou' },
    })
    expect(items.find((item) => item.kind === 'verb' && item.verb === 'mluvit')).toEqual({
      kind: 'verb',
      verb: 'mluvit',
      preposition: 'o',
      case: 'loc',
      forms: { '1sg': 'mluvím', '2sg': 'mluvíš', '3sg': 'mluví', '1pl': 'mluvíme', '2pl': 'mluvíte', '3pl': 'mluví' },
    })
  })

  it('gives a verb the categories of its governing verb, and none where the governing verb has none', () => {
    const withCategories = governingVerbs.map((entry): GoverningVerb => (entry.verb === 'pomáhat' ? { ...entry, categories: ['person', 'animal'] } : entry))
    const { items, problems } = joinAdjectivesWithNouns(inputs({ governingVerbs: withCategories }))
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

  it('declines each adjective once per distinct form of the nouns it fits, a case, a number, a gender, a plural gender and the dual, not once per noun', () => {
    const declined: string[] = []
    const counting: AdjectiveDeclensionGenerator = {
      ...czech,
      decline(adjective, form) {
        const pluralGender = form.pluralGender === undefined ? '' : ` (${form.pluralGender})`
        declined.push(`${adjective} ${form.caseId}-${form.number} ${form.gender}${pluralGender}${form.dual ? ' dual' : ''}`)
        return czech.decline(adjective, form)
      },
    }
    const soudceEntry = { noun: 'soudce', gender: 'm. živ.', categories: ['person'] }
    const peopleAndLimbs = {
      nounList: [advokátEntry, soudceEntry, dítěEntry, nohaEntry, rukaEntry],
      adjectiveList: [lidský, { adjective: 'malý', nouns: ['dítě', 'noha', 'ruka'] }],
    }
    expect(problemsOf({ ...peopleAndLimbs, generator: counting })).toEqual([])
    expect(declined).toEqual([
      // advokát's four forms, then the one soudce has that advokát lacks, then those of dítě, another gender.
      'lidský nom-sg m. živ.',
      'lidský dat-sg m. živ.',
      'lidský nom-pl m. živ.',
      'lidský ins-pl m. živ.',
      'lidský gen-sg m. živ.',
      'lidský nom-sg s. (ž.)',
      'lidský nom-pl s. (ž.)',
      'malý nom-sg s. (ž.)',
      'malý nom-pl s. (ž.)',
      // noha's ins-pl has a dual and a plain form, in that order; ruka's has only the dual one, which noha has too.
      'malý nom-sg ž.',
      'malý ins-pl ž. dual',
      'malý ins-pl ž.',
    ])
  })

  describe('writes nothing, and lists every problem, when', () => {
    it('a noun of the noun list is not a noun of the noun dataset, has no gender there, or a different one', () => {
      const { items, problems } = joinAdjectivesWithNouns(
        inputs({
          ...nounListWith(
            { noun: 'pes', gender: 'm. živ.', categories: ['animal'] },
            { noun: 'vedoucí', gender: 'm. živ.', categories: ['person'] },
            { noun: 'dítě', gender: 'ž.', categories: ['person'] },
          ),
          ...adjectiveListWith({ adjective: 'dobrý', nouns: ['pes', 'vedoucí'] }, malý),
        }),
      )
      expect(items).toEqual([])
      expect(problems).toEqual([
        'noun "pes" is not a noun of cs/prirucka/noun-declension',
        'noun "vedoucí" has no gender in cs/prirucka/noun-declension',
        'noun "dítě" is "ž." in the noun list but "s." in cs/prirucka/noun-declension',
      ])
    })

    it('the adjective list is not a list of adjectives, an entry is not an object or has no adjective, or an adjective is there twice', () => {
      const { items, problems } = joinAdjectivesWithNouns(inputs({ adjectiveList: { adjective: 'dobrý', nouns: ['advokát'] } }))
      expect(items).toEqual([])
      expect(problems).toEqual(['the adjective list must be a list of adjectives'])
      expect(problemsOf(adjectiveListWith('dobrý', { nouns: ['advokát'] }, { adjective: ' ', categories: ['person'] }, lidský))).toEqual([
        'adjective list entry 1 must be an object with an adjective and the categories it fits, the nouns it names or both',
        'adjective list entry 2 has no adjective',
        'adjective list entry 3 has no adjective',
      ])
      expect(problemsOf(adjectiveListWith(dobrý, malý, { adjective: 'dobrý', categories: ['person'] }))).toEqual(['adjective "dobrý" is in the adjective list twice'])
    })

    it('an adjective has neither categories nor nouns, or its categories or its nouns are empty, not a list of text or hold a value twice', () => {
      expect(
        problemsOf(
          adjectiveListWith(
            { adjective: 'dobrý' },
            { adjective: 'chytrý', categories: [], nouns: [] },
            { adjective: 'malý', categories: 'person', nouns: 'dítě' },
            { adjective: 'hodný', categories: ['person', 'person'], nouns: ['dítě', 3] },
            { adjective: 'velký', nouns: ['dítě', 'advokát', 'dítě'] },
          ),
        ),
      ).toEqual([
        'adjective "dobrý": must have categories, nouns or both',
        'adjective "chytrý": categories must not be empty (leave it out instead)',
        'adjective "chytrý": nouns must not be empty (leave it out instead)',
        'adjective "malý": categories must be a list of category ids',
        'adjective "malý": nouns must be a list of text',
        'adjective "hodný": the category "person" is there twice',
        'adjective "hodný": nouns must be a list of text',
        'adjective "velký": the noun "dítě" is there twice',
      ])
    })

    it("an adjective's nouns are not all text and hold a noun twice: both are listed, as for its categories", () => {
      expect(problemsOf(adjectiveListWith({ adjective: 'dobrý', categories: ['person', 7, 'person'], nouns: ['advokát', 7, 'advokát'] }, malý))).toEqual([
        `adjective "dobrý": 7 is not a category (${KNOWN_CATEGORIES})`,
        'adjective "dobrý": the category "person" is there twice',
        'adjective "dobrý": nouns must be a list of text',
        'adjective "dobrý": the noun "advokát" is there twice',
      ])
    })

    it('an adjective has a category id that is not a category, or names a noun that is not in the noun list', () => {
      expect(problemsOf(adjectiveListWith({ adjective: 'hodný', categories: ['person', 'human'] }, { adjective: 'dobrý', nouns: ['pes', 'advokát', 'noha'] }))).toEqual([
        `adjective "hodný": "human" is not a category (${KNOWN_CATEGORIES})`,
        'adjective "dobrý" names the noun "pes", which is not in the noun list',
        'adjective "dobrý" names the noun "noha", which is not in the noun list',
      ])
    })

    it('an adjective cannot be declined in some form of a noun it fits, by name or by category: listed once, with the first such form', () => {
      // rychle is an adverb; otcův declines (a possessive), and so does every regular adjective.
      expect(problemsOf(adjectiveListWith(dobrý, { adjective: 'rychle', nouns: ['dítě', 'advokát'] }, { adjective: 'otcův', nouns: ['advokát'] }, malý))).toEqual([
        'adjective "rychle" cannot be declined in nom-sg of the noun "advokát": Not an adjective',
      ])
      expect(problemsOf(adjectiveListWith({ adjective: 'rychle', categories: ['thing', 'person'] }, lidský))).toEqual([
        'adjective "rychle" cannot be declined in nom-sg of the noun "advokát": Not an adjective',
      ])
      const pickyGenerator = { ...czech, decline: (adjective: string, form: { caseId: string }) => (form.caseId === 'ins' ? [] : czech.decline(adjective, form as never)) }
      expect(problemsOf({ generator: pickyGenerator })).toEqual([
        'adjective "dobrý" cannot be declined in ins-pl of the noun "advokát": it gives no form',
        'adjective "chytrý" cannot be declined in ins-pl of the noun "advokát": it gives no form',
      ])
    })

    it('an adjective has no dual form, or throws for one, where a noun it fits has a dual form: the problem says it is the dual', () => {
      const limbs = {
        ...nounListWith(nohaEntry, rukaEntry),
        ...adjectiveListWith({ adjective: 'malý', nouns: ['noha'] }, { adjective: 'velký', nouns: ['ruka'] }),
      }
      const noDual: AdjectiveDeclensionGenerator = { ...czech, decline: (adjective, form) => (form.dual ? [] : czech.decline(adjective, form)) }
      expect(problemsOf({ ...limbs, generator: noDual })).toEqual([
        'adjective "malý" cannot be declined in ins-pl (dual) of the noun "noha": it gives no form',
        'adjective "velký" cannot be declined in ins-pl (dual) of the noun "ruka": it gives no form',
      ])
      const throwing: AdjectiveDeclensionGenerator = {
        ...czech,
        decline(adjective, form) {
          if (form.dual) throw new Error('No dual')
          return czech.decline(adjective, form)
        },
      }
      expect(problemsOf({ ...limbs, generator: throwing })).toEqual([
        'adjective "malý" cannot be declined in ins-pl (dual) of the noun "noha": No dual',
        'adjective "velký" cannot be declined in ins-pl (dual) of the noun "ruka": No dual',
      ])
    })

    it('an adjective has no plain form, or throws for it, where a noun it fits has only dual forms: the page declines it in its plain form there too', () => {
      // The page tells the adjective's dual form from its plain one (malýma, but malých), so it asks for both.
      const rukaOnly = { ...nounListWith(rukaEntry), ...adjectiveListWith({ adjective: 'velký', nouns: ['ruka'] }) }
      const isPlainInsPl = (form: { caseId: string; number: string; dual?: true }) => form.caseId === 'ins' && form.number === 'pl' && !form.dual
      const noPlain: AdjectiveDeclensionGenerator = { ...czech, decline: (adjective, form) => (isPlainInsPl(form) ? [] : czech.decline(adjective, form)) }
      expect(problemsOf({ ...rukaOnly, generator: noPlain })).toEqual(['adjective "velký" cannot be declined in ins-pl of the noun "ruka": it gives no form'])
      const throwing: AdjectiveDeclensionGenerator = {
        ...czech,
        decline(adjective, form) {
          if (isPlainInsPl(form)) throw new Error('No plain form')
          return czech.decline(adjective, form)
        },
      }
      expect(problemsOf({ ...rukaOnly, generator: throwing })).toEqual(['adjective "velký" cannot be declined in ins-pl of the noun "ruka": No plain form'])
    })

    it('no adjective fits a noun: none names it, and none fits one of its categories', () => {
      const { items, problems } = joinAdjectivesWithNouns(inputs(adjectiveListWith(dobrý, { adjective: 'dřevěný', categories: ['thing', 'building'] })))
      expect(items).toEqual([])
      expect(problems).toEqual(['noun "dítě" has no adjective that fits it'])
      // A noun with no category is fitted only by an adjective that names it.
      const noCategory = nounListWith(advokátEntry, { noun: 'dítě', gender: 's.', categories: [] })
      expect(problemsOf({ ...noCategory, ...adjectiveListWith(lidský) })).toEqual(['noun "dítě" has no adjective that fits it'])
      expect(problemsOf({ ...noCategory, ...adjectiveListWith(lidský, malý) })).toEqual([])
    })

    it('one adjective has several of these problems: each is listed, by what can be read of the adjective', () => {
      expect(problemsOf(adjectiveListWith({ adjective: 'rychle', categories: ['human', 'person'], nouns: ['advokát', 'pes', 'advokát'] }))).toEqual([
        `adjective "rychle": "human" is not a category (${KNOWN_CATEGORIES})`,
        'adjective "rychle": the noun "advokát" is there twice',
        'adjective "rychle" names the noun "pes", which is not in the noun list',
        'adjective "rychle" cannot be declined in nom-sg of the noun "advokát": Not an adjective',
      ])
    })

    it('a noun an adjective names cannot be joined: only the noun’s own problem is listed', () => {
      const wrongGender = { ...nohaEntry, gender: 'm. živ.' }
      expect(problemsOf({ ...nounListWith(advokátEntry, wrongGender), ...adjectiveListWith({ adjective: 'dobrý', nouns: ['advokát', 'noha'] }) })).toEqual([
        'noun "noha" is "m. živ." in the noun list but "ž." in cs/prirucka/noun-declension',
      ])
    })

    it('a plural gender is not one of the genders the generator declines by', () => {
      expect(problemsOf({ ...nounListWith({ noun: 'dítě', gender: 's.', 'plural-gender': 'f.', categories: ['person'] }), ...adjectiveListWith(malý) })).toEqual([
        'noun "dítě" has the plural gender "f.", which is not one of m. živ., m. neživ., ž., s.',
      ])
    })

    it("a noun's categories are missing, not a list, hold an id that is not a category, or hold one twice", () => {
      const { items, problems } = joinAdjectivesWithNouns(inputs(nounListWith({ noun: 'advokát', gender: 'm. živ.' }, { noun: 'dítě', gender: 's.', categories: 'person' })))
      expect(items).toEqual([])
      expect(problems).toEqual([
        'noun "advokát" has no categories (an empty list is a noun with no category)',
        'noun "dítě": categories must be a list of category ids',
      ])
      const twice = nounListWith({ noun: 'advokát', gender: 'm. živ.', categories: ['person', 'human', 'person'] })
      expect(problemsOf({ ...twice, ...adjectiveListWith(dobrý) })).toEqual([
        `noun "advokát": "human" is not a category (${KNOWN_CATEGORIES})`,
        'noun "advokát": the category "person" is there twice',
      ])
    })

    it('a governing verb is not a verb of the verb dataset, or names a variant the verb does not have', () => {
      const wrong: GoverningVerb[] = [
        { verb: 'být', case: 'nom', show: { '3sg': 'jsi' } },
        ...governingVerbs.slice(1),
        { verb: 'pomoct', case: 'dat' },
      ]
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
      const { items, problems } = joinAdjectivesWithNouns(inputs({ governingVerbs: wrong }))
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

    it('the noun list is not a list of nouns, or names a noun twice', () => {
      // Without a noun list, no adjective is checked against it.
      expect(problemsOf({ nounList: { noun: 'dítě' } })).toEqual(['the noun list must be a list of nouns'])
      expect(problemsOf({ ...nounListWith('dítě', { gender: 's.' }), ...adjectiveListWith(lidský) })).toEqual([
        'noun list entry 1 must be an object with a noun, its gender and its categories',
        'noun list entry 2 has no noun',
      ])
      expect(problemsOf({ ...nounListWith(dítěEntry, { ...dítěEntry }), ...adjectiveListWith(malý) })).toEqual(['noun "dítě" is in the noun list twice'])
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
      const { items, problems, warnings } = joinAdjectivesWithNouns(inputs({ governingVerbs: onlyAnimals }))
      expect(problems).toEqual([])
      expect(items).not.toEqual([])
      expect(warnings).toEqual(['1 noun is never asked in dat: no governing verb fits it (advokát)'])
    })

    it('an adjective that fits no noun: it names none, and no noun has a category it fits, one line each', () => {
      const { items, problems, warnings } = joinAdjectivesWithNouns(
        inputs(adjectiveListWith(dobrý, { adjective: 'dřevěný', categories: ['thing', 'building'] }, malý, { adjective: 'mořský', categories: ['water'] })),
      )
      expect(problems).toEqual([])
      expect(items.filter((item) => item.kind === 'adjective')).toHaveLength(4)
      expect(warnings).toEqual([
        'adjective "dřevěný" fits no noun: it names none, and no noun has a category it fits (thing, building)',
        'adjective "mořský" fits no noun: it names none, and no noun has a category it fits (water)',
      ])
    })

    it('an adjective that names nouns its categories already fit, one line each after those, with how many they are and the command that removes them', () => {
      const { problems, warnings } = joinAdjectivesWithNouns(
        inputs({
          nounList: [advokátEntry, dítěEntry, kufrEntry],
          ...adjectiveListWith(
            { adjective: 'hodný', categories: ['person'], nouns: ['advokát', 'kufr', 'dítě'] },
            { adjective: 'mořský', categories: ['water'] },
            { adjective: 'malý', categories: ['thing', 'animal'], nouns: ['dítě', 'kufr'] },
          ),
        }),
      )
      expect(problems).toEqual([])
      expect(warnings).toEqual([
        'adjective "mořský" fits no noun: it names none, and no noun has a category it fits (water)',
        'adjective "hodný" names 2 nouns that its categories already fit. Run: npm run report:cs:sentences -- --prune',
        'adjective "malý" names 1 noun that its categories already fit. Run: npm run report:cs:sentences -- --prune',
      ])
    })

    it('nothing while every governing verb fits every noun, as none has categories', () => {
      expect(joinAdjectivesWithNouns(inputs()).warnings).toEqual([])
    })

    it('nothing when it writes nothing', () => {
      const { problems, warnings } = joinAdjectivesWithNouns(inputs(adjectiveListWith(dobrý, { adjective: 'mořský', categories: ['water'] })))
      expect(problems).toEqual(['noun "dítě" has no adjective that fits it'])
      expect(warnings).toEqual([])
    })

    it('nothing about an adjective that fits a noun and names none that its categories fit, whichever of the two it has', () => {
      const things = { nounList: [advokátEntry, dítěEntry, kufrEntry] }
      expect(joinAdjectivesWithNouns(inputs({ ...things, ...adjectiveListWith(lidský, { adjective: 'malý', categories: ['person'], nouns: ['kufr'] }) })).warnings).toEqual([])
    })
  })
})

describe('namedNounsAlreadyFitted', () => {
  const nouns = [
    { prompt: 'advokát', categories: ['person'] },
    { prompt: 'banka', categories: ['group', 'building'] },
    { prompt: 'kufr', categories: ['thing'] },
    { prompt: 'zdraví', categories: [] },
  ] satisfies { prompt: string; categories: Category[] }[]

  it('gives the nouns an adjective names that one of its categories fits too, in the order it names them', () => {
    expect(namedNounsAlreadyFitted({ categories: ['building', 'person'], nouns: ['kufr', 'banka', 'zdraví', 'advokát'] }, nouns)).toEqual(['banka', 'advokát'])
  })

  it('gives none for an adjective that fits by its categories alone or by its names alone, or that names only nouns its categories do not fit', () => {
    expect(namedNounsAlreadyFitted({ categories: ['person'] }, nouns)).toEqual([])
    expect(namedNounsAlreadyFitted({ nouns: ['advokát', 'kufr'] }, nouns)).toEqual([])
    // A noun with no category is fitted by its name only; a noun that is not among the nouns is fitted by nothing.
    expect(namedNounsAlreadyFitted({ categories: ['person'], nouns: ['kufr', 'zdraví', 'pes'] }, nouns)).toEqual([])
  })
})

describe('check-data, on the committed Czech adjectives with nouns', () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
  const FILE = 'cs/language-trainer/adjective-noun-declension.json'
  const ADJECTIVE_LIST = 'cs/sentence-adjectives.json'
  const STALE = 'data/cs/language-trainer/adjective-noun-declension.json is out of step with its inputs. Run: npm run join:cs:adjectives'
  const committed = async () => ({
    data: await readDataFiles(join(root, 'data')),
    lists: await readFilesBelow(join(root, 'lists'), JOINS.flatMap((entry) => entry.lists)),
  })

  it('reads the adjective list besides the noun list, which every sentence quiz reads', () => {
    expect(czechAdjectivesWithNouns.lists).toEqual(['cs/sentence-nouns.json', ADJECTIVE_LIST])
  })

  it('runs its join on every build, and finds the committed file in step with its inputs', async () => {
    expect(JOINS).toContain(czechAdjectivesWithNouns)
    const { data, lists } = await committed()
    expect(data[FILE]).toBeDefined()
    expect((await checkJoins([czechAdjectivesWithNouns], { data, lists }, root)).problems).toEqual([])
  })

  it('fails once the file is stale: the adjective list is in another order than when it was joined, or the file is gone', async () => {
    const { data, lists } = await committed()
    const adjectiveList = JSON.parse(lists[ADJECTIVE_LIST]!) as unknown[]
    const reordered = { ...lists, [ADJECTIVE_LIST]: JSON.stringify([...adjectiveList.slice(1), adjectiveList[0]]) }
    expect((await checkJoins([czechAdjectivesWithNouns], { data, lists: reordered }, root)).problems).toEqual([STALE])
    const { [FILE]: _gone, ...withoutIt } = data
    expect((await checkJoins([czechAdjectivesWithNouns], { data: withoutIt, lists }, root)).problems).toEqual([STALE])
  })

  it('cannot be joined without the adjective list, or with one that is not valid JSON', async () => {
    const { data, lists } = await committed()
    const { [ADJECTIVE_LIST]: _gone, ...withoutIt } = lists
    expect((await checkJoins([czechAdjectivesWithNouns], { data, lists: withoutIt }, root)).problems).toEqual([
      'data/cs/language-trainer/adjective-noun-declension.json cannot be joined: lists/cs/sentence-adjectives.json is missing',
    ])
    expect((await checkJoins([czechAdjectivesWithNouns], { data, lists: { ...lists, [ADJECTIVE_LIST]: '[{' } }, root)).problems).toEqual([
      'data/cs/language-trainer/adjective-noun-declension.json cannot be joined: lists/cs/sentence-adjectives.json is not valid JSON',
    ])
  })
})
