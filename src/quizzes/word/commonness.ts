import type { JoinInputs } from '../../datasets/join'
import { wordFactsProblems, type WordFacts } from './word-facts'

/** A word as the join of a word quiz gives it to the page: its facts, and what the draw goes by. */
export interface QuizWord extends WordFacts {
  /** Its place among the quiz's words of its file of the vocabulary, from 0 (the most used) to 1 (the least used); the smallest one if several files have it. */
  commonness: number
}

/** The word lists of a language's vocabulary whose words the word quizzes ask, by path below lists/, each in order of use. The page's bundle has them (load.ts). */
export const vocabularyListsOf = (language: string): string[] => ['nouns', 'verbs', 'adjectives', 'adverbs'].map((part) => `${language}/vocabulary/${part}.txt`)

/**
 * `words`, all that a quiz asks, each with its commonness: its place among those of them that are in its list, in the order
 * of use of the word lists `paths` among a join's inputs. The words of a list that the quiz does not ask do not count, so
 * that the lean means the same whichever they are, and changes no part of speech's share of the rounds.
 */
export function withCommonness<Word extends Pick<QuizWord, 'prompt'>>(words: readonly Word[], { lists }: Pick<JoinInputs, 'lists'>, paths: readonly string[]): (Word & Pick<QuizWord, 'commonness'>)[] {
  const asked = new Set(words.map(({ prompt }) => prompt))
  const places = new Map<string, number>()
  for (const path of paths) {
    const listed = [...new Set(lists[path] as readonly string[])].filter((word) => asked.has(word))
    listed.forEach((word, i) => {
      // The only word of a list is its most common one.
      const place = i / Math.max(listed.length - 1, 1)
      places.set(word, Math.min(place, places.get(word) ?? 1))
    })
  }
  return words.map((word) => {
    const commonness = places.get(word.prompt)
    if (commonness === undefined) throw new Error(`"${word.prompt}" is not in the vocabulary`)
    return { ...word, commonness }
  })
}

/** What is wrong with the facts and the commonness of `value`; other properties are ignored. */
export function quizWordProblems(value: Record<string, unknown>): string[] {
  const { commonness } = value
  const isPlace = typeof commonness === 'number' && commonness >= 0 && commonness <= 1
  return [...wordFactsProblems(value), ...(isPlace ? [] : ['commonness must be a number from 0 to 1'])]
}
