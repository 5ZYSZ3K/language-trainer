import { describe, expect, it } from 'vitest'
import { POSSESSIVE_TABLES, type PossessiveTable } from '../../src/quizzes/possessive-noun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { advokát, advokátEntry, nohaEntry, sentenceInputs } from '../../src/quizzes/sentence/test-support'
import { checkPossessivesWithNouns } from './possessive-noun-declension'

const czech = POSSESSIVE_TABLES.cs!

const problemsOf = (change: Partial<SentenceInputs>, table = czech) => checkPossessivesWithNouns(sentenceInputs(change), table).problems

describe('the check of possessives with nouns', () => {
  it('finds no problem, and warns about nothing, when nothing is wrong', () => {
    expect(checkPossessivesWithNouns(sentenceInputs(), czech)).toMatchObject({ problems: [], warnings: [] })
  })

  describe('lists a problem when', () => {
    it('the table gives no form, for any of the three pronouns, for a cell a noun has', () => {
      for (const missing of czech.pronouns) {
        const noPlural: PossessiveTable = {
          ...czech,
          forms: (pronoun, form) => (pronoun === missing && form.number === 'pl' ? [] : czech.forms(pronoun, form)),
        }
        expect(problemsOf({}, noPlural), missing).toEqual([
          `noun "advokát": the possessive pronoun has no form in nom-pl for ${missing}`,
          `noun "dítě": the possessive pronoun has no form in nom-pl for ${missing}`,
        ])
      }
      const blankDative: PossessiveTable = { ...czech, forms: (pronoun, form) => (form.caseId === 'dat' ? [{ value: ' ' }] : czech.forms(pronoun, form)) }
      expect(problemsOf({}, blankDative)).toEqual(['noun "advokát": the possessive pronoun has no form in dat-sg for můj'])
      // A gender the table does not know: the noun dataset and the noun list agree on it, but it declines nothing.
      const oddAdvokát = { ...advokát, gender: 'm.' }
      expect(problemsOf({ nounList: [{ ...advokátEntry, gender: 'm.' }], nouns: { name: 'n', items: [oddAdvokát] } })).toEqual([
        'noun "advokát": the possessive pronoun has no form in nom-sg: unknown gender "m."',
      ])
    })

    it('the table gives no dual form of a pronoun for a cell where a noun has a dual form: the problem says it is the dual', () => {
      const noDual: PossessiveTable = { ...czech, forms: (pronoun, form) => (pronoun === 'tvůj' && form.dual ? [] : czech.forms(pronoun, form)) }
      expect(problemsOf({ nounList: [nohaEntry] }, noDual)).toEqual([
        'noun "noha": the possessive pronoun has no form in ins-pl (dual) for tvůj',
      ])
    })
  })
})
