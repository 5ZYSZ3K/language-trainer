import { describe, expect, it } from 'vitest'
import { PREPOSITION_RULES } from './prepositions'

const czech = PREPOSITION_RULES.cs!

/**
 * Each of `phrases` (`ve vodě`, `k(e) stolu`) as the rule writes it: the non-syllabic preposition that the phrase's first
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
    const phrases = ['ve Vratislavi', 's Chebem', 'ze Šumavy', 've Středočeském', 'k(e) SLIBU']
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

  it('is still both forms when the second consonant is another non-syllabic preposition’s, not its own: k(e) svému, s(e) tvým', () => {
    const phrases = ['k(e) stolu', 'v(e) škole', 's(e) tvým', 'k(e) svému', 'k(e) tvému', 'z(e) tvého']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is both forms before tř, dř, sl, zr and zl and then a vowel, though their second consonant is ř, r or l', () => {
    const phrases = ['v(e) třech', 'z(e) dřeva', 'k(e) slibu', 'k(e) zrodu', 'k(e) zlatu']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is the syllabic form before tř, dř, sl, zr and zl and then a third consonant: ve slzavém', () => {
    expect(asWritten(['ve slzavém'])).toEqual(['ve slzavém'])
  })

  it('is both forms, written non-syllabic and then (e), before any other two consonants and then a vowel', () => {
    const phrases = ['k(e) stolu', 'v(e) škole', 's(e) tvým']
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

/**
 * Each of `phrases` (`ode dne`, `od(e) dveří`) as the rule writes it: `preposition`, the syllabic preposition in its form
 * without e, in the form the rule gives it before the phrase's word, then the word.
 */
const asWrittenAfter = (preposition: string, phrases: readonly string[]) =>
  phrases.map((expected) => {
    const word = expected.split(' ')[1]!
    return `${czech.formBefore(preposition, word)} ${word}`
  })

describe('the Czech form of a syllabic preposition before a word', () => {
  it('is the form with e alone when only it passes both thresholds: ode dne (7 | 587)', () => {
    expect(asWrittenAfter('od', ['ode dne'])).toEqual(['ode dne'])
  })

  it('is both forms, written without e and then (e), when both pass: od(e) dveří (181 | 345), před(e) dnem (26 | 41)', () => {
    expect(asWrittenAfter('od', ['od(e) dveří'])).toEqual(['od(e) dveří'])
    expect(asWrittenAfter('nad', ['nad(e) dveřmi'])).toEqual(['nad(e) dveřmi'])
    expect(asWrittenAfter('pod', ['pod(e) dveřmi'])).toEqual(['pod(e) dveřmi'])
    expect(asWrittenAfter('před', ['před(e) dveřmi', 'před(e) dnem'])).toEqual(['před(e) dveřmi', 'před(e) dnem'])
  })

  it('is the form with e alone when the form without e has fewer than 5 hits, whatever its share: nade dnem (4 | 25), pode dnem (3 | 8)', () => {
    expect(asWrittenAfter('nad', ['nade dnem'])).toEqual(['nade dnem'])
    expect(asWrittenAfter('pod', ['pode dnem'])).toEqual(['pode dnem'])
  })

  it('is the form with e alone before a word that almost always takes it: přede mnou (7 | 2,280)', () => {
    expect(asWrittenAfter('před', ['přede mnou'])).toEqual(['přede mnou'])
  })

  it('is the form without e alone when the form with e has less than 10% of the hits, however many: před dvěma (2,803 | 223)', () => {
    expect(asWrittenAfter('před', ['před dvěma'])).toEqual(['před dvěma'])
  })

  it('is the form without e before a word not in the table: od stolu, před domem, bez starého, od svého, přes dveře', () => {
    expect(asWrittenAfter('od', ['od stolu', 'od svého'])).toEqual(['od stolu', 'od svého'])
    expect(asWrittenAfter('před', ['před domem'])).toEqual(['před domem'])
    expect(asWrittenAfter('bez', ['bez starého'])).toEqual(['bez starého'])
    expect(asWrittenAfter('přes', ['přes dveře'])).toEqual(['přes dveře'])
  })

  it('reads the word whatever its case: od(e) Dveří, ODE DNE', () => {
    expect(asWrittenAfter('od', ['od(e) Dveří', 'ode DNE'])).toEqual(['od(e) Dveří', 'ode DNE'])
  })

  it('gives every word of the table what the issue’s table shows for it (#19), all 95 rows', () => {
    const shown: Record<string, string[]> = {
      od: ['ode mě', 'od(e) všech', 'ode mne', 'ode dne', 'od(e) dveří', 'ode dneška', 'od(e) všeho', 'od(e) zdi', 'od(e) dna', 'od(e) zdí', 'od(e) dvora', 'ode mně'],
      nad: [
        'nade mnou', 'nad(e) vším', 'nad(e) všemi', 'nade vše', 'nad(e) dveřmi', 'nad(e) všechny', 'nad(e) všechno', 'nade vši', 'nad(e) vší',
        'nade dnem', 'nade mě', 'nad(e) dveře', 'nad(e) všechna', 'nade všechnu', 'nade všecko',
      ],
      pod: ['pode mnou', 'pod(e) dveřmi', 'pode dnem', 'pode mě'],
      před: [
        'před dvěma', 'přede mnou', 'před(e) dveřmi', 'před(e) všemi', 'přede mě', 'před(e) vším', 'před(e) dveře', 'před(e) dnem', 'přede mne',
        'před(e) všema', 'před(e) dveřma',
      ],
      bez: [
        'beze slova', 'beze zbytku', 'beze slov', 'beze stopy', 'beze mě', 'bez(e) změny', 'bez(e) strachu', 'beze spěchu', 'bez ztráty',
        'beze změn', 'bez(e) všeho', 'bez(e) špetky', 'bez(e) studu', 'bez(e) všech', 'bez(e) spánku', 'bez(e) smyslu', 'bez(e) jména',
        'bez(e) zvuku', 'beze stop', 'beze zbraně', 'beze mne', 'beze svědků', 'bez(e) ztrát', 'beze zbraní', 'bez(e) světla', 'bez(e) sněhu',
        'beze snů', 'bez(e) vší', 'bez(e) srážek', 'beze sporu', 'bez(e) stínu', 'bez(e) spár', 'bez(e) zpráv', 'bez(e) dna', 'bez(e) skla',
        'bez(e) skvrn', 'beze škod', 'beze zdí', 'beze jmen', 'beze srandy', 'beze zbytků', 'beze zloby', 'beze škody', 'beze cti', 'beze stěn',
        'beze švů', 'beze smyslů',
      ],
      přes: ['přes všechny', 'přes(e) všechno', 'přes(e) všechnu', 'přese mě', 'přese vše', 'přese mne'],
    }
    expect(Object.values(shown).flat()).toHaveLength(95)
    for (const [preposition, phrases] of Object.entries(shown)) expect(asWrittenAfter(preposition, phrases), preposition).toEqual(phrases)
  })
})
