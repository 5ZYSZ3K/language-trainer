import { isRecord } from '../../src/core/is-record'
import { wordFromDefinitionsContract, type DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { czechWordsFromDefinitions, DEFINITIONS } from '../../src/quizzes/word-from-definitions/join.cs'
import { WORD_FACTS } from '../../src/quizzes/word/word-facts.cs'
import { contractProblems, type JoinCheck } from './check'
import { itemsByWord, nameOf, withoutFacts } from './word-facts'

/**
 * The check of words from definitions: each word once in each file, facts of every word the quiz asks, and every item as
 * the contract wants it. It has nothing to warn about.
 */
export const czechWordsFromDefinitionsCheck: JoinCheck = {
  join: czechWordsFromDefinitions,
  check(inputs) {
    const problems: string[] = []
    const definitions = itemsByWord(DEFINITIONS, inputs, problems)
    const facts = itemsByWord(WORD_FACTS, inputs, problems)
    problems.push(...withoutFacts(DEFINITIONS, definitions.keys(), facts))
    for (const [word, { meanings }] of definitions) {
      if (!Array.isArray(meanings) || !meanings.every(isRecord)) problems.push(`${nameOf(DEFINITIONS)}: "${word}" must have a list of meanings`)
    }
    if (problems.length > 0) return { items: [], problems, warnings: [] }

    const items = czechWordsFromDefinitions.make(inputs) as DefinedWord[]
    problems.push(...contractProblems(wordFromDefinitionsContract, items, ({ prompt }) => `"${prompt}"`))
    return { items: problems.length > 0 ? [] : items, problems, warnings: [] }
  },
}
