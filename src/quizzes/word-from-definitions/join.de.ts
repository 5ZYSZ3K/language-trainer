import { GERMAN_WORD_FACTS } from '../word/word-facts.de'
import { definitionsJoin } from './join'

/** The German words from definitions, by the German Wiktionary. */
export const germanWordsFromDefinitions = definitionsJoin({
  language: 'de',
  source: 'dewiktionary',
  facts: GERMAN_WORD_FACTS,
  definitions: { language: 'de', source: 'dewiktionary', file: 'definitions' },
})
