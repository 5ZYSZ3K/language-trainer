/** How a text is read as words. */
import { JOINED_WORDS } from '../../src/quizzes/word/blank'

/** The words of `text` in lower case: one with a hyphen as a whole and part by part. */
export const wordsIn = (text: string): string[] => writtenWordsIn(text).map((word) => word.toLowerCase())

/** The same words as they are written. */
export const writtenWordsIn = (text: string): string[] => (text.match(JOINED_WORDS) ?? []).flatMap((word) => (word.includes('-') ? [word, ...word.split('-')] : [word]))
