/** What German brings to the word quizzes: its lists, its export, and how it is read. */
import { germanWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.de'
import type { WordLanguage } from './language'
import { germanEntries } from './wiktionary.de'

export const germanWordLanguage: WordLanguage = {
  command: 'npm run make:de:word-quizzes',
  vocabulary: ['nouns', 'verbs', 'adjectives', 'adverbs'].map((part) => `de/vocabulary/${part}.txt`),
  particles: 'de/vocabulary/adverbs.txt',
  changes: 'de/vocabulary/word-quiz-changes.json',
  /** The German edition: its entries of every language. It is kept under another name than the published one, which the Czech edition's has too. */
  dictionary: { file: 'dewiktionary-raw-wiktextract-data.jsonl.gz', url: 'https://kaikki.org/dewiktionary/raw-wiktextract-data.jsonl.gz' },
  entries: germanEntries,
  definitions: germanWordsFromDefinitions,
}
