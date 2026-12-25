import { describe, expect, it } from 'vitest'
import { withBlanks } from '../../src/quizzes/word/blank'
import { censor, wordFamily, type Corrections } from './censor'
import { entry, familyDictionary } from './test-support'
import { dictionaryOf } from './wiktionary'

/** `text` as the page shows it before the check, for `answer`. */
const shown = (answer: string, text: string, corrections?: Corrections) =>
  withBlanks(text, censor(text, wordFamily(answer, familyDictionary), corrections).censored)

describe('censoring', () => {
  it('blanks the forms of the answer, whatever their case', () => {
    expect(shown('pes', 'Psi a samec psa')).toBe('___ a samec ___')
  })

  it('blanks the forms of the words that the entry relates to the answer', () => {
    expect(shown('hráč', 'kdo má rád hru')).toBe('kdo má rád ___')
    expect(shown('žít', 'trávit svůj život, trávení života')).toBe('trávit svůj ___, trávení ___')
    expect(shown('pes', 'psovitá šelma')).toBe('___ šelma')
  })

  it('blanks the forms of a word whose own entry names the answer as related', () => {
    expect(shown('lesní', 'rostoucí uprostřed lesa')).toBe('rostoucí uprostřed ___')
  })

  it('takes no word from a related phrase', () => {
    expect(shown('hráč', 'silný tah')).toBe('silný tah')
  })

  it('blanks a negated form, and what is made of a participle', () => {
    expect(shown('hráč', 'člověk nehrající, hraný, hraní, nehraje')).toBe('člověk ___, ___, ___, ___')
  })

  it('takes a word with a hyphen as one word if it is of the family, and otherwise part by part', () => {
    const dictionary = dictionaryOf([entry('e-mail', 'noun', { forms: ['e-mailem'] }), entry('hudba', 'noun', { related: ['hudební'] })])
    const blanks = (answer: string, text: string) => withBlanks(text, censor(text, wordFamily(answer, dictionary)).censored)
    expect(blanks('e-mail', 'zpráva zaslaná e-mailem, e-mailový text')).toBe('zpráva zaslaná ___, ___ text')
    expect(blanks('hudba', 'hudebně-literární dílo')).toBe('___-literární dílo')
    expect(blanks('dílo', 'hudebně-literární text')).toBe('hudebně-literární text')
  })

  it('blanks a word whose stem the answer holds after a prefix of its own or in a compound', () => {
    const text = 'rodič rodičů, vysoké školy, hodný politování, má vychování'
    expect(shown('prarodič', text)).toBe('___ ___, vysoké školy, hodný politování, má vychování')
    expect(shown('vysokoškolský', text)).toBe('rodič rodičů, ___ ___, hodný politování, má vychování')
    expect(shown('politováníhodný', text)).toBe('rodič rodičů, vysoké školy, ___ ___, má vychování')
    expect(shown('nevychovaný', text)).toBe('rodič rodičů, vysoké školy, hodný politování, má ___')
    expect(shown('vysavač', 'přístroj k vysávání')).toBe('přístroj k ___')
    expect(shown('Novozélanďan', 'obyvatel Nového Zélandu')).toBe('obyvatel Nového ___')
  })

  it('blanks the words with the stem of the answer', () => {
    expect(shown('zubař', 'lékař zubů')).toBe('lékař ___')
  })

  it('blanks the words that start with the stem of a related word, not those that have it after a prefix', () => {
    const dictionary = dictionaryOf([entry('Srb', 'noun', { related: ['Srbsko'] }), entry('vzít', 'verb', { related: ['bratelný'] })])
    const blanks = (answer: string, text: string) => withBlanks(text, censor(text, wordFamily(answer, dictionary)).censored)
    expect(blanks('Srb', 'příslušník srbské národnosti')).toBe('příslušník ___ národnosti')
    expect(blanks('vzít', 'rychle odebrat')).toBe('rychle odebrat')
  })

  it('follows the corrections: a word to keep and a word to censor', () => {
    const text = 'podnik zabývající se poskytováním služeb'
    expect(shown('pošta', text)).toBe('podnik zabývající se ___ služeb')
    expect(shown('pošta', text, { censor: ['služeb'], keep: ['poskytováním'] })).toBe('podnik zabývající se poskytováním ___')
  })

  it('counts the content words left, not those with a grammatical role only', () => {
    const left = (answer: string, text: string) => censor(text, wordFamily(answer, familyDictionary)).wordsLeft
    expect(left('lesní', 'související s porostem lesa, který je u lesů')).toBe(2)
    expect(left('hráč', 'člověk, jenž si rád zahraje šachy')).toBe(4)
  })

  it('leaves a text without the family as it is', () => {
    expect(censor('kočkovitá šelma', wordFamily('pes', familyDictionary))).toEqual({ censored: [], wordsLeft: 2 })
  })
})
