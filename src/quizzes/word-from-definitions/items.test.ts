import { describe, expect, it } from 'vitest'
import { wordFromDefinitionsContract, type DefinedWord } from './items'

const kout: DefinedWord = {
  prompt: 'kout',
  sourceUrl: 'https://cs.wiktionary.org/wiki/kout',
  partsOfSpeech: ['noun', 'verb'],
  forms: ['koutu', 'kovat'],
  synonyms: [],
  aspectPartners: [],
  meanings: [
    { partOfSpeech: 'noun', text: 'místo, kde se stýkají dvě stěny' },
    { partOfSpeech: 'verb', note: '(kout + akuzativ)', text: 'tvarovat kov kováním', censored: [[14, 20]] },
  ],
}
const problems = (change: Record<string, unknown>) => wordFromDefinitionsContract.validateItem({ ...kout, ...change })
const withCensored = (censored: unknown) => problems({ partsOfSpeech: ['verb'], meanings: [{ ...kout.meanings[1], censored }] })

describe('wordFromDefinitionsContract', () => {
  it('accepts a word with a meaning for each of its parts of speech, known by its prompt', () => {
    expect(problems({})).toEqual([])
    expect(wordFromDefinitionsContract.keyOf(kout)).toBe('kout')
  })

  it('checks the facts every word quiz needs', () => {
    expect(problems({ sourceUrl: undefined })).toEqual(['sourceUrl must be an https address'])
  })

  it('refuses a word without meanings, or a part of speech without one', () => {
    expect(problems({ meanings: [] })).toEqual(['needs at least one meaning'])
    expect(problems({ meanings: [kout.meanings[0]] })).toEqual(['no meaning for the part of speech verb'])
  })

  it('refuses a meaning of a part of speech the word does not have, or without a text', () => {
    expect(problems({ partsOfSpeech: ['noun'] })).toHaveLength(1)
    expect(problems({ meanings: [kout.meanings[1], { partOfSpeech: 'noun', text: '' }] })).toEqual(['meaning 2 has no text'])
  })

  it('wants the censored parts inside the text, in order and apart', () => {
    expect(withCensored([[0, 3], [4, 20]])).toEqual([])
    for (const wrong of [[], [[3, 3]], [[0, 21]], [[4, 8], [0, 2]], [[0, 4], [4, 8]], [[-1, 2]], [['0', 2]], 'x']) {
      expect(withCensored(wrong), JSON.stringify(wrong)).toHaveLength(1)
    }
  })
})
