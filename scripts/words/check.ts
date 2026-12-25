/**
 * What check-data checks of the file written by hand (see changes.ts), on a machine that has no exports.
 *
 * The command that makes the dataset holds every change against the export, and writes nothing if one matches nothing.
 * It leaves a mark of the changes in the dataset. So here a mark that fits says that every change has matched, and one
 * that does not says that the file has changed since: the command has to run again. The rest is what the committed files
 * show by themselves: whether a change names a word of the vocabulary, and whether the items still follow the changes.
 */
import { isRecord } from '../../src/core/is-record'
import { wordFromDefinitionsContract, type DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { wordsIn } from './censor'
import { changesMark, parseChanges, type WordChanges } from './changes'
import { CZECH_CHANGES, CZECH_VOCABULARY, MAKE_DEFINITIONS, vocabularyWords } from './files'

/** The files a check of the word quizzes reads: every file below data/, and its own lists by path below lists/. */
export interface WordCheckFiles {
  readonly data: Readonly<Record<string, string>>
  readonly lists: Readonly<Record<string, string>>
}

/** A check of the word quizzes of one learned language. */
export interface WordCheck {
  /** The files it reads below lists/. */
  readonly lists: readonly string[]
  /** One line per problem, each starting with the file it is about. */
  readonly check: (files: WordCheckFiles) => string[]
}

const DATASET = 'cs/wiktionary/word-from-definitions.json'

/** The checks of the word quizzes that check-data runs. */
export const WORD_CHECKS: readonly WordCheck[] = [{ lists: [...CZECH_VOCABULARY, CZECH_CHANGES], check: checkCzechChanges }]

function checkCzechChanges({ data, lists }: WordCheckFiles): string[] {
  const where = `lists/${CZECH_CHANGES}`
  const missing: string[] = []
  const vocabulary = new Set(vocabularyWords(lists, missing))
  if (lists[CZECH_CHANGES] === undefined) missing.push(CZECH_CHANGES)
  if (missing.length > 0) return missing.map((path) => `lists/${path}: missing`)

  const read = parseChanges(lists[CZECH_CHANGES]!)
  if ('problems' in read) return read.problems.map((problem) => `${where}: ${problem}`)
  const { changes } = read

  const problems = strangers(changes, vocabulary).map((problem) => `${where}: ${problem}`)
  const dataset = readDataset(data[DATASET])
  // A dataset that is missing or cannot be read is a problem of its own, which checkData reports.
  if (!dataset) return problems
  if (dataset.changes !== changesMark(changes)) return [...problems, `${where}: has changed since data/${DATASET} was made. Run: ${MAKE_DEFINITIONS}`]
  return [...problems, ...ignoredChanges(changes, dataset.items).map((problem) => `data/${DATASET}: ${problem}. Run: ${MAKE_DEFINITIONS}`)]
}

/** The changes that name a word the vocabulary does not have, so that they match nothing. */
function strangers(changes: WordChanges, vocabulary: ReadonlySet<string>): string[] {
  const named = {
    excludedWords: changes.excludedWords,
    excludedMeanings: changes.excludedMeanings.map(({ word }) => word),
    censoring: changes.censoring.map(({ word }) => word),
    synonyms: changes.synonyms.map(({ word }) => word),
  }
  return Object.entries(named).flatMap(([key, words]) =>
    [...new Set(words)].filter((word) => !vocabulary.has(word)).map((word) => `${key}: ${word} is not a word of the vocabulary`),
  )
}

/** The changes that the items don't follow, as after an edit of the dataset by hand. */
function ignoredChanges(changes: WordChanges, items: readonly DefinedWord[]): string[] {
  const byPrompt = new Map(items.map((item) => [item.prompt, item]))
  return [
    ...changes.excludedWords.filter((word) => byPrompt.has(word)).map((word) => `${word} is an item, but it is excluded`),
    ...changes.excludedMeanings
      .filter(({ word, meaning }) => byPrompt.get(word)?.meanings.some(({ note, text }) => meaning === text || meaning === `${note} ${text}`))
      .map(({ word, meaning }) => `${word} has the meaning "${meaning}", but it is excluded`),
    ...changes.censoring.flatMap(({ word, censor = [], keep = [] }) => {
      const meanings = byPrompt.get(word)?.meanings ?? []
      const lower = (words: readonly string[]) => new Set(words.map((other) => other.toLowerCase()))
      const [toCensor, toKeep] = [lower(censor), lower(keep)]
      const blanked = meanings.flatMap(({ text, censored = [] }) => censored.map(([start, end]) => text.slice(start, end).toLowerCase()))
      const shown = meanings.flatMap(({ text, censored = [] }) => wordsIn(censored.reduceRight((rest, [start, end]) => `${rest.slice(0, start)} ${rest.slice(end)}`, text)))
      return [
        ...[...toCensor].filter((other) => shown.includes(other)).map((other) => `${word} shows ${other}, which is to be censored`),
        ...[...toKeep].filter((other) => blanked.includes(other)).map((other) => `${word} has ${other} censored, which is to be kept`),
      ]
    }),
    ...changes.synonyms.flatMap(({ word, add }) => {
      const item = byPrompt.get(word)
      if (!item) return [`${word} is no item, but it is given synonyms`]
      return add.filter((synonym) => !item.synonyms.includes(synonym)).map((synonym) => `${word} lacks the synonym ${synonym}`)
    }),
  ]
}

/** The valid items of the dataset and the mark of its changes, or undefined if it cannot be read. */
function readDataset(text: string | undefined): { readonly items: DefinedWord[]; readonly changes: unknown } | undefined {
  let value: unknown
  try {
    value = JSON.parse(text ?? '')
  } catch {
    return undefined
  }
  if (!isRecord(value) || !Array.isArray(value.items)) return undefined
  return { items: value.items.filter((item: unknown) => wordFromDefinitionsContract.validateItem(item).length === 0), changes: value.changes }
}
