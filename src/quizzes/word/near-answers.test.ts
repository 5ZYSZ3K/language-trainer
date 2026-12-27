import { describe, expect, it } from 'vitest'
import { nearAnswerOf as nearAnswerBy } from './near-answers'
import type { WordFacts } from './word-facts'
import { czechWordRules } from './word-rules.cs'

const nearAnswerOf = (word: WordFacts, typed: string) => nearAnswerBy(word, typed, czechWordRules)

const word = (prompt: string, facts: Partial<WordFacts> = {}): WordFacts => ({
  prompt,
  sourceUrl: 'https://cs.wiktionary.org/wiki/x',
  partsOfSpeech: ['noun'],
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  ...facts,
})
const maminka = word('maminka', { forms: ['maminky', 'mamince'], synonyms: ['matka', 'máma'] })
const koupit = word('koupit', { partsOfSpeech: ['verb'], forms: ['koupím'], aspectPartners: ['kupovat'] })
const bátSe = word('bát se', { partsOfSpeech: ['verb'], forms: ['bojím', 'bál'], synonyms: ['obávat se'] })

describe('nearAnswerOf', () => {
  it('knows a synonym', () => {
    expect(nearAnswerOf(maminka, 'matka')).toBe('synonym')
    expect(nearAnswerOf(bátSe, 'obávat se')).toBe('synonym')
  })

  it('knows the aspect partner', () => {
    expect(nearAnswerOf(koupit, 'kupovat')).toBe('aspect-partner')
  })

  it('knows a reflexive verb without its particle, but not with the other particle', () => {
    expect(nearAnswerOf(bátSe, 'bát')).toBe('missing-particle')
    expect(nearAnswerOf(bátSe, 'bát si')).toBeUndefined()
  })

  it('knows another form of the word, a reflexive verb’s with its particle or without it', () => {
    expect(nearAnswerOf(maminka, 'maminky')).toBe('other-form')
    expect(nearAnswerOf(bátSe, 'bojím')).toBe('other-form')
    expect(nearAnswerOf(bátSe, 'bojím se')).toBe('other-form')
    expect(nearAnswerOf(bátSe, 'bojím si')).toBeUndefined()
  })

  it('takes them by the matching rules: case and spaces are forgiven, diacritics are not', () => {
    expect(nearAnswerOf(maminka, ' MATKA ')).toBe('synonym')
    expect(nearAnswerOf(maminka, 'mama')).toBeUndefined()
  })

  it('finds nothing near in any other word, or in an empty field', () => {
    expect(nearAnswerOf(maminka, 'pes')).toBeUndefined()
    expect(nearAnswerOf(bátSe, '')).toBeUndefined()
    expect(nearAnswerOf(maminka, 'se')).toBeUndefined()
  })

  it('says the nearest thing of a word that is several: no particle, then the other aspect, then another form, then a synonym', () => {
    const all = word('stát se', { partsOfSpeech: ['verb'], forms: ['stát', 'stávat', 'stane'], synonyms: ['stát', 'stávat', 'stane'], aspectPartners: ['stát', 'stávat'] })
    expect(nearAnswerOf(all, 'stát')).toBe('missing-particle')
    expect(nearAnswerOf(all, 'stávat')).toBe('aspect-partner')
    expect(nearAnswerOf(all, 'stane')).toBe('other-form')
  })
})
