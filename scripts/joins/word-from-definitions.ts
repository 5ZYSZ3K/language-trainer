import { isRecord } from '../../src/core/is-record'
import { wordFromDefinitionsContract, type DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import type { DefinitionsJoin } from '../../src/quizzes/word-from-definitions/join'
import { contractProblems, type JoinCheck } from './check'
import { factsProblems, itemsByWord, nameOf, outsideLists, withoutFacts } from './word-facts'

/**
 * The check of the words from definitions of one learned language: each word once in each file, facts of every word with definitions, which the vocabulary has too, a text in each
 * definition, and every item as the contract wants it. That the quiz does not ask a word whose every meaning is weak is
 * its own rule, not a problem. It has nothing to warn about.
 */
export const definitionsCheck = (join: DefinitionsJoin): JoinCheck => ({
  join,
  check(inputs) {
    const files = join.parts
    const problems: string[] = []
    const definitions = itemsByWord(files.definitions, inputs, problems)
    const facts = itemsByWord(files.facts, inputs, problems)
    problems.push(...withoutFacts(files.definitions, definitions.keys(), files.facts, facts), ...outsideLists(files.definitions, definitions.keys(), inputs, join.lists))
    for (const [word, { meanings }] of definitions) {
      if (!Array.isArray(meanings) || meanings.length === 0 || !meanings.every((meaning) => isRecord(meaning) && typeof meaning.text === 'string')) {
        problems.push(`${nameOf(files.definitions)}: "${word}" must have a non-empty list of meanings, each with a text`)
      }
    }
    problems.push(...factsProblems(files.facts, facts, (word) => definitions.has(word), join.rules))
    if (problems.length > 0) return { items: [], problems, warnings: [] }

    const items = join.make(inputs) as DefinedWord[]
    problems.push(...contractProblems(wordFromDefinitionsContract, items, ({ prompt }) => `"${prompt}"`))
    return { items: problems.length > 0 ? [] : items, problems, warnings: [] }
  },
})
