import { describe, expect, it } from 'vitest'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import { ADJECTIVE_DECLENSION_GENERATORS, type AdjectiveDeclensionGenerator } from '../../src/quizzes/adjective-noun-declension/generators'
import { KNOWN_CATEGORIES } from '../../src/quizzes/adjective-noun-declension/test-support'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { advokátEntry, dítěEntry, kufrEntry, nohaEntry, rukaEntry, sentenceInputs } from '../../src/quizzes/sentence/test-support'
import { checkAdjectivesWithNouns, CZECH_PRUNE, namedNounsAlreadyFitted } from './adjective-noun-declension'

const czech = ADJECTIVE_DECLENSION_GENERATORS.cs!

// Adjectives that name the nouns they fit, as the adjective list does, or fit them by a category (lidský fits both
// nouns, which are people).
const dobrý = { adjective: 'dobrý', nouns: ['advokát'] }
const chytrý = { adjective: 'chytrý', nouns: ['advokát'] }
const malý = { adjective: 'malý', nouns: ['dítě'] }
const lidský = { adjective: 'lidský', categories: ['person'] }

/** Inputs, some of them changed; either list may be anything that is JSON. */
interface Change extends Partial<Omit<SentenceInputs, 'nounList' | 'adjectiveList'>> {
  readonly nounList?: unknown
  readonly adjectiveList?: unknown
}
const check = (change: Change = {}, generator = czech) =>
  checkAdjectivesWithNouns(sentenceInputs({ adjectiveList: [dobrý, chytrý, malý], ...change } as Partial<SentenceInputs>), generator, CZECH_PRUNE)
const problemsOf = (change: Change, generator?: AdjectiveDeclensionGenerator) => check(change, generator).problems
const nounListWith = (...entries: unknown[]) => ({ nounList: entries })
const adjectiveListWith = (...entries: unknown[]) => ({ adjectiveList: entries })

describe('the check of adjectives with nouns', () => {
  it('gives the items the join makes, with no problem and no warning, when nothing is wrong', () => {
    const { items, problems, warnings } = check()
    expect(problems).toEqual([])
    expect(warnings).toEqual([])
    expect(items).toHaveLength(2 + 3 + 6)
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
    expect(problemsOf(peopleAndLimbs, counting)).toEqual([])
    expect(declined).toEqual([
      // advokát's six forms, then the one soudce has that advokát lacks, then those of dítě, another gender.
      'lidský nom-sg m. živ.',
      'lidský dat-sg m. živ.',
      'lidský voc-sg m. živ.',
      'lidský nom-pl m. živ.',
      'lidský voc-pl m. živ.',
      'lidský ins-pl m. živ.',
      'lidský gen-sg m. živ.',
      'lidský nom-sg s. (ž.)',
      'lidský voc-sg s. (ž.)',
      'lidský nom-pl s. (ž.)',
      'malý nom-sg s. (ž.)',
      'malý voc-sg s. (ž.)',
      'malý nom-pl s. (ž.)',
      // noha's ins-pl has a dual and a plain form, in that order; ruka's has only the dual one, which noha has too.
      'malý nom-sg ž.',
      'malý ins-pl ž. dual',
      'malý ins-pl ž.',
    ])
  })

  describe('gives no items, and lists every problem, when', () => {
    it('the adjective list is not a list of adjectives, an entry is not an object or has no adjective, or an adjective is there twice', () => {
      const { items, problems } = check({ adjectiveList: { adjective: 'dobrý', nouns: ['advokát'] } })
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
      expect(problemsOf({}, pickyGenerator)).toEqual([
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
      expect(problemsOf(limbs, noDual)).toEqual([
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
      expect(problemsOf(limbs, throwing)).toEqual([
        'adjective "malý" cannot be declined in ins-pl (dual) of the noun "noha": No dual',
        'adjective "velký" cannot be declined in ins-pl (dual) of the noun "ruka": No dual',
      ])
    })

    it('an adjective has no plain form, or throws for it, where a noun it fits has only dual forms: the page declines it in its plain form there too', () => {
      // The page tells the adjective's dual form from its plain one (malýma, but malých), so it asks for both.
      const rukaOnly = { ...nounListWith(rukaEntry), ...adjectiveListWith({ adjective: 'velký', nouns: ['ruka'] }) }
      const isPlainInsPl = (form: { caseId: string; number: string; dual?: true }) => form.caseId === 'ins' && form.number === 'pl' && !form.dual
      const noPlain: AdjectiveDeclensionGenerator = { ...czech, decline: (adjective, form) => (isPlainInsPl(form) ? [] : czech.decline(adjective, form)) }
      expect(problemsOf(rukaOnly, noPlain)).toEqual(['adjective "velký" cannot be declined in ins-pl of the noun "ruka": it gives no form'])
      const throwing: AdjectiveDeclensionGenerator = {
        ...czech,
        decline(adjective, form) {
          if (isPlainInsPl(form)) throw new Error('No plain form')
          return czech.decline(adjective, form)
        },
      }
      expect(problemsOf(rukaOnly, throwing)).toEqual(['adjective "velký" cannot be declined in ins-pl of the noun "ruka": No plain form'])
    })

    it('no adjective fits a noun: none names it, and none fits one of its categories', () => {
      const { items, problems } = check(adjectiveListWith(dobrý, { adjective: 'dřevěný', categories: ['thing', 'building'] }))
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

    it('the noun list is not a list of nouns: no adjective is checked against it', () => {
      expect(problemsOf({ nounList: { noun: 'dítě' } })).toEqual(['the noun list must be a list of nouns'])
    })

    it('a plural gender is not one of the genders the generator declines by', () => {
      expect(problemsOf(nounListWith(advokátEntry, { ...dítěEntry, 'plural-gender': 'f.' }))).toEqual([
        'noun "dítě" has the plural gender "f.", which is not one of m. živ., m. neživ., ž., s.',
      ])
    })
  })

  describe('only warns, and gives the items all the same, about', () => {
    it('an adjective that fits no noun: it names none, and no noun has a category it fits, one line each', () => {
      const { items, problems, warnings } = check(adjectiveListWith(dobrý, { adjective: 'dřevěný', categories: ['thing', 'building'] }, malý, { adjective: 'mořský', categories: ['water'] }))
      expect(problems).toEqual([])
      expect(items).toHaveLength(2 + 4 + 6)
      expect(warnings).toEqual([
        'adjective "dřevěný" fits no noun: it names none, and no noun has a category it fits (thing, building)',
        'adjective "mořský" fits no noun: it names none, and no noun has a category it fits (water)',
      ])
    })

    it('an adjective that names nouns its categories already fit, one line each after those, with how many they are and the command that removes them', () => {
      const { problems, warnings } = check({
        nounList: [advokátEntry, dítěEntry, kufrEntry],
        ...adjectiveListWith(
          { adjective: 'hodný', categories: ['person'], nouns: ['advokát', 'kufr', 'dítě'] },
          { adjective: 'mořský', categories: ['water'] },
          { adjective: 'malý', categories: ['thing', 'animal'], nouns: ['dítě', 'kufr'] },
        ),
      })
      expect(problems).toEqual([])
      expect(warnings).toEqual([
        'adjective "mořský" fits no noun: it names none, and no noun has a category it fits (water)',
        'adjective "hodný" names 2 nouns that its categories already fit. Run: npm run report:cs:sentences -- --prune',
        'adjective "malý" names 1 noun that its categories already fit. Run: npm run report:cs:sentences -- --prune',
      ])
    })

    it('nothing when there is a problem', () => {
      const { problems, warnings } = check(adjectiveListWith(dobrý, { adjective: 'mořský', categories: ['water'] }))
      expect(problems).toEqual(['noun "dítě" has no adjective that fits it'])
      expect(warnings).toEqual([])
    })

    it('nothing about an adjective that fits a noun and names none that its categories fit, whichever of the two it has', () => {
      const things = { nounList: [advokátEntry, dítěEntry, kufrEntry] }
      expect(check({ ...things, ...adjectiveListWith(lidský, { adjective: 'malý', categories: ['person'], nouns: ['kufr'] }) }).warnings).toEqual([])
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
