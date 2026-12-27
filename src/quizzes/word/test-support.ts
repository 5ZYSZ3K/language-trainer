import type { WordRules } from './word-rules'

/**
 * The rules of a made-up learned language, `qq`: its verbs may end in the particle `ka` (`lomi ka`), which no Czech one
 * does. The tests run it through the code that the word quizzes share, to see that nothing Czech is left there.
 */
export const madeUpRules: WordRules = {
  particles: 'ka',
  particleOf: (prompt) => (prompt.endsWith(' ka') ? ' ka' : ''),
}
