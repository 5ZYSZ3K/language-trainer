import { describe, expect, it } from 'vitest'
import { particleOf, withoutParticle } from './particles.cs'

describe('the reflexive particle', () => {
  it.each([
    ['bát se', 'bát', ' se'],
    ['dát si', 'dát', ' si'],
    ['nosit', 'nosit', ''],
    ['se', 'se', ''],
  ])('of %s: without it %s, and it is "%s"', (word, plain, particle) => {
    expect([withoutParticle(word), particleOf(word)]).toEqual([plain, particle])
  })
})
