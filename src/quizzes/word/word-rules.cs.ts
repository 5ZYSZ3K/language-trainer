import type { WordRules } from './word-rules'

/** A Czech reflexive verb's particle, at the end of its dictionary form (`bát se`), with the space before it. */
const PARTICLE = / (?:se|si)$/

/** The Czech rules of the word quizzes. */
export const czechWordRules: WordRules = {
  particles: 'se / si',
  particleOf: (prompt) => PARTICLE.exec(prompt)?.[0] ?? '',
}
