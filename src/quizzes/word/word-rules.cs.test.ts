import { describe, expect, it } from 'vitest'
import { withoutParticle } from './word-rules'
import { czechWordRules } from './word-rules.cs'

describe('the reflexive particle', () => {
  it.each([
    ['bát se', 'bát', ' se'],
    ['dát si', 'dát', ' si'],
    ['nosit', 'nosit', ''],
    ['se', 'se', ''],
  ])('of %s: without it %s, and it is "%s"', (word, plain, particle) => {
    expect([withoutParticle(word, czechWordRules), czechWordRules.particleOf(word)]).toEqual([plain, particle])
  })
})
