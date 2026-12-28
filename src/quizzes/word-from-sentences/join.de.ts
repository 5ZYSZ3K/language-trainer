import { GERMAN_WORD_FACTS } from '../word/word-facts.de'
import { sentencesJoin } from './join'

/** The German words from sentences: Tatoeba's text, kept under its licence, with the German Wiktionary's facts, other forms and inflection. */
export const germanWordsFromSentences = sentencesJoin({
  language: 'de',
  source: 'tatoeba',
  facts: GERMAN_WORD_FACTS,
  otherForms: { language: 'de', source: 'dewiktionary', file: 'other-forms' },
  inflection: { language: 'de', source: 'dewiktionary', file: 'inflection' },
  sentences: { language: 'de', source: 'tatoeba', file: 'example-sentences' },
})
