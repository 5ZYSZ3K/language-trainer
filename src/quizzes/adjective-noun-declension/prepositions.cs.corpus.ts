// The table of the Czech preposition rule for the syllabic prepositions (#19): for each of them, every word form that
// follows its form with e at least 5 times in SYN2020, with that word's hits after the form without e and after the
// form with e. A hit is one occurrence of the two words together.
//
// Source: Křen, M. et al.: SYN2020: reprezentativní korpus psané češtiny. Ústav Českého národního korpusu FF UK, Praha
// 2020. Available at www.korpus.cz. About 100 million words of published Czech.
//
// Queried on 2026-12-03 through KonText (https://www.korpus.cz/kontext/query?corpname=syn2020), without an account.
// Two queries for each preposition, `před` for example:
// 1. `[lc="přede"]`, then the frequency of the next word (attribute `lc`, node +1): every word that ever follows the
//    form with e;
// 2. `[lc="před|přede"][lc="<those words>"]`, then the frequency of the two words together (`lc`): both counts.
//
// Left out: the words with fewer than 5 hits after the form with e, which could never pass the rule's thresholds, and
// `přede a`, where `přede` is the verb `příst`. The rows were written once, from the counts in the issue; nothing reads
// the corpus at scrape, join, build or run time.

/** One word form after a syllabic preposition, with its hits in SYN2020 after the form without e and after the form with e. */
export interface CorpusRow {
  /** The word form, in lower case, as the queries' `lc` attribute gives it. */
  readonly word: string
  /** Its hits after the form without e (`od dveří`). */
  readonly without: number
  /** Its hits after the form with e (`ode dveří`). */
  readonly withE: number
}

/** The rows of each syllabic preposition, by its form without e, in the issue's order. */
export const SYLLABIC_PREPOSITION_HITS: Readonly<Partial<Record<string, readonly CorpusRow[]>>> = {
  od: [
    { word: 'mě', without: 6, withE: 2127 },
    { word: 'všech', without: 600, withE: 78 },
    { word: 'mne', without: 4, withE: 595 },
    { word: 'dne', without: 7, withE: 587 },
    { word: 'dveří', without: 181, withE: 345 },
    { word: 'dneška', without: 12, withE: 408 },
    { word: 'všeho', without: 302, withE: 76 },
    { word: 'zdi', without: 67, withE: 105 },
    { word: 'dna', without: 13, withE: 115 },
    { word: 'zdí', without: 33, withE: 8 },
    { word: 'dvora', without: 18, withE: 10 },
    { word: 'mně', without: 1, withE: 6 },
  ],
  nad: [
    { word: 'mnou', without: 2, withE: 740 },
    { word: 'vším', without: 168, withE: 67 },
    { word: 'všemi', without: 176, withE: 30 },
    { word: 'vše', without: 5, withE: 186 },
    { word: 'dveřmi', without: 42, withE: 131 },
    { word: 'všechny', without: 45, withE: 32 },
    { word: 'všechno', without: 8, withE: 53 },
    { word: 'vši', without: 1, withE: 40 },
    { word: 'vší', without: 12, withE: 28 },
    { word: 'dnem', without: 4, withE: 25 },
    { word: 'mě', without: 0, withE: 25 },
    { word: 'dveře', without: 14, withE: 5 },
    { word: 'všechna', without: 11, withE: 6 },
    { word: 'všechnu', without: 2, withE: 9 },
    { word: 'všecko', without: 0, withE: 10 },
  ],
  pod: [
    { word: 'mnou', without: 1, withE: 318 },
    { word: 'dveřmi', without: 32, withE: 65 },
    { word: 'dnem', without: 3, withE: 8 },
    { word: 'mě', without: 0, withE: 10 },
  ],
  před: [
    { word: 'dvěma', without: 2803, withE: 223 },
    { word: 'mnou', without: 7, withE: 2280 },
    { word: 'dveřmi', without: 142, withE: 492 },
    { word: 'všemi', without: 183, withE: 232 },
    { word: 'mě', without: 0, withE: 170 },
    { word: 'vším', without: 75, withE: 17 },
    { word: 'dveře', without: 64, withE: 22 },
    { word: 'dnem', without: 26, withE: 41 },
    { word: 'mne', without: 0, withE: 43 },
    { word: 'všema', without: 11, withE: 19 },
    { word: 'dveřma', without: 8, withE: 21 },
  ],
  bez: [
    { word: 'slova', without: 8, withE: 1173 },
    { word: 'zbytku', without: 4, withE: 376 },
    { word: 'slov', without: 2, withE: 358 },
    { word: 'stopy', without: 11, withE: 288 },
    { word: 'mě', without: 0, withE: 281 },
    { word: 'změny', without: 43, withE: 235 },
    { word: 'strachu', without: 35, withE: 179 },
    { word: 'spěchu', without: 8, withE: 178 },
    { word: 'ztráty', without: 152, withE: 11 },
    { word: 'změn', without: 9, withE: 133 },
    { word: 'všeho', without: 13, withE: 112 },
    { word: 'špetky', without: 76, withE: 13 },
    { word: 'studu', without: 17, withE: 70 },
    { word: 'všech', without: 54, withE: 30 },
    { word: 'spánku', without: 36, withE: 44 },
    { word: 'smyslu', without: 16, withE: 61 },
    { word: 'jména', without: 23, withE: 53 },
    { word: 'zvuku', without: 44, withE: 17 },
    { word: 'stop', without: 4, withE: 54 },
    { word: 'zbraně', without: 1, withE: 56 },
    { word: 'mne', without: 0, withE: 54 },
    { word: 'svědků', without: 3, withE: 51 },
    { word: 'ztrát', without: 11, withE: 42 },
    { word: 'zbraní', without: 2, withE: 50 },
    { word: 'světla', without: 38, withE: 11 },
    { word: 'sněhu', without: 40, withE: 7 },
    { word: 'snů', without: 3, withE: 39 },
    { word: 'vší', without: 8, withE: 30 },
    { word: 'srážek', without: 14, withE: 17 },
    { word: 'sporu', without: 0, withE: 30 },
    { word: 'stínu', without: 12, withE: 16 },
    { word: 'spár', without: 5, withE: 18 },
    { word: 'zpráv', without: 12, withE: 10 },
    { word: 'dna', without: 10, withE: 6 },
    { word: 'skla', without: 7, withE: 9 },
    { word: 'skvrn', without: 10, withE: 5 },
    { word: 'škod', without: 1, withE: 11 },
    { word: 'zdí', without: 3, withE: 8 },
    { word: 'jmen', without: 0, withE: 9 },
    { word: 'srandy', without: 0, withE: 9 },
    { word: 'zbytků', without: 2, withE: 7 },
    { word: 'zloby', without: 2, withE: 7 },
    { word: 'škody', without: 3, withE: 6 },
    { word: 'cti', without: 1, withE: 7 },
    { word: 'stěn', without: 3, withE: 5 },
    { word: 'švů', without: 1, withE: 6 },
    { word: 'smyslů', without: 0, withE: 5 },
  ],
  přes: [
    { word: 'všechny', without: 553, withE: 11 },
    { word: 'všechno', without: 91, withE: 136 },
    { word: 'všechnu', without: 170, withE: 20 },
    { word: 'mě', without: 6, withE: 56 },
    { word: 'vše', without: 4, withE: 8 },
    { word: 'mne', without: 0, withE: 5 },
  ],
}
