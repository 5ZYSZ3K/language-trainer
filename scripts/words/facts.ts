/** What the word quizzes know of a word whatever its clue is, from its entries: its parts of speech, genders, forms, synonyms, aspect partners and address. */
import type { Gender, NounFacts } from '../../src/quizzes/word/nouns'
import { PARTS_OF_SPEECH, type WordFacts } from '../../src/quizzes/word/word-facts'
import { withoutParticle } from '../../src/quizzes/word/word-rules'
import { formsIn, isOutOfUse, isVariant, partOfSpeech, variantsIn, wordsNamed, type Dictionary, type EntryRules, type ExportEntry } from './wiktionary'

export interface FactSources {
  readonly dictionary: Dictionary
  readonly aspectPartnersOf: (verb: string) => readonly string[]
  /** The synonyms given to the word by hand. */
  readonly addedSynonyms: readonly string[]
  /** The gender given to the word by hand, for its entries that have none. */
  readonly addedGender?: Gender | undefined
}

/** The entries of a word that a word quiz reads: those of a noun, a verb, an adjective or an adverb. */
export const readEntriesOf = (word: string, dictionary: Dictionary): ExportEntry[] => dictionary.entriesOf(word).filter((entry) => partOfSpeech(entry) !== undefined)

/**
 * What an entry says of the word as a noun, with `added` as the gender if it names none; undefined if it is no noun's, or
 * if the language has no definite article. One that has neither a gender nor no singular is kept as it is, for the check to refuse.
 */
export function nounWithAddedGender(entry: ExportEntry, { articles }: EntryRules, added?: Gender): NounFacts | undefined {
  if (!articles || partOfSpeech(entry) !== 'noun') return undefined
  const { noun = { genders: [] } } = entry
  return lacksGender(noun) && added ? { ...noun, genders: [added] } : noun
}

/** Whether nothing says which definite article a noun has. */
export const lacksGender = ({ genders, noSingular }: NounFacts): boolean => genders.length === 0 && !noSingular

/** What the entries of a word say of it as a noun, in their order. Those that say the same, whichever gender comes first, count once. */
export function distinctNouns(entries: readonly ExportEntry[], rules: EntryRules, added?: Gender): NounFacts[] {
  const nouns = new Map<string, NounFacts>()
  for (const noun of entries.flatMap((entry) => nounWithAddedGender(entry, rules, added) ?? [])) {
    const key = JSON.stringify([[...noun.genders].sort(), noun.noSingular, noun.afterDefiniteArticle])
    if (!nouns.has(key)) nouns.set(key, noun)
  }
  return [...nouns.values()]
}

/** The facts of `word`, with every part of speech it has an entry of. */
export function factsOf(word: string, { dictionary, aspectPartnersOf, addedSynonyms, addedGender }: FactSources): WordFacts {
  const { rules } = dictionary
  const entries = readEntriesOf(word, dictionary)
  const others = (list: readonly string[]) => [...new Set(list)].filter((other) => other !== word)
  const forms = inflectedForms(word, entries, rules)
  const otherWords = new Set(entries.flatMap((entry) => entry.otherWords ?? []))
  const nouns = distinctNouns(entries, rules, addedGender)
  const synonyms = [...entries.flatMap((entry) => [...synonymsIn(entry, dictionary).filter((synonym) => !otherWords.has(synonym)), ...variantsIn(entry, rules)]), ...addedSynonyms]
  return {
    prompt: word,
    sourceUrl: rules.entryUrl(word),
    partsOfSpeech: PARTS_OF_SPEECH.filter((part) => entries.some((entry) => partOfSpeech(entry) === part)),
    ...(nouns.length > 0 && { nouns }),
    forms,
    furtherForms: ownForms(word, dictionary.entriesOf(word), rules).filter((form) => !forms.includes(form)),
    synonyms: others(nouns.length > 0 ? synonyms.flatMap((synonym) => [synonym, ...formsAfterDefiniteArticle(synonym, dictionary)]) : synonyms),
    aspectPartners: others(aspectPartnersOf(word)),
  }
}

/** The forms of `word` in use that `entries` list, without the dictionary form and its variants; a reflexive verb's without the particle. */
export const inflectedForms = (word: string, entries: readonly ExportEntry[], rules: EntryRules): string[] =>
  ownForms(word, entries, rules, (form) => !isOutOfUse(form, rules) && !isVariant(form))

/** The forms that `entries` list, each once and without the particle, apart from `word` itself. */
const ownForms = (word: string, entries: readonly ExportEntry[], rules: EntryRules, keep?: Parameters<typeof formsIn>[2]): string[] =>
  [...new Set(entries.flatMap((entry) => formsIn(entry, rules, keep)))].filter((form) => form !== word && form !== withoutParticle(word, rules))

/**
 * The forms that an adjective used as a noun has after the definite article (`Vorgesetzte` of `Vorgesetzter`), by its own
 * entries. Among a noun's synonyms it has them too, since the learner types a synonym with a definite article as well.
 */
const formsAfterDefiniteArticle = (word: string, dictionary: Dictionary): string[] =>
  readEntriesOf(word, dictionary).flatMap(({ noun }) => noun?.afterDefiniteArticle?.form ?? [])

/**
 * The synonyms an entry lists. The export breaks some phrases into words (`neříkat pravdu` under `lhát`); a piece is
 * recognised only where a verb's synonym has entries, but none as a verb.
 */
const synonymsIn = (entry: ExportEntry, dictionary: Dictionary): string[] =>
  (entry.synonyms ?? [])
    .flatMap(({ word }) => wordsNamed(word, dictionary.rules))
    .filter((word) => entry.pos !== 'verb' || word.includes(' ') || dictionary.entriesOf(word).length === 0 || dictionary.entriesOf(word).some(({ pos }) => pos === 'verb'))
