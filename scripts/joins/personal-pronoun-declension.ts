import { verbFitsNoun } from '../../src/quizzes/adjective-noun-declension/categories'
import { GOVERNING_CASES, type GoverningVerbItem } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import {
  acceptedPronouns,
  allows,
  PERSONAL_PRONOUN_TABLES,
  personalPronounContract,
  POSITIONS,
  type PersonalPronounItem,
  type PersonalPronounTable,
  type Position,
} from '../../src/quizzes/personal-pronoun-declension'
import { gapWarning, hasFormIn, type GapNoun, type GapVerb, type VerbGap } from './gaps'
import type { Join, JoinResult } from './join'
import { czechSentenceJoin, joinSentenceQuiz, nounsWithPronoun, VERBS_AS_THEY_ARE, type SentenceJoinInputs, type SentenceVerbRules } from './sentence'

export interface PersonalPronounJoinInputs extends SentenceJoinInputs {
  /** The learned language's personal pronoun table, which must give a form for every cell of every noun, in every position. */
  readonly table: PersonalPronounTable
}

/**
 * The dataset of personal pronouns, joined from the noun list, the noun and verb datasets and the governing verbs (see
 * joinSentenceQuiz): exactly the items of demonstratives with nouns, the nouns in noun list order, then the verbs in
 * module order. Besides what every sentence quiz's join refuses, nothing is made, and every problem is listed, if the
 * table gives no form for a cell a noun has in some position, a plural gender is not one the table knows, or a reflexive
 * verb's form does not end with its particle (see personalPronounContract).
 *
 * Besides what every sentence quiz's join warns about, it warns, one line per case and position, about the nouns that
 * are never asked in a position of a case (see positionGaps).
 */
export function joinPersonalPronouns({ table, ...inputs }: PersonalPronounJoinInputs): JoinResult<PersonalPronounItem> {
  // A lookup per position: the forms accepted there (at the start, the unstressed forms are not).
  const nouns = nounsWithPronoun(table.genders, 'the personal pronoun', (form) =>
    POSITIONS.map((position) => ({ values: acceptedPronouns(table, form, position).map(({ value }) => value), where: POSITION_NAMES[position] })),
  )
  return joinSentenceQuiz(inputs, nouns, personalPronounContract, PRONOUN_VERB_RULES)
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

/** The join's warning about a gap of a position (see gapWarning). */
const positionGapWarning = (gap: PositionGap): string =>
  gapWarning(gap.nouns, `in ${gap.case} ${POSITION_NAMES[gap.position]}`, (them) => `no governing verb that fits ${them} allows the position`)

/** The governing verbs of personal pronouns, as they are; the join warns about the gaps of the positions they leave (see positionGaps). */
const PRONOUN_VERB_RULES: SentenceVerbRules<GoverningVerbItem> = {
  ...VERBS_AS_THEY_ARE,
  warnings: (nouns, verbs) => positionGaps(nouns, verbs).map(positionGapWarning),
}

/**
 * `npm run join:cs:personal-pronouns`: the Czech personal pronouns, from `lists/cs/sentence-nouns.json`,
 * `cs/prirucka/noun-declension`, `cs/prirucka/verb-present-tense` and the Czech governing verbs.
 */
export const czechPersonalPronouns: Join = czechSentenceJoin({
  quizType: 'personal-pronoun-declension',
  command: 'npm run join:cs:personal-pronouns',
  declensions: PERSONAL_PRONOUN_TABLES,
  declensionName: 'personal pronoun table',
  join: (inputs, table) => joinPersonalPronouns({ ...inputs, table }),
})
