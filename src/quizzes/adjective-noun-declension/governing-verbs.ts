import type { Category } from './categories'
import type { GoverningCase, Person } from './items'

/**
 * One governing verb of a learned language: a verb, with at most one preposition, that is always followed by one case.
 * Only the joins, the build and the report of the sentence quizzes read these (each learned language has its own module,
 * `governing-verbs.<id>.ts`); the page gets the verbs from the dataset.
 */
export interface GoverningVerb {
  /** A prompt of the verb dataset. */
  readonly verb: string
  /** A word the sentence puts before the verb form, which is then always in the third person (Czech `to`: `To je`). */
  readonly subject?: string
  readonly case: GoverningCase
  /**
   * Czech: a non-syllabic preposition, kept in its non-syllabic form (`v`, `s`, `k`, `z`), or a syllabic preposition,
   * kept in its form without e (`před`, `nad`, `pod`, `bez`, `od`, `přes`), whose form the page picks for each sentence
   * (`ve vodě`, `v obchodě`, `ode dne`, `od stolu`; see PrepositionRule), or one that never changes its form.
   */
  readonly preposition?: string
  /** The variant a sentence shows for a person, where the verb dataset's first variant is the wrong one. */
  readonly show?: Readonly<Partial<Record<Person, string>>>
  /**
   * The categories it fits, each once: a sentence has it only with a noun that has one of them (see verbFitsNoun).
   * Without the key it fits every noun, a noun with no category too; the key is never an empty list.
   */
  readonly categories?: readonly Category[]
}
