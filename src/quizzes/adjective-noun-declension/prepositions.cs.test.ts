import { describe, expect, it } from 'vitest'
import { PREPOSITION_RULES } from './prepositions'

const czech = PREPOSITION_RULES.cs!

/**
 * Each of `phrases` (`ve vodě`, `k/ke stolu`) as the rule writes it: the non-syllabic preposition that the phrase's first
 * letter names, in the form the rule gives it before the phrase's word, then the word.
 */
const asWritten = (phrases: readonly string[]) =>
  phrases.map((expected) => {
    const [form, word] = expected.split(' ')
    return `${czech.formBefore(form!.charAt(0).toLowerCase(), word!)} ${word}`
  })

describe('the Czech form of a non-syllabic preposition before a word', () => {
  it('is the syllabic form before the same or a similar consonant: v before v or f, s and z before s, z, š or ž, k before k or g', () => {
    const phrases = ['ve vodě', 've filmu', 'se sýrem', 'se žampióny', 'ze školy', 'ze železa', 'ke kavárně', 'ke galerii']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('reads the word whatever its case: ve Vratislavi, s Chebem, ze Šumavy', () => {
    const phrases = ['ve Vratislavi', 's Chebem', 'ze Šumavy', 've Středočeském', 'k/ke SLIBU']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('takes the first step that matches: the same consonant first, though a vowel or r, ř or l follows', () => {
    const phrases = ['se sovou', 'ze zrnka', 'se slovem', 've vlaku', 'ke křesťanovi', 'ze zlata', 'se svým', 'ze svého']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is the non-syllabic form before a vowel, or one consonant and then a vowel', () => {
    const phrases = ['v obchodě', 's obědem', 'k domu', 'z kavárny', 'k řece']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('counts ch and dž as one consonant each: s chatou, v džungli', () => {
    const phrases = ['s chatou', 'v džungli']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is the non-syllabic form before two consonants whose second is r, ř or l', () => {
    const phrases = ['s bratrem', 'z Prahy', 'v trávě', 'k práci', 's přísností', 's hranolky', 's chlebem']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is the syllabic form before two consonants whose second is the preposition’s own: ve svém, ke skoku, se psem', () => {
    const phrases = ['ve dveřích', 've svém', 've tvém', 've květnu', 've chvíli', 've Lvově', 'ke skoku', 'ke škole', 'se psem', 'se vstupem']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is the syllabic form before three consonants: ke středu, ve skladišti, se vstupem, ze vzpomínek', () => {
    const phrases = ['ke středu', 've skladišti', 'se vstupem', 'ze vzpomínek', 've středu', 've správě', 'ze čtvrti', 've čtvrtek', 'se tvrdým', 'ke zvratnému']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is still the non-syllabic form before three consonants whose second is r, ř or l: s prvním, s plným, s hrdinou, z mrkve', () => {
    const phrases = ['s prvním', 's plným', 's hrdinou', 'z mrkve']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is still both forms when the second consonant is another non-syllabic preposition’s, not its own: k/ke svému, s/se tvým', () => {
    const phrases = ['k/ke stolu', 'v/ve škole', 's/se tvým', 'k/ke svému', 'k/ke tvému', 'z/ze tvého']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is both forms before tř, dř, sl, zr and zl and then a vowel, though their second consonant is ř, r or l', () => {
    const phrases = ['v/ve třech', 'z/ze dřeva', 'k/ke slibu', 'k/ke zrodu', 'k/ke zlatu']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is the syllabic form before tř, dř, sl, zr and zl and then a third consonant: ve slzavém', () => {
    expect(asWritten(['ve slzavém'])).toEqual(['ve slzavém'])
  })

  it('is both forms, non-syllabic first, joined by a slash, before any other two consonants and then a vowel', () => {
    const phrases = ['k/ke stolu', 'v/ve škole', 's/se tvým']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('knows no fixed phrase: v hře and v mlýně, by the rule, not the IJP’s ve hře and ve mlýně', () => {
    expect(asWritten(['v hře', 'v mlýně'])).toEqual(['v hře', 'v mlýně'])
  })

  it('leaves any other preposition as it is, whatever the word: do, na, o, u, proti, kvůli', () => {
    for (const preposition of ['do', 'na', 'o', 'u', 'proti', 'kvůli']) {
      for (const word of ['domu', 'stolu', 'obědu']) expect(czech.formBefore(preposition, word), `${preposition} ${word}`).toBe(preposition)
    }
  })
})
