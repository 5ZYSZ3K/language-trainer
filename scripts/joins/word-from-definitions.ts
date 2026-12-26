import { isRecord } from '../../src/core/is-record'
import { wordFromDefinitionsContract, type DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { czechWordsFromDefinitions, DEFINITIONS } from '../../src/quizzes/word-from-definitions/join.cs'
import { WORD_FACTS } from '../../src/quizzes/word/word-facts.cs'
import { contractProblems, type JoinCheck } from './check'
import { factsProblems, itemsByWord, nameOf, withoutFacts } from './word-facts'

/**
 * The check of words from definitions: each word once in each file, facts of every word with definitions, a text in each
 * definition, and every item as the contract wants it. That the quiz does not ask a word whose every meaning is weak is
 * its own rule, not a problem. It has nothing to warn about.
 */
export const czechWordsFromDefinitionsCheck: JoinCheck = {
  join: czechWordsFromDefinitions,
  check(inputs) {
    const problems: string[] = []
    const definitions = itemsByWord(DEFINITIONS, inputs, problems)
    const facts = itemsByWord(WORD_FACTS, inputs, problems)
    problems.push(...withoutFacts(DEFINITIONS, definitions.keys(), facts))
    for (const [word, { meanings }] of definitions) {
      if (!Array.isArray(meanings) || meanings.length === 0 || !meanings.every((meaning) => isRecord(meaning) && typeof meaning.text === 'string')) {
        problems.push(`${nameOf(DEFINITIONS)}: "${word}" must have a non-empty list of meanings, each with a text`)
      }
    }
    problems.push(...factsProblems(facts, (word) => definitions.has(word)))
    if (problems.length > 0) return { items: [], problems, warnings: [] }

    const items = czechWordsFromDefinitions.make(inputs) as DefinedWord[]
    problems.push(...contractProblems(wordFromDefinitionsContract, items, ({ prompt }) => `"${prompt}"`))
    return { items: problems.length > 0 ? [] : items, problems, warnings: [] }
  },
}
