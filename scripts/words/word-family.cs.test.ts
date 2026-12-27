import { describe, expect, it } from 'vitest'
import { partsToBlank, withBlanks } from '../../src/quizzes/word/blank'

import { entry, familyDictionary } from './test-support'
import { dictionaryOf, type Dictionary } from './wiktionary'
import { czechEntries } from './wiktionary.cs'
import { wordFamily } from './word-family.cs'

/** `text` with every word of `answer`'s family blanked. */
const shown = (answer: string, text: string, dictionary: Dictionary = familyDictionary) => withBlanks(text, partsToBlank(text, wordFamily(answer, dictionary)))

describe('the word family', () => {
  it('has the forms of the answer, whatever their case', () => {
    expect(shown('pes', 'Psi a samec psa')).toBe('___ a samec ___')
  })

  it('has the forms of the words that the entry relates to the answer', () => {
    expect(shown('hráč', 'kdo má rád hru')).toBe('kdo má rád ___')
    expect(shown('žít', 'trávit svůj život, trávení života')).toBe('trávit svůj ___, trávení ___')
    expect(shown('pes', 'psovitá šelma')).toBe('___ šelma')
  })

  it('has the forms of a word whose own entry names the answer as related', () => {
    expect(shown('lesní', 'rostoucí uprostřed lesa')).toBe('rostoucí uprostřed ___')
  })

  it('takes no word from a related phrase', () => {
    expect(shown('hráč', 'silný tah')).toBe('silný tah')
  })

  it('has a negated form, and what is made of a participle', () => {
    expect(shown('hráč', 'člověk nehrající, hraný, hraní, nehraje')).toBe('člověk ___, ___, ___, ___')
  })

  it('takes a word with a hyphen as one word if it is of the family, and otherwise part by part', () => {
    const dictionary = dictionaryOf([entry('e-mail', 'noun', { forms: ['e-mailem'] }), entry('hudba', 'noun', { related: ['hudební'] })], czechEntries)
    const blanks = (answer: string, text: string) => shown(answer, text, dictionary)
    expect(blanks('e-mail', 'zpráva zaslaná e-mailem, e-mailový text')).toBe('zpráva zaslaná ___, ___ text')
    expect(blanks('hudba', 'hudebně-literární dílo')).toBe('___-literární dílo')
    expect(blanks('dílo', 'hudebně-literární text')).toBe('hudebně-literární text')
  })

  it('has a word whose stem the answer holds after a prefix of its own or in a compound', () => {
    const text = 'rodič rodičů, vysoké školy, hodný politování, má vychování'
    expect(shown('prarodič', text)).toBe('___ ___, vysoké školy, hodný politování, má vychování')
    expect(shown('vysokoškolský', text)).toBe('rodič rodičů, ___ ___, hodný politování, má vychování')
    expect(shown('politováníhodný', text)).toBe('rodič rodičů, vysoké školy, ___ ___, má vychování')
    expect(shown('nevychovaný', text)).toBe('rodič rodičů, vysoké školy, hodný politování, má ___')
    expect(shown('vysavač', 'přístroj k vysávání')).toBe('přístroj k ___')
    expect(shown('Novozélanďan', 'obyvatel Nového Zélandu')).toBe('obyvatel Nového ___')
  })

  it('has the words with the stem of the answer', () => {
    expect(shown('zubař', 'lékař zubů')).toBe('lékař ___')
  })

  it('has the words that start with the stem of a related word, not those that have it after a prefix', () => {
    const dictionary = dictionaryOf([entry('Srb', 'noun', { related: ['Srbsko'] }), entry('vzít', 'verb', { related: ['bratelný'] })], czechEntries)
    const blanks = (answer: string, text: string) => shown(answer, text, dictionary)
    expect(blanks('Srb', 'příslušník srbské národnosti')).toBe('příslušník ___ národnosti')
    expect(blanks('vzít', 'rychle odebrat')).toBe('rychle odebrat')
  })
})
