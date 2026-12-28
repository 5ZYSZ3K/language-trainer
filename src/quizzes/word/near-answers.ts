import { isCorrect } from '../../core/matching'
import { lacksDefiniteArticle, readTypedNoun } from './nouns'
import type { WordFacts } from './word-facts'
import { withAndWithoutParticle, withoutParticle, type WordRules } from './word-rules'

/** How a near answer is close to the word. Each has its reply in the quiz's texts (`near.<id>`). */
export type NearAnswer = 'missing-particle' | 'missing-separable-prefix' | 'missing-definite-article' | 'aspect-partner' | 'other-form' | 'synonym'

/**
 * How `typed`, which is not a right answer (the caller has checked that first), is close to `word`; undefined if it is
 * not. It is read by the matching rules. A word that is close in several ways gets the reply that says most about the
 * word itself, in this order: the verb without its particle, the noun without its definite article, the verb's aspect
 * partner, another form of the word, a synonym. A noun with a definite or indefinite article that it does not have is none of them.
 */
export function nearAnswerOf(word: WordFacts, typed: string, rules: WordRules): NearAnswer | undefined {
  const { prompt, forms, synonyms, aspectPartners } = word
  if (rules.particleOf(prompt) !== '' && isCorrect(typed, [withoutParticle(prompt, rules)])) return 'missing-particle'
  if (lacksDefiniteArticle(word, typed, rules)) return 'missing-definite-article'
  const read = readTypedNoun(word, typed, rules)
  if (!read) return undefined
  if (isCorrect(typed, aspectPartners)) return 'aspect-partner'
  // The data has a reflexive verb's forms without the particle; the learner may type it.
  if (isCorrect(read.asForm, withAndWithoutParticle(prompt, forms, rules))) return 'other-form'
  return isCorrect(typed, synonyms) || isCorrect(read.asOtherWord, synonyms) ? 'synonym' : undefined
}
