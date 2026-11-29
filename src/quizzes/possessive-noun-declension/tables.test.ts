import { describe, expect, it } from 'vitest'
import { GOVERNING_CASES } from '../adjective-noun-declension/sentence-items'
import { nounNumbers } from '../noun-declension/cells'
import { POSSESSIVE_TABLES } from './tables'

const LESS_COMMON = 'less-commonly-used'

describe('the Czech possessive pronoun table, as the quiz looks it up', () => {
  const czech = POSSESSIVE_TABLES.cs!

  it('has můj, tvůj and svůj, in that order, and svůj is the one whose possessor is the sentence’s subject', () => {
    expect(czech.pronouns).toEqual(['můj', 'tvůj', 'svůj'])
    expect(czech.pronounsWithSubjectAsPossessor).toEqual(['svůj'])
  })

  it('gives each pronoun’s variants by the neutral case and number ids, agreeing with the gender, in the table’s order', () => {
    expect(czech.forms('můj', { caseId: 'dat', number: 'sg', gender: 'm. živ.' })).toEqual([{ value: 'mému' }])
    expect(czech.forms('tvůj', { caseId: 'acc', number: 'sg', gender: 'm. živ.' })).toEqual([{ value: 'tvého' }])
    expect(czech.forms('svůj', { caseId: 'acc', number: 'sg', gender: 'm. neživ.' })).toEqual([{ value: 'svůj' }])
    expect(czech.forms('můj', { caseId: 'gen', number: 'sg', gender: 'ž.' })).toEqual([{ value: 'mé' }, { value: 'mojí' }])
    expect(czech.forms('svůj', { caseId: 'ins', number: 'sg', gender: 'ž.' })).toEqual([{ value: 'svou' }, { value: 'svojí' }])
    expect(czech.forms('tvůj', { caseId: 'ins', number: 'pl', gender: 's.' })).toEqual([{ value: 'tvými' }])
  })

  it('names every case but the vocative by its own id', () => {
    const forms = GOVERNING_CASES.map((caseId) => czech.forms('můj', { caseId, number: 'sg', gender: 's.' }).map((variant) => variant.value))
    expect(forms).toEqual([['mé', 'moje'], ['mého'], ['mému'], ['mé', 'moje'], ['mém'], ['mým']])
  })

  it('agrees in the plural with the plural gender, when the noun has one, and in the singular with its own gender: mé / moje děti', () => {
    expect(czech.forms('můj', { caseId: 'nom', number: 'pl', gender: 's.', pluralGender: 'ž.' })).toEqual([{ value: 'mé' }, { value: 'moje' }])
    expect(czech.forms('můj', { caseId: 'nom', number: 'pl', gender: 's.' })).toEqual([{ value: 'má' }, { value: 'moje' }])
    expect(czech.forms('můj', { caseId: 'nom', number: 'sg', gender: 's.', pluralGender: 'ž.' })).toEqual([{ value: 'mé' }, { value: 'moje' }])
  })

  it('marks the short nominative plural of an animate noun as less common, mí, tví and sví, and no other form', () => {
    const remarked = czech.pronouns.flatMap((pronoun) =>
      GOVERNING_CASES.flatMap((caseId) =>
        nounNumbers.flatMap((number) =>
          czech.genders.flatMap((gender) => czech.forms(pronoun, { caseId, number, gender }).filter((variant) => variant.remarks !== undefined)),
        ),
      ),
    )
    expect(remarked).toEqual([
      { value: 'mí', remarks: [LESS_COMMON] },
      { value: 'tví', remarks: [LESS_COMMON] },
      { value: 'sví', remarks: [LESS_COMMON] },
    ])
    expect(czech.forms('můj', { caseId: 'nom', number: 'pl', gender: 'm. živ.' })).toEqual([{ value: 'mí', remarks: [LESS_COMMON] }, { value: 'moji' }])
  })

  it('knows the four genders the noun dataset words, and throws for any other, or for a pronoun it does not have', () => {
    expect(czech.genders).toEqual(['m. živ.', 'm. neživ.', 'ž.', 's.'])
    expect(() => czech.forms('můj', { caseId: 'nom', number: 'sg', gender: 'm.' })).toThrow(/gender/)
    expect(() => czech.forms('můj', { caseId: 'nom', number: 'pl', gender: 's.', pluralGender: 'x' })).toThrow(/gender/)
    expect(() => czech.forms('jeho', { caseId: 'nom', number: 'sg', gender: 's.' })).toThrow(/possessive pronoun/)
  })
})
