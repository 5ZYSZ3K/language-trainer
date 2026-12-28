/** What German brings to the word quizzes: its lists, its exports, and how they are read. */
import { germanWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.de'
import { germanWordsFromSentences } from '../../src/quizzes/word-from-sentences/join.de'
import type { WordLanguage } from './language'
import { oldSpelling, otherUses, splitParts, splitWords, wordFamily, wordInflectionOf } from './sentences.de'
import { germanEntries } from './wiktionary.de'

export const germanWordLanguage: WordLanguage = {
  command: 'npm run make:de:word-quizzes',
  particles: 'de/vocabulary/adverbs.txt',
  changes: 'de/vocabulary/word-quiz-changes.json',
  /** The German edition: its entries of every language. It is kept under another name than the published one, which the Czech edition's has too. */
  dictionary: { file: 'dewiktionary-raw-wiktextract-data.jsonl.gz', url: 'https://kaikki.org/dewiktionary/raw-wiktextract-data.jsonl.gz' },
  entries: germanEntries,
  definitions: germanWordsFromDefinitions,
  sentences: {
    join: germanWordsFromSentences,
    export: { file: 'deu_sentences_detailed.tsv.bz2', url: 'https://downloads.tatoeba.org/exports/per_language/deu/deu_sentences_detailed.tsv.bz2' },
    code: 'deu',
    crudeWords: 'de/vocabulary/word-quiz-crude-words.txt',
    wordFamily,
    otherUses,
    splitParts,
    splitWords,
    oldSpelling,
    wordInflectionOf,
  },
}
