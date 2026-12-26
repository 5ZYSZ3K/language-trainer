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
export const WORD = /[\p{L}\p{M}]+/gu
/** Words joined by hyphens, which may be one word (`e-mail`) or several (`hudebně-literární`). */
export const JOINED_WORDS = /[\p{L}\p{M}]+(-[\p{L}\p{M}]+)*/gu

/** The parts of `text` that are a word `isHidden` finds, given in lower case. One with a hyphen is tried whole, then part by part. */
export function partsToBlank(text: string, isHidden: (word: string) => boolean): TextRange[] {
  return [...text.matchAll(JOINED_WORDS)].flatMap(({ 0: joined, index: start }): TextRange[] => {
    if (isHidden(joined.toLowerCase())) return [[start, start + joined.length]]
    return [...joined.matchAll(WORD)]
      .filter(([part]) => isHidden(part.toLowerCase()))
      .map(({ 0: part, index }) => [start + index, start + index + part.length])
  })
}
