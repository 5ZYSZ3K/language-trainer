import { isCorrect } from '../../core/matching'
import type { WordFacts } from './word-facts'

/** How a near answer is close to the word. Each has its reply in the quiz's texts (`near.<id>`). */
export type NearAnswer = 'missing-particle' | 'aspect-partner' | 'other-form' | 'synonym'

/** A reflexive verb's particle, at the end of its dictionary form (`bát se`), with the space before it. */
const PARTICLE = / (?:se|si)$/

/**
 * How `typed`, which is not a right answer (the caller has checked that first), is close to `word`; undefined if it is
 * not. It is read by the matching rules. A word that is close in several ways gets the reply that says most about the
 * word itself, in this order: the verb without its particle, its aspect partner, another form of the word, a synonym.
 */
export function nearAnswerOf({ prompt, forms, synonyms, aspectPartners }: WordFacts, typed: string): NearAnswer | undefined {
  const particle = PARTICLE.exec(prompt)?.[0]
  if (particle !== undefined && isCorrect(typed, [prompt.slice(0, -particle.length)])) return 'missing-particle'
  if (isCorrect(typed, aspectPartners)) return 'aspect-partner'
  // The data has a reflexive verb's forms without the particle; the learner may type it.
  if (isCorrect(typed, forms) || (particle !== undefined && isCorrect(typed, forms.map((form) => form + particle)))) return 'other-form'
  return isCorrect(typed, synonyms) ? 'synonym' : undefined
}
