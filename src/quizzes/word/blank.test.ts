import { describe, expect, it } from 'vitest'
import { formsInText, partsToBlank, withBlanks } from './blank'
import { czechWordRules } from './word-rules.cs'

describe('withBlanks', () => {
  it('puts a blank in place of each part, whatever its length, and leaves the rest as it is', () => {
    expect(withBlanks('tvarovat kov kováním', [[9, 12], [13, 20]])).toBe('tvarovat ___ ___')
    expect(withBlanks('kování, tvarování', [[0, 6]])).toBe('___, tvarování')
  })

  it('leaves a text without such parts as it is', () => {
    expect(withBlanks('místo mezi stěnami')).toBe('místo mezi stěnami')
  })
})

describe('partsToBlank', () => {
  const blanked = (text: string, ...words: string[]) => withBlanks(text, partsToBlank(text, (word) => words.includes(word)))

  it('finds every occurrence, whatever its case, and only as a whole word', () => {
    expect(blanked('Psi a psa, psaní.', 'psi', 'psa')).toBe('___ a ___, psaní.')
  })

  it('takes a word with a hyphen whole, and otherwise part by part', () => {
    expect(blanked('Pošli e-mail.', 'e-mail', 'mail')).toBe('Pošli ___.')
    expect(blanked('Kříženec psa-vlka.', 'psa')).toBe('Kříženec ___-vlka.')
  })
})

describe('formsInText', () => {
  const blanked = (prompt: string, forms: string[], text: string) => withBlanks(text, formsInText({ prompt, forms }, text, czechWordRules))

  it('finds the word and all of its forms, whatever their case', () => {
    expect(blanked('Srb', ['Srbové', 'Srba'], 'Srb a srbové, srbský')).toBe('___ a ___, srbský')
  })

  it('finds a reflexive verb without its particle, which stays', () => {
    expect(blanked('bát se', ['bojím'], 'Bát se nemusíš, bojím se já.')).toBe('___ se nemusíš, ___ se já.')
  })
})
