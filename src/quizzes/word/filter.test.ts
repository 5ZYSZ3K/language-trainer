import { describe, expect, it } from 'vitest'
import { allParts, hasTickedPart, readFilter, saveFilter, type PartFilter } from './filter'

const only = (...parts: ('noun' | 'verb' | 'adjective' | 'adverb')[]): PartFilter => new Set(parts)

describe('the filter of a word quiz', () => {
  it('has all four parts of speech ticked at first', () => {
    expect([...allParts()]).toEqual(['noun', 'verb', 'adjective', 'adverb'])
  })

  it('takes a word if one of its parts of speech is ticked', () => {
    const kout = { partsOfSpeech: ['noun', 'verb'] as const }
    expect(hasTickedPart(kout, only('noun'))).toBe(true)
    expect(hasTickedPart(kout, only('verb', 'adverb'))).toBe(true)
    expect(hasTickedPart(kout, only('adjective'))).toBe(false)
    expect(hasTickedPart(kout, only())).toBe(false)
  })

  it('is saved in the order the dialog lists, and read back', () => {
    const saved = saveFilter(only('adverb', 'noun'))
    expect(saved).toEqual({ partsOfSpeech: ['noun', 'adverb'] })
    expect(readFilter(saved)).toEqual(only('noun', 'adverb'))
  })

  it('keeps a saved choice of nothing', () => {
    expect(readFilter({ partsOfSpeech: [] }).size).toBe(0)
  })

  it('ticks everything when what is saved is not a filter, and drops the parts of speech it does not know', () => {
    for (const saved of [undefined, null, 'noun', ['noun'], { cells: ['nom-sg'] }, { partsOfSpeech: 'noun' }]) {
      expect(readFilter(saved), JSON.stringify(saved)).toEqual(allParts())
    }
    expect(readFilter({ partsOfSpeech: ['verb', 'pronoun', 1] })).toEqual(only('verb'))
  })
})
