/**
 * Makes the data of the Czech word quizzes, one list for each file: the facts of every word that a quiz may ask, once,
 * and what only one of the quizzes needs. The joins make each quiz's items of them.
 */
import { joinFileKey, type JoinFile } from '../../src/datasets/join'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { DEFINITIONS, type WordDefinitions } from '../../src/quizzes/word-from-definitions/join.cs'
import type { SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { EXAMPLE_SENTENCES, OTHER_FORMS, type OtherForms, type WordSentences } from '../../src/quizzes/word-from-sentences/join.cs'
import type { WordFacts } from '../../src/quizzes/word/word-facts'
import { WORD_FACTS } from '../../src/quizzes/word/word-facts.cs'
import { czechWordsFromDefinitionsCheck } from '../joins/word-from-definitions'
import { czechWordsFromSentencesCheck } from '../joins/word-from-sentences'
import { outsideVocabulary } from './changes'
import { makeDefinitions, type DefinitionSources, type MadeDefinitions } from './definitions'
import { factsOf, inflectedForms, readEntriesOf } from './facts'
import type { MadeQuizzes } from './review'
import { makeExampleSentences, type MadeSentences, type SentenceSources } from './sentences'
import type { Dictionary } from './wiktionary'

export interface WordSources extends DefinitionSources, SentenceSources {
  readonly aspectPartnersOf: (verb: string) => readonly string[]
}

export interface WordData {
  /** The facts of each word that has definitions or sentences here, in the order of the words given. */
  readonly facts: readonly WordFacts[]
  /** The words that words from definitions may ask, in the same order. */
  readonly definitions: readonly WordDefinitions[]
  /** The words of words from sentences, in the same order. */
  readonly sentences: readonly WordSentences[]
  /** The synonyms and aspect partners of the words of words from sentences that have known forms and are not in the facts. */
  readonly otherForms: readonly OtherForms[]
  /** The words that are not among the definitions or the sentences, each with the id of its reason. */
  readonly leftOut: { readonly definitions: MadeDefinitions['leftOut']; readonly sentences: MadeSentences['leftOut'] }
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: readonly string[]
}

export function makeWordData(sources: WordSources): WordData {
  const { dictionary, aspectPartnersOf, changes } = sources
  const definitions = makeDefinitions(sources)
  const sentences = makeExampleSentences(sources)

  const vocabulary = new Set(sources.words)
  const asked = new Set([...definitions.items, ...sentences.items].map(({ prompt }) => prompt))
  const addedSynonyms = new Map(changes.synonyms.map(({ word, add }) => [word, add]))
  const facts = [...vocabulary].filter((word) => asked.has(word)).map((word) => factsOf(word, { dictionary, aspectPartnersOf, addedSynonyms: addedSynonyms.get(word) ?? [] }))

  return {
    facts,
    definitions: definitions.items,
    sentences: sentences.items,
    otherForms: otherFormsOf(new Set(sentences.items.map(({ prompt }) => prompt)), facts, dictionary),
    leftOut: { definitions: definitions.leftOut, sentences: sentences.leftOut },
    unmatched: [
      ...outsideVocabulary({ excludedWords: changes.excludedWords, synonyms: [...addedSynonyms.keys()] }, vocabulary),
      ...[...addedSynonyms.keys()].filter((word) => vocabulary.has(word) && !asked.has(word)).map((word) => `synonyms: ${word} is not a word that a word quiz asks`),
      ...definitions.unmatched,
      ...sentences.unmatched,
    ],
  }
}

/** The forms of the synonyms and aspect partners of `words` that have no facts, from their own entries. */
function otherFormsOf(words: ReadonlySet<string>, facts: readonly WordFacts[], dictionary: Dictionary): OtherForms[] {
  const withFacts = new Set(facts.map(({ prompt }) => prompt))
  const others = new Set(facts.filter(({ prompt }) => words.has(prompt)).flatMap(({ synonyms, aspectPartners }) => [...synonyms, ...aspectPartners]))
  return [...others]
    .filter((other) => !withFacts.has(other))
    .map((other) => ({ prompt: other, forms: inflectedForms(other, readEntriesOf(other, dictionary)) }))
    .filter(({ forms }) => forms.length > 0)
}

/** Each file of the data with its items, in the order they are written. */
export const filesOf = ({ facts, definitions, otherForms, sentences }: WordData): readonly { readonly file: JoinFile; readonly items: readonly unknown[] }[] => [
  { file: WORD_FACTS, items: facts },
  { file: DEFINITIONS, items: definitions },
  { file: OTHER_FORMS, items: otherForms },
  { file: EXAMPLE_SENTENCES, items: sentences },
]

/** Each quiz with its items as the page will make them of the data, none if there is a problem, and the words it leaves out; and every problem, each once. */
export function quizzesOf(data: WordData): { readonly made: MadeQuizzes; readonly problems: readonly string[] } {
  const inputs = { datasets: Object.fromEntries(filesOf(data).map(({ file, items }) => [joinFileKey(file), items])), lists: {} }
  const definitions = czechWordsFromDefinitionsCheck.check(inputs)
  const sentences = czechWordsFromSentencesCheck.check(inputs)
  const items = definitions.items as readonly DefinedWord[]
  const asked = new Set(items.map(({ prompt }) => prompt))
  const weak = data.definitions.filter(({ prompt }) => !asked.has(prompt)).map(({ prompt }) => ({ word: prompt, reason: 'weak' as const }))
  return {
    made: {
      definitions: { items, leftOut: [...data.leftOut.definitions, ...weak] },
      sentences: { items: sentences.items as readonly SentenceWord[], leftOut: data.leftOut.sentences },
    },
    problems: [...new Set([...definitions.problems, ...sentences.problems])],
  }
}
