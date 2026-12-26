import { adjectiveNounDeclension } from './adjective-noun-declension'
import { demonstrativeNounDeclension } from './demonstrative-noun-declension'
import { nounDeclension } from './noun-declension'
import { numerals } from './numerals'
import { personalPronounDeclension } from './personal-pronoun-declension'
import { possessiveNounDeclension } from './possessive-noun-declension'
import { verbPresentTense } from './verb-present-tense'
import { wordFromDefinitions } from './word-from-definitions'
import { wordFromSentences } from './word-from-sentences'
import type { QuizType } from './quiz-type'

export { QUIZ_GROUPS, type QuizGroup, type QuizGroupId } from './groups'
export type { Meter, QuizHost, QuizInstance, QuizSettings, QuizType } from './quiz-type'

/** The quiz types. To add one: create its folder and add it here. */
export const QUIZ_TYPES: readonly QuizType<unknown>[] = [verbPresentTense, nounDeclension, numerals, adjectiveNounDeclension, demonstrativeNounDeclension, personalPronounDeclension, possessiveNounDeclension, wordFromDefinitions, wordFromSentences]
