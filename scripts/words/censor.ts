/** Censoring: which words of a definition give the answer away, and what is left of the definition without them. */
import { FUNCTION_WORDS, hasStem, isMadeOfParticiple, startsWithStem, stemOf } from './word-family.cs'
import type { Dictionary } from './wiktionary'

/** The owner's corrections for one answer: words of its definitions to censor although no test finds them, and to keep although one does. */
export interface Corrections {
  readonly censor: readonly string[]
  readonly keep: readonly string[]
}

const NO_CORRECTIONS: Corrections = { censor: [], keep: [] }

const WORD = /[\p{L}\p{M}]+/gu

/** The words of `text`, in lower case. */
export const wordsIn = (text: string): string[] => (text.match(WORD) ?? []).map((word) => word.toLowerCase())

/**
 * The test for `answer`'s word family: whether a word is a form of the answer, or a form of a word that Wikislovník
 * relates to it, or has its stem, or starts with the stem of a related word (`srbské` for `Srb`, by `Srbsko`). A word may be negated (`nehrát`) or made of a participle (`hrající`), which the
 * entries list no forms for. A word with a grammatical role only is censored just as a form of the answer.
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
    const negated = /^ne(...+)$/.exec(lower)?.[1]
    if ([lower, negated].some((form) => form !== undefined && (isForm(form) || all.some(({ participles }) => isMadeOfParticiple(form, participles))))) return true
    return (stem !== undefined && hasStem(lower, stem)) || relatedStems.some((other) => startsWithStem(lower, other!))
  }
}

/** The ranges of `text` to censor, and how many content words are left outside them. */
export interface CensoredText {
  readonly censored: [start: number, end: number][]
  readonly wordsLeft: number
}

/** Censors the words of `text` that `isFamily` finds, apart from the owner's corrections, which win. */
export function censor(text: string, isFamily: (word: string) => boolean, corrections: Corrections = NO_CORRECTIONS): CensoredText {
  const censored: [number, number][] = []
  let wordsLeft = 0
  for (const match of text.matchAll(WORD)) {
    const word = match[0].toLowerCase()
    if (corrections.censor.includes(word) || (!corrections.keep.includes(word) && isFamily(word))) censored.push([match.index, match.index + word.length])
    else if (!FUNCTION_WORDS.has(word)) wordsLeft++
  }
  return { censored, wordsLeft }
}

/** `text` with a blank for each censored part. */
export function withBlanks(text: string, censored: readonly (readonly [number, number])[] = []): string {
  let shown = ''
  let from = 0
  for (const [start, end] of censored) {
    shown += `${text.slice(from, start)}___`
    from = end
  }
  return shown + text.slice(from)
}
