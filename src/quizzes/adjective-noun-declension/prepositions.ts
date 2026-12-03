import { czechPrepositions } from './prepositions.cs'

/**
 * A learned language's preposition rule: the form a preposition takes before a word. The data keeps a preposition in
 * one form (Czech: a non-syllabic preposition in its non-syllabic form, `s`, and a syllabic preposition in its form
 * without e, `od`); the page of every sentence quiz picks its form for each sentence (`se sýrem`, `s obědem`, `ode dne`).
 */
export interface PrepositionRule {
  /**
   * `preposition`, as the data keeps it, in the form a sentence writes it right before `word`, the word after it in the
   * sentence as it should read: one form, or both where either is right, as the language writes them (Czech `v(e)`,
   * `od(e)`).
   */
  formBefore(preposition: string, word: string): string
}

/** A verb's `preposition`, if it has one, in the form `rule` gives it before `word` (see PrepositionRule.formBefore). */
export const prepositionFormBefore = (rule: PrepositionRule, preposition: string | undefined, word: string): string | undefined =>
  preposition === undefined ? undefined : rule.formBefore(preposition, word)

/**
 * The preposition rule of each learned language, by language id. A pool of a sentence quiz needs one for its language (a
 * test checks that every provided pool has one); without it the quiz asks nothing and shows only its help.
 */
export const PREPOSITION_RULES: Readonly<Partial<Record<string, PrepositionRule>>> = {
  cs: czechPrepositions,
}
