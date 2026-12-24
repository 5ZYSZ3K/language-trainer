import { readFile } from 'node:fs/promises'
import { join as joinPath } from 'node:path'
import { resolveConfig } from 'prettier'
import { serialise } from '../../scraper/harness/data-file'
import type { Contract } from '../../src/core/contract'
import { isRecord } from '../../src/core/is-record'
import type { Join, JoinInputs } from '../../src/datasets/join'
import { datasetPath, poolKey, type Pool } from '../../src/datasets/pool'

/** The files a join reads, as text, by path: dataset files below data/, lists below lists/. A file that is not there is absent. */
export interface JoinFiles {
  readonly data: Readonly<Record<string, string>>
  readonly lists: Readonly<Record<string, string>>
}

/**
 * What checking a join gives: the dataset's items, none if there is any problem; every problem, each of which stops the
 * build; and every warning, which stops nothing: what the owner should know about the dataset that is not a mistake (a
 * gap, see gaps.ts; in adjectives with nouns also an adjective that fits no noun, or names nouns its categories already
 * fit). A warning's text does not name the dataset, since several joins may give the same one. A join with a problem
 * gives no warning.
 */
export interface JoinCheckResult {
  readonly items: readonly unknown[]
  readonly problems: readonly string[]
  readonly warnings: readonly string[]
}

/** What check-data checks of a join, which the page runs without any check: its inputs, and the items it makes of them. */
export interface JoinCheck {
  readonly join: Join
  /** The npm script that writes the joined dataset, which check-data names when the committed file is out of step. */
  readonly command: string
  /** Runs the join on `inputs`, or on what of them it can use, and checks both. Must not throw, whatever the inputs hold. */
  check(inputs: JoinInputs): JoinCheckResult
}

/** The lines that list `warnings`, as check-data prints them after its own: a count, then one line each. None if there is none. */
export function warningLines(warnings: readonly string[]): string[] {
  return warnings.length === 0 ? [] : [`${warnings.length} warning(s):`, ...warnings.map((warning) => `  - ${warning}`)]
}

/** The files at `paths` below `dir`, keyed by those paths; a missing one is left out. */
export async function readFilesBelow(dir: string, paths: readonly string[]): Promise<Record<string, string>> {
  const files: Record<string, string> = {}
  for (const path of paths) {
    try {
      files[path] = await readFile(joinPath(dir, path), 'utf8')
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    }
  }
  return files
}

/** The text of the joined dataset with `items`: laid out by Prettier like every data file (with the repository's config for `file`, if given). */
export async function joinedText(pool: Pool, items: readonly unknown[], file?: string): Promise<string> {
  const options = file === undefined ? undefined : ((await resolveConfig(file)) ?? undefined)
  return serialise({ ...pool, items: [...items] }, options)
}

/** What `join` reads, parsed; undefined, with every problem, if a file is missing, is not valid JSON or, a dataset's, has no item list. */
export function readJoinInputs(join: Join, files: JoinFiles, problems: string[]): JoinInputs | undefined {
  const before = problems.length
  const lists = Object.fromEntries(join.lists.map((path) => [path, parseInput(`lists/${path}`, files.lists[path], problems)]))
  const datasets = Object.fromEntries(join.datasets.map((pool) => [poolKey(pool), datasetItems(pool, files.data, problems) ?? []]))
  return problems.length > before ? undefined : { datasets, lists }
}

/** Parses an input, or adds the reason it cannot be read to `problems`. */
export function parseInput(where: string, text: string | undefined, problems: string[]): unknown {
  if (text === undefined) return void problems.push(`${where} is missing`)
  try {
    return JSON.parse(text)
  } catch {
    return void problems.push(`${where} is not valid JSON`)
  }
}

/**
 * The items of a dataset a join reads, or the report does (scripts/report-sentences.ts), from the files of data/ as text,
 * by path; undefined, with the reason, if its file is missing, is not valid JSON or has no item list.
 */
export function datasetItems(pool: Pool, data: Readonly<Record<string, string>>, problems: string[]): readonly unknown[] | undefined {
  const where = `data/${datasetPath(pool)}`
  const before = problems.length
  const parsed = parseInput(where, data[datasetPath(pool)], problems)
  if (problems.length > before) return undefined
  if (isRecord(parsed) && Array.isArray(parsed.items)) return parsed.items
  return void problems.push(`${where} has no item list`)
}

/**
 * Every problem with the items of one dataset: each way an item breaks `contract`, and each valid item whose key is that
 * of an earlier one (an invalid one may have no key). `nameOf` names an item in the messages, given its place, from 0.
 */
export function contractProblems<Item>(contract: Contract<Item>, items: readonly Item[], nameOf: (item: Item, i: number) => string): string[] {
  const keys = new Set<string>()
  return items.flatMap((item, i) => {
    const problems = contract.validateItem(item)
    if (problems.length === 0) {
      const key = contract.keyOf(item)
      if (keys.has(key)) problems.push(`repeats the key ${JSON.stringify(key)} of an earlier item`)
      keys.add(key)
    }
    return problems.map((problem) => `${nameOf(item, i)}: ${problem}`)
  })
}
