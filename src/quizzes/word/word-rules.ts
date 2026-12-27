import { czechWordRules } from './word-rules.cs'

/**
 * A learned language's own rules for the word quizzes: its reflexive particles, for a language that writes them after the
 * verb in its dictionary form (Czech `bát se`). The data has such a verb's other forms without the particle.
 */
export interface WordRules {
  /** Its particles, as the reply to a verb typed without its own names them (`se / si`); an empty text if it has none. */
  readonly particles: string
  /** The particle that ends a dictionary form, with the space before it, or an empty text if it has none. */
  particleOf(prompt: string): string
}

/** A dictionary form without its particle, as a text and the data's other forms have it. */
export const withoutParticle = (prompt: string, rules: WordRules): string => prompt.slice(0, prompt.length - rules.particleOf(prompt).length)

/** `forms`, which have no particle, and if `prompt` has one, each of them with it too: the learner may type either. */
export function withAndWithoutParticle(prompt: string, forms: readonly string[], rules: WordRules): string[] {
  const particle = rules.particleOf(prompt)
  return particle === '' ? [...forms] : [...forms, ...forms.map((form) => form + particle)]
}

/** The rules of each learned language, by language id. A pool of a word quiz needs those of its language (a test checks that every provided pool has them). */
export const WORD_RULES: Readonly<Partial<Record<string, WordRules>>> = {
  cs: czechWordRules,
}

/** The rules of a learned language that a word quiz is provided for. */
export function wordRulesOf(language: string): WordRules {
  const rules = WORD_RULES[language]
  if (!rules) throw new Error(`The language ${language} has no rules for the word quizzes.`)
  return rules
}
