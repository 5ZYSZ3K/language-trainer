import { PERSONS, type Person } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import {
  acceptedPronouns,
  PERSONAL_PRONOUN_TABLES,
  personalPronounContract,
  POSITIONS,
  reflexiveOf,
  type PersonalPronounItem,
  type PersonalPronounTable,
  type Position,
  type PronounVerbItem,
} from '../../src/quizzes/personal-pronoun-declension'
import type { Join, JoinResult } from './join'
import { czechSentenceJoin, joinSentenceQuiz, nounsWithoutVocative, type SentenceJoinInputs, type SentenceVerbRules } from './sentence'

export interface PersonalPronounJoinInputs extends SentenceJoinInputs {
  /** The learned language's personal pronoun table, which must give a form for every cell of every noun, in every position. */
  readonly table: PersonalPronounTable
}

/**
 * The dataset of personal pronouns, joined from the pairing (its nouns only: the adjectives are not read), the noun and
 * verb datasets and the governing verbs (see joinSentenceQuiz): the nouns in pairing order, each without its vocative
 * cells, which this quiz never asks, as demonstratives with nouns makes them; then the verbs in module order, each with
 * a reflexive verb's particle kept apart from its forms. Besides what every sentence quiz's join refuses, nothing is
 * made, and every problem is listed, if the table gives no form for a cell a noun has in some position, a plural gender
 * is not one the table knows, or a reflexive verb's form does not end with its particle.
 */
export function joinPersonalPronouns({ table, ...inputs }: PersonalPronounJoinInputs): JoinResult<PersonalPronounItem> {
  // A lookup per position: the forms accepted there (at the start, the unstressed forms are not).
  const nouns = nounsWithoutVocative(table.genders, 'the personal pronoun', (form) =>
    POSITIONS.map((position) => ({ values: acceptedPronouns(table, form, position).map(({ value }) => value), where: POSITION_NAMES[position] })),
  )
  return joinSentenceQuiz(inputs, nouns, personalPronounContract, REFLEXIVE_APART)
}

const POSITION_NAMES: Readonly<Record<Position, string>> = { 'after-verb': 'after the verb', 'after-preposition': 'after a preposition', start: 'at the start' }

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
 * `npm run join:cs:personal-pronouns`: the Czech personal pronouns, from the nouns of
 * `lists/cs/adjective-noun-declension.json`, `cs/prirucka/noun-declension`, `cs/prirucka/verb-present-tense` and the
 * Czech governing verbs.
 */
export const czechPersonalPronouns: Join = czechSentenceJoin({
  quizType: 'personal-pronoun-declension',
  command: 'npm run join:cs:personal-pronouns',
  declensions: PERSONAL_PRONOUN_TABLES,
  declensionName: 'personal pronoun table',
  join: (inputs, table) => joinPersonalPronouns({ ...inputs, table }),
})
