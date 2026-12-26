import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import type { Pool } from '../../datasets/pool'
import { factsByWord, factsOfAsked, WORD_FACTS } from '../word/word-facts.cs'
import { PARTS_OF_SPEECH } from '../word/word-facts'
import { meaningsToShow, type DefinedWord } from './items'

export const CZECH_WORDS_FROM_DEFINITIONS: Pool = { language: 'cs', source: 'wiktionary', quizType: 'word-from-definitions' }

/** Every meaning of each word that Wikislovník has one of, but for those that the owner keeps out of the quiz. */
export const DEFINITIONS: JoinFile = { language: 'cs', source: 'wiktionary', file: 'definitions' }

/** One word of the file of definitions. */
export type WordDefinitions = Pick<DefinedWord, 'prompt' | 'meanings'>

/**
 * The dataset of words from definitions: each word's facts with the meanings that the quiz shows, without the words that
 * it does not ask (see `meaningsToShow`). A word's parts of speech are those of these meanings, since the facts also have
 * one that the word has no such meaning as.
 */
export const czechWordsFromDefinitions: Join = {
  pool: CZECH_WORDS_FROM_DEFINITIONS,
  datasets: [],
  files: [WORD_FACTS, DEFINITIONS],
  lists: [],
  make(inputs): DefinedWord[] {
    const facts = factsByWord(inputs)
    return (inputs.datasets[joinFileKey(DEFINITIONS)] as readonly WordDefinitions[]).flatMap(({ prompt, meanings: all }) => {
      const word = factsOfAsked(prompt, facts)
      const meanings = meaningsToShow(word, all)
      const partsOfSpeech = PARTS_OF_SPEECH.filter((part) => meanings.some(({ partOfSpeech }) => partOfSpeech === part))
      return meanings.length > 0 ? [{ ...word, partsOfSpeech, meanings }] : []
    })
  },
}
