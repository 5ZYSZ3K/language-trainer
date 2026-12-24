import { DEMONSTRATIVE_TABLES, demonstrativeNounContract, type DemonstrativeTable } from '../../src/quizzes/demonstrative-noun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { czechDemonstrativesWithNouns } from '../../src/quizzes/sentence/joins.cs'
import type { JoinCheck, JoinCheckResult } from './check'
import { checkSentenceJoin, czechSentenceCheck, pronounProblems } from './sentence'

/**
 * Checks the join of demonstratives with nouns (see checkSentenceJoin). Besides what every sentence quiz refuses, `table`,
 * the learned language's demonstrative pronoun table, must give a form for every cell of every noun but the vocative ones.
 */
export function checkDemonstrativesWithNouns(inputs: SentenceInputs, table: DemonstrativeTable): JoinCheckResult {
  return checkSentenceJoin(inputs, {
    contract: demonstrativeNounContract,
    genders: table.genders,
    // One lookup: the table has one form of the pronoun for each form of a noun.
    nounProblems: pronounProblems('the demonstrative pronoun', (form) => [{ values: [table.form(form)] }]),
  })
}

export const czechDemonstrativesCheck: JoinCheck = czechSentenceCheck({
  join: czechDemonstrativesWithNouns,
  command: 'npm run join:cs:demonstratives',
  declensions: DEMONSTRATIVE_TABLES,
  declensionName: 'demonstrative pronoun table',
  check: checkDemonstrativesWithNouns,
})
