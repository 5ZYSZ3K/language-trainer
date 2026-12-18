/**
 * Usage: npm run report:cs:sentences [-- --prune]
 * (tsx scripts/report-sentences.ts <language> [--prune])
 *
 * Prints what the noun list, the adjective list, the noun dataset and the governing verbs of a learned language give its
 * sentence quizzes, for choosing the categories of the adjectives and of the governing verbs. Three parts: for each
 * adjective, how the nouns it names spread over the categories; every gap in full; and the nouns that the fewest
 * adjectives fit. It writes nothing. It does not read the verb dataset, so it also reports on governing verbs that are
 * not scraped yet.
 *
 * With --prune it prints no report and rewrites the adjective list instead: it removes from each adjective's `nouns`
 * the nouns that its `categories` already fit, and the `nouns` key when none is left. The list is laid out by Prettier
 * and replaced in one step, as a join writes its dataset; nothing else in it changes, and a list with nothing to remove
 * is not written at all. Run the join of adjectives with nouns after it, and commit both files.
 *
 * If it cannot read one of its files or an entry of a list, it prints and writes nothing, lists every problem and
 * exits 1.
 */
import { realpathSync } from 'node:fs'
import { rename, writeFile } from 'node:fs/promises'
import { dirname, join as joinPath, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { format, resolveConfig } from 'prettier'
import { isRecord } from '../src/core/is-record'
import { datasetPath, type Pool } from '../src/datasets/pool'
import {
  adjectiveFitsNoun,
  CATEGORIES,
  categoriesProblems,
  type AdjectiveToFit,
  type Category,
  type NamedNounToFit,
} from '../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../src/quizzes/adjective-noun-declension/governing-verbs'
import { czechGoverningVerbs } from '../src/quizzes/adjective-noun-declension/governing-verbs.cs'
import { adjectivePartsProblems } from '../src/quizzes/adjective-noun-declension/items'
import { isText } from '../src/quizzes/adjective-noun-declension/sentence-items'
import { CZECH_ADJECTIVE_LIST, czechAdjectivesWithNouns, namedNounsAlreadyFitted } from './joins/adjective-noun-declension'
import { verbGaps, type GapNoun } from './joins/gaps'
import { parseInput, readFilesBelow } from './joins/join'
import { POSITION_NAMES, positionGaps, type PositionGapVerb } from './joins/personal-pronoun-declension'
import { CZECH_NOUN_LIST, CZECH_NOUNS } from './joins/sentence'

/** What the report reads of an adjective, an entry of the adjective list: its base form, and the categories it fits and the nouns it names. */
export interface ReportAdjective extends AdjectiveToFit {
  readonly adjective: string
}

/**
 * The first part of the report, one line per adjective, in the order given: how many nouns it names, and how they spread
 * over the categories, each with how many of the category's nouns it names: `hodný (31 named): person 28 of 100, animal
 * 3 of 40`. The categories it names most nouns of come first, the others in the order of the categories, and those it
 * names none of are left out. A noun with several categories counts in each; the nouns with no category come last, as
 * `no category 2 of 41`.
 *
 * An adjective that has `categories` says which it fits, and which of the nouns it names they do not cover, in the order
 * it names them (the others are those `--prune` removes, see namedNounsAlreadyFitted): `hodný, fits person (31 named):
 * person 28 of 100, animal 3 of 40; its categories do not cover kočka, kůň, pes`.
 */
export function adjectiveLines(nouns: readonly NamedNounToFit[], adjectives: readonly ReportAdjective[]): string[] {
  return adjectives.map((adjective) => {
    const names = adjective.nouns ?? []
    const who = adjective.categories === undefined ? adjective.adjective : `${adjective.adjective}, fits ${adjective.categories.join(', ')}`
    if (names.length === 0) return `${who} (none named)`

    const named = nouns.filter((noun) => names.includes(noun.prompt))
    const count = (among: readonly NamedNounToFit[], holds: (noun: NamedNounToFit) => boolean) => among.filter(holds).length
    const part = (name: string, holds: (noun: NamedNounToFit) => boolean) => ({ name, named: count(named, holds), size: count(nouns, holds) })
    const spread = [
      ...CATEGORIES.map((category) => part(category, (noun) => noun.categories.includes(category))).sort((a, b) => b.named - a.named),
      part('no category', (noun) => noun.categories.length === 0),
    ].filter((part) => part.named > 0)
    const line = `${who} (${names.length} named): ${spread.map(({ name, named, size }) => `${name} ${named} of ${size}`).join(', ')}`
    if (adjective.categories === undefined) return line

    const covered = new Set(namedNounsAlreadyFitted(adjective, nouns))
    const uncovered = names.filter((name) => !covered.has(name))
    return `${line}; its categories ${uncovered.length === 0 ? 'cover them all' : `do not cover ${uncovered.join(', ')}`}`
  })
}

/**
 * The second part of the report, one line per gap, with every noun of it, where a join's warning names five: first the
 * gaps of the cases, which every sentence quiz has (see verbGaps), as `in ins (181): čepice, kalhotky, …`; then those of
 * the positions, which personal pronouns have besides (see positionGaps), as `personal pronouns, in ins after the verb
 * (12): …`. None while every governing verb fits every noun.
 */
export function gapLines(nouns: readonly GapNoun[], verbs: readonly PositionGapVerb[]): string[] {
  const line = (where: string, gap: readonly string[]) => `${where} (${gap.length}): ${gap.join(', ')}`
  return [
    ...verbGaps(nouns, verbs).map((gap) => line(`in ${gap.case}`, gap.nouns)),
    ...positionGaps(nouns, verbs).map((gap) => line(`personal pronouns, in ${gap.case} ${POSITION_NAMES[gap.position]}`, gap.nouns)),
  ]
}

/** How many nouns the third part of the report names, before those that tie with the last of them. */
const FEWEST = 20

/**
 * The third part of the report: the nouns that the fewest adjectives fit, fewest first and then in the order given, each
 * with how many adjectives fit it and which, in the order given: `kvasnice: 1 (čerstvý)`. It names `shown` nouns, and
 * every noun that as few adjectives fit as the last of them; then a last line counts the rest: `and 597 more nouns, with
 * 3 or more each`.
 */
export function fewestAdjectivesLines(nouns: readonly NamedNounToFit[], adjectives: readonly ReportAdjective[], shown = FEWEST): string[] {
  const fitted = nouns
    .map((noun) => ({ noun: noun.prompt, fitting: adjectives.filter((adjective) => adjectiveFitsNoun(adjective, noun)).map(({ adjective }) => adjective) }))
    .sort((a, b) => a.fitting.length - b.fitting.length)
  const last = fitted[Math.min(shown, fitted.length) - 1]
  const named = fitted.filter(({ fitting }) => last !== undefined && fitting.length <= last.fitting.length)
  const rest = fitted.slice(named.length)
  return [
    ...named.map(({ noun, fitting }) => (fitting.length === 0 ? `${noun}: 0` : `${noun}: ${fitting.length} (${fitting.join(', ')})`)),
    ...(rest.length === 0 ? [] : [`and ${rest.length} more ${rest.length === 1 ? `noun, with ${rest[0]!.fitting.length}` : `nouns, with ${rest[0]!.fitting.length} or more each`}`]),
  ]
}

/** What `--prune` removed from one adjective: the nouns it named that its categories already fit, in the order it named them. */
export interface PrunedAdjective {
  readonly adjective: string
  readonly nouns: readonly string[]
}

/**
 * The adjective list as `--prune` rewrites it, and what it removed: each adjective without the nouns it names that its
 * `categories` already fit (see namedNounsAlreadyFitted), and without its `nouns` when none is left. Nothing else
 * changes: an entry keeps its other keys, each in its place, and an adjective without `categories` stays as it is.
 */
export function pruneAdjectiveList<Entry extends ReportAdjective>(adjectiveList: readonly Entry[], nouns: readonly NamedNounToFit[]): { list: Entry[]; removed: PrunedAdjective[] } {
  const removed: PrunedAdjective[] = []
  const list = adjectiveList.map((entry) => {
    const fitted = namedNounsAlreadyFitted(entry, nouns)
    if (fitted.length === 0) return entry
    removed.push({ adjective: entry.adjective, nouns: fitted })
    const left = (entry.nouns ?? []).filter((noun) => !fitted.includes(noun))
    const pruned = left.length > 0 ? { ...entry, nouns: left } : Object.fromEntries(Object.entries(entry).filter(([key]) => key !== 'nouns'))
    return pruned as Entry
  })
  return { list, removed }
}

/** What the report is made of: the nouns of the noun list, the adjectives of the adjective list and the governing verbs. */
export interface ReportInputs {
  readonly nouns: readonly GapNoun[]
  readonly adjectives: readonly ReportAdjective[]
  readonly verbs: readonly PositionGapVerb[]
}

/** The report: its three parts (see adjectiveLines, gapLines, fewestAdjectivesLines), each under its heading, and `none` under one with nothing to say. */
export function reportLines({ nouns, adjectives, verbs }: ReportInputs): string[] {
  const part = (heading: string, lines: readonly string[]) => [heading, ...(lines.length === 0 ? ['none'] : lines).map((line) => `  ${line}`)]
  return [
    ...part('Adjectives: the nouns each one names, spread over the categories, of the nouns each category has', adjectiveLines(nouns, adjectives)),
    '',
    ...part('Gaps: every noun that is never asked in a case or, in personal pronouns, in a position of a case', gapLines(nouns, verbs)),
    '',
    ...part('Nouns that the fewest adjectives fit', fewestAdjectivesLines(nouns, adjectives)),
  ]
}

/** What the report of one learned language reads. */
export interface SentenceReport {
  /** The noun list, by path below lists/. */
  readonly nounList: string
  /** The adjective list, by path below lists/: the list `--prune` rewrites. */
  readonly adjectiveList: string
  /** The noun dataset, which says in which cases each noun of the noun list has a form. */
  readonly nouns: Pool
  readonly governingVerbs: readonly GoverningVerb[]
  /** The npm script that joins adjectives with nouns: it says why an entry of a list cannot be read, and is to run after `--prune`. */
  readonly joinCommand: string
}

/** What runReport runs on: the repository, the script's arguments, the reports there are, and where its lines go. */
export interface ReportOptions {
  /** The repository root. */
  readonly root: string
  /** The script's arguments: the learned language's id, then `--prune` or nothing. */
  readonly args: readonly string[]
  /** The reports there are, by learned language id. */
  readonly reports: Readonly<Record<string, SentenceReport>>
  readonly log: (line: string) => void
}

/**
 * What the report is made of, read from the report's files as text, by path (`lists` below lists/, `data` below data/):
 * the nouns of the noun list, each with its categories and the cells the noun dataset has of it, and the entries of
 * the adjective list as they are, their other keys too, so that `--prune` keeps them. Nothing is read, and every problem
 * is listed, if a file is missing or is not valid JSON, a list is not a list, the noun dataset has no item list, or an
 * entry cannot be read: it has no name or the name of an earlier entry; a noun's `categories` are not a list of
 * categories, or it is not a noun of the noun dataset; an adjective's `categories` or `nouns` are not what an adjective
 * may have (see adjectivePartsProblems), or it names a noun that is not in the noun list. The join of adjectives with
 * nouns refuses each of those entries too and says what is wrong with it, so the problem only names the entry and that
 * command.
 */
function readInputs(
  report: SentenceReport,
  lists: Readonly<Record<string, string>>,
  data: Readonly<Record<string, string>>,
): { nouns: GapNoun[]; adjectives: ReportAdjective[]; problems: string[] } {
  const problems: string[] = []
  const listOf = (path: string, what: string): unknown[] | undefined => {
    const parsed = parseInput(`lists/${path}`, lists[path], problems)
    if (parsed === undefined) return undefined
    if (Array.isArray(parsed)) return parsed
    return void problems.push(`lists/${path} must be a list of ${what}`)
  }
  const nounList = listOf(report.nounList, 'nouns')
  const adjectiveList = listOf(report.adjectiveList, 'adjectives')
  const dataset = parseInput(`data/${datasetPath(report.nouns)}`, data[datasetPath(report.nouns)], problems)
  const items = isRecord(dataset) && Array.isArray(dataset.items) ? (dataset.items as unknown[]) : undefined
  if (dataset !== undefined && !items) problems.push(`data/${datasetPath(report.nouns)} has no item list`)
  if (!nounList || !adjectiveList || !items) return { nouns: [], adjectives: [], problems }

  /** What `read` makes of each entry of a list, known by its `what` key; an entry it makes nothing of is a problem. */
  const entriesOf = <Read>(list: readonly unknown[], what: 'noun' | 'adjective', read: (entry: Record<string, unknown>, name: string) => Read | undefined): Read[] => {
    const seen = new Set<string>()
    return list.flatMap((entry, i): Read[] => {
      const name = isRecord(entry) && isText(entry[what]) ? entry[what] : undefined
      const made = isRecord(entry) && name !== undefined && !seen.has(name) ? read(entry, name) : undefined
      if (name !== undefined) seen.add(name)
      if (made !== undefined) return [made]
      problems.push(`${name === undefined ? `${what} list entry ${i + 1}` : `${what} ${JSON.stringify(name)}`} cannot be read (${report.joinCommand} says why)`)
      return []
    })
  }

  const cells = new Map<string, { id: string }[]>()
  for (const item of items) {
    if (!isRecord(item) || typeof item.prompt !== 'string' || !Array.isArray(item.cells)) continue
    cells.set(
      item.prompt,
      item.cells.flatMap((cell: unknown) => (isRecord(cell) && typeof cell.id === 'string' ? [{ id: cell.id }] : [])),
    )
  }
  const nouns = entriesOf(nounList, 'noun', (entry, prompt): GapNoun | undefined => {
    const has = cells.get(prompt)
    return has === undefined || categoriesProblems(entry.categories).length > 0 ? undefined : { prompt, categories: entry.categories as Category[], cells: has }
  })
  // A noun whose entry cannot be read is still a noun of the noun list: naming it is not a second problem.
  const listed = new Set(nounList.flatMap((entry) => (isRecord(entry) && isText(entry.noun) ? [entry.noun] : [])))
  const adjectives = entriesOf(adjectiveList, 'adjective', (entry): ReportAdjective | undefined => {
    if (adjectivePartsProblems(entry).length > 0) return undefined
    const adjective = entry as unknown as ReportAdjective
    return (adjective.nouns ?? []).every((noun) => listed.has(noun)) ? adjective : undefined
  })
  return { nouns, adjectives, problems }
}

/** The argument that makes the script rewrite the adjective list instead of printing the report. */
const PRUNE = '--prune'
/** Where the adjective list is written first, in the repository root, before it is renamed over the list (git-ignored). */
const TMP_FILE = '.prune-list.tmp'

/**
 * Prints the report of the learned language `args` name, over the repository at `root`; with `--prune`, rewrites its
 * adjective list instead (see pruneAdjectiveList), laid out by Prettier and replaced in one step, as a join writes its
 * dataset, and says what it removed; a list with nothing to remove is left as it is. Gives the exit code: 0 printed or
 * pruned; 1 refused: nothing is printed or written, and every problem is listed (see readInputs); 2 bad usage.
 */
export async function runReport({ root, args, reports, log }: ReportOptions): Promise<number> {
  const [language, ...flags] = args
  const report = language !== undefined && Object.hasOwn(reports, language) ? reports[language] : undefined
  if (!report || flags.some((flag) => flag !== PRUNE)) {
    log(`Usage: tsx scripts/report-sentences.ts <language> [${PRUNE}], one of: ${Object.keys(reports).join(', ')}`)
    return 2
  }
  const prune = flags.includes(PRUNE)
  const lists = await readFilesBelow(joinPath(root, 'lists'), [report.nounList, report.adjectiveList])
  const data = await readFilesBelow(joinPath(root, 'data'), [datasetPath(report.nouns)])
  const { nouns, adjectives, problems } = readInputs(report, lists, data)
  if (problems.length > 0) {
    log(`Nothing ${prune ? 'pruned' : 'reported'}: ${problems.length} problem(s):`)
    for (const problem of problems) log(`  - ${problem}`)
    return 1
  }

  if (!prune) {
    for (const line of reportLines({ nouns, adjectives, verbs: report.governingVerbs })) log(line)
    return 0
  }
  const where = `lists/${report.adjectiveList}`
  const { list, removed } = pruneAdjectiveList(adjectives, nouns)
  if (removed.length === 0) {
    log(`Nothing to prune in ${where}: no adjective names a noun that its categories already fit.`)
    return 0
  }
  const file = joinPath(root, where)
  await writeFile(joinPath(root, TMP_FILE), await format(JSON.stringify(list), { ...((await resolveConfig(file)) ?? {}), parser: 'json' }))
  await rename(joinPath(root, TMP_FILE), file)
  log(`Pruned ${where}: removed ${removed.reduce((sum, { nouns }) => sum + nouns.length, 0)} noun(s) from ${removed.length} adjective(s).`)
  for (const { adjective, nouns } of removed) log(`  - ${adjective}: ${nouns.length}`)
  log(`Run: ${report.joinCommand}`)
  return 0
}

/** The reports there are, by learned language id. To add one: what it reads here, and its npm script (`tsx scripts/report-sentences.ts <id>`). */
export const SENTENCE_REPORTS: Readonly<Record<string, SentenceReport>> = {
  cs: {
    nounList: CZECH_NOUN_LIST,
    adjectiveList: CZECH_ADJECTIVE_LIST,
    nouns: CZECH_NOUNS,
    governingVerbs: czechGoverningVerbs,
    joinCommand: czechAdjectivesWithNouns.command,
  },
}

const isEntryPoint = process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
if (isEntryPoint) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  process.exitCode = await runReport({ root, args: process.argv.slice(2), reports: SENTENCE_REPORTS, log: (line) => console.log(line) })
}
