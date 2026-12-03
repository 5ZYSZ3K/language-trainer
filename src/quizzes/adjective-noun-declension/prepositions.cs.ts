import type { PrepositionRule } from './prepositions'
import { SYLLABIC_PREPOSITION_HITS, type CorpusRow } from './prepositions.cs.corpus'

// The Czech preposition rule, settled with the owner (#16, #19, #21). It never shows a form it isn't sure is right;
// where both forms are right, it shows both, the preposition as it is (its non-syllabic form or its form without e)
// first and then `(e)`: `k(e) stolu`, `od(e) dveří`.
//
// The non-syllabic prepositions (#16, #21). Its sources: the owner's teacher's handout (Handout 5, p. 4), which gives the
// same or a similar consonant, a vowel or one consonant, and "often" before a group of consonants; and the IJP's
// Vokalizace předložek (https://prirucka.ujc.cas.cz/?id=770), which agrees with it and adds the second consonant r, ř or
// l, with its exceptions, the second consonant the same as the preposition's ("Zvláště frekventovaná je vokalizace tam,
// kde druhá souhláska skupiny je stejná jako souhláska předložky, např. ve dveřích, ve svém, ke skoku"), and three
// consonants ("Před skupinou tří souhlásek neslabičné předložky většinou vokalizujeme, např. ke středu, se vstupem, ve
// skladišti, ze vzpomínek"). The IJP doesn't define a group of three consonants, and says nothing of a word whose second
// consonant, r or l, is its syllable's vowel (`prst`, `vlk`): such a word keeps the non-syllabic form that the second
// consonant r, ř or l gives, even before a third consonant (`s prvním`), a choice the owner may revisit. There is no list
// of exceptions: the IJP's fixed phrases (`ve hře`, `ve mlýně`) are knowingly not covered.
//
// The syllabic prepositions (#19). Their form with e depends on the word after them, not on its letters: the SSJČ, as
// the IJP's dictionary entries quote it (https://prirucka.ujc.cas.cz/?slovo=od, ?slovo=beze, ?slovo=nad, ?slovo=pod,
// ?slovo=p%C5%99ed, ?slovo=p%C5%99es), gives the form with e "jen před někt. slovy", and the IJP's Vokalizace předložek,
// section "Předložky slabičné", says "Ve valné většině se slabičné předložky nevokalizují" and that vocalisation "není
// jev ustálený". So instead of letter steps the rule reads the counts of SYN2020, the Czech National Corpus's corpus of
// published Czech, which prepositions.cs.corpus.ts holds with its citation and method: a form is right before a word of
// its table if it passes both thresholds below, and before any other word only the form without e is.

/** The fewest hits (occurrences in SYN2020) a form of a syllabic preposition needs to be right before a word of the table. */
const MIN_HITS = 5

/** The smallest share of a word's hits, after either form, that a form of a syllabic preposition needs to be right there. */
const MIN_SHARE = 0.1

/** Whether a form with `hits` of `row`'s hits is right before its word: it passes both thresholds. */
const passes = (hits: number, { without, withE }: CorpusRow): boolean => hits >= MIN_HITS && hits / (without + withE) >= MIN_SHARE

/**
 * `preposition` with an `e` added: a non-syllabic preposition's syllabic form (`ve`), a syllabic preposition's form with
 * e (`ode`).
 */
const withAddedE = (preposition: string): string => `${preposition}e`

/**
 * Both forms of `preposition`, where either is right: `preposition` as it is (a non-syllabic preposition's non-syllabic
 * form, a syllabic preposition's form without e), then `(e)` (`k(e)`, `od(e)`).
 */
const bothForms = (preposition: string): string => `${preposition}(e)`

/**
 * `preposition`, a syllabic preposition in its form without e, in the form `word` (in lower case) needs, by `rows`, its
 * table: before a word of the table, both forms if both pass the thresholds, otherwise the one that does; before any
 * other word, the form without e, since in SYN2020 the form with e never or almost never comes before it.
 */
function syllabicPrepositionBefore(preposition: string, rows: readonly CorpusRow[], word: string): string {
  const row = rows.find((candidate) => candidate.word === word)
  if (!row || !passes(row.withE, row)) return preposition
  return passes(row.without, row) ? bothForms(preposition) : withAddedE(preposition)
}

/** The consonants before which each non-syllabic preposition takes its syllabic form: the same one, or a similar one. */
const SYLLABIC_BEFORE: Readonly<Partial<Record<string, readonly string[]>>> = {
  v: ['v', 'f'],
  s: ['s', 'z', 'š', 'ž'],
  z: ['s', 'z', 'š', 'ž'],
  k: ['k', 'g'],
}

/** The Czech vowels: every other letter is a consonant. */
const VOWELS: readonly string[] = [...'aáeéěiíoóuúůyý']

const isVowel = (letter: string): boolean => VOWELS.includes(letter)

/** Whether `letter` is a consonant: a letter, and not a vowel. */
const isConsonant = (letter: string): boolean => letter !== '' && !isVowel(letter)

/** The consonants that, second after another, leave the preposition non-syllabic (IJP: "neslabičné r (ř) nebo l"). */
const LIQUIDS: readonly string[] = ['r', 'ř', 'l']

/** The pairs of consonants with r, ř or l second before which the preposition still takes both forms (IJP). */
const BOTH_FORMS_BEFORE: readonly string[] = ['tř', 'dř', 'sl', 'zr', 'zl']

/** The letters written with two characters: each counts as one consonant. */
const DIGRAPHS: readonly string[] = ['ch', 'dž']

/** The first three letters of `word`, `ch` and `dž` each one letter; fewer if the word is shorter. */
function firstThreeLetters(word: string): string[] {
  const letters: string[] = []
  for (let rest = word; letters.length < 3 && rest !== ''; ) {
    const letter = DIGRAPHS.find((digraph) => rest.startsWith(digraph)) ?? rest.charAt(0)
    letters.push(letter)
    rest = rest.slice(letter.length)
  }
  return letters
}

/**
 * The Czech non-syllabic prepositions, `v`, `s`, `k` and `z`, and the syllabic prepositions, `před`, `nad`, `pod`, `bez`,
 * `od` and `přes`, in the form the word after them needs, whatever its case; any other preposition never changes its
 * form. Both forms, where either is right, are written the preposition as it is first (its non-syllabic form, or its
 * form without e) and then `(e)`.
 *
 * A syllabic preposition takes the form its table gives the word (see syllabicPrepositionBefore): `ode dne`,
 * `od(e) dveří`, `přede mnou`, `před dvěma`, and `od stolu`, `před domem` for words not in it.
 *
 * For a non-syllabic preposition, the word's first three letters decide, and the first step that matches wins:
 *
 * 1. the same or a similar consonant (`v` before `v` or `f`; `s` and `z` before `s`, `z`, `š` or `ž`; `k` before `k`
 *    or `g`): the syllabic form (`ve vodě`, `se sýrem`, `ze školy`, `ke kavárně`);
 * 2. a vowel, or one consonant and then a vowel: the non-syllabic form (`v obchodě`, `k domu`, `s chatou`);
 * 3. two consonants, the second `r`, `ř` or `l`, but not `tř`, `dř`, `sl`, `zr` or `zl`: the non-syllabic form
 *    (`s bratrem`, `z Prahy`, `s chlebem`), whatever follows (`s prvním`);
 * 4. two consonants, the second the preposition's own, the same and not a similar one: the syllabic form
 *    (`ve dveřích`, `ve svém`, `ke skoku`, `se psem`, but `s(e) tvým`);
 * 5. three consonants: the syllabic form (`ke středu`, `ve skladišti`, `ze čtvrti`, `ve slzavém`);
 * 6. otherwise: both forms, the non-syllabic one first and then `(e)` (`k(e) stolu`, `v(e) třech`).
 */
export const czechPrepositions: PrepositionRule = {
  formBefore(preposition, word) {
    const rows = SYLLABIC_PREPOSITION_HITS[preposition]
    if (rows) return syllabicPrepositionBefore(preposition, rows, word.toLowerCase())
    const syllabicBefore = SYLLABIC_BEFORE[preposition]
    if (!syllabicBefore) return preposition
    const [first = '', second = '', third = ''] = firstThreeLetters(word.toLowerCase())
    if (syllabicBefore.includes(first)) return withAddedE(preposition)
    if (isVowel(first) || isVowel(second)) return preposition
    if (LIQUIDS.includes(second) && !BOTH_FORMS_BEFORE.includes(first + second)) return preposition
    if (second === preposition) return withAddedE(preposition)
    if (isConsonant(third)) return withAddedE(preposition)
    return bothForms(preposition)
  },
}
