import { describe, expect, it } from 'vitest'
import { advokát, dítě, mluvitS } from '../demonstrative-noun-declension/test-support'
import type { QuizHost } from '../quiz-type'
import { PREPOSITION_RULES } from './prepositions'
import { GOVERNING_CASES, type GoverningCase, type SentenceNounItem } from './sentence-items'
import { agreementOf, agreementsOf, isDualForm, sentencePageHost, TwoFieldSentencePage, type TwoFieldSentenceRules } from './sentence-page'
import { noha, ruka } from './test-support'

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

  it('says it agrees with a dual form only when it does: malýma nohama, and malými nohami as with any noun', () => {
    expect(agreementOf(noha, 'ins', 'pl', true)).toEqual({ caseId: 'ins', number: 'pl', gender: 'ž.', dual: true })
    expect(agreementOf(noha, 'ins', 'pl')).not.toHaveProperty('dual')
  })
})

describe('the forms of the word that agree with a noun’s cell', () => {
  it('are one, the plain one, for a cell with no dual form, as for any noun: advokátech, nohám', () => {
    expect(agreementsOf(advokát, 'loc', 'pl')).toEqual([{ caseId: 'loc', number: 'pl', gender: 'm. živ.' }])
    expect(agreementsOf(noha, 'dat', 'pl')).toEqual([{ caseId: 'dat', number: 'pl', gender: 'ž.' }])
    expect(agreementsOf(noha, 'dat', 'pl')[0]).not.toHaveProperty('dual')
  })

  it('are one, the dual one, for a cell of dual forms only: rukama, rukou', () => {
    expect(agreementsOf(ruka, 'ins', 'pl')).toEqual([{ caseId: 'ins', number: 'pl', gender: 'ž.', dual: true }])
    expect(agreementsOf(ruka, 'gen', 'pl')).toEqual([{ caseId: 'gen', number: 'pl', gender: 'ž.', dual: true }])
  })

  it('are one of each for a cell with both, in the order of its variants: nohama / nohami, noh / nohou', () => {
    const plain = { number: 'pl', gender: 'ž.' }
    const dual = { ...plain, dual: true }
    expect(agreementsOf(noha, 'ins', 'pl')).toEqual([
      { caseId: 'ins', ...dual },
      { caseId: 'ins', ...plain },
    ])
    expect(agreementsOf(noha, 'gen', 'pl')).toEqual([
      { caseId: 'gen', ...plain },
      { caseId: 'gen', ...dual },
    ])
    expect(agreementsOf(ruka, 'loc', 'pl')).toEqual([
      { caseId: 'loc', ...dual },
      { caseId: 'loc', ...plain },
    ])
  })
})

describe('a noun’s dual form', () => {
  it('is a variant with the dual remark, and only that', () => {
    expect(isDualForm({ value: 'nohama', remarks: ['dual'] })).toBe(true)
    expect(isDualForm({ value: 'nohami' })).toBe(false)
  })
})

describe('a sentence quiz of two fields whose first blank’s word has variants with remarks', () => {
  // Possessives with nouns is one, but its table has only one remark, and only on some forms: this made-up quiz's word
  // has three variants in every form, two with remarks, one of them two remarks.
  type Remark = 'rare' | 'spoken'
  const rules: TwoFieldSentenceRules<SentenceNounItem, 'pronoun', GoverningCase, Remark> = {
    kind: 'pronoun',
    cases: GOVERNING_CASES,
    baseForm: () => 'svůj',
    acceptedForms: () => [{ value: 'svým', remarks: ['rare', 'spoken'] }, { value: 'mým' }, { value: 'tvým', remarks: ['rare'] }],
  }

  /** `Mluvím s___ ___.` on advokát, in the instrumental singular: random is 0, so the draw takes the first choice. */
  function pageOf() {
    const page = new TwoFieldSentencePage({
      nouns: [advokát],
      verbs: [mluvitS],
      rules,
      meters: { fields: ['words', 'nouns'] },
      prepositionRule: PREPOSITION_RULES.cs!,
      settings: { get: () => undefined, set: () => {} },
      record: () => {},
      random: () => 0,
    })
    page.start()
    return page
  }

  it('puts the preposition in the form the first variant’s value needs: se before svým, where mým would take s', () => {
    expect(pageOf().sentence?.lead).toBe('Mluvím se')
  })

  it('shows nothing while a field is open, and once it is right, as the value of any variant is, the chips of the form typed', () => {
    const page = pageOf()
    expect(page.answerParts).toEqual([[], []])
    page.enter(0, 'tvým')
    expect(page.answerParts).toEqual([[{ kind: 'remark', code: 'rare' }], []])
    page.enter(1, 'advokáta')
    expect(page.answerParts).toEqual([[{ kind: 'remark', code: 'rare' }], [{ kind: 'form', value: 'advokátem' }]])
  })

  it('shows a wrong field’s every accepted form, in the rules’ order, each one with remarks followed by a chip per remark', () => {
    const page = pageOf()
    page.checkAll(['', ''])
    expect(page.answerParts).toEqual([
      [
        { kind: 'form', value: 'svým' },
        { kind: 'remark', code: 'rare' },
        { kind: 'remark', code: 'spoken' },
        { kind: 'form', value: 'mým' },
        { kind: 'form', value: 'tvým' },
        { kind: 'remark', code: 'rare' },
      ],
      [{ kind: 'form', value: 'advokátem' }],
    ])
  })
})
