import { POSSESSIVE_TABLES, possessiveNounContract, type PossessiveTable } from '../../src/quizzes/possessive-noun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { czechPossessivesWithNouns } from '../../src/quizzes/sentence/joins.cs'
import type { JoinCheck, JoinCheckResult } from './check'
import { checkSentenceJoin, czechSentenceCheck, pronounProblems } from './sentence'

/**
 * Checks the join of possessives with nouns (see checkSentenceJoin). Besides what every sentence quiz refuses, `table`,
 * the learned language's possessive pronoun table, must give a form of each of its pronouns for every cell of every noun
 * but the vocative ones.
 */
export function checkPossessivesWithNouns(inputs: SentenceInputs, table: PossessiveTable): JoinCheckResult {
  return checkSentenceJoin(inputs, {
    contract: possessiveNounContract,
    genders: table.genders,
    // A lookup per pronoun, in the table's order. Every pronoun counts in every case, `svůj` in the nominative too, which
    // no sentence asks.
    nounProblems: pronounProblems('the possessive pronoun', (form) =>
      table.pronouns.map((pronoun) => ({ values: table.forms(pronoun, form).map(({ value }) => value), where: `for ${pronoun}` })),
    ),
  })
}

export const czechPossessivesCheck: JoinCheck = czechSentenceCheck({
  join: czechPossessivesWithNouns,
  command: 'npm run join:cs:possessives',
  declensions: POSSESSIVE_TABLES,
  declensionName: 'possessive pronoun table',
  check: checkPossessivesWithNouns,
})
