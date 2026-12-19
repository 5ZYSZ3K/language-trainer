import { verbFitsNoun, type NounToFit, type VerbToFit } from '../../src/quizzes/adjective-noun-declension/categories'
import { GOVERNING_CASES, type GoverningCase } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import { partsOf } from '../../src/quizzes/noun-declension'

// The gaps of the sentence quizzes (see the glossary): the nouns a quiz never asks somewhere, because no governing verb
// fits them there. A gap is not a mistake (a verb is never made to fit a noun just to fill one), so a join only warns
// about it. Every noun of a gap is given here; a join's warning shortens it to a count and the first few nouns.
// Personal pronouns have gaps of their own, by position (positionGaps, with their join).

/** What a gap reads of a noun: its prompt, its categories and the cells it has, as an item of a sentence quiz has them. */
export interface GapNoun extends NounToFit {
  readonly prompt: string
  readonly cells: readonly { readonly id: string }[]
}

/** What a gap reads of a governing verb, an item or an entry of the governing verbs: its case and the categories it fits. */
export interface GapVerb extends VerbToFit {
  readonly case: GoverningCase
}

/** The nouns that are never asked in a case: they have a form in it, but no governing verb of the case fits them. */
export interface VerbGap {
  readonly case: GoverningCase
  /** Every noun of the gap, by prompt, in the order the nouns were given: at least one. */
  readonly nouns: readonly string[]
}

/** Whether `noun` has a form in `caseId`, in either number. */
export const hasFormIn = (noun: GapNoun, caseId: GoverningCase): boolean => noun.cells.some((cell) => partsOf(cell.id)?.caseId === caseId)

/**
 * The gaps of a sentence quiz, in the order of the governing cases: for each case, the nouns that have a form in it but
 * no governing verb of that case that fits them (see verbFitsNoun). A case where every noun has a verb has no gap.
 */
export function verbGaps(nouns: readonly GapNoun[], verbs: readonly GapVerb[]): VerbGap[] {
  return GOVERNING_CASES.flatMap((caseId): VerbGap[] => {
    const ofCase = verbs.filter((verb) => verb.case === caseId)
    const unfitted = nouns.filter((noun) => hasFormIn(noun, caseId) && !ofCase.some((verb) => verbFitsNoun(verb, noun)))
    return unfitted.length === 0 ? [] : [{ case: caseId, nouns: unfitted.map((noun) => noun.prompt) }]
  })
}

/** How many nouns of a gap a warning names before it only counts the rest. */
const NAMED = 5

/**
 * A join's warning about a gap, one line: how many nouns are never asked `where`, why (`why` is given the word for the
 * nouns, `them` or `it`), and the first five of them: `181 nouns are never asked in ins: no governing verb fits them
 * (čepice, kalhotky, kožich, minisukně, oděv and 176 more)`. It does not name the dataset.
 */
export function gapWarning(nouns: readonly string[], where: string, why: (them: string) => string): string {
  const one = nouns.length === 1
  const more = nouns.length - NAMED
  const named = nouns.slice(0, NAMED).join(', ') + (more > 0 ? ` and ${more} more` : '')
  return `${nouns.length} ${one ? 'noun is' : 'nouns are'} never asked ${where}: ${why(one ? 'it' : 'them')} (${named})`
}

/** A join's warning about a gap of a case (see gapWarning). */
export const verbGapWarning = (gap: VerbGap): string => gapWarning(gap.nouns, `in ${gap.case}`, (them) => `no governing verb fits ${them}`)
