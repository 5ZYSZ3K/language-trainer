import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import { commonnessByWord, commonnessOfWord, vocabularyListsOf } from '../word/commonness'
import { factsByWord, factsOfWord, type WordFacts } from '../word/word-facts'
import { wordRulesOf, type WordRules } from '../word/word-rules'
import type { SentenceWord } from './items'

/** One word of a file of sentences. */
export type WordSentences = Pick<SentenceWord, 'prompt' | 'sentences'>
/** One word of a file of other forms. It has at least one form. */
export type OtherForms = Pick<WordFacts, 'prompt' | 'forms'>

/** What the words from sentences of one learned language are joined from. */
export interface SentencesJoinParts {
  readonly language: string
  /** The id of the source that provides the pool. */
  readonly source: string
  /** The words' facts. */
  readonly facts: JoinFile
  /** The forms of the synonyms and aspect partners of the words with sentences, only of words that are not in the facts. */
  readonly otherForms: JoinFile
  /** The example sentences of each word the quiz asks. */
  readonly sentences: JoinFile
}

/** The join of the words from sentences of one learned language, with its parts and the language's rules, which its check reads too. */
export interface SentencesJoin extends Join {
  readonly parts: SentencesJoinParts
  readonly rules: WordRules
}

/**
 * The dataset of words from sentences: each word's facts and its commonness, by the vocabulary, with its sentences, and with the forms of its synonyms and
 * aspect partners, from the facts or from the other forms. One without known forms is left out.
 * `rules` is an argument so that a language can be tested without the registry.
 */
export const sentencesJoin = (parts: SentencesJoinParts, rules: WordRules = wordRulesOf(parts.language)): SentencesJoin => ({
  parts,
  rules,
  pool: { language: parts.language, source: parts.source, quizType: 'word-from-sentences' },
  datasets: [],
  files: [parts.facts, parts.otherForms, parts.sentences],
  lists: vocabularyListsOf(parts.language),
  make(inputs): SentenceWord[] {
    const facts = factsByWord(inputs, parts.facts)
    const commonness = commonnessByWord(inputs, vocabularyListsOf(parts.language))
    const others = new Map((inputs.datasets[joinFileKey(parts.otherForms)] as readonly OtherForms[]).map(({ prompt, forms }) => [prompt, forms]))
    const formsOf = (word: string) => facts.get(word)?.forms ?? others.get(word) ?? []
    return (inputs.datasets[joinFileKey(parts.sentences)] as readonly WordSentences[]).map(({ prompt, sentences }) => {
      const word = factsOfWord(prompt, facts)
      const known = [...word.synonyms, ...word.aspectPartners].map((other) => [other, formsOf(other)] as const).filter(([, forms]) => forms.length > 0)
      return { ...word, commonness: commonnessOfWord(prompt, commonness), synonymAndPartnerForms: Object.fromEntries(known), sentences }
    })
  },
})
