import { describe, expect, it } from 'vitest'
import { withBlanks } from '../word/blank'
import { czechWordRules } from '../word/word-rules.cs'
import { blanksIn, meaningsToShow, wordFromDefinitionsContract, type DefinedWord } from './items'

const kout: DefinedWord = {
  prompt: 'kout',
  sourceUrl: 'https://cs.wiktionary.org/wiki/kout',
  partsOfSpeech: ['noun', 'verb'],
  forms: ['koutu', 'kovat'],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0.5,
  meanings: [
    { partOfSpeech: 'noun', text: 'místo, kde se stýkají dvě stěny' },
    { partOfSpeech: 'verb', note: '(kout + akuzativ)', text: 'tvarovat kov kováním', outOfUse: ['archaic', 'regional'] },
  ],
}
const problems = (change: Record<string, unknown>) => wordFromDefinitionsContract.validateItem({ ...kout, ...change })

describe('wordFromDefinitionsContract', () => {
  it('accepts a word with a meaning for each of its parts of speech, known by its prompt', () => {
    expect(problems({})).toEqual([])
    expect(wordFromDefinitionsContract.keyOf(kout)).toBe('kout')
  })

  it('checks the facts every word quiz needs', () => {
    expect(problems({ sourceUrl: undefined })).toEqual(['sourceUrl must be an https address'])
  })

  it('wants the word’s commonness, from 0 for the most used to 1 for the least used', () => {
    for (const commonness of [0, 1]) expect(problems({ commonness })).toEqual([])
    for (const commonness of [undefined, -0.1, 1.1, Number.NaN, '0']) expect(problems({ commonness })).toEqual(['commonness must be a number from 0 to 1'])
  })

  it('refuses a word without meanings, or a part of speech without one', () => {
    expect(problems({ meanings: [] })).toEqual(['needs at least one meaning'])
    expect(problems({ meanings: [kout.meanings[0]] })).toEqual(['no meaning for the part of speech verb'])
  })

  it('refuses a meaning of a part of speech the word does not have, or without a text', () => {
    expect(problems({ partsOfSpeech: ['noun'] })).toHaveLength(1)
    expect(problems({ meanings: [kout.meanings[1], { partOfSpeech: 'noun', text: '' }] })).toEqual(['meaning 2 has no text'])
  })

  it('takes a verb’s meaning that is only reflexive, or reflexive or not, and nothing else there', () => {
    const verb = (change: Record<string, unknown>) => problems({ partsOfSpeech: ['verb'], meanings: [{ partOfSpeech: 'verb', text: 'těšit', ...change }] })
    expect([verb({ reflexive: 'only' }), verb({ reflexive: 'optional' })]).toEqual([[], []])
    for (const reflexive of [true, 'sich', '']) expect(verb({ reflexive })).toEqual(['meaning 1: reflexive must be only or optional'])
    expect(problems({ meanings: [{ ...kout.meanings[0], reflexive: 'only' }, kout.meanings[1]] })).toEqual(['meaning 1 is reflexive, but no verb'])
  })

  it('takes the genders of a noun’s meaning, if one of the word’s nouns has them', () => {
    const noun = (genders: unknown, nouns: unknown = [{ genders: ['masculine', 'neuter'] }, { genders: ['feminine'] }]) =>
      problems({ partsOfSpeech: ['noun'], nouns: nouns ?? undefined, meanings: [{ partOfSpeech: 'noun', text: 'pruh', genders }] })
    expect([noun(['masculine', 'neuter']), noun(['feminine'])]).toEqual([[], []])
    for (const genders of [[], ['der'], 'feminine']) expect(noun(genders)).toEqual(['meaning 1: genders must be a non-empty list of masculine, feminine, neuter, without repeats'])
    expect([noun(['neuter']), noun(['feminine'], null)]).toEqual([['meaning 1 has genders that no noun of the word has'], ['meaning 1 has genders that no noun of the word has']])
    expect(problems({ nouns: [{ genders: ['feminine'] }], meanings: [kout.meanings[0], { ...kout.meanings[1], genders: ['feminine'] }] })).toEqual(['meaning 2 has genders, but is no noun’s'])
  })

  it('refuses a reference to a meaning that the word does not have, and any in a note', () => {
    const [noun, verb] = kout.meanings
    expect(problems({ meanings: [{ ...noun, text: 'jako [2]' }, verb] })).toEqual([])
    expect(problems({ meanings: [{ ...noun, text: 'jako [3] a [0]' }, verb] })).toEqual(['meaning 1 refers to meaning 3, which the word does not have', 'meaning 1 refers to meaning 0, which the word does not have'])
    expect(problems({ meanings: [noun, { ...verb, note: '(jako [1])' }] })).toEqual(['meaning 2: note must not refer to a meaning'])
  })

  it('wants to know the ways a meaning is out of use, in order and once each', () => {
    for (const outOfUse of [[], ['old'], ['regional', 'archaic'], ['archaic', 'archaic'], 'archaic']) {
      expect(problems({ partsOfSpeech: ['verb'], meanings: [{ ...kout.meanings[1], outOfUse }] }), JSON.stringify(outOfUse)).toEqual([
        'meaning 1: outOfUse must be a non-empty list of obsolete, archaic, dated, rare, dialectal, regional, in that order, without repeats',
      ])
    }
  })
})

describe('blanksIn', () => {
  it('finds every form of the word, those out of use and variants of the dictionary form too, and no other word of its family', () => {
    const velký = { prompt: 'velký', forms: ['velká'], furtherForms: ['veliký'] }
    const text = 'Veliký, velký nebo velká velikost'
    expect(withBlanks(text, blanksIn(velký, text, czechWordRules))).toBe('___, ___ nebo ___ velikost')
  })
})

describe('meaningsToShow', () => {
  const shown = (...texts: string[]) =>
    meaningsToShow({ prompt: 'taky', forms: ['také'], furtherForms: [] }, texts.map((text) => ({ partOfSpeech: 'adverb', text })), czechWordRules).map(({ text }) => text)

  it('leaves out a meaning that is nothing but blanks', () => {
    expect(shown('také', 'rovněž', 'také, taky')).toEqual(['rovněž'])
    expect(shown('také')).toEqual([])
  })

  it('asks no word whose every meaning left has a blank and fewer than three words outside it, whatever words they are', () => {
    expect(shown('patřící také')).toEqual([])
    expect(shown('také', 'patřící také', 'a také i')).toEqual([])
    expect(shown('a také i ne')).toEqual(['a také i ne'])
  })

  it('numbers the references anew when it leaves a meaning out, and removes one to a meaning left out', () => {
    expect(shown('také', 'rovněž', 'podobně jako [2], ne jako [1] tady')).toEqual(['rovněž', 'podobně jako [1], ne jako tady'])
  })

  it('leaves out a meaning that is nothing but references', () => {
    expect(shown('[2], [3]', 'rovněž', 'jako [1] a [2]')).toEqual(['rovněž', 'jako [1]'])
  })

  it('leaves a reference to a meaning that there never was, for the contract to refuse', () => {
    expect(shown('také', 'rovněž jako [9]')).toEqual(['rovněž jako [9]'])
  })

  it('never takes a meaning without a blank for weak, not even one of a single word', () => {
    expect(shown('rovněž')).toEqual(['rovněž'])
  })

  it('keeps the weak meanings of a word that has a better one, all in their order', () => {
    expect(shown('patřící také', 'rovněž', 'jako také')).toEqual(['patřící také', 'rovněž', 'jako také'])
  })
})
