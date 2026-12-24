import { verbFitsNoun } from '../../src/quizzes/adjective-noun-declension/categories'
import { GOVERNING_CASES } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import {
  acceptedPronouns,
  allows,
  PERSONAL_PRONOUN_TABLES,
  personalPronounContract,
  POSITIONS,
  type PersonalPronounTable,
  type Position,
} from '../../src/quizzes/personal-pronoun-declension'
import type { SentenceInputs } from '../../src/quizzes/sentence/join'
import { czechPersonalPronouns } from '../../src/quizzes/sentence/joins.cs'
import type { JoinCheck, JoinCheckResult } from './check'
import { gapWarning, hasFormIn, type GapNoun, type GapVerb, type VerbGap } from './gaps'
import { checkSentenceJoin, czechSentenceCheck, pronounProblems } from './sentence'

/**
 * Checks the join of personal pronouns (see checkSentenceJoin). Besides what every sentence quiz refuses, `table`, the
 * learned language's personal pronoun table, must give a form for every cell of every noun but the vocative ones, in
 * every position, and every form of a reflexive verb must end with its particle (see personalPronounContract).
 *
 * Besides what every sentence quiz warns about, it warns, one line per case and position, about the nouns that are never
 * asked in a position of a case (see positionGaps).
 */
export function checkPersonalPronouns(inputs: SentenceInputs, table: PersonalPronounTable): JoinCheckResult {
  return checkSentenceJoin(inputs, {
    contract: personalPronounContract,
    genders: table.genders,
    // A lookup per position: the forms accepted there (at the start, the unstressed forms are not).
    nounProblems: pronounProblems('the personal pronoun', (form) =>
      POSITIONS.map((position) => ({ values: acceptedPronouns(table, form, position).map(({ value }) => value), where: POSITION_NAMES[position] })),
    ),
    warnings: ({ nouns, verbs }) => positionGaps(nouns, verbs).map(positionGapWarning),
  })
}

/** A position, as a problem, a warning and the report name it after a cell or a case: `ins after the verb`. */
export const POSITION_NAMES: Readonly<Record<Position, string>> = { 'after-verb': 'after the verb', 'after-preposition': 'after a preposition', start: 'at the start' }

/** What a gap of a position reads of a governing verb, an item or an entry of the governing verbs: also what says which positions it allows (see allows). */
export interface PositionGapVerb extends GapVerb {
  readonly preposition?: string
  readonly subject?: string
}

/**
 * The nouns that are never asked in a position of a case: they have a form in the case and a governing verb of the case
 * that fits them, but none of those allows the position.
 */
export interface PositionGap extends VerbGap {
  readonly position: Position
}

/**
 * The gaps of personal pronouns beyond those of every sentence quiz (see verbGaps), in the order of the governing cases
 * and then of the positions: for each case and each position that some governing verb of the case allows (see allows),
 * the nouns that have a form in the case and a governing verb of the case that fits them (see verbFitsNoun), but none
 * that allows the position. A noun that no verb of the case fits is in the case's gap, and in none of these.
 */
export function positionGaps(nouns: readonly GapNoun[], verbs: readonly PositionGapVerb[]): PositionGap[] {
  return GOVERNING_CASES.flatMap((caseId) => {
    const ofCase = verbs.filter((verb) => verb.case === caseId)
    const allowed = POSITIONS.filter((position) => ofCase.some((verb) => allows(verb, position)))
    return allowed.flatMap((position): PositionGap[] => {
      const unplaced = nouns.filter((noun) => {
        const fitting = hasFormIn(noun, caseId) ? ofCase.filter((verb) => verbFitsNoun(verb, noun)) : []
        return fitting.length > 0 && !fitting.some((verb) => allows(verb, position))
      })
      return unplaced.length === 0 ? [] : [{ case: caseId, position, nouns: unplaced.map((noun) => noun.prompt) }]
    })
  })
}

/** The warning about a gap of a position (see gapWarning). */
const positionGapWarning = (gap: PositionGap): string =>
  gapWarning(gap.nouns, `in ${gap.case} ${POSITION_NAMES[gap.position]}`, (them) => `no governing verb that fits ${them} allows the position`)

export const czechPersonalPronounsCheck: JoinCheck = czechSentenceCheck({
  join: czechPersonalPronouns,
  command: 'npm run join:cs:personal-pronouns',
  declensions: PERSONAL_PRONOUN_TABLES,
  declensionName: 'personal pronoun table',
  check: checkPersonalPronouns,
})
