import { describe, expect, it } from 'vitest'
import { advokát, dítě } from '../demonstrative-noun-declension/test-support'
import type { QuizHost } from '../quiz-type'
import { PREPOSITION_RULES } from './prepositions'
import { agreementOf, sentencePageHost } from './sentence-page'

describe('what a sentence quiz’s page takes from outside', () => {
  const hostOf = (language: string) =>
    ({ language: { id: language }, settings: { get: () => undefined, set: () => {} }, record: () => {} }) as unknown as QuizHost<unknown>

  it('is the pool’s saved settings and the meters’ recorder from the host, Math.random and the learned language’s preposition rule', () => {
    const host = hostOf('cs')
    const taken = sentencePageHost(host)
    expect(taken?.settings).toBe(host.settings)
    expect(taken?.record).toBe(host.record)
    expect(taken?.random).toBe(Math.random)
    expect(taken?.prepositionRule).toBe(PREPOSITION_RULES.cs)
  })

  it('is nothing for a learned language with no preposition rule: there is no sentence to write', () => {
    expect(sentencePageHost(hostOf('xx'))).toBeUndefined()
  })
})

describe('the form of the word that agrees with a noun', () => {
  it('is the case and the number, with the noun’s gender and plural gender: dítě, děti', () => {
    expect(agreementOf(dítě, 'dat', 'pl')).toEqual({ caseId: 'dat', number: 'pl', gender: 's.', pluralGender: 'ž.' })
  })

  it('has no plural gender for a noun without one', () => {
    const form = agreementOf(advokát, 'loc', 'sg')
    expect(form).toEqual({ caseId: 'loc', number: 'sg', gender: 'm. živ.' })
    expect(form.pluralGender).toBeUndefined()
  })
})
