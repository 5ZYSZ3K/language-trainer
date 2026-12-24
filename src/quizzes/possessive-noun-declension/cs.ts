import { CZECH_GENDERS, czechKeysOf } from '../adjective-noun-declension/grammar-keys.cs'
import { variantOf, type TableVariant } from '../adjective-noun-declension/sentence-page'
import { possessivePronoun, type GrammarCase, type GrammarGender, type GrammarNumber, type PossessivePronoun } from './possessive-pronouns'
import type { PossessiveRemark, PossessiveTable } from './tables'

// The owner's table (possessive-pronouns.ts) is used as it is; the keys the sentence quizzes share (grammar-keys.cs.ts)
// adapt it to the quiz's neutral ids, so a case, number or gender it lacks is a compile error (see TableKeys), and so is
// a remark of its that the quiz has no chip for (see TableVariant). It has no vocative, and neither has the quiz.

/** The keys the owner's table looks a form up by, typed by the table's own: its case, its number and its gender. */
interface TableKeys {
  readonly grammarCase: GrammarCase
  readonly grammarNumber: GrammarNumber
  readonly grammarGender: GrammarGender
}

/** The pronouns of the owner's table, in the handout's order. */
const PRONOUNS: readonly PossessivePronoun[] = ['můj', 'tvůj', 'svůj']

/**
 * `pronoun` as a pronoun of the owner's table; throws for one it does not have. The quiz hands the table a pronoun by its
 * base form, a string, as a round keeps it: the table is one type for every learned language (POSSESSIVE_TABLES), so it
 * cannot name Czech's pronouns, and the sentence code shared by every quiz carries the first blank's word as a string.
 */
function pronounOf(pronoun: string): PossessivePronoun {
  if (!(PRONOUNS as readonly string[]).includes(pronoun)) throw new Error(`unknown possessive pronoun ${JSON.stringify(pronoun)}`)
  return pronoun as PossessivePronoun
}

/**
 * Czech `můj`, `tvůj`, `svůj`. In the plural each agrees with the noun's plural gender, if it has one (`mé / moje děti`
 * for `dítě`, which is neuter), and in the instrumental plural with a dual form of the noun in its dual form (`mýma
 * nohama`).
 */
export const czechPossessives: PossessiveTable = {
  pronouns: PRONOUNS,
  pronounsWithSubjectAsPossessor: ['svůj'],
  genders: CZECH_GENDERS,
  forms(pronoun, form) {
    const { grammarCase, grammarNumber, grammarGender }: TableKeys = czechKeysOf(form)
    const variants: readonly TableVariant<PossessiveRemark>[] = possessivePronoun(pronounOf(pronoun), grammarCase, grammarNumber, grammarGender, form.dual)
    return variants.map(variantOf)
  },
}
