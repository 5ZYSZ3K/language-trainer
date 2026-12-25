import { describe, expect, it } from 'vitest'
import { hasStem, stemOf } from './word-family.cs'

/** Whether `word` has the stem of `answer`. */
const shares = (answer: string, word: string) => {
  const stem = stemOf(answer)
  return stem !== undefined && hasStem(word, stem)
}

describe('the stem of a Czech word', () => {
  it.each([
    ['zubař', 'zubů', 'a stem of three letters, whose vowel may be any'],
    ['automobilista', 'automobilem', 'a suffix'],
    ['bříza', 'břízovitých', 'the ending'],
    ['kniha', 'knížka', 'h and ž'],
    ['řezbář', 'řezbou', 'ř and r'],
    ['zámek', 'zamykat', 'k and č, long and short vowels'],
    ['čeština', 'český', 'šť and sk'],
    ['krytina', 'pokrytí', 'a prefix'],
    ['bavit se', 'bavící', 'the reflexive particle'],
  ])('of %s is in %s: %s', (answer, word) => {
    expect(shares(answer, word)).toBe(true)
  })

  it('is not in a word that only starts alike, and a word of three letters has none', () => {
    expect(shares('předmět', 'představa')).toBe(false)
    expect(shares('zubař', 'zubr')).toBe(false)
    expect(shares('pes', 'pestrý')).toBe(false)
  })

  it('misses what only the related words tell, and hits a stranger that sounds alike, hence the corrections', () => {
    expect(shares('hráč', 'hru')).toBe(false)
    expect(shares('žít', 'život')).toBe(false)
    expect(shares('pes', 'psovitá')).toBe(false)
    expect(shares('pošta', 'poskytováním')).toBe(true)
  })
})
