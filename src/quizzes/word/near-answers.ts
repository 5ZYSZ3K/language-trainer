import { isCorrect } from '../../core/matching'
import type { WordFacts } from './word-facts'
import { withAndWithoutParticle, withoutParticle, type WordRules } from './word-rules'

/** How a near answer is close to the word. Each has its reply in the quiz's texts (`near.<id>`). */
export type NearAnswer = 'missing-particle' | 'aspect-partner' | 'other-form' | 'synonym'

/**
 * How `typed`, which is not a right answer (the caller has checked that first), is close to `word`; undefined if it is
 * not. It is read by the matching rules. A word that is close in several ways gets the reply that says most about the
 * word itself, in this order: the verb without its particle, its aspect partner, another form of the word, a synonym.
 */
export function nearAnswerOf({ prompt, forms, synonyms, aspectPartners }: WordFacts, typed: string, rules: WordRules): NearAnswer | undefined {
  if (rules.particleOf(prompt) !== '' && isCorrect(typed, [withoutParticle(prompt, rules)])) return 'missing-particle'
  if (isCorrect(typed, aspectPartners)) return 'aspect-partner'
  // The data has a reflexive verb's forms without the particle; the learner may type it.
  if (isCorrect(typed, withAndWithoutParticle(prompt, forms, rules))) return 'other-form'
  return isCorrect(typed, synonyms) ? 'synonym' : undefined
}
