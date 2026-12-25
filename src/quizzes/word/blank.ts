/** What stands in a clue for a part that gives the word away. */
export const BLANK = '___'

/** `text` with a blank in place of each of `parts`, which are `[start, end)` string offsets, in order and apart. */
export function withBlanks(text: string, parts: readonly (readonly [start: number, end: number])[] = []): string {
  let shown = ''
  let from = 0
  for (const [start, end] of parts) {
    shown += text.slice(from, start) + BLANK
    from = end
  }
  return shown + text.slice(from)
}
