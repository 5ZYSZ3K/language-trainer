import { describe, expect, it } from 'vitest'
import { PREPOSITION_RULES, prepositionFormBefore } from './prepositions'

const czech = PREPOSITION_RULES.cs!

describe('the form of a verb’s preposition before a word', () => {
  it('is the form the preposition rule gives it before the word: se strašným, s dobrým, o dobrém', () => {
    expect(prepositionFormBefore(czech, 's', 'strašným')).toBe('se')
    expect(prepositionFormBefore(czech, 's', 'dobrým')).toBe('s')
    expect(prepositionFormBefore(czech, 'o', 'dobrém')).toBe('o')
  })

  it('is none for a verb with no preposition, whatever the word', () => {
    expect(prepositionFormBefore(czech, undefined, 'strašným')).toBeUndefined()
  })
})
