import { describe, expect, it } from 'vitest'
import { wordFactsProblems, type WordFacts } from './word-facts'

const facts: WordFacts = {
  prompt: 'bát se',
  sourceUrl: 'https://cs.wiktionary.org/wiki/b%C3%A1t_se',
  partsOfSpeech: ['verb'],
  forms: ['bojím'],
  furtherForms: ['báti'],
  synonyms: ['obávat se'],
  aspectPartners: [],
}
const problems = (change: Record<string, unknown>) => wordFactsProblems({ ...facts, ...change })

describe('wordFactsProblems', () => {
  it('accepts a word with its facts', () => {
    expect(problems({})).toEqual([])
    expect(problems({ partsOfSpeech: ['noun', 'verb'] })).toEqual([])
  })

  it('wants a prompt and the page of the entry', () => {
    expect(problems({ prompt: ' ' })).toEqual(['missing prompt'])
    expect(problems({ sourceUrl: undefined })).toEqual(['sourceUrl must be an https address'])
  })

  it('wants known parts of speech, in order and once each', () => {
    expect(problems({ partsOfSpeech: [] })).toHaveLength(1)
    for (const parts of [['verb', 'noun'], ['noun', 'noun'], ['pronoun']]) expect(problems({ partsOfSpeech: parts }), parts.join()).toHaveLength(1)
  })

  it('refuses a list of words that is missing, holds no word, repeats one or holds the prompt', () => {
    for (const list of ['forms', 'furtherForms', 'synonyms', 'aspectPartners']) {
      expect(problems({ [list]: undefined })).toEqual([`${list} must be a list of words`])
      expect(problems({ [list]: [''] })).toEqual([`${list} must be a list of words`])
      expect(problems({ [list]: ['a', 'a'] })).toEqual([`${list} repeats a word`])
      expect(problems({ [list]: ['bát se'] })).toEqual([`${list} holds the word itself`])
    }
  })
})
