import { describe, expect, it } from 'vitest'
import { PREPOSITION_RULES } from '../adjective-noun-declension/prepositions'
import type { Person } from '../adjective-noun-declension/sentence-items'
import type { PronounDraw } from './draw'
import type { PronounVerbItem } from './items'
import type { Position } from './positions'
import { advokát, bátSe, být, dítě, dívatSeNa, mluvitO, pomáhat } from './test-support'
import { sentenceOf } from './word-order'

/** A round on `advokát` in `caseId` and the singular, unless the draw says otherwise. */
const draw = (
  item: PronounVerbItem,
  position: Position,
  { prepositionFirst = false, person = '1sg', ...rest }: Partial<PronounDraw> & { person?: Person } = {},
): PronounDraw => ({ noun: advokát, caseId: item.case, number: 'sg', position, prepositionFirst, verb: { item, person }, ...rest })

/** The sentence of `round`, whose field's first accepted form is `pronoun`, with the Czech preposition rule. */
const sentence = (round: PronounDraw, pronoun: string) => sentenceOf(round, pronoun, PREPOSITION_RULES.cs!)

describe('the sentence of a round, with the noun and with a field in its place', () => {
  it('after the verb: the verb form, then the noun, capitalised, with a full stop: Pomáhám advokátovi. / Pomáhám ___.', () => {
    expect(sentence(draw(pomáhat, 'after-verb'), 'jemu')).toEqual({
      noun: 'advokát',
      caseId: 'dat',
      number: 'sg',
      withNoun: 'Pomáhám advokátovi.',
      lead: 'Pomáhám',
      tail: '',
    })
  })

  it('after the verb, puts the subject first: To je advokát. / To jsou ___.', () => {
    expect(sentence(draw(být, 'after-verb', { person: '3sg' }), 'on')).toMatchObject({ withNoun: 'To je advokát.', lead: 'To je', tail: '' })
    expect(sentence(draw(být, 'after-verb', { number: 'pl', person: '3pl' }), 'oni')).toMatchObject({ withNoun: 'To jsou advokáti.', lead: 'To jsou' })
  })

  it('after the verb, puts the reflexive particle right after the verb form, then the preposition: Bojím se advokáta., Dívám se na advokáta.', () => {
    expect(sentence(draw(bátSe, 'after-verb'), 'jeho')).toMatchObject({ withNoun: 'Bojím se advokáta.', lead: 'Bojím se', tail: '' })
    expect(sentence(draw(dívatSeNa, 'after-preposition'), 'něj')).toMatchObject({ withNoun: 'Dívám se na advokáta.', lead: 'Dívám se na', tail: '' })
    expect(sentence(draw(mluvitO, 'after-preposition', { person: '3pl' }), 'něm')).toMatchObject({ withNoun: 'Mluví o advokátovi.', lead: 'Mluví o' })
  })

  it('at the start: the noun, capitalised, then the reflexive particle second, then the verb form: Advokáta se bojím. / ___ se bojím.', () => {
    expect(sentence(draw(bátSe, 'start'), 'jeho')).toMatchObject({ withNoun: 'Advokáta se bojím.', lead: '', tail: 'se bojím' })
    expect(sentence(draw(pomáhat, 'start', { person: '2pl' }), 'jemu')).toMatchObject({ withNoun: 'Advokátovi pomáháte.', lead: '', tail: 'pomáháte' })
  })

  it('with the preposition first: the preposition, capitalised, the noun, the reflexive particle second, the verb form: Na advokáta se dívám.', () => {
    expect(sentence(draw(dívatSeNa, 'after-preposition', { prepositionFirst: true }), 'něj')).toMatchObject({
      withNoun: 'Na advokáta se dívám.',
      lead: 'Na',
      tail: 'se dívám',
    })
    expect(sentence(draw(mluvitO, 'after-preposition', { prepositionFirst: true }), 'něm')).toMatchObject({
      withNoun: 'O advokátovi mluvím.',
      lead: 'O',
      tail: 'mluvím',
    })
  })

  it('shows the noun in the first variant of its cell, in the round’s case and number: děti, not another form', () => {
    expect(sentence(draw(být, 'after-verb', { noun: dítě, number: 'pl', person: '3pl' }), 'ony')).toMatchObject({ noun: 'dítě', withNoun: 'To jsou děti.' })
    const pán = { ...advokát, prompt: 'pán', cells: [{ id: 'dat-sg', acceptedForms: [{ value: 'pánovi' }, { value: 'pánu' }] }] }
    expect(sentence(draw(pomáhat, 'start', { noun: pán }), 'jemu')).toMatchObject({ noun: 'pán', withNoun: 'Pánovi pomáhám.' })
  })
})
