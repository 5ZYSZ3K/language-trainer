import type { JoinInputs } from '../../datasets/join'
import { wordFactsProblems, type WordFacts } from './word-facts'

/** A word as the join of a word quiz gives it to the page: its facts, and what the draw goes by. */
export interface QuizWord extends WordFacts {
  /** Its place in its file of the vocabulary, from 0 (the most used) to 1 (the least used); the smallest one if several files have it. */
  commonness: number
}

/** The word lists of a language's vocabulary whose words the word quizzes ask, by path below lists/, each in order of use. The page's bundle has them (load.ts). */
export const vocabularyListsOf = (language: string): string[] => ['nouns', 'verbs', 'adjectives', 'adverbs'].map((part) => `${language}/vocabulary/${part}.txt`)

/** The commonness of each word of the word lists `paths` among a join's inputs, the words that no quiz asks too. */
export function commonnessByWord({ lists }: Pick<JoinInputs, 'lists'>, paths: readonly string[]): ReadonlyMap<string, number> {
  const byWord = new Map<string, number>()
  for (const path of paths) {
    const words = [...new Set(lists[path] as readonly string[])]
    words.forEach((word, i) => {
      // The only word of a file is its most common one.
      const place = i / Math.max(words.length - 1, 1)
      byWord.set(word, Math.min(place, byWord.get(word) ?? 1))
    })
  }
  return byWord
}

/** The commonness of a word that a quiz has a clue for. */
export function commonnessOfWord(prompt: string, byWord: ReadonlyMap<string, number>): number {
  const found = byWord.get(prompt)
  if (found === undefined) throw new Error(`"${prompt}" is not in the vocabulary`)
  return found
}

/** What is wrong with the facts and the commonness of `value`; other properties are ignored. */
export function quizWordProblems(value: Record<string, unknown>): string[] {
  const { commonness } = value
  const isPlace = typeof commonness === 'number' && commonness >= 0 && commonness <= 1
  return [...wordFactsProblems(value), ...(isPlace ? [] : ['commonness must be a number from 0 to 1'])]
}
