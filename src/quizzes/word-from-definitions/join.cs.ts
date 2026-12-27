import { WORD_FACTS } from '../word/word-facts.cs'
import { czechWordRules } from '../word/word-rules.cs'
import { definitionsJoin } from './join'

/** The Czech words from definitions, by Wikislovník. */
export const czechWordsFromDefinitions = definitionsJoin({
  language: 'cs',
  source: 'wiktionary',
  facts: WORD_FACTS,
  definitions: { language: 'cs', source: 'wiktionary', file: 'definitions' },
  rules: czechWordRules,
})
