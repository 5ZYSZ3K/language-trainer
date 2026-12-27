/**
 * The references in a definition: `[2]` stands for the second meaning of the word. In the data the number is the meaning's
 * position, from 1, in the word's own list; the join and the page may show fewer meanings, so they write it anew.
 */

/** References in a row, joined by a comma, a slash or one word (`[1], [2] und [3]`). */
const REFERENCES = /\[\d+\](?:(?:\s*[,/]\s*|\s+\p{L}+\s+|\s+)\[\d+\])*/gu

/** The positions that `text` refers to, in order. */
export const referencesIn = (text: string): number[] => [...text.matchAll(/\[(\d+)\]/g)].map(([, position]) => Number(position))

/** Stands for references removed whole, until the text around them is tidied. No definition has it. */
const REMOVED = '\0'

/**
 * `text` with each reference written as the number that `numberOf` gives for its position. One without a number is
 * removed, with what joined it to its neighbours, the brackets that held nothing else and the space it would leave. The
 * offsets of anything else in the text change, so blanks are to be found in the result.
 */
export function withReferences(text: string, numberOf: (position: number) => number | undefined): string {
  const written = text.replace(REFERENCES, (row) => {
    let kept = ''
    // Each reference with what joins it to the one before.
    for (const [, joint = '', position] of row.matchAll(/([^[]*)\[(\d+)\]/g)) {
      const number = numberOf(Number(position))
      if (number !== undefined) kept += `${kept && joint}[${number}]`
    }
    return kept || REMOVED
  })
  if (!written.includes(REMOVED)) return written
  return written
    .replace(/\(\s*\0\s*\)/g, REMOVED)
    .replace(/^\s*\0[\s,.;:]*/, '')
    .replace(/\s*\0\s*(?=[,.;:!?)]|$)/g, '')
    .replace(/\(\0\s*/g, '(')
    .replace(/(\s*)\0(\s*)/g, (_, before: string, after: string) => before || after)
}
