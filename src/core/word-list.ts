/**
 * A word list, a `.txt` file under lists/: comma-separated entries (reflexive verbs like "bát se" included).
 * Whitespace is collapsed and empty entries are dropped; the order is kept. Repeats are left in; the scraper's
 * list-driven loop ignores them.
 */
export function parseList(text: string): string[] {
  return text
    .split(',')
    .map((entry) => entry.replace(/\s+/g, ' ').trim())
    .filter((entry) => entry !== '')
}
