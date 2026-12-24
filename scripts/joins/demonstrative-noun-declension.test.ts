import { describe, expect, it } from 'vitest'
import { DEMONSTRATIVE_TABLES } from '../../src/quizzes/demonstrative-noun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { advokát, advokátEntry, nohaEntry, rukaEntry, sentenceInputs } from '../../src/quizzes/sentence/test-support'
import { checkDemonstrativesWithNouns } from './demonstrative-noun-declension'

const czech = DEMONSTRATIVE_TABLES.cs!

const problemsOf = (change: Partial<SentenceInputs>, table = czech) => checkDemonstrativesWithNouns(sentenceInputs(change), table).problems

describe('the check of demonstratives with nouns', () => {
  it('finds no problem, and warns about nothing, when nothing is wrong', () => {
    expect(checkDemonstrativesWithNouns(sentenceInputs(), czech)).toMatchObject({ problems: [], warnings: [] })
  })

  describe('lists a problem when', () => {
    it('the table gives no form for a cell a noun has', () => {
      const noPlural = { ...czech, form: (form: Parameters<typeof czech.form>[0]) => (form.number === 'pl' ? '' : czech.form(form)) }
      expect(problemsOf({}, noPlural)).toEqual([
        'noun "advokát": the demonstrative pronoun has no form in nom-pl',
        'noun "dítě": the demonstrative pronoun has no form in nom-pl',
      ])
      // A gender the table does not know: the noun dataset and the noun list agree on it, but it declines nothing.
      const oddAdvokát = { ...advokát, gender: 'm.' }
      expect(problemsOf({ nounList: [{ ...advokátEntry, gender: 'm.' }], nouns: { name: 'n', items: [oddAdvokát] } })).toEqual([
        'noun "advokát": the demonstrative pronoun has no form in nom-sg: unknown gender "m."',
      ])
    })

    it('the table gives no dual form, or throws for one, for a cell where a noun has a dual form: the problem says it is the dual', () => {
      const onlyNoha = { nounList: [nohaEntry] }
      const noDual = { ...czech, form: (form: Parameters<typeof czech.form>[0]) => (form.dual ? '' : czech.form(form)) }
      expect(problemsOf(onlyNoha, noDual)).toEqual(['noun "noha": the demonstrative pronoun has no form in ins-pl (dual)'])
      const throwing = {
        ...czech,
        form(form: Parameters<typeof czech.form>[0]) {
          if (form.dual) throw new Error('No dual')
          return czech.form(form)
        },
      }
      expect(problemsOf(onlyNoha, throwing)).toEqual(['noun "noha": the demonstrative pronoun has no form in ins-pl (dual): No dual'])
    })

    it('the table gives no plain form, or throws for it, for a cell where a noun has only dual forms: the page declines the pronoun in its plain form there too', () => {
      // The page tells the pronoun's dual form from its plain one (těma, but těch), so it asks for both.
      const onlyRuka = { nounList: [rukaEntry] }
      const isPlainInsPl = (form: Parameters<typeof czech.form>[0]) => form.caseId === 'ins' && form.number === 'pl' && !form.dual
      const noPlain = { ...czech, form: (form: Parameters<typeof czech.form>[0]) => (isPlainInsPl(form) ? '' : czech.form(form)) }
      expect(problemsOf(onlyRuka, noPlain)).toEqual(['noun "ruka": the demonstrative pronoun has no form in ins-pl'])
      const throwing = {
        ...czech,
        form(form: Parameters<typeof czech.form>[0]) {
          if (isPlainInsPl(form)) throw new Error('No plain form')
          return czech.form(form)
        },
      }
      expect(problemsOf(onlyRuka, throwing)).toEqual(['noun "ruka": the demonstrative pronoun has no form in ins-pl: No plain form'])
    })
  })
})
