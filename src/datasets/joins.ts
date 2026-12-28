import { czechAdjectivesWithNouns, czechDemonstrativesWithNouns, czechPersonalPronouns, czechPossessivesWithNouns } from '../quizzes/sentence/joins.cs'
import { czechWordsFromDefinitions } from '../quizzes/word-from-definitions/join.cs'
import { germanWordsFromDefinitions } from '../quizzes/word-from-definitions/join.de'
import { czechWordsFromSentences } from '../quizzes/word-from-sentences/join.cs'
import { germanWordsFromSentences } from '../quizzes/word-from-sentences/join.de'
import type { Join } from './join'

/** The joins, one for each dataset a source provides with `joined` delivery. To add one: write its join and add it here. */
export const JOINS: readonly Join[] = [
  czechAdjectivesWithNouns,
  czechDemonstrativesWithNouns,
  czechPersonalPronouns,
  czechPossessivesWithNouns,
  czechWordsFromDefinitions,
  czechWordsFromSentences,
  germanWordsFromDefinitions,
  germanWordsFromSentences,
]
