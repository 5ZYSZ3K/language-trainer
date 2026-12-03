import type { PrepositionRule } from './prepositions'
import { PREPOSITION_HITS, type CorpusRow } from './prepositions.cs.corpus'

// The Czech preposition rule, settled with the owner (#16, #19, #21, #27). It never shows a form it isn't sure is
// right; where both forms are right, it shows both, the preposition as it is (its non-syllabic form or its form without
// e) first and then `(e)`: `k(e) tvému`, `od(e) dveří`. Its source is SYN2020, the Czech National Corpus's corpus of
// published Czech, whose hits prepositions.cs.corpus.ts holds with its citation and method. Before a word with a row in
// that table, any of the ten prepositions takes the form the row's hits give it: a form is right if it passes both
// thresholds below.
//
// The syllabic prepositions (#19). Their form with e depends on the word after them, not on its letters: the SSJČ, as
// the IJP's dictionary entries quote it (https://prirucka.ujc.cas.cz/?slovo=od, ?slovo=beze, ?slovo=nad, ?slovo=pod,
// ?slovo=p%C5%99ed, ?slovo=p%C5%99es), gives the form with e "jen před někt. slovy", and the IJP's Vokalizace předložek,
// section "Předložky slabičné", says "Ve valné většině se slabičné předložky nevokalizují" and that vocalisation "není
// jev ustálený". So their rows are every word form that follows the form with e at least 5 times, and before any other
// word only the form without e is right.
//
// The non-syllabic prepositions (#16, #21, #27). Before a word without a row they go by its first letters, in the
// steps below (see czechPrepositions), which SYN2020 settled (#27): a step gives one form only where that form is right
// for at least 90% of the word forms in SYN2020 that reach it, and otherwise both; a group of two consonants has a rule
// of its own only where at least 10 word forms back it. Their table's rows are the word forms whose hits give them
// another form than the steps do, chosen against exactly these steps: changing a step means querying SYN2020 again.
// Background, not sources: the owner's teacher's handout (Handout 5, p. 4) and the IJP's Vokalizace předložek
// (https://prirucka.ujc.cas.cz/?id=770), which give the same or a similar consonant, a vowel and the second consonant r,
// ř or l as SYN2020 does. There is no step for a dropped vowel (`ze dne`, `se psem`): telling one apart needs the word's
// dictionary form as well (`dne` from `den`, but `dna` from `dno`), and the rows cover those words.

/** The fewest hits (occurrences in SYN2020) a form of a preposition needs to be right before a word of the table. */
const MIN_HITS = 5

/** The smallest share of a word's hits, after either form, that a form of a preposition needs to be right there. */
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
 * `preposition`, as the data keeps it, in the form `row`'s hits give it before the row's word: both forms if both pass
 * the thresholds, otherwise the one that does.
 */
function formByHits(preposition: string, row: CorpusRow): string {
  if (!passes(row.withE, row)) return preposition
  return passes(row.without, row) ? bothForms(preposition) : withAddedE(preposition)
}

/** `s`, `z`, `š` and `ž`. */
const SIBILANTS: readonly string[] = ['s', 'z', 'š', 'ž']

/** The form a letter step gives a non-syllabic preposition: its syllabic form, its non-syllabic form, or both. */
type StepForm = 'syllabic' | 'non-syllabic' | 'both'

/** What a non-syllabic preposition's letter steps (see czechPrepositions) give only it. */
interface OwnSteps {
  /** Step 1: the consonants before which it takes its syllabic form, the same one or a similar one. */
  readonly sameOrSimilar: readonly string[]
  /** Step 5: its form before `tř`. */
  readonly beforeTř: StepForm
  /** Step 7: the groups of two consonants, by their two letters, before which it takes its syllabic form. */
  readonly syllabicGroups: readonly string[]
  /** Step 7: those before which it takes its non-syllabic form. */
  readonly nonSyllabicGroups: readonly string[]
  /** Step 7: its form before any other group of two consonants. */
  readonly otherGroups: StepForm
}

/**
 * Each non-syllabic preposition's own steps, by its non-syllabic form. A group of two consonants has a rule of its own
 * only where at least 10 word forms in SYN2020 back it (#27).
 */
const OWN_STEPS: Readonly<Partial<Record<string, OwnSteps>>> = {
  v: {
    sameOrSimilar: ['v', 'f', 'w'],
    beforeTř: 'both',
    syllabicGroups: ['chv', 'dv'],
    nonSyllabicGroups: ['hn', 'kn', 'kv', 'mn', 'ps', 'th', 'tv'],
    otherGroups: 'both',
  },
  s: { sameOrSimilar: SIBILANTS, beforeTř: 'non-syllabic', syllabicGroups: [], nonSyllabicGroups: [], otherGroups: 'non-syllabic' },
  k: { sameOrSimilar: ['k', 'g'], beforeTř: 'both', syllabicGroups: [], nonSyllabicGroups: ['mn', 'ps', 'tv'], otherGroups: 'both' },
  z: {
    sameOrSimilar: SIBILANTS,
    beforeTř: 'both',
    syllabicGroups: [],
    nonSyllabicGroups: ['hn', 'kn', 'kt', 'kv', 'th', 'tv', 'vn'],
    otherGroups: 'both',
  },
}

/** The Czech vowels: every other letter is a consonant. */
const VOWELS: readonly string[] = [...'aáeéěiíoóuúůyý']

const isVowel = (letter: string): boolean => VOWELS.includes(letter)

/** Whether `letter` is a consonant: a letter, and not a vowel. */
const isConsonant = (letter: string): boolean => letter !== '' && !isVowel(letter)

/**
 * Whether `letter`, after a consonant and before `next` (empty at the word's end), is a syllabic r or l, its syllable's
 * vowel: `prvním`, `slzách`, `vlk`.
 */
const isSyllabicROrL = (letter: string, next: string): boolean => (letter === 'r' || letter === 'l') && (next === '' || isConsonant(next))

/** The consonants that, second after another, leave a non-syllabic preposition in its non-syllabic form (step 6). */
const LIQUIDS: readonly string[] = ['r', 'ř', 'l']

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
 * The form the letter steps (see czechPrepositions) give a non-syllabic preposition with `steps`, its own, before `word`
 * (in lower case), the first step that matches deciding.
 */
function formByLetters(steps: OwnSteps, word: string): StepForm {
  const [first = '', second = '', third = ''] = firstThreeLetters(word)
  // 1. The same or a similar consonant.
  if (steps.sameOrSimilar.includes(first)) return 'syllabic'
  // 2. A vowel, or a consonant and then a vowel or a syllabic r or l.
  if (isVowel(first) || isVowel(second) || (isConsonant(first) && isSyllabicROrL(second, third))) return 'non-syllabic'
  // 3. `s`, `z`, `š` or `ž` and then a consonant, or `čt`.
  if ((SIBILANTS.includes(first) && isConsonant(second)) || first + second === 'čt') return 'syllabic'
  // 4. `v` and then `s`, `z`, `š` or `ž`.
  if (first === 'v' && SIBILANTS.includes(second)) return 'syllabic'
  // 5. `tř`.
  if (first + second === 'tř') return steps.beforeTř
  // 6. A consonant and then `r`, `ř` or `l`.
  if (LIQUIDS.includes(second)) return 'non-syllabic'
  // 7. Any other two consonants, by the group.
  if (steps.syllabicGroups.includes(first + second)) return 'syllabic'
  if (steps.nonSyllabicGroups.includes(first + second)) return 'non-syllabic'
  return steps.otherGroups
}

/** `preposition`, a non-syllabic preposition in its non-syllabic form, in `form`. */
const inStepForm = (preposition: string, form: StepForm): string =>
  form === 'syllabic' ? withAddedE(preposition) : form === 'both' ? bothForms(preposition) : preposition

/**
 * The Czech non-syllabic prepositions, `v`, `s`, `k` and `z`, and the syllabic prepositions, `před`, `nad`, `pod`, `bez`,
 * `od` and `přes`, in the form the word after them needs, whatever its case; any other preposition never changes its
 * form. Both forms, where either is right, are written the preposition as it is first (its non-syllabic form, or its
 * form without e) and then `(e)`.
 *
 * Before a word with a row in the table, any of the ten takes the form the row's hits give it (see formByHits), before
 * any step: `ode dne`, `od(e) dveří`, `přede mnou`, `před dvěma`, `ve hře`, `v(e) tvém`, `ve třech`, `k dceři`.
 * Before any other word, a syllabic preposition keeps its form without e (`od stolu`, `před domem`), and a non-syllabic
 * preposition goes by the word's first three letters (`ch` and `dž` one letter each), the first step that matches
 * deciding:
 *
 * 1. the same or a similar consonant first (`v` before `v`, `f` or `w`; `s` and `z` before `s`, `z`, `š` or `ž`; `k`
 *    before `k` or `g`): the syllabic form (`ve formě`, `se svým`, `ke konci`, `ze svého`);
 * 2. a vowel first, or a consonant and then a vowel or a syllabic r or l: the non-syllabic form (`v době`, `v zrcadle`,
 *    `k srdci`, `s prvním`);
 * 3. `s`, `z`, `š` or `ž` first and then a consonant, or `čt`: the syllabic form (`ve svém`, `ke stolu`, `ze čtyř`);
 * 4. `v` and then `s`, `z`, `š` or `ž` (for `s`, `z` and `k`; step 1 has taken `v`): the syllabic form (`se všemi`,
 *    `ke vzniku`, `ze všech`);
 * 5. `tř`: the non-syllabic form for `s` (`s třásněmi`), both forms for `v`, `k` and `z` (`v(e) třicátých`);
 * 6. a consonant and then `r`, `ř` or `l`: the non-syllabic form (`v práci`, `s vlastním`, `z hlavních`);
 * 7. any other two consonants, by the group of the first two, each preposition's own (see OWN_STEPS): `ve chvíli`,
 *    `v knize`, `k mnoha`, `z vnitřní`, `s dcerou`, and both forms before a group with no rule of its own for `v`, `k`
 *    and `z` (`v(e) hmotě`, `k(e) hvězdám`, `z(e) jmen`).
 */
export const czechPrepositions: PrepositionRule = {
  formBefore(preposition, word) {
    const row = PREPOSITION_HITS[preposition]?.find((candidate) => candidate.word === word.toLowerCase())
    if (row) return formByHits(preposition, row)
    const steps = OWN_STEPS[preposition]
    return steps ? inStepForm(preposition, formByLetters(steps, word.toLowerCase())) : preposition
  },
}
