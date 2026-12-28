import { joinFileKey, type Join, type JoinFile } from '../../datasets/join'
import { vocabularyListsOf, withCommonness } from '../word/commonness'
import { factsByWord, factsOfWord, type WordFacts } from '../word/word-facts'
import { wordRulesOf, type WordRules } from '../word/word-rules'
import { splitFormsOf, type WordInflection } from './inflection'
import type { SentenceWord } from './items'
import { sentenceRulesOf, type SentenceRules } from './sentence-rules'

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
  /** The inflection of the words with sentences and of their synonyms, for a language whose sentence rules go by it. */
  readonly inflection?: JoinFile
  /** The example sentences of each word the quiz asks. */
  readonly sentences: JoinFile
}

/** The join of the words from sentences of one learned language, with its parts and the language's rules, which its check reads too. */
export interface SentencesJoin extends Join {
  readonly parts: SentencesJoinParts
  readonly rules: WordRules
  /** How the language finds the blanks of a sentence and judges what is typed for them. */
  readonly sentenceRules: SentenceRules
}

/**
 * The dataset of words from sentences: each word's facts and its commonness, by the vocabulary, among the words with sentences, with its sentences, and with the forms of its synonyms and
 * aspect partners, from the facts or from the other forms. One without known forms is left out.
 * A separable verb among them has its split forms too (`rufe an`).
 * `rules` and `sentenceRules` are arguments so that a language can be tested without the registries.
 */
export const sentencesJoin = (
  parts: SentencesJoinParts,
  rules: WordRules = wordRulesOf(parts.language),
  sentenceRules: SentenceRules = sentenceRulesOf(parts.language),
): SentencesJoin => ({
  parts,
  rules,
  sentenceRules,
  pool: { language: parts.language, source: parts.source, quizType: 'word-from-sentences' },
  datasets: [],
  files: [parts.facts, parts.otherForms, ...(parts.inflection ? [parts.inflection] : []), parts.sentences],
  lists: vocabularyListsOf(parts.language),
  make(inputs): SentenceWord[] {
    const facts = factsByWord(inputs, parts.facts)
    const others = new Map((inputs.datasets[joinFileKey(parts.otherForms)] as readonly OtherForms[]).map(({ prompt, forms }) => [prompt, forms]))
    const inflections = new Map(((parts.inflection && inputs.datasets[joinFileKey(parts.inflection)]) as readonly WordInflection[] | undefined)?.map(({ prompt, ...inflection }) => [prompt, inflection]))
    const formsOf = (word: string) => [...(facts.get(word)?.forms ?? others.get(word) ?? []), ...splitFormsOf(inflections.get(word))]
    const words = (inputs.datasets[joinFileKey(parts.sentences)] as readonly WordSentences[]).map(({ prompt, sentences }) => {
      const word = factsOfWord(prompt, facts)
      const known = [...word.synonyms, ...word.aspectPartners].map((other) => [other, formsOf(other)] as const).filter(([, forms]) => forms.length > 0)
      const inflection = inflections.get(prompt)
      return { ...word, synonymAndPartnerForms: Object.fromEntries(known), ...(inflection && { inflection }), sentences }
    })
    return withCommonness(words, inputs, vocabularyListsOf(parts.language))
  },
})
