/** The word family of an answer, which words from sentences passes over a sentence by, and how a text is read as words. */
import { JOINED_WORDS } from '../../src/quizzes/word/blank'
import { FUNCTION_WORDS, hasStem, holdsStem, isMadeOfParticiple, startsWithStem, stemOf } from './word-family.cs'
import type { Dictionary } from './wiktionary'

/** The words of `text` in lower case: one with a hyphen as a whole and part by part. */
export const wordsIn = (text: string): string[] => writtenWordsIn(text).map((word) => word.toLowerCase())

/** The same words as they are written. */
export const writtenWordsIn = (text: string): string[] => (text.match(JOINED_WORDS) ?? []).flatMap((word) => (word.includes('-') ? [word, ...word.split('-')] : [word]))

/**
 * The test for `answer`'s word family, by which words from sentences passes over a sentence with another word of it. In
 * definitions only the forms of the answer are blanked: blanking the whole family left clues that nobody could solve
 * (`příslušník ___ národa` for `Fin`), see docs/research/censoring-and-guessing.md. The test says whether a word is a form
 * of the answer or of a word that Wikislovník relates to it, or shares a stem with the answer (either may hold the
 * other's, after a prefix or in a compound), or starts with the stem of a related word (`srbské` for `Srb`, by
 * `Srbsko`). A word may be negated (`nehrát`) or made of a participle (`hrající`), which the entries list no forms for. A
 * word with a grammatical role only counts just as a form of the answer, and one with a hyphen just as a form or by a
 * stem with a hyphen: its parts are words of their own.
 */
export function wordFamily(answer: string, dictionary: Dictionary): (word: string) => boolean {
  const own = dictionary.formsOf(answer)
  const relatedWords = dictionary.relatedTo(answer)
  const all = [own, ...relatedWords.map((word) => dictionary.formsOf(word))]
  const stem = stemOf(answer)
  // A stem of three letters is too short to go by when the word is only related.
  const relatedStems = relatedWords.map(stemOf).filter((other) => other !== undefined && !other.open)

  const isForm = (word: string) => all.some(({ forms }) => forms.has(word))
  return (word) => {
    const lower = word.toLowerCase()
    if (own.forms.has(lower)) return true
    if (FUNCTION_WORDS.has(lower)) return false
    if (lower.includes('-')) return isForm(lower) || (stem !== undefined && stem.sounds[0].includes('-') && hasStem(lower, stem))
    const negated = /^ne(...+)$/.exec(lower)?.[1]
    if ([lower, negated].some((form) => form !== undefined && (isForm(form) || all.some(({ participles }) => isMadeOfParticiple(form, participles))))) return true
    return holdsStem(answer, lower) || (stem !== undefined && hasStem(lower, stem)) || relatedStems.some((other) => startsWithStem(lower, other!))
  }
}
