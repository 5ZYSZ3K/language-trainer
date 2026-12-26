import { czechAdjectivesCheck } from './adjective-noun-declension'
import type { JoinCheck } from './check'
import { czechDemonstrativesCheck } from './demonstrative-noun-declension'
import { czechPersonalPronounsCheck } from './personal-pronoun-declension'
import { czechPossessivesCheck } from './possessive-noun-declension'
import { czechWordsFromDefinitionsCheck } from './word-from-definitions'
import { czechWordsFromSentencesCheck } from './word-from-sentences'

/** What check-data checks of each join (`JOINS` in src/datasets/joins.ts): one check per join. To add one: write it and add it here. */
export const JOIN_CHECKS: readonly JoinCheck[] = [
  czechAdjectivesCheck,
  czechDemonstrativesCheck,
  czechPersonalPronounsCheck,
  czechPossessivesCheck,
  czechWordsFromDefinitionsCheck,
  czechWordsFromSentencesCheck,
]
