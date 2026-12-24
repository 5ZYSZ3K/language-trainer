/**
 * Usage: npm run join:cs:adjectives | join:cs:demonstratives | join:cs:personal-pronouns | join:cs:possessives
 * (tsx scripts/join.ts <language>/<source>/<quiz type>)
 *
 * Makes a joined dataset again from its committed inputs (scripts/joins) and writes it to data/, laid out by Prettier
 * and replaced in one step like the scraper's files. If the join finds any problem in its inputs, it writes nothing,
 * lists every problem and exits 1. What it only warns about (a gap, see scripts/joins/gaps.ts, or an adjective that
 * fits no noun or names nouns its categories already fit) is listed after the `Joined` line: the file is written and the
 * exit code is 0 all the same. Run it after any of its inputs changes, then commit the file; check-data fails the build
 * while the committed file is out of step.
 */
import { realpathSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeData } from '../scraper/harness/data-file'
import { datasetPath, poolKey } from '../src/datasets/pool'
import { JOIN_CHECKS } from './joins'
import { readFilesBelow, readJoinInputs, warningLines, type JoinCheck } from './joins/check'

/** Where the file is written first, in the repository root, before it is renamed over the dataset (git-ignored). */
const TMP_FILE = '.join-data.tmp'

export interface JoinOptions {
  /** The repository root. */
  readonly root: string
  /** The pool key of the joined dataset to make, e.g. `cs/language-trainer/adjective-noun-declension`. */
  readonly key: string | undefined
  readonly checks: readonly JoinCheck[]
  readonly log: (line: string) => void
}

/**
 * Runs the join `key` names over the repository at `root`. Gives the exit code: 0 written, 1 refused, 2 bad usage. What
 * the join only warns about is listed after the `Joined` line and changes neither the file nor the exit code.
 */
export async function runJoin({ root, key, checks, log }: JoinOptions): Promise<number> {
  const chosen = checks.find((entry) => poolKey(entry.join.pool) === key)
  if (!chosen) {
    log(`Usage: tsx scripts/join.ts <language>/<source>/<quiz type>, one of: ${checks.map((entry) => poolKey(entry.join.pool)).join(', ')}`)
    return 2
  }
  const { pool, datasets, lists } = chosen.join
  const file = `data/${datasetPath(pool)}`
  const unreadable: string[] = []
  const inputs = readJoinInputs(
    chosen.join,
    { data: await readFilesBelow(join(root, 'data'), datasets.map(datasetPath)), lists: await readFilesBelow(join(root, 'lists'), lists) },
    unreadable,
  )
  const { items, problems, warnings } = inputs ? chosen.check(inputs) : { items: [], problems: unreadable, warnings: [] }
  if (problems.length > 0) {
    log(`Nothing written: ${file} cannot be joined, ${problems.length} problem(s):`)
    for (const problem of problems) log(`  - ${problem}`)
    return 1
  }
  await writeData(join(root, file), join(root, TMP_FILE), { ...pool, items: [...items] })
  log(`Joined ${file}: ${items.length} items.`)
  for (const line of warningLines(warnings)) log(line)
  return 0
}

const isEntryPoint = process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
if (isEntryPoint) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  process.exitCode = await runJoin({ root, key: process.argv[2], checks: JOIN_CHECKS, log: (line) => console.log(line) })
}
