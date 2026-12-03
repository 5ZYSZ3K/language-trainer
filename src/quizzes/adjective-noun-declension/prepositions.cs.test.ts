import { describe, expect, it } from 'vitest'
import { PREPOSITION_RULES } from './prepositions'
import { PREPOSITION_HITS, type CorpusRow } from './prepositions.cs.corpus'

const czech = PREPOSITION_RULES.cs!

/**
 * Each of `phrases` (`ve vodě`, `k(e) tvému`, `od(e) dveří`) as the rule writes it: the preposition, in the form the rule
 * gives it before the phrase's word, then the word. The preposition is `preposition`, a syllabic preposition in its form
 * without e, if given, and otherwise the non-syllabic preposition that the phrase's first letter names.
 */
const asWritten = (phrases: readonly string[], preposition?: string) =>
  phrases.map((expected) => {
    const [form, word] = expected.split(' ')
    return `${czech.formBefore(preposition ?? form!.charAt(0).toLowerCase(), word!)} ${word}`
  })

// Hits are SYN2020's: a word's hits after a non-syllabic preposition's non-syllabic form | its syllabic form, or after a
// syllabic preposition's form without e | its form with e.
describe('the Czech form of a non-syllabic preposition before a word', () => {
  it('is the form its row gives before any step: ve hře (2 | 1,946), where step 6 gives v; ze dřeva (22 | 699)', () => {
    const phrases = ['ve hře', 'ze dřeva']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is both forms where its row gives both, though its step gives one: v(e) tvém (189 | 172), where tv gives v; v(e) mlýně (10 | 32)', () => {
    const phrases = ['v(e) tvém', 'v(e) mlýně', 'k(e) tvému']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('is one form where its row gives one, though its step gives both: ve třech (5 | 1,916), where tř gives both; k dceři (87 | 2)', () => {
    const phrases = ['ve třech', 'k dceři']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('reads the word whatever its case, its row too: ve Vratislavi, s Chebem, ze Šumavy, ve HŘE', () => {
    const phrases = ['ve Vratislavi', 's Chebem', 'ze Šumavy', 've Středočeském', 'ke SLIBU', 've HŘE', 'v(e) TVÉM']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  it('counts ch and dž as one consonant each: s chatou, v džungli, ve chvíli', () => {
    const phrases = ['s chatou', 'v džungli', 've chvíli']
    expect(asWritten(phrases)).toEqual(phrases)
  })

  describe('without a row, goes by the word’s letters, the first step that matches deciding', () => {
    it('1. the same or a similar consonant first: the syllabic form, v before v, f or w, s and z before s, z, š or ž, k before k or g', () => {
      // ve formě 1 | 2,543, se svým 1 | 7,147, ke konci 0 | 2,321, ze svého 3 | 3,282.
      const phrases = ['ve formě', 'se svým', 'ke konci', 'ze svého']
      expect(asWritten(phrases)).toEqual(phrases)
      const eachSimilarConsonant = ['ve vodě', 've filmu', 've Washingtonu', 'se sýrem', 'se žampióny', 'ze školy', 'ze železa', 'ke kavárně', 'ke galerii']
      expect(asWritten(eachSimilarConsonant)).toEqual(eachSimilarConsonant)
    })

    it('1. comes first, though a vowel, r, ř or l, or a syllabic r or l follows: se sovou, ze zrnka, ve vlaku', () => {
      const phrases = ['se sovou', 'ze zrnka', 'se slovem', 've vlaku', 'ke křesťanovi', 'ze zlata', 'se svým', 'ze svého']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('2. a vowel first, or a consonant and then a vowel or a syllabic r or l: the non-syllabic form', () => {
      // v době 12,940 | 0, s dětmi 3,770 | 0, k jídlu 1,449 | 0, z pohledu 3,164 | 0.
      const phrases = ['v době', 's dětmi', 'k jídlu', 'z pohledu']
      expect(asWritten(phrases)).toEqual(phrases)
      const vowelFirstOrSecond = ['v obchodě', 's obědem', 'k domu', 'z kavárny', 'k řece']
      expect(asWritten(vowelFirstOrSecond)).toEqual(vowelFirstOrSecond)
    })

    it('2. takes r or l for a syllabic one with a consonant before it and a consonant or the word’s end after it: v zrcadle, k srdci, s prvním, v slzách (244 | 0)', () => {
      const phrases = ['v zrcadle', 'k srdci', 's prvním', 'v slzách', 'v slzavém', 's plným', 's hrdinou', 'z mrkve']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('3. s, z, š or ž first and then a consonant, or čt: the syllabic form', () => {
      // ve svém 37 | 11,559, se čtyřmi 2 | 719, ke stolu 2 | 1,834, ze čtyř 3 | 1,106.
      const phrases = ['ve svém', 'se čtyřmi', 'ke stolu', 'ze čtyř']
      expect(asWritten(phrases)).toEqual(phrases)
      const whateverConsonantFollows = [
        've škole', 've skladišti', 've středu', 've správě', 've čtvrtek', 'ke skoku', 'ke škole', 'ke středu', 'ke svému', 'ke slibu',
        'ke zrodu', 'ke zlatu', 'ke zvratnému', 'ze čtvrti',
      ]
      expect(asWritten(whateverConsonantFollows)).toEqual(whateverConsonantFollows)
    })

    it('4. for s, z and k, v and then s, z, š or ž: the syllabic form', () => {
      // se všemi 4 | 2,795, ke vzniku 29 | 863, ze všech 2 | 7,508.
      const phrases = ['se všemi', 'ke vzniku', 'ze všech', 'se vstupem', 'ze vzpomínek']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('5. tř: the non-syllabic form for s, both forms for v, k and z', () => {
      // v(e) třicátých 65 | 429, s třásněmi 61 | 0, k(e) třetímu 26 | 72, z(e) třídy 36 | 270.
      const phrases = ['v(e) třicátých', 's třásněmi', 'k(e) třetímu', 'z(e) třídy']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('6. a consonant and then r, ř or l: the non-syllabic form, dř included', () => {
      // v práci 3,731 | 0, s vlastním 603 | 0, k práci 830 | 0, z hlavních 1,680 | 0.
      const phrases = ['v práci', 's vlastním', 'k práci', 'z hlavních']
      expect(asWritten(phrases)).toEqual(phrases)
      const whateverConsonantFirst = ['s bratrem', 'z Prahy', 'v trávě', 's přísností', 's hranolky', 's chlebem', 'z dřevěného']
      expect(asWritten(whateverConsonantFirst)).toEqual(whateverConsonantFirst)
    })

    it('7. any other two consonants, by the group of the first two, for v: ve before chv and dv; v before hn, kn, kv, mn, ps, th and tv', () => {
      // ve chvíli 15 | 4,677, ve dveřích 4 | 2,183, v hnědém 62 | 0, v knize 2,203 | 0, v kvalitě 257 | 1, v mnoha 3,695 | 0,
      // v psaní 163 | 13, v Thajsku 228 | 1, v tvrdé 55 | 5.
      const phrases = ['ve chvíli', 've dveřích', 'v hnědém', 'v knize', 'v kvalitě', 'v mnoha', 'v psaní', 'v Thajsku', 'v tvrdé', 'v květnu']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('7. any other two consonants, by the group of the first two, for k: k before mn, ps and tv', () => {
      // k mnoha 211 | 0, k psychologovi 50 | 0, k tvrdému 21 | 1.
      const phrases = ['k mnoha', 'k psychologovi', 'k tvrdému']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('7. any other two consonants, by the group of the first two, for z: z before hn, kn, kt, kv, th, tv and vn', () => {
      // z hnědého 46 | 0, z knihy 558 | 0, z kterékoli 24 | 0, z květů 123 | 0, z Thajska 36 | 0, z tvrdého 148 | 0,
      // z vnitřní 168 | 0.
      const phrases = ['z hnědého', 'z knihy', 'z kterékoli', 'z květů', 'z Thajska', 'z tvrdého', 'z vnitřní', 'z tvého']
      expect(asWritten(phrases)).toEqual(phrases)
    })

    it('7. any other two consonants, in a group with no rule of its own: both forms for v, k and z, the non-syllabic form for s, whatever the group', () => {
      // v(e) hmotě 8 | 26, s dcerou 689 | 0, k(e) hvězdám 21 | 187, z(e) jmen 6 | 26.
      const phrases = ['v(e) hmotě', 's dcerou', 'k(e) hvězdám', 'z(e) jmen']
      expect(asWritten(phrases)).toEqual(phrases)
      // s tvým 206 | 0, s tvrdým 73 | 0.
      const sWhateverTheGroup = ['s knihou', 's tvým', 's tvrdým']
      expect(asWritten(sWhateverTheGroup)).toEqual(sWhateverTheGroup)
    })
  })

  it('leaves any other preposition as it is, whatever the word: do, na, o, u, proti, kvůli', () => {
    for (const preposition of ['do', 'na', 'o', 'u', 'proti', 'kvůli']) {
      for (const word of ['domu', 'stolu', 'obědu']) expect(czech.formBefore(preposition, word), `${preposition} ${word}`).toBe(preposition)
    }
  })
})

describe('the Czech form of a syllabic preposition before a word', () => {
  it('is the form with e alone when only it passes both thresholds: ode dne (7 | 587)', () => {
    expect(asWritten(['ode dne'], 'od')).toEqual(['ode dne'])
  })

  it('is both forms, written without e and then (e), when both pass: od(e) dveří (181 | 345), před(e) dnem (26 | 41)', () => {
    expect(asWritten(['od(e) dveří'], 'od')).toEqual(['od(e) dveří'])
    expect(asWritten(['nad(e) dveřmi'], 'nad')).toEqual(['nad(e) dveřmi'])
    expect(asWritten(['pod(e) dveřmi'], 'pod')).toEqual(['pod(e) dveřmi'])
    expect(asWritten(['před(e) dveřmi', 'před(e) dnem'], 'před')).toEqual(['před(e) dveřmi', 'před(e) dnem'])
  })

  it('is the form with e alone when the form without e has fewer than 5 hits, whatever its share: nade dnem (4 | 25), pode dnem (3 | 8)', () => {
    expect(asWritten(['nade dnem'], 'nad')).toEqual(['nade dnem'])
    expect(asWritten(['pode dnem'], 'pod')).toEqual(['pode dnem'])
  })

  it('is the form with e alone before a word that almost always takes it: přede mnou (7 | 2,280)', () => {
    expect(asWritten(['přede mnou'], 'před')).toEqual(['přede mnou'])
  })

  it('is the form without e alone when the form with e has less than 10% of the hits, however many: před dvěma (2,803 | 223)', () => {
    expect(asWritten(['před dvěma'], 'před')).toEqual(['před dvěma'])
  })

  it('is the form without e before a word not in the table: od stolu, před domem, bez starého, od svého, přes dveře', () => {
    expect(asWritten(['od stolu', 'od svého'], 'od')).toEqual(['od stolu', 'od svého'])
    expect(asWritten(['před domem'], 'před')).toEqual(['před domem'])
    expect(asWritten(['bez starého'], 'bez')).toEqual(['bez starého'])
    expect(asWritten(['přes dveře'], 'přes')).toEqual(['přes dveře'])
  })

  it('reads the word whatever its case: od(e) Dveří, ODE DNE', () => {
    expect(asWritten(['od(e) Dveří', 'ode DNE'], 'od')).toEqual(['od(e) Dveří', 'ode DNE'])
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
    for (const [preposition, phrases] of Object.entries(shown)) expect(asWritten(phrases, preposition), preposition).toEqual(phrases)
  })
})

describe('the Czech form of any of the ten prepositions before a word of its table', () => {
  /** Whether `hits` of a word's hits make a form right before it: at least 5 hits, and at least 10% of all of them. */
  const passes = (hits: number, { without, withE }: CorpusRow) => hits >= 5 && hits / (without + withE) >= 0.1

  it('is the form its hits give, both forms if both pass, for every row of the table: 95 rows of the syllabic prepositions (#19), 1,415 of the non-syllabic ones (#27)', () => {
    const rowCounts = Object.fromEntries(Object.entries(PREPOSITION_HITS).map(([preposition, rows]) => [preposition, rows!.length]))
    expect(rowCounts).toEqual({ od: 12, nad: 15, pod: 4, před: 11, bez: 47, přes: 6, v: 476, s: 231, k: 289, z: 419 })
    for (const [preposition, rows] of Object.entries(PREPOSITION_HITS)) {
      for (const row of rows!) {
        const [withoutPasses, withEPasses] = [passes(row.without, row), passes(row.withE, row)]
        expect(withoutPasses || withEPasses, `${preposition} ${row.word}: some form passes`).toBe(true)
        const byHits = withoutPasses && withEPasses ? `${preposition}(e)` : withEPasses ? `${preposition}e` : preposition
        expect(czech.formBefore(preposition, row.word), `${preposition} ${row.word} (${row.without} | ${row.withE})`).toBe(byHits)
      }
    }
  })
})
