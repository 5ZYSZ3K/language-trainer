import { POSSESSIVE_TABLES, possessiveNounContract, type PossessiveNounItem, type PossessiveTable } from '../../src/quizzes/possessive-noun-declension'
import type { Join, JoinResult } from './join'
import { czechSentenceJoin, joinSentenceQuiz, nounsWithoutVocative, VERBS_AS_THEY_ARE, type SentenceJoinInputs } from './sentence'

export interface PossessiveNounJoinInputs extends SentenceJoinInputs {
  /** The learned language's possessive pronoun table, which must give a form of each pronoun for every cell of every noun. */
  readonly table: PossessiveTable
}

/**
 * The dataset of possessives with nouns, joined from the pairing (its nouns only: the adjectives are not read), the noun
 * and verb datasets and the governing verbs (see joinSentenceQuiz): exactly the items of demonstratives with nouns, the
 * nouns in pairing order, each without its vocative cells, which this quiz never asks, then the verbs in module order.
 * Besides what every sentence quiz's join refuses, nothing is made, and every problem is listed, if the table gives no
 * form of one of its pronouns for a cell a noun has, or a plural gender is not one the table knows.
 */
export function joinPossessivesWithNouns({ table, ...inputs }: PossessiveNounJoinInputs): JoinResult<PossessiveNounItem> {
  // A lookup per pronoun, in the table's order. Every pronoun counts in every case, `svůj` in the nominative too, which no
  // sentence asks.
  const nouns = nounsWithoutVocative(table.genders, 'the possessive pronoun', (form) =>
    table.pronouns.map((pronoun) => ({ values: table.forms(pronoun, form).map(({ value }) => value), where: `for ${pronoun}` })),
  )
  return joinSentenceQuiz(inputs, nouns, possessiveNounContract, VERBS_AS_THEY_ARE)
}

/**
 * `npm run join:cs:possessives`: the Czech possessives with nouns, from the nouns of
 * `lists/cs/adjective-noun-declension.json`, `cs/prirucka/noun-declension`, `cs/prirucka/verb-present-tense` and the
 * Czech governing verbs.
 */
export const czechPossessivesWithNouns: Join = czechSentenceJoin({
  quizType: 'possessive-noun-declension',
  command: 'npm run join:cs:possessives',
  declensions: POSSESSIVE_TABLES,
  declensionName: 'possessive pronoun table',
  join: (inputs, table) => joinPossessivesWithNouns({ ...inputs, table }),
})
