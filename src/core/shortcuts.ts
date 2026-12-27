export interface Edit {
  value: string
  caret: number
}

/**
 * Typed trigger character -> letter before it -> replacement. Lower case is enough: a capital's replacement is derived,
 * unless the table lists the capital too (`ß` has no upper case of one letter to derive). A language owns its table.
 */
export type ShortcutTable = Readonly<Record<string, Readonly<Record<string, string>>>>

/**
 * Called after each keystroke with the new text and caret. If the character just typed (before the
 * caret) completes a shortcut of `table`, returns the text with the pair replaced; otherwise returns it unchanged.
 */
export function applyShortcut(value: string, caret: number, table: ShortcutTable): Edit {
  const typed = value[caret - 1]
  const previous = value[caret - 2]
  const row = typed ? table[typed] : undefined
  const replacement = previous ? (row?.[previous] ?? row?.[previous.toLowerCase()]?.toUpperCase()) : undefined
  if (!replacement) return { value, caret }
  return { value: value.slice(0, caret - 2) + replacement + value.slice(caret), caret: caret - 1 }
}
