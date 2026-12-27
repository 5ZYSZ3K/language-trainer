import type { WordRules } from './word-rules'

/** The German rules of the word quizzes: a reflexive verb is known by its plain infinitive (`freuen`), so no dictionary form ends in a particle. */
export const germanWordRules: WordRules = {
  particles: '',
  particleOf: () => '',
  pronoun: 'sich',
}
