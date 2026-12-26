/** The committed files that the data of the Czech word quizzes is made from, the command that makes it, and how the vocabulary is read. */
import { parseList } from '../../scraper/list'

/** The vocabulary's files below lists/ whose words a word quiz asks; the others are not read. */
export const CZECH_VOCABULARY = ['nouns', 'verbs', 'adjectives', 'adverbs'].map((part) => `cs/vocabulary/${part}.txt`)

/**
 * The file written by hand, below lists/ (see changes.ts). It is a folder deeper than the lists that a join reads, which
 * are bundled into the page.
 */
export const CZECH_CHANGES = 'cs/vocabulary/word-quiz-changes.json'

/** The crude and grim words that no example sentence may have, below lists/. Nothing bundles it either. */
export const CZECH_CRUDE_WORDS = 'cs/vocabulary/word-quiz-crude-words.txt'

/** The npm script that makes the data of the word quizzes. */
export const MAKE_WORD_QUIZZES = 'npm run make:cs:word-quizzes'

/** The words of the vocabulary, each once, from the text of its files (`lists`, by path below lists/); `missing` gets the files that are not there. */
export function vocabularyWords(lists: Readonly<Record<string, string>>, missing: string[] = []): string[] {
  return [
    ...new Set(
      CZECH_VOCABULARY.flatMap((path) => {
        const text = lists[path]
        if (text === undefined) missing.push(path)
        return parseList(text ?? '')
      }),
    ),
  ]
}
