import { describe, expect, it } from 'vitest'
import { ADJECTIVE_DECLENSION_GENERATORS } from './generators'

describe('the Czech adjective declension generator, as the quiz looks it up', () => {
  const czech = ADJECTIVE_DECLENSION_GENERATORS.cs!

  it('declines by the neutral case and number ids: gen + pl is the genitive plural', () => {
    expect(czech.decline('dobrý', { caseId: 'gen', number: 'pl', gender: 'm. živ.' })).toEqual(['dobrých'])
    expect(czech.decline('dobrý', { caseId: 'nom', number: 'pl', gender: 'm. živ.' })).toEqual(['dobří'])
    expect(czech.decline('cizí', { caseId: 'ins', number: 'sg', gender: 'ž.' })).toEqual(['cizí'])
  })

  it('names every case by its own id', () => {
    const forms = (['nom', 'gen', 'dat', 'acc', 'voc', 'loc', 'ins'] as const).map((caseId) =>
      czech.decline('mladý', { caseId, number: 'sg', gender: 'm. živ.' }),
    )
    expect(forms).toEqual([['mladý'], ['mladého'], ['mladému'], ['mladého'], ['mladý'], ['mladém'], ['mladým']])
  })

  it('agrees in the plural with the plural gender, when the noun has one, and in the singular with its own gender', () => {
    // dítě is neuter, děti feminine: malé dítě, malé děti (not malá děti).
    expect(czech.decline('malý', { caseId: 'nom', number: 'pl', gender: 's.', pluralGender: 'ž.' })).toEqual(['malé'])
    expect(czech.decline('malý', { caseId: 'nom', number: 'pl', gender: 's.' })).toEqual(['malá'])
    expect(czech.decline('malý', { caseId: 'nom', number: 'sg', gender: 's.', pluralGender: 'ž.' })).toEqual(['malé'])
  })

  it('declines in the dual in the instrumental plural, for a form that agrees with a dual form: -ýma, or -íma for a soft adjective', () => {
    expect(czech.decline('malý', { caseId: 'ins', number: 'pl', gender: 'ž.', dual: true })).toEqual(['malýma'])
    expect(czech.decline('zvláštní', { caseId: 'ins', number: 'pl', gender: 'ž.', dual: true })).toEqual(['zvláštníma'])
    expect(czech.decline('otcův', { caseId: 'ins', number: 'pl', gender: 's.', dual: true })).toEqual(['otcovýma'])
    expect(czech.decline('malý', { caseId: 'ins', number: 'pl', gender: 'ž.' })).toEqual(['malými'])
  })

  it('declines in the plain forms everywhere else, whether or not the form agrees with a dual form: malých nohou', () => {
    for (const adjective of ['malý', 'zvláštní', 'otcův'])
      for (const caseId of ['nom', 'gen', 'dat', 'acc', 'voc', 'loc', 'ins'] as const)
        for (const number of ['sg', 'pl'] as const) {
          if (caseId === 'ins' && number === 'pl') continue
          for (const gender of czech.genders) {
            const form = { caseId, number, gender }
            expect(czech.decline(adjective, { ...form, dual: true })).toEqual(czech.decline(adjective, form))
          }
        }
    expect(czech.decline('malý', { caseId: 'gen', number: 'pl', gender: 'ž.', dual: true })).toEqual(['malých'])
  })

  it('knows the four genders the noun dataset words, and throws for any other', () => {
    expect(czech.genders).toEqual(['m. živ.', 'm. neživ.', 'ž.', 's.'])
    expect(() => czech.decline('malý', { caseId: 'nom', number: 'sg', gender: 'm.' })).toThrow(/gender/)
    expect(() => czech.decline('malý', { caseId: 'nom', number: 'pl', gender: 's.', pluralGender: 'x' })).toThrow(/gender/)
  })

  it('throws for a word it cannot decline', () => {
    expect(() => czech.decline('rychle', { caseId: 'nom', number: 'sg', gender: 'ž.' })).toThrow()
  })
})
