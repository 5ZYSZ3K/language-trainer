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
