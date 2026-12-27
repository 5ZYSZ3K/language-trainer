import { CZECH_WORD_FACTS } from '../word/word-facts.cs'
import { definitionsJoin } from './join'

/** The Czech words from definitions, by Wikislovník. */
export const czechWordsFromDefinitions = definitionsJoin({
  language: 'cs',
  source: 'wiktionary',
  facts: CZECH_WORD_FACTS,
  definitions: { language: 'cs', source: 'wiktionary', file: 'definitions' },
})
