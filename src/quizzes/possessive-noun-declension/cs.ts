import { CZECH_GENDERS, czechKeysOf } from '../adjective-noun-declension/grammar-keys.cs'
import { possessivePronoun, type PossessivePronoun } from './possessive-pronouns'
import type { PossessiveRemark, PossessiveTable, PossessiveVariant } from './tables'

// The owner's table (possessive-pronouns.ts) is used as it is; the keys the sentence quizzes share (grammar-keys.cs.ts)
// adapt it to the quiz's neutral ids, so a case, number or gender it lacks is a compile error, and so is a remark of its
// that the quiz has no chip for (see TableVariant). It has no vocative, and neither has the quiz.

/** The pronouns of the owner's table, in the handout's order. */
const PRONOUNS: readonly PossessivePronoun[] = ['můj', 'tvůj', 'svůj']

/** A variant as the table writes it: its value alone, or its value with its remarks. */
type TableVariant = string | { readonly value: string; readonly remarks: readonly PossessiveRemark[] }

const variantOf = (variant: TableVariant): PossessiveVariant =>
  typeof variant === 'string' ? { value: variant } : { value: variant.value, remarks: [...variant.remarks] }

/** `pronoun` as a pronoun of the owner's table; throws for one it does not have. */
function pronounOf(pronoun: string): PossessivePronoun {
  if (!(PRONOUNS as readonly string[]).includes(pronoun)) throw new Error(`unknown possessive pronoun ${JSON.stringify(pronoun)}`)
  return pronoun as PossessivePronoun
}

/**
 * Czech `můj`, `tvůj`, `svůj`. In the plural each agrees with the noun's plural gender, if it has one (`mé / moje děti`
 * for `dítě`, which is neuter).
 */
export const czechPossessives: PossessiveTable = {
  pronouns: PRONOUNS,
  possessorIsSubject: ['svůj'],
  genders: CZECH_GENDERS,
  forms(pronoun, form) {
    const { grammarCase, grammarNumber, grammarGender } = czechKeysOf(form)
    const variants: readonly TableVariant[] = possessivePronoun(pronounOf(pronoun), grammarCase, grammarNumber, grammarGender)
    return variants.map(variantOf)
  },
}
