import { pick } from '../adjective-noun-declension/sentence-draw'
import { GOVERNING_CASES, type GoverningCase, type SentenceNounItem } from '../adjective-noun-declension/sentence-items'
import { TwoFieldSentencePage, type SentencePageHost, type TwoFieldSentenceRules } from '../adjective-noun-declension/sentence-page'
import type { PossessiveNounItem } from './items'
import type { PossessiveRemark, PossessiveTable } from './tables'

/** The meter of each field, in field order (the pronoun, then the noun), and the meter of whole sentences. */
export const FIELD_METERS = ['pronouns', 'nouns'] as const
export const SENTENCE_METER = 'sentences'

export interface PossessivePageDeps extends SentencePageHost {
  readonly items: readonly PossessiveNounItem[]
  readonly table: PossessiveTable
}

/**
 * The pronouns a sentence in `caseId` may ask, in the table's order: all of them, but in the nominative none whose
 * possessor is the sentence's subject, since its subject is `to` (`To je můj advokát`, never `svůj`).
 */
const pronounsIn = (table: PossessiveTable, caseId: GoverningCase): readonly string[] =>
  caseId === 'nom' ? table.pronouns.filter((pronoun) => !table.possessorIsSubject.includes(pronoun)) : table.pronouns

/**
 * The rules of possessives with nouns: a possessive pronoun in the first blank, drawn uniformly among those the round's
 * case allows (see pronounsIn) and shown in its base form (`svůj`), its variants the table's for the round's case and
 * number and the noun's gender (its plural gender in the plural); every case but the vocative, which the table does not
 * have.
 */
export const possessiveRules = (table: PossessiveTable): TwoFieldSentenceRules<SentenceNounItem, 'pronoun', GoverningCase, PossessiveRemark> => ({
  kind: 'pronoun',
  cases: GOVERNING_CASES,
  baseForm: (_noun, caseId, random) => pick(pronounsIn(table, caseId), random),
  acceptedForms: (pronoun, form) => table.forms(pronoun, form),
})

/**
 * The page of possessives with nouns without its DOM: the page of a sentence quiz of two fields (see
 * TwoFieldSentencePage) with a possessive pronoun in the first blank, its variants from the language's table, in every
 * case but the vocative. A wrong pronoun field's answer line has a chip after each form with remarks (`mí`, less common).
 */
export class PossessivePage extends TwoFieldSentencePage<SentenceNounItem, 'pronoun', GoverningCase, PossessiveRemark> {
  constructor({ table, ...deps }: PossessivePageDeps) {
    super({ ...deps, rules: possessiveRules(table), meters: { fields: FIELD_METERS, sentence: SENTENCE_METER } })
  }
}
