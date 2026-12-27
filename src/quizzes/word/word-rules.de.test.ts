import { describe, expect, it } from 'vitest'
import { withAndWithoutParticle, withoutParticle, withPronoun, WORD_RULES } from './word-rules'
import { czechWordRules } from './word-rules.cs'
import { germanWordRules } from './word-rules.de'

describe('the German rules', () => {
  it('are those of the learned language de', () => {
    expect(WORD_RULES.de).toBe(germanWordRules)
  })

  it('know no particle: the dictionary form and the other forms stay as they are', () => {
    expect(withoutParticle('freuen', germanWordRules)).toBe('freuen')
    expect(withAndWithoutParticle('freuen', ['freut'], germanWordRules)).toEqual(['freut'])
  })

  it('put the reflexive pronoun before the verb, which Czech has none to put', () => {
    expect(withPronoun('freuen', germanWordRules)).toBe('sich freuen')
    expect(withPronoun('bát se', czechWordRules)).toBe('bát se')
  })
})
