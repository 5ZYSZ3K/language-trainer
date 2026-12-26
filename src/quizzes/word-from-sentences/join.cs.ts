import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import type { Pool } from '../../datasets/pool'
import type { WordFacts } from '../word/word-facts'
import { factsByWord, factsOfAsked, WORD_FACTS } from '../word/word-facts.cs'
import type { SentenceWord } from './items'

export const CZECH_WORDS_FROM_SENTENCES: Pool = { language: 'cs', source: 'tatoeba', quizType: 'word-from-sentences' }

/** The example sentences of each word the quiz asks: Tatoeba's text, under its licence. */
export const EXAMPLE_SENTENCES: JoinFile = { language: 'cs', source: 'tatoeba', file: 'example-sentences' }
/** The forms of the synonyms and aspect partners of those words, only of words that are not in the facts. */
export const OTHER_FORMS: JoinFile = { language: 'cs', source: 'wiktionary', file: 'other-forms' }

/** One word of the file of sentences. */
export type WordSentences = Pick<SentenceWord, 'prompt' | 'sentences'>
/** One word of the file of other forms. It has at least one form. */
export type OtherForms = Pick<WordFacts, 'prompt' | 'forms'>

/**
 * The dataset of words from sentences: each word's facts with its sentences, and with the forms of its synonyms and
 * aspect partners, from the facts or from the other forms. One without known forms is left out.
 */
export const czechWordsFromSentences: Join = {
  pool: CZECH_WORDS_FROM_SENTENCES,
  datasets: [],
  files: [WORD_FACTS, OTHER_FORMS, EXAMPLE_SENTENCES],
  lists: [],
  make(inputs): SentenceWord[] {
    const facts = factsByWord(inputs)
    const others = new Map((inputs.datasets[joinFileKey(OTHER_FORMS)] as readonly OtherForms[]).map(({ prompt, forms }) => [prompt, forms]))
    const formsOf = (word: string) => facts.get(word)?.forms ?? others.get(word) ?? []
    return (inputs.datasets[joinFileKey(EXAMPLE_SENTENCES)] as readonly WordSentences[]).map(({ prompt, sentences }) => {
      const word = factsOfAsked(prompt, facts)
      const known = [...word.synonyms, ...word.aspectPartners].map((other) => [other, formsOf(other)] as const).filter(([, forms]) => forms.length > 0)
      return { ...word, synonymAndPartnerForms: Object.fromEntries(known), sentences }
    })
  },
}
