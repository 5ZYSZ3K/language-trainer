/** Entries as the exports write them, cut down to what the tests need, and what the word quizzes ask once their data is made of them. */
import type { ExampleSentence } from '../../src/quizzes/word-from-sentences/items'
import type { WordChanges } from './changes'
import { czechWordLanguage } from './cs'
import { vocabularyOf } from './language'
import { dictionaryOf, type AspectEntry, type Dictionary, type ExportEntry } from './wiktionary'
import { makeWordData, quizzesOf } from './word-data'

type Sense = NonNullable<ExportEntry['senses']>[number]

/** An entry with its definitions, forms (`form` or `form[tag,tag]`), related words and synonyms. */
export const entry = (
  word: string,
  pos: string,
  { senses = [], forms = [], related = [], synonyms = [] }: { senses?: (string | Sense)[]; forms?: string[]; related?: string[]; synonyms?: string[] } = {},
): ExportEntry => ({
  word,
  pos,
  lang_code: 'cs',
  senses: senses.map((sense) => (typeof sense === 'string' ? { glosses: [sense] } : sense)),
  forms: forms.map((form) => ({ form: form.replace(/\[.*$/, ''), tags: /\[(.*)\]$/.exec(form)?.[1]?.split(',') ?? [] })),
  related: related.map((other) => ({ word: other })),
  synonyms: synonyms.map((other) => ({ word: other })),
})

/** A few word families, with the forms and related words their entries list. */
const FAMILIES: ExportEntry[] = [
  entry('hráč', 'noun', { forms: ['hráči', 'hráče'], related: ['hra', 'hrát', 'spoluhráč', 'být na tahu'] }),
  entry('hra', 'noun', { forms: ['hry', 'hru'] }),
  entry('hrát', 'verb', { forms: ['hraje', 'hrajíc[transgressive]', 'hrán[participle,passive]'] }),
  entry('žít', 'verb', { forms: ['žije'], related: ['život'] }),
  entry('život', 'noun', { forms: ['života'], related: ['životní'] }),
  entry('pes', 'noun', { forms: ['psa', 'psi'], related: ['psovitý'] }),
  entry('psovitý', 'adj', { forms: ['psovitá'] }),
  entry('zubař', 'noun', { forms: ['zubaři'], related: ['zubařský'] }),
  entry('pošta', 'noun', { forms: ['pošty'], related: ['poštovní'] }),
  entry('les', 'noun', { forms: ['lesa', 'lesů'], related: ['lesní'] }),
  entry('lesní', 'adj', { forms: ['lesního'] }),
  entry('tah', 'noun', { forms: ['tahu'] }),
]

export const familyDictionary: Dictionary = dictionaryOf(FAMILIES, czechWordLanguage.entries)

export const NO_CHANGES: WordChanges = { excludedWords: [], excludedFromDefinitions: [], excludedFromSentences: [], excludedSentences: [], synonyms: [], genders: [] }

export interface MadeOf {
  sentences?: readonly ExampleSentence[]
  crudeWords?: readonly string[]
  changes?: Partial<WordChanges>
  english?: readonly AspectEntry[]
}

/** Makes the Czech data of `words`, of which the joins make the items of both quizzes; an item that breaks its contract fails the test. */
export function makeQuizzes(words: readonly string[], entries: readonly ExportEntry[], { sentences = [], crudeWords = [], changes = {}, english = [] }: MadeOf = {}) {
  const data = makeWordData({
    words,
    dictionary: dictionaryOf(entries, czechWordLanguage.entries),
    aspectPartnersOf: czechWordLanguage.aspectPartners!.partnersOf(english),
    forSentences: { rules: czechWordLanguage.sentences!, sentences, crudeWords },
    changes: { ...NO_CHANGES, ...changes },
  })
  const { made, problems } = quizzesOf(data, czechWordLanguage, { ...vocabularyOf(czechWordLanguage, {}), 'cs/vocabulary/nouns.txt': words })
  if (problems.length > 0) throw new Error(problems.join('\n'))
  return { data, definitions: made.definitions, sentences: made.sentences!, unmatched: data.unmatched }
}
