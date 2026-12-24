import { isRecord } from '../../src/core/is-record'
import { isText } from '../../src/quizzes/adjective-noun-declension/sentence-items'

// How the noun list and the adjective list are walked, by the checks of the joins and by the report (scripts/report-sentences.ts), so
// that they agree on which entries there are. An entry is known by its name, the non-empty text under the key the list
// is named after (`noun`, `adjective`). What else an entry must hold is each reader's to check.

/** An entry that can be read on: an object with a name, which no earlier entry of the list has. */
export interface NamedEntry {
  /** Its place in the list, from 1. */
  readonly number: number
  readonly name: string
  readonly entry: Record<string, unknown>
  readonly fault?: undefined
}

/**
 * An entry that cannot be told from the others: it is not an object, it has no name, or its name is that of an earlier
 * entry (`twice`, the only one of the three with a `name`).
 */
export interface FaultyEntry {
  /** Its place in the list, from 1. */
  readonly number: number
  readonly name?: string
  readonly fault: 'not-an-object' | 'no-name' | 'twice'
}

/** Every entry of `list`, in its order, as what can be read of it: `what` is what an entry is, and the key of its name. */
export function listEntries(list: readonly unknown[], what: string): (NamedEntry | FaultyEntry)[] {
  const seen = new Set<string>()
  return list.map((entry, i): NamedEntry | FaultyEntry => {
    const number = i + 1
    if (!isRecord(entry)) return { number, fault: 'not-an-object' }
    const name = entry[what]
    if (!isText(name)) return { number, fault: 'no-name' }
    if (seen.has(name)) return { number, name, fault: 'twice' }
    seen.add(name)
    return { number, name, entry }
  })
}

/**
 * How check-data words an entry it cannot tell from the others: `noun list entry 3 must be an object with <parts>`, `noun
 * list entry 3 has no noun`, `noun "pes" is in the noun list twice`. `parts` is what an entry of the list holds.
 */
export function faultyEntryProblem({ number, name, fault }: FaultyEntry, what: string, parts: string): string {
  if (fault === 'not-an-object') return `${what} list entry ${number} must be an object with ${parts}`
  if (fault === 'no-name') return `${what} list entry ${number} has no ${what}`
  return `${what} ${JSON.stringify(name)} is in the ${what} list twice`
}

/**
 * The names of the entries of `list`: every one that has a name, whether or not the rest of the entry can be used (a noun
 * with a problem of its own is still a noun of the noun list, so naming it is not a second problem).
 */
export const listedNames = (list: readonly unknown[], what: string): Set<string> =>
  new Set(listEntries(list, what).flatMap(({ name }) => (name === undefined ? [] : [name])))
