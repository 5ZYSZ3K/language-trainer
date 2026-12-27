import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import { vocabularyListsOf, withCommonness } from '../word/commonness'
import { factsByWord, factsOfWord, PARTS_OF_SPEECH } from '../word/word-facts'
import { wordRulesOf, type WordRules } from '../word/word-rules'
import { meaningsToShow, type DefinedWord } from './items'

/** One word of a file of definitions. */
export type WordDefinitions = Pick<DefinedWord, 'prompt' | 'meanings'>

/** What the words from definitions of one learned language are joined from. */
export interface DefinitionsJoinParts {
  readonly language: string
  /** The id of the source that provides the pool. */
  readonly source: string
  /** The words' facts. */
  readonly facts: JoinFile
  /** Every meaning of each word that the source has one of, but for those that the owner keeps out of the quiz. */
  readonly definitions: JoinFile
}

/** The join of the words from definitions of one learned language, with its parts and the language's rules, which its check reads too. */
export interface DefinitionsJoin extends Join {
  readonly parts: DefinitionsJoinParts
  readonly rules: WordRules
}

/**
 * The dataset of words from definitions: each word's facts and its commonness, by the vocabulary, among the words it holds, with the meanings that the quiz shows, without the words that
 * it does not ask (see `meaningsToShow`). A word's parts of speech are those of these meanings, since the facts also have
 * one that the word has no such meaning as.
 * `rules` is an argument so that a language can be tested without the registry.
 */
export const definitionsJoin = (parts: DefinitionsJoinParts, rules: WordRules = wordRulesOf(parts.language)): DefinitionsJoin => ({
  parts,
  rules,
  pool: { language: parts.language, source: parts.source, quizType: 'word-from-definitions' },
  datasets: [],
  files: [parts.facts, parts.definitions],
  lists: vocabularyListsOf(parts.language),
  make(inputs): DefinedWord[] {
    const facts = factsByWord(inputs, parts.facts)
    const words = (inputs.datasets[joinFileKey(parts.definitions)] as readonly WordDefinitions[]).flatMap(({ prompt, meanings: all }) => {
      const word = factsOfWord(prompt, facts)
      const meanings = meaningsToShow(word, all, rules)
      const partsOfSpeech = PARTS_OF_SPEECH.filter((part) => meanings.some(({ partOfSpeech }) => partOfSpeech === part))
      return meanings.length > 0 ? [{ ...word, partsOfSpeech, meanings }] : []
    })
    return withCommonness(words, inputs, vocabularyListsOf(parts.language))
  },
})
