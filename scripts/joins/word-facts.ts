/** What the checks of the word quizzes' joins share: the words of a join file, each once, and the facts of those a quiz has a clue for. */
import { isRecord } from '../../src/core/is-record'
import { joinFileKey, joinFilePath, type JoinFile, type JoinInputs } from '../../src/datasets/join'
import { commonnessByWord } from '../../src/quizzes/word/commonness'
import { wordFactsProblems } from '../../src/quizzes/word/word-facts'
import type { WordRules } from '../../src/quizzes/word/word-rules'

export const nameOf = (file: JoinFile): string => `data/${joinFilePath(file)}`

/** The items of a join file by word. One without a word, or with the word of an earlier one, is a problem. */
export function itemsByWord(file: JoinFile, { datasets }: JoinInputs, problems: string[]): Map<string, Record<string, unknown>> {
  const items = new Map<string, Record<string, unknown>>()
  for (const [i, item] of (datasets[joinFileKey(file)] ?? []).entries()) {
    const prompt = isRecord(item) ? item.prompt : undefined
    if (typeof prompt !== 'string' || prompt.trim() === '') problems.push(`${nameOf(file)}: item ${i + 1} has no prompt`)
    else if (items.has(prompt)) problems.push(`${nameOf(file)}: item ${i + 1} repeats "${prompt}"`)
    else items.set(prompt, item as Record<string, unknown>)
  }
  return items
}

/** One line for each of `words`, those of `file`, that `facts`, the items of `factsFile`, lack. */
export const withoutFacts = (file: JoinFile, words: Iterable<string>, factsFile: JoinFile, facts: ReadonlyMap<string, unknown>): string[] =>
  [...words].filter((word) => !facts.has(word)).map((word) => `${nameOf(factsFile)} has no facts of "${word}", which ${nameOf(file)} has`)

/** One line for each of `words`, those of `file`, that none of the word lists `lists` of the vocabulary has. */
export function outsideLists(file: JoinFile, words: Iterable<string>, inputs: JoinInputs, lists: readonly string[]): string[] {
  const commonness = commonnessByWord(inputs, lists)
  return [...words].filter((word) => !commonness.has(word)).map((word) => `none of ${lists.map((path) => `lists/${path}`).join(', ')} has "${word}", which ${nameOf(file)} has`)
}

/**
 * What is wrong with the facts, the items of `factsFile`, of the words that `isUsed` finds. A join reads their lists, so they
 * have to be right before it runs. Whether a noun needs its genders is the language's to say (`rules`).
 */
export const factsProblems = (factsFile: JoinFile, facts: ReadonlyMap<string, Record<string, unknown>>, isUsed: (word: string) => boolean, rules: WordRules): string[] =>
  [...facts]
    .filter(([word]) => isUsed(word))
    .flatMap(([word, item]) => [...wordFactsProblems(item), ...missingNouns(item, rules)].map((problem) => `${nameOf(factsFile)}: "${word}": ${problem}`))

function missingNouns({ partsOfSpeech, nouns }: Record<string, unknown>, { articles }: WordRules): string[] {
  const isNoun = articles !== undefined && Array.isArray(partsOfSpeech) && partsOfSpeech.includes('noun')
  if (isNoun && nouns === undefined) return ['a noun must have nouns, with its genders']
  return !isNoun && nouns !== undefined ? ['nouns are for a noun of a language with a definite article'] : []
}
