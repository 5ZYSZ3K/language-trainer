import { describe, expect, it } from 'vitest'
import { allParts, hasTickedPart, readSettings, saveSettings, type PartFilter } from './filter'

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

  it('is saved with the lean, in the order the dialog lists, and both are read back', () => {
    const saved = saveSettings({ filter: only('adverb', 'noun'), lean: -3 })
    expect(saved).toEqual({ partsOfSpeech: ['noun', 'adverb'], lean: -3 })
    expect(readSettings(saved)).toEqual({ filter: only('noun', 'adverb'), lean: -3 })
  })

  it('keeps a saved choice of nothing', () => {
    expect(readSettings({ partsOfSpeech: [] }).filter.size).toBe(0)
  })

  it('ticks everything when what is saved is not a filter, and drops the parts of speech it does not know', () => {
    for (const saved of [undefined, null, 'noun', ['noun'], { cells: ['nom-sg'] }, { partsOfSpeech: 'noun' }]) {
      expect(readSettings(saved).filter, JSON.stringify(saved)).toEqual(allParts())
    }
    expect(readSettings({ partsOfSpeech: ['verb', 'pronoun', 1] }).filter).toEqual(only('verb'))
  })
})

describe('the lean of saved settings', () => {
  it('is any whole number from -8 to 8', () => {
    for (const lean of [-8, -1, 0, 3, 8]) expect(readSettings({ partsOfSpeech: ['noun'], lean }).lean).toBe(lean)
  })

  it('is 0 where there is none, as an older build saved them, or one that is not valid, and the parts of speech are kept', () => {
    for (const saved of [{}, { lean: 9 }, { lean: -9 }, { lean: 1.5 }, { lean: '3' }, { lean: null }]) {
      const settings = { partsOfSpeech: ['verb'], ...saved }
      expect(readSettings(settings).lean, JSON.stringify(settings)).toBe(0)
      expect(readSettings(settings).filter, JSON.stringify(settings)).toEqual(only('verb'))
    }
    for (const saved of [undefined, null, 4, ['noun']]) expect(readSettings(saved).lean, JSON.stringify(saved)).toBe(0)
  })

  it('is kept when the parts of speech are not valid', () => {
    expect(readSettings({ partsOfSpeech: 'noun', lean: 4 }).lean).toBe(4)
  })
})
