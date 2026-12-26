import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import type { Pool } from '../../datasets/pool'
import type { SentenceWord, SentenceWordFacts } from './items'

export const CZECH_WORDS_FROM_SENTENCES: Pool = { language: 'cs', source: 'tatoeba', quizType: 'word-from-sentences' }

/** The example sentences of each word: Tatoeba's text, under its licence. */
export const EXAMPLE_SENTENCES: JoinFile = { language: 'cs', source: 'tatoeba', file: 'example-sentences' }
/** What the two Wiktionaries say of the same words, under theirs. */
export const SENTENCE_WORDS: JoinFile = { language: 'cs', source: 'wiktionary', file: 'example-sentence-words' }

/** One word of the file of sentences. */
export type WordSentences = Pick<SentenceWord, 'prompt' | 'sentences'>

/** The dataset of words from sentences: each word's facts with its sentences. The two have different licences, hence two files. */
export const czechWordsFromSentences: Join = {
  pool: CZECH_WORDS_FROM_SENTENCES,
  datasets: [],
  files: [EXAMPLE_SENTENCES, SENTENCE_WORDS],
  lists: [],
  make({ datasets }): SentenceWord[] {
    const facts = new Map((datasets[joinFileKey(SENTENCE_WORDS)] as readonly SentenceWordFacts[]).map((word) => [word.prompt, word]))
    return (datasets[joinFileKey(EXAMPLE_SENTENCES)] as readonly WordSentences[]).map(({ prompt, sentences }) => {
      const word = facts.get(prompt)
      if (!word) throw new Error(`"${prompt}" has sentences, but no facts`)
      return { ...word, sentences }
    })
  },
}
