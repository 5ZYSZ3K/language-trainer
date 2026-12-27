import { WORD_FACTS } from '../word/word-facts.cs'
import { czechWordRules } from '../word/word-rules.cs'
import { sentencesJoin } from './join'

/** The Czech words from sentences: Tatoeba's text, kept under its licence, with Wikislovník's facts and other forms. */
export const czechWordsFromSentences = sentencesJoin({
  language: 'cs',
  source: 'tatoeba',
  facts: WORD_FACTS,
  otherForms: { language: 'cs', source: 'wiktionary', file: 'other-forms' },
  sentences: { language: 'cs', source: 'tatoeba', file: 'example-sentences' },
  rules: czechWordRules,
})
