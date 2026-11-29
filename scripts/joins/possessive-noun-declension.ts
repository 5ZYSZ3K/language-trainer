import { isGoverningCase, type SentenceNounItem } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import { agreementOf } from '../../src/quizzes/adjective-noun-declension/sentence-page'
import { partsOf } from '../../src/quizzes/noun-declension'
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
  const nouns = nounsWithoutVocative(table.genders, 'the possessive pronoun', (noun) => formProblem(table, noun))
  return joinSentenceQuiz(inputs, nouns, possessiveNounContract, VERBS_AS_THEY_ARE)
}

/**
 * Where, and why, the table has no possessive pronoun for `noun`: the first cell of the noun, and pronoun, it throws in or
 * gives no form in. Every pronoun counts in every case, `svůj` in the nominative too, which no sentence asks.
 */
function formProblem(table: PossessiveTable, noun: SentenceNounItem): string | undefined {
  for (const cell of noun.cells) {
    const parts = partsOf(cell.id)
    if (!parts || !isGoverningCase(parts.caseId)) continue
    const form = agreementOf(noun, parts.caseId, parts.number)
    try {
      const empty = table.pronouns.find((pronoun) => table.forms(pronoun, form).every((variant) => variant.value.trim() === ''))
      if (empty !== undefined) return `${cell.id} for ${empty}`
    } catch (error) {
      return `${cell.id}: ${error instanceof Error ? error.message : String(error)}`
    }
  }
  return undefined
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
