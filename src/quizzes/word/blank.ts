import type { WordFacts } from './word-facts'
import { withoutParticle, type WordRules } from './word-rules'

/** What stands in a clue for a part that gives the word away. */
export const BLANK = '___'

/** A part of a text, as `[start, end)` string offsets. */
export type TextRange = readonly [start: number, end: number]

/** `text` with a blank in place of each of `parts`, in order and apart. */
export function withBlanks(text: string, parts: readonly TextRange[] = []): string {
  let shown = ''
  let from = 0
  for (const [start, end] of parts) {
    shown += text.slice(from, start) + BLANK
    from = end
  }
  return shown + text.slice(from)
}

/** A run of letters. */
const WORD = /[\p{L}\p{M}]+/gu
/** Words joined by hyphens, which may be one word (`e-mail`) or several (`hudebně-literární`). */
export const JOINED_WORDS = /[\p{L}\p{M}]+(-[\p{L}\p{M}]+)*/gu

/** A word of a text as it is written, with where it stands. */
export interface PlacedWord {
  readonly written: string
  readonly start: number
  readonly end: number
}

/** A word of a text, in lower case. */
export interface FoundWord {
  readonly word: string
  readonly at: TextRange
  readonly isFound: boolean
}

/**
 * The words of `text` in order, each with whether `find` finds it: given in lower case, then as it is written, with where it
 * starts. One with a hyphen is tried whole, then part by part.
 */
export function wordsFound(text: string, find: (word: string, written: string, start: number) => boolean): FoundWord[] {
  const found = (written: string, start: number): FoundWord => ({ word: written.toLowerCase(), at: [start, start + written.length], isFound: find(written.toLowerCase(), written, start) })
  return [...text.matchAll(JOINED_WORDS)].flatMap(({ 0: joined, index: start }) => {
    const whole = found(joined, start)
    return whole.isFound ? [whole] : [...joined.matchAll(WORD)].map(({ 0: part, index }) => found(part, start + index))
  })
}

/** The parts of `text` that are a word `isBlanked` finds, given as `wordsFound` gives it. */
export const partsToBlank = (text: string, isBlanked: Parameters<typeof wordsFound>[1]): TextRange[] =>
  wordsFound(text, isBlanked).filter(({ isFound }) => isFound).map(({ at }) => at)

/** The test for a form of `word`, given in lower case. A reflexive verb's particle is not one of them. */
export function isFormOf({ prompt, forms }: Pick<WordFacts, 'prompt' | 'forms'>, rules: WordRules): (word: string) => boolean {
  const own = new Set([withoutParticle(prompt, rules), ...forms].map((form) => form.toLowerCase()))
  return (word) => own.has(word)
}

/** The parts of `text` that are a form of `word`, for the blanks. */
export const formsInText = (word: Pick<WordFacts, 'prompt' | 'forms'>, text: string, rules: WordRules): TextRange[] => partsToBlank(text, isFormOf(word, rules))
