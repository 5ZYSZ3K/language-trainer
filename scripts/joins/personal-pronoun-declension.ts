import { verbFitsNoun } from '../../src/quizzes/adjective-noun-declension/categories'
import { GOVERNING_CASES, PERSONS, type Person } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import {
  acceptedPronouns,
  allows,
  PERSONAL_PRONOUN_TABLES,
  personalPronounContract,
  POSITIONS,
  reflexiveOf,
  type PersonalPronounItem,
  type PersonalPronounTable,
  type Position,
  type PronounVerbItem,
} from '../../src/quizzes/personal-pronoun-declension'
import { gapWarning, hasFormIn, type GapNoun, type GapVerb, type VerbGap } from './gaps'
import type { Join, JoinResult } from './join'
import { czechSentenceJoin, joinSentenceQuiz, nounsWithoutVocative, type SentenceJoinInputs, type SentenceVerbRules } from './sentence'

export interface PersonalPronounJoinInputs extends SentenceJoinInputs {
  /** The learned language's personal pronoun table, which must give a form for every cell of every noun, in every position. */
  readonly table: PersonalPronounTable
}

/**
 * The dataset of personal pronouns, joined from the noun list, the noun and verb datasets and the governing verbs (see
 * joinSentenceQuiz): the nouns in noun list order, each without its vocative cells, which
 * this quiz never asks, as demonstratives with nouns makes them; then the verbs in module order, each with
 * a reflexive verb's particle kept apart from its forms. Besides what every sentence quiz's join refuses, nothing is
 * made, and every problem is listed, if the table gives no form for a cell a noun has in some position, a plural gender
 * is not one the table knows, or a reflexive verb's form does not end with its particle.
 *
 * Besides what every sentence quiz's join warns about, it warns, one line per case and position, about the nouns that
 * are never asked in a position of a case (see positionGaps).
 */
export function joinPersonalPronouns({ table, ...inputs }: PersonalPronounJoinInputs): JoinResult<PersonalPronounItem> {
  // A lookup per position: the forms accepted there (at the start, the unstressed forms are not).
  const nouns = nounsWithoutVocative(table.genders, 'the personal pronoun', (form) =>
    POSITIONS.map((position) => ({ values: acceptedPronouns(table, form, position).map(({ value }) => value), where: POSITION_NAMES[position] })),
  )
  const joined = joinSentenceQuiz(inputs, nouns, personalPronounContract, REFLEXIVE_APART)
  if (joined.problems.length > 0) return joined
  const gaps = positionGaps(
    joined.items.filter((item) => item.kind === 'noun'),
    joined.items.filter((item) => item.kind === 'verb'),
  )
  return { ...joined, warnings: [...joined.warnings, ...gaps.map(positionGapWarning)] }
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

/**
 * The governing verbs of personal pronouns: a reflexive verb, one whose prompt's last word is `se` or `si`, has that word
 * as its `reflexive`, cut off the end of every form (`bojím se` → `bojím`), so that a sentence can put it second.
 */
const REFLEXIVE_APART: SentenceVerbRules<PronounVerbItem> = {
  make(item, verb, problems) {
    const particle = reflexiveOf(item.verb)
    if (particle === undefined) return item
    const ending = ` ${particle}`
    const forms = Object.fromEntries(
      PERSONS.map((person) => {
        const form = item.forms[person]
        if (form.endsWith(ending)) return [person, form.slice(0, -ending.length)]
        problems.push(`${verb}: its ${person}, ${JSON.stringify(form)}, does not end with its reflexive particle ${JSON.stringify(particle)}`)
        return [person, form]
      }),
    ) as Record<Person, string>
    const { kind, verb: prompt, ...rest } = item
    return { kind, verb: prompt, reflexive: particle, ...rest, forms }
  },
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
