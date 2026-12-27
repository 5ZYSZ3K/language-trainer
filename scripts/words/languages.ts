import { czechWordLanguage } from './cs'
import { germanWordLanguage } from './de'
import type { WordLanguage } from './language'

/**
 * The learned languages whose word quizzes have data, by language id. To add one: write what it brings (a WordLanguage) and
 * add it here, and its npm script (`tsx scripts/make-word-quizzes.ts <id>`).
 */
export const WORD_LANGUAGES: Readonly<Record<string, WordLanguage>> = { cs: czechWordLanguage, de: germanWordLanguage }
