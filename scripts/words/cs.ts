/** What Czech brings to the word quizzes: its lists, its exports, and how they are read. */
import { czechWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.cs'
import { czechWordsFromSentences } from '../../src/quizzes/word-from-sentences/join.cs'
import type { WordLanguage } from './language'
import { aspectPartnersOf, czechEntries } from './wiktionary.cs'
import { negatedBy, wordFamily } from './word-family.cs'

export const czechWordLanguage: WordLanguage = {
  command: 'npm run make:cs:word-quizzes',
  vocabulary: ['nouns', 'verbs', 'adjectives', 'adverbs'].map((part) => `cs/vocabulary/${part}.txt`),
  changes: 'cs/vocabulary/word-quiz-changes.json',
  /** Wikislovník: the entries of the Czech edition, of every language. */
  dictionary: { file: 'raw-wiktextract-data.jsonl.gz', url: 'https://kaikki.org/cswiktionary/raw-wiktextract-data.jsonl.gz' },
  entries: czechEntries,
  aspectPartners: {
    /** The Czech entries of the English edition. */
    export: { file: 'kaikki.org-dictionary-Czech.jsonl', url: 'https://kaikki.org/dictionary/Czech/kaikki.org-dictionary-Czech.jsonl' },
    partnersOf: aspectPartnersOf,
  },
  definitions: czechWordsFromDefinitions,
  sentences: {
    join: czechWordsFromSentences,
    export: { file: 'ces_sentences_detailed.tsv.bz2', url: 'https://downloads.tatoeba.org/exports/per_language/ces/ces_sentences_detailed.tsv.bz2' },
    code: 'ces',
    crudeWords: 'cs/vocabulary/word-quiz-crude-words.txt',
    negatedBy,
    wordFamily,
  },
}
