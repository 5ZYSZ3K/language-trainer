import type { GoverningCase } from '../adjective-noun-declension/sentence-items'
import type { AgreementForm, SentenceVariant } from '../adjective-noun-declension/sentence-page'
import { czechPossessives } from './cs'

/**
 * The remarks a possessive pronoun's variant may have, each with a chip in the quiz's texts (`remark.<code>`): a form
 * less common than the other (Czech `mí` next to `moji`).
 */
export const POSSESSIVE_REMARKS = ['less-commonly-used'] as const
export type PossessiveRemark = (typeof POSSESSIVE_REMARKS)[number]

/** One variant of a possessive pronoun in a form: its value, an accepted form, and its remarks, if it has any. */
export type PossessiveVariant = SentenceVariant<PossessiveRemark>

/**
 * A learned language's possessive pronouns (`můj`, `tvůj`, `svůj`): the variants of each for each case but the
 * vocative, number and gender.
 */
export interface PossessiveTable {
  /** The pronouns, by their base forms, the form each is shown in above a sentence (`můj`, `tvůj`, `svůj`). */
  readonly pronouns: readonly string[]
  /**
   * Those of `pronouns` whose possessor is the sentence's subject (`svůj`): a sentence in the nominative never asks them,
   * since its subject is `to` (`To je můj advokát`, never `svůj`).
   */
  readonly pronounsWithSubjectAsPossessor: readonly string[]
  /** The genders they decline by, worded as the noun dataset words them. */
  readonly genders: readonly string[]
  /**
   * The variants of `pronoun`, one of `pronouns`, in `form`, in the table's order: the case and the number, agreeing
   * with the noun's gender, or with its plural gender in the plural, and its dual form in the instrumental plural if
   * `form` agrees with a dual form (`mýma nohama`). Throws for a pronoun or a gender it does not know.
   */
  forms(pronoun: string, form: AgreementForm<GoverningCase>): readonly PossessiveVariant[]
}

/**
 * The pronouns of `table` a sentence in `caseId` may ask, in the table's order: all of them, but in the nominative none
 * whose possessor is the sentence's subject, since its subject is `to` (`To je můj advokát`, never `svůj`).
 */
export const pronounsIn = (table: PossessiveTable, caseId: GoverningCase): readonly string[] =>
  caseId === 'nom' ? table.pronouns.filter((pronoun) => !table.pronounsWithSubjectAsPossessor.includes(pronoun)) : table.pronouns

/**
 * The possessive pronoun table of each learned language, by language id. A pool of the quiz needs one for its language
 * (a test checks that every provided pool has one); without it the quiz asks nothing and shows only its help.
 */
export const POSSESSIVE_TABLES: Readonly<Partial<Record<string, PossessiveTable>>> = {
  cs: czechPossessives,
}
