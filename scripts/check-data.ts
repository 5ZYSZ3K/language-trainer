/**
 * Usage: npm run check-data  (also the second step of `npm run build`)
 *
 * Validates the committed datasets in data/ against the registries, so that a broken or empty site is never
 * built, and therefore never published; then the credits of every pool, which the page shows; then the side files in source-material/ against their datasets; then the inputs
 * of every joined dataset, which has no file, and the items its join makes of them (scripts/joins), since the page runs
 * the same join and checks nothing; then the changes to the word quizzes written by hand, and whether a quiz asks each word that has facts (scripts/words/check.ts). Lists every problem, then exits 1.
 * What the check of a join only warns about (a gap, see scripts/joins/gaps.ts, or an adjective that fits no noun or names
 * nouns its categories already fit) is listed too, each distinct warning once, and is no problem: with nothing else
 * wrong, it says `Data OK` and exits 0.
 */
import { realpathSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dictionariesPath } from '../scraper/harness/source-material'
import { isRecord } from '../src/core/is-record'
import { JOIN_FILE_FIELDS, joinFilePath, type Join } from '../src/datasets/join'
import { datasetPath, POOL_FIELDS, poolKey, type Pool } from '../src/datasets/pool'
import { UI_LANGUAGES } from '../src/i18n'
import { QUIZ_TYPES, type QuizType } from '../src/quizzes'
import { findById } from '../src/registry'
import { SOURCES, type Source } from '../src/sources'
import type { Delivery } from '../src/sources/source'
import { JOIN_CHECKS } from './joins'
import { contractProblems, readFilesBelow, readJoinInputs, warningLines, type JoinCheck, type JoinFiles } from './joins/check'
import { WORD_CHECKS, type WordCheck } from './words/check'

export interface DataRegistries {
  readonly sources: readonly Source[]
  readonly quizTypes: readonly QuizType<unknown>[]
}

export interface DataCheck {
  /** One line per problem, each starting with the file it is about; empty means the data is fine. */
  readonly problems: string[]
  /** The number of items in all dataset files together (invalid ones included), not those of the join files. */
  readonly items: number
}

/**
 * Checks the contents of data/ against what the sources provide. `files` maps each file's path below data/
 * (slash-separated, e.g. `cs/prirucka/verb-present-tense.json`) to its text. A problem is reported if:
 * a dataset provided with `bundled` delivery has no file, or one with `joined` delivery has one; a dataset's quiz type is
 * not registered; a file is not provided by any source, nor a join file of one of `joins`; a file's
 * envelope (language, source, and quiz type or a join file's name) does not match its location; an item violates its quiz type's
 * contract, or repeats the key (`keyOf`) of an earlier item of its file; a source with a licence has no notice of it
 * beside its data; or no dataset holds any item at all (an
 * empty site). A dataset with zero items is valid. A join file that is missing, and the items of the others, are the
 * check of its join's to report (checkJoins).
 */
export function checkData({ sources, quizTypes }: DataRegistries, files: Readonly<Record<string, string>>, joins: readonly Join[] = []): DataCheck {
  const problems: string[] = []

  const provided = new Map<string, { language: string; source: Source; quizType: string; delivery: Delivery['kind'] }>()
  for (const source of sources) {
    for (const { language, quizType, delivery } of source.provides) {
      provided.set(datasetPath({ language, source: source.id, quizType }), { language, source, quizType, delivery: delivery.kind })
    }
  }

  for (const [path, entry] of provided) {
    if (entry.delivery === 'bundled' && !(path in files)) {
      problems.push(`data/${path}: missing, but ${entry.source.id} provides it with bundled delivery`)
    }
    if (entry.delivery === 'joined' && !findById(quizTypes, entry.quizType)) {
      problems.push(`${poolKey({ language: entry.language, source: entry.source.id, quizType: entry.quizType })}: quiz type "${entry.quizType}" is not registered`)
    }
  }

  const joinFiles = new Map(joins.flatMap((join) => join.files ?? []).map((file) => [joinFilePath(file), file]))
  const kept = [
    ...[...provided.values()].filter(({ delivery }) => delivery === 'bundled'),
    ...[...joinFiles.values()].flatMap(({ language, source: id }) => {
      const source = findById(sources, id)
      return source ? [{ language, source }] : []
    }),
  ]
  const notices = new Map(kept.filter(({ source }) => source.license).map(({ language, source }) => [noticePath(language, source), source]))
  for (const [path, source] of notices) {
    if (!files[path]?.trim()) problems.push(`data/${path}: missing, but the data of ${source.id} is under ${source.license?.name}, which asks for a notice`)
  }

  // A source without a licence may have a notice that says so. It is not asked for: the site's own data needs none.
  const noLicenceNotices = new Set(kept.filter(({ source }) => !source.license).map(({ language, source }) => `${language}/${source.id}/NOTICE.md`))

  let items = 0
  for (const path of Object.keys(files).sort()) {
    if (notices.has(path) || noLicenceNotices.has(path)) continue
    const where = `data/${path}`
    const joinFile = joinFiles.get(path)
    if (joinFile) {
      readEnvelope(where, files[path]!, joinFile, JOIN_FILE_FIELDS, problems)
      if (!findById(sources, joinFile.source)) problems.push(`${where}: source "${joinFile.source}" is not registered`)
      continue
    }
    const entry = provided.get(path)
    if (!entry) {
      problems.push(`${where}: not provided by any source`)
      continue
    }
    if (entry.delivery === 'joined') {
      problems.push(`${where}: must not be there: ${entry.source.id} provides it with joined delivery, so its join makes it`)
      continue
    }

    const data = readEnvelope(where, files[path]!, { language: entry.language, source: entry.source.id, quizType: entry.quizType }, POOL_FIELDS, problems)
    if (!data) continue
    items += data.items.length

    const quizType = findById(quizTypes, entry.quizType)
    if (!quizType) {
      problems.push(`${where}: quiz type "${entry.quizType}" is not registered`)
      continue
    }
    // Valid items must also differ in their key (the contract's identity of an item).
    problems.push(...contractProblems(quizType.contract, data.items, (_item, i) => `${where}: item ${i + 1}`))
  }

  if (items === 0) problems.push('no dataset holds any item, so the site would be empty. Run: npm run scrape:cs:verbs or npm run scrape:cs:nouns')
  return { problems, items }
}

/** The notice beside a source's data, below data/: where the text comes from, how it was changed and its licence. */
const noticePath = (language: string, source: Source): string => `${language}/${source.id}/LICENSE.md`

/**
 * The parsed file, a dataset, a side file or a join file, once its envelope and item list have been checked: undefined, with the
 * reason added to `problems`, if it is not valid JSON, not an object or has no item list. An envelope field that does
 * not match the file's location (`expected`) is a problem too, but the rest of the file can still be checked.
 */
function readEnvelope<Field extends string>(
  where: string,
  text: string,
  expected: Readonly<Record<Field, string>>,
  fields: readonly Field[],
  problems: string[],
): (Record<string, unknown> & { items: unknown[] }) | undefined {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    problems.push(`${where}: not valid JSON`)
    return undefined
  }
  if (!isRecord(data)) {
    problems.push(`${where}: must be a JSON object with ${fields.join(', ')} and items`)
    return undefined
  }
  for (const field of fields) {
    if (data[field] !== expected[field]) {
      problems.push(`${where}: ${field} is ${JSON.stringify(data[field])} but the file location says ${JSON.stringify(expected[field])}`)
    }
  }
  if (!Array.isArray(data.items)) {
    problems.push(`${where}: items must be a list`)
    return undefined
  }
  return { ...data, items: data.items }
}

/**
 * Checks the credits of every pool that `sources` provide, which the page's footer shows, and gives one line per problem:
 * a pool has no credits, or none in a UI language; or they do not link a source with a licence, or do not name and link
 * that licence. That source is the pool's own or, for a joined dataset, one whose dataset or join file its join (of `joins`) reads.
 */
export function checkCredits(sources: readonly Source[], joins: readonly Join[]): string[] {
  return sources.flatMap((source) =>
    source.provides.flatMap(({ language, quizType, credits }) => {
      const where = poolKey({ language, source: source.id, quizType })
      // The compiler asks for them too, but does not see a cast or an empty text.
      if (!credits) return [`${where}: has no credits`]
      const inputs = joins.filter(({ pool }) => poolKey(pool) === where).flatMap((join) => [...join.datasets, ...(join.files ?? [])].map(({ source: input }) => input))
      const licensed = sources.flatMap(({ id, url, license }) => (license && (id === source.id || inputs.includes(id)) ? [{ id, url, license }] : []))
      return UI_LANGUAGES.flatMap((uiLanguage) => {
        const pieces = credits[uiLanguage] ?? []
        if (!pieces.some((piece) => (typeof piece === 'string' ? piece : piece.text).trim())) return [`${where}: has no credits in the UI language ${uiLanguage}`]
        // A link without a text shows nothing, so it credits nobody.
        const links = pieces.filter((piece) => typeof piece !== 'string').filter((link) => link.text.trim())
        return licensed.flatMap(({ id, url, license }) => [
          ...(links.some((link) => link.url === url) ? [] : [`${where}: the credits in the UI language ${uiLanguage} do not link ${id}, whose data is under ${license.name}`]),
          ...(links.some((link) => link.url === license.url && link.text.includes(license.name))
            ? []
            : [`${where}: the credits in the UI language ${uiLanguage} do not name and link ${license.name}, the licence of ${id}`]),
        ])
      })
    }),
  )
}

export interface SourceMaterialCheck {
  /** One line per problem, each starting with the file it is about; empty means the side files are fine. */
  readonly problems: string[]
  /** The number of side files checked. */
  readonly files: number
}

/**
 * Checks the side files in source-material/ (see scraper/harness/source-material.ts). `sideFiles` maps each file's path
 * below source-material/ to its text, and `dataFiles` each path below data/ to its text. A missing side file is fine:
 * its words may not have been scraped since source material was kept. A problem is reported if a file is not a side
 * file of a dataset that a source provides through an adapter; a side file is not valid JSON, its envelope does not
 * match its location, or it has no item list; one of its words is not an item of its dataset (or that dataset cannot
 * be read); or, in a source-material file, a line or a cell leads to an article that is not a key of its `footnotes`.
 */
export function checkSourceMaterial(
  { sources, quizTypes }: DataRegistries,
  dataFiles: Readonly<Record<string, string>>,
  sideFiles: Readonly<Record<string, string>>,
): SourceMaterialCheck {
  const problems: string[] = []

  const sideFileOf = new Map<string, { pool: Pool; kind: 'material' | 'dictionaries' }>()
  for (const source of sources) {
    for (const { language, quizType, manual } of source.provides) {
      if (manual) continue
      const pool: Pool = { language, source: source.id, quizType }
      // The source-material file is named like its dataset.
      sideFileOf.set(datasetPath(pool), { pool, kind: 'material' })
      sideFileOf.set(dictionariesPath(pool), { pool, kind: 'dictionaries' })
    }
  }

  for (const path of Object.keys(sideFiles).sort()) {
    const where = `source-material/${path}`
    const side = sideFileOf.get(path)
    if (!side) {
      problems.push(`${where}: not a side file of any dataset a source scrapes`)
      continue
    }

    const data = readEnvelope(where, sideFiles[path]!, side.pool, POOL_FIELDS, problems)
    if (!data) continue

    // The source-material file's articles, by id, which it keeps under `footnotes`.
    let articles: Record<string, unknown> | undefined
    if (side.kind === 'material') {
      if (isRecord(data.footnotes)) articles = data.footnotes
      else problems.push(`${where}: footnotes must be an object of articles by id`)
    }

    const datasetFile = `data/${datasetPath(side.pool)}`
    const words = wordsOf(quizTypes, side.pool, dataFiles[datasetPath(side.pool)])
    if (words === 'unreadable') problems.push(`${where}: its dataset ${datasetFile} cannot be read, so its words cannot be checked`)

    data.items.forEach((item: unknown, i) => {
      const prompt = isRecord(item) ? item.prompt : undefined
      if (typeof prompt !== 'string') return void problems.push(`${where}: item ${i + 1} has no prompt`)
      if (words instanceof Set && !words.has(prompt)) problems.push(`${where}: item ${i + 1}: ${JSON.stringify(prompt)} is not an item of ${datasetFile}`)
      if (articles) {
        for (const problem of articleIdProblems(item as Record<string, unknown>, articles)) {
          problems.push(`${where}: item ${i + 1} (${JSON.stringify(prompt)}): ${problem}`)
        }
      }
    })
  }
  return { problems, files: Object.keys(sideFiles).length }
}

/**
 * The keys of the valid items of a pool's dataset file, `'unreadable'` if there is no such file or it cannot be read
 * as a dataset, or undefined if its quiz type is not registered (`checkData` reports that).
 */
function wordsOf(quizTypes: readonly QuizType<unknown>[], pool: Pool, text: string | undefined): Set<string> | 'unreadable' | undefined {
  const quizType = findById(quizTypes, pool.quizType)
  if (!quizType) return undefined
  let data: unknown
  try {
    data = text === undefined ? undefined : JSON.parse(text)
  } catch {
    return 'unreadable'
  }
  if (!isRecord(data) || !Array.isArray(data.items)) return 'unreadable'
  const valid = data.items.filter((item: unknown) => quizType.contract.validateItem(item).length === 0)
  return new Set(valid.map((item) => quizType.contract.keyOf(item)))
}

/** What is wrong with the article ids of a source-material entry's lines and cells, given the file's articles. */
function articleIdProblems(entry: Record<string, unknown>, articles: Record<string, unknown>): string[] {
  const problems: string[] = []
  const missing = (ids: unknown[], what: string) => {
    for (const id of ids) if (typeof id !== 'string' || !(id in articles)) problems.push(`${what} leads to article ${String(id)}, which is not in footnotes`)
  }

  if (!Array.isArray(entry.lines)) problems.push('lines must be a list')
  else {
    entry.lines.forEach((line: unknown, i) => {
      const what = `line ${i + 1}${isRecord(line) && typeof line.label === 'string' ? ` (${line.label})` : ''}`
      if (!isRecord(line) || !Array.isArray(line.footnotes)) return void problems.push(`line ${i + 1} must have a list of footnotes`)
      missing(line.footnotes, what)
    })
  }

  if (!isRecord(entry.cellFootnotes)) problems.push('cellFootnotes must be an object of footnote lists by cell id')
  else {
    for (const [cell, ids] of Object.entries(entry.cellFootnotes)) {
      if (!Array.isArray(ids)) problems.push(`cell ${cell} must have a list of footnotes`)
      else missing(ids, `cell ${cell}`)
    }
  }
  return problems
}

/** What checkJoins finds: what stops the build, and what the checks of the joins only warn about. */
export interface JoinsCheck {
  /** One line per problem, each starting with the joined dataset it is about; empty means the joined datasets are fine. */
  readonly problems: string[]
  /** What the checks only warn about, as they word it, each distinct warning once (several may give the same one). */
  readonly warnings: string[]
  /** The number of items in all joined datasets together. */
  readonly items: number
}

/**
 * Runs each check of a join on `files` (`data` is every file below data/, and `lists` the lists the joins read) and
 * reports, for each joined dataset, every problem found in the inputs of its join or in the items it makes. So a
 * re-scrape or an edit of an input that a sentence quiz cannot use never reaches the site. What a check only warns about
 * is no problem: it is given apart, each distinct warning once.
 */
export function checkJoins(checks: readonly JoinCheck[], files: JoinFiles): JoinsCheck {
  const problems: string[] = []
  const warnings = new Set<string>()
  let items = 0
  for (const { join: checked, check } of checks) {
    const found: string[] = []
    const inputs = readJoinInputs(checked, files, found)
    const result = inputs && check(inputs)
    found.push(...(result?.problems ?? []))
    problems.push(...found.map((problem) => `${poolKey(checked.pool)} cannot be joined: ${problem}`))
    if (!result || found.length > 0) continue
    for (const warning of result.warnings) warnings.add(warning)
    items += result.items.length
  }
  return { problems, warnings: [...warnings], items }
}

/**
 * Every file below `dir` (dotfiles such as .DS_Store skipped) keyed by its slash-separated path from `dir`.
 * A missing folder has no files.
 */
export async function readDataFiles(dir: string): Promise<Record<string, string>> {
  const files: Record<string, string> = {}
  async function walk(folder: string, prefix: string): Promise<void> {
    let entries
    try {
      entries = await readdir(folder, { withFileTypes: true })
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return
      throw error
    }
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue
      if (entry.isDirectory()) await walk(join(folder, entry.name), `${prefix}${entry.name}/`)
      else files[`${prefix}${entry.name}`] = await readFile(join(folder, entry.name), 'utf8')
    }
  }
  await walk(dir, '')
  return files
}

/** What runCheckData runs on: the repository, the registries and the checks of the joins to check it by, and where its lines go. */
export interface CheckDataOptions {
  /** The repository root. */
  readonly root: string
  readonly registries: DataRegistries
  readonly checks: readonly JoinCheck[]
  /** The checks of the word quizzes that no join's check can make. */
  readonly wordChecks: readonly WordCheck[]
  /** Prints a line that is no error: `Data OK`, and what the joins only warn about. */
  readonly log: (line: string) => void
  /** Prints a line of a check that fails: its problems. */
  readonly error: (line: string) => void
}

/**
 * Runs the checks (see checkData, checkCredits, checkSourceMaterial, checkJoins, WordCheck) over the repository at `root`. Gives the exit
 * code: 0 with `Data OK` and its counts, or 1 with every problem listed. What the joins only warn about is listed after
 * that, each distinct warning once, and never changes the exit code.
 */
export async function runCheckData({ root, registries, checks, wordChecks, log, error }: CheckDataOptions): Promise<number> {
  const files = await readDataFiles(join(root, 'data'))
  const sideFiles = await readDataFiles(join(root, 'source-material'))
  const lists = await readFilesBelow(join(root, 'lists'), checks.flatMap((entry) => entry.join.lists))
  const joins = checks.map((entry) => entry.join)
  const data = checkData(registries, files, joins)
  const credits = checkCredits(registries.sources, joins)
  const material = checkSourceMaterial(registries, files, sideFiles)
  const joined = checkJoins(checks, { data: files, lists })
  const words = await Promise.all(wordChecks.map(async ({ lists: paths, check }) => check({ data: files, lists: await readFilesBelow(join(root, 'lists'), paths) })))
  const problems = [...data.problems, ...credits, ...material.problems, ...joined.problems, ...words.flat()]
  if (problems.length > 0) {
    error(`Data check failed, ${problems.length} problem(s):`)
    for (const problem of problems) error(`  - ${problem}`)
  } else {
    const joinFiles = new Set(joins.flatMap((join) => join.files ?? []).map(joinFilePath))
    const counts = `${data.items} items in ${Object.keys(files).filter((path) => path.endsWith('.json') && !joinFiles.has(path)).length} dataset file(s), ${joined.items} items in ${checks.length} joined dataset(s)`
    log(`Data OK: ${counts}, ${material.files} source-material file(s).`)
  }
  for (const line of warningLines(joined.warnings)) log(line)
  return problems.length > 0 ? 1 : 0
}

const isEntryPoint = process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
if (isEntryPoint) {
  process.exitCode = await runCheckData({
    root: resolve(dirname(fileURLToPath(import.meta.url)), '..'),
    registries: { sources: SOURCES, quizTypes: QUIZ_TYPES },
    checks: JOIN_CHECKS,
    wordChecks: WORD_CHECKS,
    log: (line) => console.log(line),
    error: (line) => console.error(line),
  })
}
