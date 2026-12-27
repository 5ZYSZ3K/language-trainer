import type { WordRules } from './word-rules'

/**
 * The German rules of the word quizzes: a reflexive verb is known by its plain infinitive (`freuen`), so no dictionary form
 * ends in a particle, and a noun is learned with its article.
 */
export const germanWordRules: WordRules = {
  particles: '',
  particleOf: () => '',
  pronoun: 'sich',
  articles: {
    definite: { masculine: 'der', feminine: 'die', neuter: 'das' },
    indefinite: { masculine: 'ein', feminine: 'eine', neuter: 'ein' },
    plural: 'die',
    also: 'auch',
  },
}
