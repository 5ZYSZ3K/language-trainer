/** Censoring: which words of a definition give the answer away, and what is left of the definition without them. */
import type { TextRange } from '../../src/quizzes/word/blank'
import { FUNCTION_WORDS, hasStem, holdsStem, isMadeOfParticiple, startsWithStem, stemOf } from './word-family.cs'
import type { Dictionary } from './wiktionary'

/** The owner's corrections for one answer: words of its definitions to censor although no test finds them, and to keep although one does. */
export interface Corrections {
  readonly censor: readonly string[]
  readonly keep: readonly string[]
}

const NO_CORRECTIONS: Corrections = { censor: [], keep: [] }

const WORD = /[\p{L}\p{M}]+/gu
/** Words joined by hyphens, which may be one word (`e-mail`) or several (`hudebně-literární`). */
const JOINED = /[\p{L}\p{M}]+(-[\p{L}\p{M}]+)*/gu

/** The words of `text` in lower case: one with a hyphen as a whole and part by part. */
export const wordsIn = (text: string): string[] =>
  (text.match(JOINED) ?? []).flatMap((word) => (word.includes('-') ? [word, ...word.split('-')] : [word])).map((word) => word.toLowerCase())

/**
 * The test for what to censor in `answer`'s definitions: its own forms, and nothing else of its word family. Censoring the
 * whole family left clues that nobody could solve (`příslušník ___ národa` for `Fin`): see
 * docs/research/censoring-and-guessing.md.
 */
export function formsOfAnswer(answer: string, dictionary: Dictionary): (word: string) => boolean {
  const { forms } = dictionary.formsOf(answer)
  return (word) => forms.has(word.toLowerCase())
}

/**
 * The test for `answer`'s word family, which words from sentences (#53) needs to pass over a sentence with another word of
 * it. Definitions are not censored by it (see `formsOfAnswer`). It says whether a word is a form of the answer or of a word that Wikislovník relates to
 * it, or shares a stem with the answer (either may hold the other's, after a prefix or in a compound), or starts with
 * the stem of a related word (`srbské` for `Srb`, by `Srbsko`). A word may be negated (`nehrát`) or made of a participle
 * (`hrající`), which the entries list no forms for. A word with a grammatical role only counts just as a form of
 * the answer, and one with a hyphen just as a form or by a stem with a hyphen: its parts are words of their own.
 */
export function wordFamily(answer: string, dictionary: Dictionary): (word: string) => boolean {
  const own = dictionary.formsOf(answer)
  const relatedWords = dictionary.relatedTo(answer)
  const all = [own, ...relatedWords.map((word) => dictionary.formsOf(word))]
  const stem = stemOf(answer)
  // A stem of three letters is too short to go by when the word is only related.
  const relatedStems = relatedWords.map(stemOf).filter((other) => other !== undefined && !other.open)

  const isForm = (word: string) => all.some(({ forms }) => forms.has(word))
  return (word) => {
    const lower = word.toLowerCase()
    if (own.forms.has(lower)) return true
    if (FUNCTION_WORDS.has(lower)) return false
    if (lower.includes('-')) return isForm(lower) || (stem !== undefined && stem.sounds[0].includes('-') && hasStem(lower, stem))
    const negated = /^ne(...+)$/.exec(lower)?.[1]
    if ([lower, negated].some((form) => form !== undefined && (isForm(form) || all.some(({ participles }) => isMadeOfParticiple(form, participles))))) return true
    return holdsStem(answer, lower) || (stem !== undefined && hasStem(lower, stem)) || relatedStems.some((other) => startsWithStem(lower, other!))
  }
}

/** The ranges of `text` to censor, and how many content words are left outside them. */
export interface CensoredText {
  readonly censored: TextRange[]
  readonly wordsLeft: number
}

/** Censors the words of `text` that `isForm` finds, apart from the owner's corrections, which win. */
export function censor(text: string, isForm: (word: string) => boolean, corrections: Corrections = NO_CORRECTIONS): CensoredText {
  const censored: TextRange[] = []
  let wordsLeft = 0
  const givesAway = (word: string) => corrections.censor.includes(word) || (!corrections.keep.includes(word) && isForm(word))
  for (const joined of text.matchAll(JOINED)) {
    const whole = joined[0].toLowerCase()
    if (givesAway(whole)) {
      censored.push([joined.index, joined.index + whole.length])
      continue
    }
    for (const { 0: part, index } of whole.matchAll(WORD)) {
      const start = joined.index + index
      if (givesAway(part)) censored.push([start, start + part.length])
      else if (!FUNCTION_WORDS.has(part)) wordsLeft++
    }
  }
  return { censored, wordsLeft }
}
