import { describe, expect, it } from 'vitest'
import { partsToBlank, withBlanks } from './blank'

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
  const blanked = (text: string, ...hidden: string[]) => withBlanks(text, partsToBlank(text, (word) => hidden.includes(word)))

  it('finds every occurrence, whatever its case, and only as a whole word', () => {
    expect(blanked('Psi a psa, psaní.', 'psi', 'psa')).toBe('___ a ___, psaní.')
  })

  it('takes a word with a hyphen whole, and otherwise part by part', () => {
    expect(blanked('Pošli e-mail.', 'e-mail', 'mail')).toBe('Pošli ___.')
    expect(blanked('Kříženec psa-vlka.', 'psa')).toBe('Kříženec ___-vlka.')
  })
})
