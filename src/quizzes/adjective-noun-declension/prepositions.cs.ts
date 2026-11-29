import type { PrepositionRule } from './prepositions'

// The Czech preposition rule, settled with the owner (#16, #21). Its sources: the owner's teacher's handout (Handout 5,
// p. 4), which gives the same or a similar consonant, a vowel or one consonant, and "often" before a group of
// consonants; and the IJP's Vokalizace předložek (https://prirucka.ujc.cas.cz/?id=770), which agrees with it and adds
// the second consonant r, ř or l, with its exceptions, the second consonant the same as the preposition's
// ("Zvláště frekventovaná je vokalizace tam, kde druhá souhláska skupiny je stejná jako souhláska předložky, např. ve
// dveřích, ve svém, ke skoku"), and three consonants ("Před skupinou tří souhlásek neslabičné předložky většinou
// vokalizujeme, např. ke středu, se vstupem, ve skladišti, ze vzpomínek"). The IJP doesn't define a group of three
// consonants, and says nothing of a word whose second consonant, r or l, is its syllable's vowel (`prst`, `vlk`): such
// a word keeps the non-syllabic form that the second consonant r, ř or l gives, even before a third consonant
// (`s prvním`), a choice the owner may revisit. There is no list of exceptions: the IJP's fixed phrases (`ve hře`,
// `ve mlýně`) are knowingly not covered.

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
 * The Czech non-syllabic prepositions, `v`, `s`, `k` and `z`, in the form the word after them needs; any other
 * preposition never changes its form. The word's first three letters decide, whatever their case, and the first step
 * that matches wins:
 *
 * 1. the same or a similar consonant (`v` before `v` or `f`; `s` and `z` before `s`, `z`, `š` or `ž`; `k` before `k`
 *    or `g`): the syllabic form (`ve vodě`, `se sýrem`, `ze školy`, `ke kavárně`);
 * 2. a vowel, or one consonant and then a vowel: the non-syllabic form (`v obchodě`, `k domu`, `s chatou`);
 * 3. two consonants, the second `r`, `ř` or `l`, but not `tř`, `dř`, `sl`, `zr` or `zl`: the non-syllabic form
 *    (`s bratrem`, `z Prahy`, `s chlebem`), whatever follows (`s prvním`);
 * 4. two consonants, the second the preposition's own, the same and not a similar one: the syllabic form
 *    (`ve dveřích`, `ve svém`, `ke skoku`, `se psem`, but `s/se tvým`);
 * 5. three consonants: the syllabic form (`ke středu`, `ve skladišti`, `ze čtvrti`, `ve slzavém`);
 * 6. otherwise: both forms, the non-syllabic one first, joined by a slash (`k/ke stolu`, `v/ve třech`).
 */
export const czechPrepositions: PrepositionRule = {
  formBefore(preposition, word) {
    const syllabicBefore = SYLLABIC_BEFORE[preposition]
    if (!syllabicBefore) return preposition
    const [first = '', second = '', third = ''] = firstThreeLetters(word.toLowerCase())
    if (syllabicBefore.includes(first)) return `${preposition}e`
    if (isVowel(first) || isVowel(second)) return preposition
    if (LIQUIDS.includes(second) && !BOTH_FORMS_BEFORE.includes(first + second)) return preposition
    if (second === preposition) return `${preposition}e`
    if (isConsonant(third)) return `${preposition}e`
    return `${preposition}/${preposition}e`
  },
}
