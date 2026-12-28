/**
 * Makes the data of the word quizzes of a learned language, one list for each file: the facts of every word that a quiz may ask, once,
 * and what only one of the quizzes needs. The joins make each quiz's items of them.
 */
import { joinFileKey, type JoinFile, type JoinInputs } from '../../src/datasets/join'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import type { WordDefinitions } from '../../src/quizzes/word-from-definitions/join'
import type { SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import type { Inflection, WordInflection } from '../../src/quizzes/word-from-sentences/inflection'
import type { OtherForms, WordSentences } from '../../src/quizzes/word-from-sentences/join'
import type { WordFacts } from '../../src/quizzes/word/word-facts'
import { definitionsCheck } from '../joins/word-from-definitions'
import { sentencesCheck } from '../joins/word-from-sentences'
import { addedGendersOf, outsideVocabulary, type WordChanges } from './changes'
import { makeDefinitions, type DefinitionSources, type MadeDefinitions } from './definitions'
import { factsOf, inflectedForms, lacksGender, nounWithAddedGender, readEntriesOf } from './facts'
import type { WordLanguage } from './language'
import type { MadeQuizzes } from './review'
import { makeExampleSentences, reasonsFor, type MadeSentences, type SentenceSources } from './sentences'
import type { Dictionary } from './wiktionary'

export interface WordSources extends DefinitionSources {
  /** None for a language without aspect partners. */
  readonly aspectPartnersOf?: (verb: string) => readonly string[]
  /** What words from sentences is made from besides; none for a language without that quiz. */
  readonly forSentences?: Omit<SentenceSources, keyof DefinitionSources>
}

export interface WordData {
  /** The facts of each word that has definitions or sentences here, in the order of the words given. */
  readonly facts: readonly WordFacts[]
  /** The words that words from definitions may ask, in the same order. */
  readonly definitions: readonly WordDefinitions[]
  /** The words of words from sentences, in the same order; none for a language without that quiz. */
  readonly sentences: readonly WordSentences[]
  /** The synonyms and aspect partners of the words of words from sentences that have known forms and are not in the facts. */
  readonly otherForms: readonly OtherForms[]
  /** The inflection of the words of words from sentences, and of their synonyms if they are separable verbs; none for a language whose sentence rules do not go by it. */
  readonly inflections: readonly WordInflection[]
  /** The words that are not among the definitions or the sentences, each with the id of its reason. */
  readonly leftOut: { readonly definitions: MadeDefinitions['leftOut']; readonly sentences: MadeSentences['leftOut'] }
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: readonly string[]
}

export function makeWordData(sources: WordSources): WordData {
  const { dictionary, aspectPartnersOf = () => [], forSentences, changes } = sources
  const definitions = makeDefinitions(sources)
  const sentences = forSentences ? makeExampleSentences({ ...sources, ...forSentences }) : withoutSentences(changes)

  const vocabulary = new Set(sources.words)
  const used = new Set([...definitions.items, ...sentences.items].map(({ prompt }) => prompt))
  const addedSynonyms = new Map(changes.synonyms.map(({ word, add }) => [word, add]))
  const addedGenders = addedGendersOf(changes)
  const facts = [...vocabulary].filter((word) => used.has(word)).map((word) => factsOf(word, { dictionary, aspectPartnersOf, addedSynonyms: addedSynonyms.get(word) ?? [], addedGender: addedGenders.get(word) }))
  const asked = new Set(sentences.items.map(({ prompt }) => prompt))

  return {
    facts,
    definitions: definitions.items,
    sentences: sentences.items,
    otherForms: otherFormsOf(asked, facts, dictionary),
    inflections: forSentences?.rules.wordInflectionOf ? inflectionsOf(asked, facts, (word) => forSentences.rules.wordInflectionOf!(word, dictionary)) : [],
    leftOut: { definitions: definitions.leftOut, sentences: sentences.leftOut },
    unmatched: [
      ...outsideVocabulary({ excludedWords: changes.excludedWords, synonyms: [...addedSynonyms.keys()] }, vocabulary),
      ...[...addedSynonyms.keys()].filter((word) => vocabulary.has(word) && !used.has(word)).map((word) => `synonyms: ${word} is not a word that a word quiz has`),
      ...unmatchedGenders([...addedGenders.keys()], vocabulary, used, dictionary),
      ...definitions.unmatched,
      ...sentences.unmatched,
    ],
  }
}

/** One line for each of `words`, which are given a gender by hand, that has no use for it. */
function unmatchedGenders(words: readonly string[], vocabulary: ReadonlySet<string>, used: ReadonlySet<string>, dictionary: Dictionary): string[] {
  if (words.length > 0 && !dictionary.rules.articles) return ['genders: the language has no definite article']
  const lacksOne = (word: string) => readEntriesOf(word, dictionary).some((entry) => {
    const noun = nounWithAddedGender(entry, dictionary.rules)
    return noun !== undefined && lacksGender(noun)
  })
  const asked = words.filter((word) => used.has(word))
  return [
    ...outsideVocabulary({ genders: words }, vocabulary),
    ...words.filter((word) => vocabulary.has(word) && !used.has(word)).map((word) => `genders: ${word} is not a word that a word quiz has`),
    ...asked.filter((word) => !lacksOne(word)).map((word) => `genders: ${word} has no noun that lacks a gender`),
  ]
}

/** For a language without words from sentences: no sentences, and the changes for that quiz match nothing. */
const withoutSentences = ({ excludedFromSentences, excludedSentences }: WordChanges): MadeSentences => ({
  items: [],
  leftOut: [],
  unmatched: Object.entries({ excludedFromSentences, excludedSentences }).filter(([, entries]) => entries.length > 0).map(([key]) => `${key}: the language has no words from sentences`),
})

/** The forms of the synonyms and aspect partners of `words` that have no facts, from their own entries. */
function otherFormsOf(words: ReadonlySet<string>, facts: readonly WordFacts[], dictionary: Dictionary): OtherForms[] {
  const withFacts = new Set(facts.map(({ prompt }) => prompt))
  const others = new Set(facts.filter(({ prompt }) => words.has(prompt)).flatMap(({ synonyms, aspectPartners }) => [...synonyms, ...aspectPartners]))
  return [...others]
    .filter((other) => !withFacts.has(other))
    .map((other) => ({ prompt: other, forms: inflectedForms(other, readEntriesOf(other, dictionary), dictionary.rules) }))
    .filter(({ forms }) => forms.length > 0)
}

/** The inflection of each of `words`, and of a synonym of theirs what near answers need: how it is split. */
function inflectionsOf(words: ReadonlySet<string>, facts: readonly WordFacts[], inflectionOf: (word: string) => Inflection | undefined): WordInflection[] {
  const synonyms = new Set(facts.filter(({ prompt }) => words.has(prompt)).flatMap((word) => word.synonyms))
  return [
    ...[...words].flatMap((prompt) => {
      const inflection = inflectionOf(prompt)
      return inflection ? [{ prompt, ...inflection }] : []
    }),
    ...[...synonyms].filter((synonym) => !words.has(synonym)).flatMap((prompt) => {
      const separable = inflectionOf(prompt)?.separable
      return separable ? [{ prompt, separable }] : []
    }),
  ]
}

/** Each file of the data with its items, in the order they are written. */
export const filesOf = (
  { facts, definitions, otherForms, inflections, sentences }: WordData,
  language: Pick<WordLanguage, 'definitions' | 'sentences'>,
): readonly { readonly file: JoinFile; readonly items: readonly unknown[] }[] => {
  const { parts } = language.definitions
  const ofSentences = language.sentences?.join.parts
  return [
    { file: parts.facts, items: facts },
    { file: parts.definitions, items: definitions },
    ...(ofSentences
      ? [
          { file: ofSentences.otherForms, items: otherForms },
          ...(ofSentences.inflection ? [{ file: ofSentences.inflection, items: inflections }] : []),
          { file: ofSentences.sentences, items: sentences },
        ]
      : []),
  ]
}

/** Each quiz of the language with its items as the page will make them of the data and the `vocabulary`, the words of each word list by path, none if there is a problem, and the words it leaves out; and every problem, each once. */
export function quizzesOf(data: WordData, language: Pick<WordLanguage, 'definitions' | 'sentences'>, vocabulary: JoinInputs['lists']): { readonly made: MadeQuizzes; readonly problems: readonly string[] } {
  const inputs = { datasets: Object.fromEntries(filesOf(data, language).map(({ file, items }) => [joinFileKey(file), items])), lists: vocabulary }
  const definitions = definitionsCheck(language.definitions).check(inputs)
  const sentences = language.sentences && sentencesCheck(language.sentences.join).check(inputs)
  const items = definitions.items as readonly DefinedWord[]
  const asked = new Set(items.map(({ prompt }) => prompt))
  const weak = data.definitions.filter(({ prompt }) => !asked.has(prompt)).map(({ prompt }) => ({ word: prompt, reason: 'weak' as const }))
  return {
    made: {
      definitions: { items, leftOut: [...data.leftOut.definitions, ...weak] },
      ...(sentences && { sentences: { items: sentences.items as readonly SentenceWord[], leftOut: data.leftOut.sentences, reasons: reasonsFor(language.sentences!) } }),
    },
    problems: [...new Set([...definitions.problems, ...(sentences?.problems ?? [])])],
  }
}
