import { describe, expect, it } from 'vitest'
import { dítě } from '../demonstrative-noun-declension/test-support'
import { nounCell } from './sentence-items'

describe('the noun of a sentence quiz', () => {
  it('gives its cell of a case and a number', () => {
    expect(nounCell(dítě, 'dat', 'pl')).toEqual({ id: 'dat-pl', acceptedForms: [{ value: 'dětem' }] })
    expect(nounCell(dítě, 'nom', 'sg')).toEqual({ id: 'nom-sg', acceptedForms: [{ value: 'dítě' }] })
  })
})
