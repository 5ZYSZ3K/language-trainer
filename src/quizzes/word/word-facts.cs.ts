import type { JoinFile } from '../../datasets/join'

/**
 * What the two Wiktionaries say of each word that a Czech word quiz may ask, each word once. The join of every such quiz
 * reads it, and each quiz has its own words in a file of its own (ADR 3).
 */
export const CZECH_WORD_FACTS: JoinFile = { language: 'cs', source: 'wiktionary', file: 'word-facts' }
