import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import type { Pool } from '../../datasets/pool'
import { factsByWord, factsOfAsked, WORD_FACTS } from '../word/word-facts.cs'
import { PARTS_OF_SPEECH } from '../word/word-facts'
import type { DefinedWord } from './items'

export const CZECH_WORDS_FROM_DEFINITIONS: Pool = { language: 'cs', source: 'wiktionary', quizType: 'word-from-definitions' }

/** The meanings of each word the quiz asks. */
export const DEFINITIONS: JoinFile = { language: 'cs', source: 'wiktionary', file: 'definitions' }

/** One word of the file of definitions. */
export type WordDefinitions = Pick<DefinedWord, 'prompt' | 'meanings'>

/**
 * The dataset of words from definitions: each word's facts with its meanings. Its parts of speech are those of its
 * meanings, since the facts also have one that the word has no usable meaning as.
 */
export const czechWordsFromDefinitions: Join = {
  pool: CZECH_WORDS_FROM_DEFINITIONS,
  datasets: [],
  files: [WORD_FACTS, DEFINITIONS],
  lists: [],
  make(inputs): DefinedWord[] {
    const facts = factsByWord(inputs)
    return (inputs.datasets[joinFileKey(DEFINITIONS)] as readonly WordDefinitions[]).map(({ prompt, meanings }) => ({
      ...factsOfAsked(prompt, facts),
      partsOfSpeech: PARTS_OF_SPEECH.filter((part) => meanings.some(({ partOfSpeech }) => partOfSpeech === part)),
      meanings,
    }))
  },
}
