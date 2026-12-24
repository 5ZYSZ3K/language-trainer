import { describe, expect, it } from 'vitest'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { PERSONAL_PRONOUN_TABLES, type PersonalPronounTable } from '../../src/quizzes/personal-pronoun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { advokát, advokátEntry, cell, governingVerbs, nohaEntry, sentenceInputs, verb, verbs } from '../../src/quizzes/sentence/test-support'
import { checkPersonalPronouns, positionGaps } from './personal-pronoun-declension'

const czech = PERSONAL_PRONOUN_TABLES.cs!

const check = (change: Partial<SentenceInputs> = {}, table = czech) => checkPersonalPronouns(sentenceInputs(change), table)
const problemsOf = (change: Partial<SentenceInputs>, table?: PersonalPronounTable) => check(change, table).problems
const warningsOf = (change: Partial<SentenceInputs>) => check(change).warnings
/** The governing verbs, those named in `categories` fitting only these categories. */
const fitting = (categories: Readonly<Record<string, Category[]>>): GoverningVerb[] =>
  governingVerbs.map((entry) => (entry.verb in categories ? { ...entry, categories: categories[entry.verb]! } : entry))

describe('the check of personal pronouns', () => {
  it('gives the items the join makes, with no problem, when nothing is wrong', () => {
    const { items, problems } = check()
    expect(problems).toEqual([])
    expect(items).toHaveLength(2 + governingVerbs.length)
  })

  describe('gives no items, and lists every problem, when', () => {
    it("a reflexive verb's form does not end with its particle", () => {
      const odd = verbs.map((item) =>
        item.prompt === 'bát se' ? verb('bát se', 'bojím', 'bojíš se', 'bojí se', 'bojíme se', 'bojíte se', 'bojíse') : item,
      )
      const { items, problems } = check({ verbs: { name: 'cs/prirucka/verb-present-tense', items: odd } })
      expect(items).toEqual([])
      expect(problems).toEqual([
        'governing verb "bát se": its 1sg, "bojím", does not end with its reflexive particle "se"',
        'governing verb "bát se": its 3pl, "bojíse", does not end with its reflexive particle "se"',
      ])
    })

    it('the table gives no form for a cell a noun has, in some position', () => {
      const noPlural: PersonalPronounTable = { ...czech, forms: (form, afterPreposition) => (form.number === 'pl' ? [] : czech.forms(form, afterPreposition)) }
      expect(problemsOf({}, noPlural)).toEqual([
        'noun "advokát": the personal pronoun has no form in nom-pl after the verb',
        'noun "dítě": the personal pronoun has no form in nom-pl after the verb',
      ])
      const onlyUnstressed: PersonalPronounTable = { ...czech, forms: () => [{ value: 'mu', remarks: ['unstressed-not-sentence-initial'] }] }
      expect(problemsOf({}, onlyUnstressed)).toEqual([
        'noun "advokát": the personal pronoun has no form in nom-sg at the start',
        'noun "dítě": the personal pronoun has no form in nom-sg at the start',
      ])
      // A gender the table does not know: the noun dataset and the noun list agree on it, but it declines nothing.
      const oddAdvokát = { ...advokát, gender: 'm.' }
      expect(problemsOf({ nounList: [{ ...advokátEntry, gender: 'm.' }], nouns: { name: 'n', items: [oddAdvokát] } })).toEqual([
        'noun "advokát": the personal pronoun has no form in nom-sg: unknown gender "m."',
      ])
    })

    it('the table gives no dual form for a cell where a noun has a dual form, in some position: the problem says it is the dual', () => {
      const noDual: PersonalPronounTable = { ...czech, forms: (form, afterPreposition) => (form.dual ? [] : czech.forms(form, afterPreposition)) }
      expect(problemsOf({ nounList: [nohaEntry] }, noDual)).toEqual([
        'noun "noha": the personal pronoun has no form in ins-pl (dual) after the verb',
      ])
    })
  })

  describe('only warns, and gives the items all the same, about', () => {
    it('the nouns with a governing verb that fits them in a case, but none that allows a position of that case, one line per case and position', () => {
      // pomáhat has a noun after the verb or at the start, mluvit k after its preposition. advokát is no animal, so only
      // mluvit k is left to him; dítě has no dative, so it lacks nothing there.
      const dative: GoverningVerb[] = [...fitting({ pomáhat: ['animal'] }), { verb: 'mluvit', preposition: 'k', case: 'dat' }]
      const { items, problems, warnings } = check({ governingVerbs: dative })
      expect(problems).toEqual([])
      expect(items).toHaveLength(9)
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
      const { warnings } = check({
        nounList: clothes.map((noun) => ({ noun, gender: 'ž.', categories: ['clothing'] })),
        nouns: {
          name: 'cs/prirucka/noun-declension',
          items: clothes.map((noun) => ({ prompt: noun, gender: 'ž.', cells: [cell('nom-sg', noun), cell('dat-sg', `${noun} (dat)`)] })),
        },
        governingVerbs: [...fitting({ pomáhat: ['person'] }), { verb: 'mluvit', preposition: 'k', case: 'dat' }],
      })
      expect(warnings).toEqual([
        '6 nouns are never asked in dat after the verb: no governing verb that fits them allows the position (čepice, kalhotky, minisukně, sukně, šála and 1 more)',
        '6 nouns are never asked in dat at the start: no governing verb that fits them allows the position (čepice, kalhotky, minisukně, sukně, šála and 1 more)',
      ])
    })

    it('nothing while every governing verb fits every noun: a position that no verb of a case allows is no gap', () => {
      // Nothing is said of the nominative at the start (být has a subject), nor of the locative after the verb (mluvit o).
      expect(warningsOf({})).toEqual([])
    })

    it('nothing when there is a problem', () => {
      const { problems, warnings } = check({ governingVerbs: [...fitting({ pomáhat: ['animal'] }), { verb: 'mluvit', preposition: 'k', case: 'dat' }, { verb: 'pomoct', case: 'dat' }] })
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
