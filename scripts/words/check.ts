/**
 * What check-data checks of the data of the word quizzes and of the file written by hand (see changes.ts), on a machine
 * that has no exports.
 *
 * The command that makes the data holds the changes against the exports, and writes nothing if one matches nothing. It
 * leaves a mark of them in each file. So here a mark that fits says that every change has matched, and one that does not
 * says that the file written by hand has changed since: the command has to run again. The rest is what the committed files
 * show by themselves: whether a change names a word of the vocabulary, whether the items still follow the changes, and
 * whether each word that has facts has definitions or sentences. The checks of the joins have what is wrong with the data itself.
 */
import { isRecord } from '../../src/core/is-record'
import { joinFilePath } from '../../src/datasets/join'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import type { SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import type { WordFacts } from '../../src/quizzes/word/word-facts'
import { readJoinInputs, type JoinCheck } from '../joins/check'
import { definitionsCheck } from '../joins/word-from-definitions'
import { sentencesCheck } from '../joins/word-from-sentences'
import { changesMark, excludedFrom, outsideVocabulary, parseChanges, type WordChanges } from './changes'
import { listsOf, vocabularyOf, wordsOf, type WordLanguage } from './language'
import { WORD_LANGUAGES } from './languages'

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

/** The checks of the word quizzes that check-data runs. */
export const WORD_CHECKS: readonly WordCheck[] = Object.values(WORD_LANGUAGES).map(wordCheckOf)

/** The check of the word quizzes of one learned language. */
export function wordCheckOf(language: WordLanguage): WordCheck {
  const { command, definitions, sentences } = language
  const ofDefinitions = definitionsCheck(definitions)
  const ofSentences = sentences && sentencesCheck(sentences.join)
  /** Every file that a word quiz is joined from, each once. */
  const paths = [...new Set([ofDefinitions, ofSentences].flatMap((quiz) => quiz?.join.files ?? []).map(joinFilePath))]
  const factsPath = joinFilePath(definitions.parts.facts)
  const definitionsPath = joinFilePath(definitions.parts.definitions)
  const sentencesPath = sentences && joinFilePath(sentences.join.parts.sentences)
  const where = `lists/${language.changes}`

  function check({ data, lists }: WordCheckFiles): string[] {
    const vocabulary = new Set(wordsOf(vocabularyOf(language, lists)))
    const missing = listsOf(language).filter((path) => lists[path] === undefined)
    if (missing.length > 0) return missing.map((path) => `lists/${path}: missing`)

    const read = parseChanges(lists[language.changes]!)
    if ('problems' in read) return read.problems.map((problem) => `${where}: ${problem}`)
    const { changes } = read

    const problems = [...outsideVocabulary(wordsNamedBy(changes), vocabulary).map((problem) => `${where}: ${problem}`), ...unusedFacts(data)]
    const mark = changesMark(changes)
    // A file that is missing or cannot be read is a problem of its own, which the checks of the joins report.
    const stale = paths.filter((path) => {
      const file = readFile(data[path])
      return file && file.changes !== mark
    })
    if (stale.length > 0) return [...problems, ...stale.map((path) => `${where}: has changed since data/${path} was made. Run: ${command}`)]

    const defined = itemsOf<DefinedWord>(ofDefinitions, data, lists)
    const asked = ofSentences ? itemsOf<SentenceWord>(ofSentences, data, lists) : []
    return [
      ...problems,
      ...[
        ...ignoredByDefinitions(changes, defined).map((problem) => `data/${definitionsPath}: ${problem}`),
        ...ignoredBySentences(changes, asked).map((problem) => `data/${sentencesPath}: ${problem}`),
        ...[...lackedSynonyms(changes, [...defined, ...asked]), ...lackedGenders(changes, [...defined, ...asked])].map((problem) => `data/${factsPath}: ${problem}`),
      ].map((problem) => `${problem}. Run: ${command}`),
    ]
  }

  /** The words that have facts though no quiz has definitions or sentences of them: only here are the words of all of them at hand. */
  function unusedFacts(data: WordCheckFiles['data']): string[] {
    const [facts, ...quizzes] = [factsPath, definitionsPath, ...(sentencesPath ? [sentencesPath] : [])].map((path) => readFile(data[path])?.prompts)
    // Without the words of one of the quizzes nobody can tell.
    if (!facts || quizzes.includes(undefined)) return []
    const used = new Set(quizzes.flat())
    return facts.filter((word) => !used.has(word)).map((word) => `data/${factsPath}: ${quizzes.length > 1 ? 'neither' : 'no'} word quiz has ${word}. Run: ${command}`)
  }

  return { lists: listsOf(language), check }
}

/** The items of a quiz, as the page makes them; none if its join has a problem, which its check reports. */
function itemsOf<Item>({ join, check }: JoinCheck, data: WordCheckFiles['data'], lists: WordCheckFiles['lists']): readonly Item[] {
  const inputs = readJoinInputs(join, { data, lists }, [])
  return inputs ? (check(inputs).items as readonly Item[]) : []
}

/** The words that the changes name, by the key of the change. */
const wordsNamedBy = (changes: WordChanges): Record<string, readonly string[]> => ({
  excludedWords: changes.excludedWords,
  excludedFromDefinitions: changes.excludedFromDefinitions,
  excludedFromSentences: changes.excludedFromSentences,
  synonyms: changes.synonyms.map(({ word }) => word),
  genders: changes.genders.map(({ word }) => word),
})

/** The changes that the items of words from definitions don't follow, as after an edit of the data by hand. */
function ignoredByDefinitions(changes: WordChanges, items: readonly DefinedWord[]): string[] {
  const asked = new Set(items.map(({ prompt }) => prompt))
  return excludedFrom('definitions', changes).filter((word) => asked.has(word)).map((word) => `${word} is an item, but it is excluded`)
}

/** The changes that the items of words from sentences don't follow. */
function ignoredBySentences(changes: WordChanges, items: readonly SentenceWord[]): string[] {
  const excluded = excludedFrom('sentences', changes)
  return items.flatMap(({ prompt, sentences }) => [
    ...(excluded.includes(prompt) ? [`${prompt} is an item, but it is excluded`] : []),
    ...sentences.filter(({ id }) => changes.excludedSentences.includes(id)).map(({ id }) => `${prompt} has the sentence ${id}, but it is excluded`),
  ])
}

/** The synonyms added by hand that the facts of their word lack, by the items of both quizzes. */
function lackedSynonyms(changes: WordChanges, items: readonly WordFacts[]): string[] {
  const byPrompt = new Map(items.map((item) => [item.prompt, item]))
  return changes.synonyms.flatMap(({ word, add }) => {
    const item = byPrompt.get(word)
    return item ? add.filter((synonym) => !item.synonyms.includes(synonym)).map((synonym) => `${word} lacks the synonym ${synonym}`) : []
  })
}

/** The genders given by hand that no noun of their word has, by the items of both quizzes. */
function lackedGenders(changes: WordChanges, items: readonly WordFacts[]): string[] {
  const byPrompt = new Map(items.map((item) => [item.prompt, item]))
  return changes.genders.flatMap(({ word, gender }) => {
    const item = byPrompt.get(word)
    return item && !item.nouns?.some(({ genders }) => genders.includes(gender)) ? [`${word} lacks the gender ${gender}`] : []
  })
}

/** The words of a data file and the mark of its changes, or undefined if it cannot be read. */
function readFile(text: string | undefined): { readonly prompts: readonly string[]; readonly changes: unknown } | undefined {
  let value: unknown
  try {
    value = JSON.parse(text ?? '')
  } catch {
    return undefined
  }
  if (!isRecord(value) || !Array.isArray(value.items)) return undefined
  const prompts = value.items.map((item: unknown) => (isRecord(item) ? item.prompt : undefined)).filter((prompt) => typeof prompt === 'string')
  return { prompts, changes: value.changes }
}
