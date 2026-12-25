import { describe, expect, it } from 'vitest'
import { withBlanks } from '../../src/quizzes/word/blank'
import { censor, formsOfAnswer, wordFamily, type Corrections } from './censor'
import { entry, familyDictionary } from './test-support'
import { dictionaryOf } from './wiktionary'

/** `text` as the page shows it before the check, for `answer`. */
const asShown = (answer: string, text: string, corrections?: Corrections) =>
  withBlanks(text, censor(text, formsOfAnswer(answer, familyDictionary), corrections).censored)

/** `text` with every word of `answer`'s family blanked. */
const shown = (answer: string, text: string) => withBlanks(text, censor(text, wordFamily(answer, familyDictionary)).censored)

describe('censoring', () => {
  it('blanks the forms of the answer, whatever their case', () => {
    expect(asShown('pes', 'Psi a samec psa')).toBe('___ a samec ___')
  })

  it('leaves the rest of the word family readable: without it many a clue cannot be solved', () => {
    expect(asShown('hráč', 'kdo má rád hru, hrající')).toBe('kdo má rád hru, hrající')
    expect(asShown('žít', 'trávit svůj život')).toBe('trávit svůj život')
    expect(asShown('pes', 'psovitá šelma')).toBe('psovitá šelma')
    expect(asShown('zubař', 'lékař zubů')).toBe('lékař zubů')
    expect(asShown('pošta', 'podnik zabývající se poskytováním služeb')).toBe('podnik zabývající se poskytováním služeb')
  })

  it('takes a word with a hyphen as one word if it is a form, and otherwise part by part', () => {
    const dictionary = dictionaryOf([entry('e-mail', 'noun', { forms: ['e-mailem'] }), entry('pes', 'noun', { forms: ['psa'] })])
    const blanks = (answer: string, text: string) => withBlanks(text, censor(text, formsOfAnswer(answer, dictionary)).censored)
    expect(blanks('e-mail', 'zpráva zaslaná e-mailem')).toBe('zpráva zaslaná ___')
    expect(blanks('pes', 'kříženec psa-vlka')).toBe('kříženec ___-vlka')
  })

  it('follows the corrections: a word to keep and a word to censor', () => {
    expect(asShown('pes', 'psovitá šelma, samec psa', { censor: ['psovitá'], keep: ['psa'] })).toBe('___ šelma, samec psa')
  })

  it('counts the content words left, not those with a grammatical role only', () => {
    const left = (answer: string, text: string) => censor(text, formsOfAnswer(answer, familyDictionary)).wordsLeft
    expect(left('les', 'související s porostem lesa, který je u lesů')).toBe(2)
    expect(left('hráč', 'člověk, jenž si rád zahraje šachy')).toBe(4)
  })

  it('leaves a text without a form of the answer as it is', () => {
    expect(censor('kočkovitá šelma', formsOfAnswer('pes', familyDictionary))).toEqual({ censored: [], wordsLeft: 2 })
  })
})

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
    const dictionary = dictionaryOf([entry('e-mail', 'noun', { forms: ['e-mailem'] }), entry('hudba', 'noun', { related: ['hudební'] })])
    const blanks = (answer: string, text: string) => withBlanks(text, censor(text, wordFamily(answer, dictionary)).censored)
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
    const dictionary = dictionaryOf([entry('Srb', 'noun', { related: ['Srbsko'] }), entry('vzít', 'verb', { related: ['bratelný'] })])
    const blanks = (answer: string, text: string) => withBlanks(text, censor(text, wordFamily(answer, dictionary)).censored)
    expect(blanks('Srb', 'příslušník srbské národnosti')).toBe('příslušník ___ národnosti')
    expect(blanks('vzít', 'rychle odebrat')).toBe('rychle odebrat')
  })
})
