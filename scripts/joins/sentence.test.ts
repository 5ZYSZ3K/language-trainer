import { describe, expect, it } from 'vitest'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { KNOWN_CATEGORIES } from '../../src/quizzes/adjective-noun-declension/test-support'
import { DEMONSTRATIVE_TABLES, demonstrativeNounContract } from '../../src/quizzes/demonstrative-noun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { czechDemonstrativesWithNouns } from '../../src/quizzes/sentence/joins.cs'
import { advokát, advokátEntry, cell, dítě, dítěEntry, governingVerbs, sentenceInputs, verbs } from '../../src/quizzes/sentence/test-support'
import { checkSentenceJoin, czechSentenceCheck } from './sentence'

// What is checked of every sentence quiz's join, once: what one quiz adds is tested with it.

const GENDERS = ['m. živ.', 'm. neživ.', 'ž.', 's.']
const check = (change: Partial<SentenceInputs> = {}) => checkSentenceJoin(sentenceInputs(change), { contract: demonstrativeNounContract, genders: GENDERS })
const problemsOf = (change: Partial<SentenceInputs>) => check(change).problems
/** A noun list with these entries, which may be anything that is JSON. */
const nounListWith = (...entries: unknown[]) => ({ nounList: entries as SentenceInputs['nounList'] })
/** The governing verbs, those named in `categories` with these categories. */
const fitting = (categories: Readonly<Record<string, Category[]>>): GoverningVerb[] =>
  governingVerbs.map((entry) => (entry.verb in categories ? { ...entry, categories: categories[entry.verb]! } : entry))

describe('the check of a sentence quiz’s join', () => {
  it('gives the items the join makes, with no problem and no warning, when nothing is wrong', () => {
    const { items, problems, warnings } = check()
    expect(problems).toEqual([])
    expect(warnings).toEqual([])
    expect(items).toHaveLength(2 + governingVerbs.length)
  })

  describe('gives no items, and lists every problem, when', () => {
    it('a noun of the noun list is not a noun of the noun dataset, has no gender there, or a different one', () => {
      const { items, problems } = check(
        nounListWith(
          { noun: 'pes', gender: 'm. živ.', categories: ['animal'] },
          { noun: 'vedoucí', gender: 'm. živ.', categories: ['person'] },
          { noun: 'dítě', gender: 'ž.', categories: ['person'] },
        ),
      )
      expect(items).toEqual([])
      expect(problems).toEqual([
        'noun "pes" is not a noun of cs/prirucka/noun-declension',
        'noun "vedoucí" has no gender in cs/prirucka/noun-declension',
        'noun "dítě" is "ž." in the noun list but "s." in cs/prirucka/noun-declension',
      ])
    })

    it('a plural gender is not one of the genders the quiz declines by', () => {
      expect(problemsOf(nounListWith({ ...dítěEntry, 'plural-gender': 'f.' }))).toEqual([
        'noun "dítě" has the plural gender "f.", which is not one of m. živ., m. neživ., ž., s.',
      ])
    })

    it("a noun's categories are missing, not a list, hold an id that is not a category, or hold one twice", () => {
      expect(problemsOf(nounListWith({ noun: 'advokát', gender: 'm. živ.' }, { noun: 'dítě', gender: 's.', categories: 'person' }))).toEqual([
        'noun "advokát" has no categories (an empty list is a noun with no category)',
        'noun "dítě": categories must be a list of category ids',
      ])
      expect(problemsOf(nounListWith({ ...advokátEntry, categories: ['person', 'human', 'person'] }))).toEqual([
        `noun "advokát": "human" is not a category (${KNOWN_CATEGORIES})`,
        'noun "advokát": the category "person" is there twice',
      ])
      expect(problemsOf(nounListWith({ ...advokátEntry, categories: [] }))).toEqual([])
    })

    it('one noun has several problems: each is listed', () => {
      expect(problemsOf(nounListWith({ noun: 'pes', gender: 'm. živ.', 'plural-gender': 'f.' }))).toEqual([
        'noun "pes" is not a noun of cs/prirucka/noun-declension',
        'noun "pes" has the plural gender "f.", which is not one of m. živ., m. neživ., ž., s.',
        'noun "pes" has no categories (an empty list is a noun with no category)',
      ])
    })

    it('the noun list is not a list of nouns, or names a noun twice', () => {
      expect(problemsOf({ nounList: { noun: 'dítě' } as unknown as SentenceInputs['nounList'] })).toEqual(['the noun list must be a list of nouns'])
      expect(problemsOf(nounListWith('dítě', { gender: 's.' }))).toEqual([
        'noun list entry 1 must be an object with a noun, its gender and its categories',
        'noun list entry 2 has no noun',
      ])
      expect(problemsOf(nounListWith(dítěEntry, { ...dítěEntry }))).toEqual(['noun "dítě" is in the noun list twice'])
    })

    it('a noun is left with a cell that has no variant every sentence takes, a vocative one too', () => {
      const left = (id: string) => `noun "advokát": no variant of its ${id} is left: each is right only before another noun or in a set phrase`
      const withCell = (id: string, ...remarks: string[][]) => ({
        ...nounListWith(advokátEntry),
        nouns: {
          name: 'n',
          items: [{ ...advokát, explanation: { en: 'x', cs: 'x' }, cells: [cell('nom-sg', 'advokát'), cell(id, ...remarks.map((codes, i) => ({ value: `${i}`, remarks: codes })))] }],
        },
      })
      expect(problemsOf(withCell('ins-sg', ['set-phrase'], ['non-final']))).toEqual([left('ins-sg')])
      // Nor is one with a preposition enough: a sentence without it would have no right form.
      expect(problemsOf(withCell('gen-sg', ['set-phrase:z']))).toEqual([left('gen-sg')])
      expect(problemsOf(withCell('voc-sg', ['non-final']))).toEqual([left('voc-sg')])
    })

    it('a governing verb is not a verb of the verb dataset, or names a variant the verb does not have', () => {
      const wrong: GoverningVerb[] = [{ verb: 'být', case: 'nom', show: { '3sg': 'jsi' } }, ...governingVerbs.slice(1), { verb: 'pomoct', case: 'dat' }]
      expect(problemsOf({ governingVerbs: wrong })).toEqual([
        'governing verb "být" shows "jsi" for 3sg, which is not a variant of its 3sg (jest, je)',
        'governing verb "pomoct" is not a verb of cs/prirucka/verb-present-tense',
      ])
    })

    it("a governing verb's categories are empty, not a list, hold an id that is not a category, or hold one twice", () => {
      const wrong = fitting({
        být: [],
        'bát se': ['person', 'human'] as Category[],
        pomáhat: ['person', 'animal', 'person'],
        vidět: 'person' as unknown as Category[],
      })
      expect(problemsOf({ governingVerbs: wrong })).toEqual([
        'governing verb "být": categories must not be empty (leave it out instead)',
        `governing verb "bát se": "human" is not a category (${KNOWN_CATEGORIES})`,
        'governing verb "pomáhat": the category "person" is there twice',
        'governing verb "vidět": categories must be a list of category ids',
      ])
    })

    it('a case other than the vocative has no governing verb', () => {
      expect(problemsOf({ governingVerbs: governingVerbs.filter((entry) => ['nom', 'dat', 'loc'].includes(entry.case)) })).toEqual([
        'no governing verb is followed by the case gen',
        'no governing verb is followed by the case acc',
        'no governing verb is followed by the case ins',
      ])
    })

    it('an item it needs of an input dataset breaks its own contract, which check-data reports in full with that dataset', () => {
      const nouns = { name: 'cs/prirucka/noun-declension', items: [dítě, { ...advokát, cells: [] }] }
      const brokenVerbs = { name: 'cs/prirucka/verb-present-tense', items: verbs.map((item) => (item.prompt === 'vidět' ? { ...item, cells: [] } : item)) }
      expect(problemsOf({ nouns, verbs: brokenVerbs })).toEqual([
        'noun "advokát" is not a valid item of cs/prirucka/noun-declension (its problems are listed with that dataset\'s)',
        'governing verb "vidět" is not a valid item of cs/prirucka/verb-present-tense (its problems are listed with that dataset\'s)',
      ])
    })

    it('an item the join makes breaks the quiz’s contract, or repeats the key of an earlier one: a governing verb is there twice', () => {
      const more = [...governingVerbs, { verb: 'pomáhat', preposition: 'k', case: 'voc' } as unknown as GoverningVerb, { verb: 'mluvit', preposition: 'o', case: 'loc' }] as GoverningVerb[]
      expect(problemsOf({ governingVerbs: more })).toEqual([
        'governing verb "pomáhat k": case must be one of nom, gen, dat, acc, loc, ins, found "voc"',
        'governing verb "mluvit o": repeats the key "verb:mluvit+o" of an earlier item',
      ])
    })

    it('there are problems of several kinds: one does not hide another', () => {
      const { problems, warnings } = check({
        ...nounListWith({ noun: 'pes', gender: 'm. živ.', categories: ['animal'] }, advokátEntry),
        governingVerbs: [...fitting({ pomáhat: ['animal'] }), { verb: 'pomoct', case: 'dat' }],
      })
      expect(problems).toEqual(['noun "pes" is not a noun of cs/prirucka/noun-declension', 'governing verb "pomoct" is not a verb of cs/prirucka/verb-present-tense'])
      // A dataset with a problem gives no warning.
      expect(warnings).toEqual([])
    })
  })

  describe('only warns, and gives the items all the same, about', () => {
    it('the nouns that have a form in a case but no governing verb of that case that fits them, one line per case', () => {
      // advokát, a person, has a dative and an instrumental; dítě, a person too, has neither, so it lacks nothing there.
      const { items, problems, warnings } = check({ governingVerbs: fitting({ pomáhat: ['animal'], hýbat: ['thing'] }) })
      expect(problems).toEqual([])
      expect(items).not.toEqual([])
      expect(warnings).toEqual(['1 noun is never asked in dat: no governing verb fits it (advokát)', '1 noun is never asked in ins: no governing verb fits it (advokát)'])
    })

    it('with the count of such nouns and the first five of them, in noun list order', () => {
      const clothes = ['čepice', 'kalhotky', 'minisukně', 'sukně', 'šála', 'košile']
      const { warnings } = check({
        ...nounListWith(...clothes.map((noun) => ({ noun, gender: 'ž.', categories: ['clothing'] }))),
        nouns: { name: 'n', items: clothes.map((noun) => ({ prompt: noun, gender: 'ž.', cells: [cell('nom-sg', noun), cell('ins-sg', `${noun} (ins)`)] })) },
        governingVerbs: fitting({ hýbat: ['person'] }),
      })
      expect(warnings).toEqual(['6 nouns are never asked in ins: no governing verb fits them (čepice, kalhotky, minisukně, sukně, šála and 1 more)'])
    })
  })
})

describe('the check of a Czech sentence quiz', () => {
  it('refuses a quiz with nothing to decline its first blank’s word by in Czech', () => {
    const { check } = czechSentenceCheck({
      join: czechDemonstrativesWithNouns,
      command: '',
      declensions: {} as typeof DEMONSTRATIVE_TABLES,
      declensionName: 'demonstrative pronoun table',
      check: () => ({ items: [], problems: [], warnings: [] }),
    })
    expect(check({ datasets: {}, lists: {} }).problems).toEqual(['there is no Czech demonstrative pronoun table'])
  })
})
