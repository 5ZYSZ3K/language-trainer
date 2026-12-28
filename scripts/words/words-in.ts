/** How a text is read as words. */
import { JOINED_WORDS, type PlacedWord } from '../../src/quizzes/word/blank'

/** The words of `text`: one with a hyphen as a whole and part by part. */
export const placedWordsIn = (text: string): PlacedWord[] =>
  [...text.matchAll(JOINED_WORDS)].flatMap(({ 0: whole, index }) => {
    const at = (written: string, start: number): PlacedWord => ({ written, start, end: start + written.length })
    if (!whole.includes('-')) return [at(whole, index)]
    let start = index
    const parts = whole.split('-').map((part) => {
      const placed = at(part, start)
      start = placed.end + 1
      return placed
    })
    return [at(whole, index), ...parts]
  })

/** The same words in lower case. */
export const wordsIn = (text: string): string[] => placedWordsIn(text).map(({ written }) => written.toLowerCase())
