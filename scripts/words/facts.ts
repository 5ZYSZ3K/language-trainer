/** What the word quizzes know of a word whatever its clue is, from its entries: its parts of speech, forms, synonyms, aspect partners and address. */
import { PARTS_OF_SPEECH, type WordFacts } from '../../src/quizzes/word/word-facts'
import { withoutParticle } from '../../src/quizzes/word/word-rules'
import { formsIn, isOutOfUse, isVariant, partOfSpeech, variantsIn, wordsNamed, type Dictionary, type EntryRules, type ExportEntry } from './wiktionary'

export interface FactSources {
  readonly dictionary: Dictionary
  readonly aspectPartnersOf: (verb: string) => readonly string[]
  /** The synonyms given to the word by hand. */
  readonly addedSynonyms: readonly string[]
}

/** The entries of a word that a word quiz reads: those of a noun, a verb, an adjective or an adverb. */
export const readEntriesOf = (word: string, dictionary: Dictionary): ExportEntry[] => dictionary.entriesOf(word).filter((entry) => partOfSpeech(entry) !== undefined)

/** The facts of `word`, with every part of speech it has an entry of. */
export function factsOf(word: string, { dictionary, aspectPartnersOf, addedSynonyms }: FactSources): WordFacts {
  const { rules } = dictionary
  const entries = readEntriesOf(word, dictionary)
  const others = (list: readonly string[]) => [...new Set(list)].filter((other) => other !== word)
  const forms = inflectedForms(word, entries, rules)
  const otherWords = new Set(entries.flatMap((entry) => entry.otherWords ?? []))
  return {
    prompt: word,
    sourceUrl: rules.entryUrl(word),
    partsOfSpeech: PARTS_OF_SPEECH.filter((part) => entries.some((entry) => partOfSpeech(entry) === part)),
    forms,
    furtherForms: ownForms(word, dictionary.entriesOf(word), rules).filter((form) => !forms.includes(form)),
    synonyms: others([...entries.flatMap((entry) => [...synonymsIn(entry, dictionary).filter((synonym) => !otherWords.has(synonym)), ...variantsIn(entry, rules)]), ...addedSynonyms]),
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
 * The synonyms an entry lists. The export breaks some phrases into words (`neříkat pravdu` under `lhát`); a piece is
 * recognised only where a verb's synonym has entries, but none as a verb.
 */
const synonymsIn = (entry: ExportEntry, dictionary: Dictionary): string[] =>
  (entry.synonyms ?? [])
    .flatMap(({ word }) => wordsNamed(word, dictionary.rules))
    .filter((word) => entry.pos !== 'verb' || word.includes(' ') || dictionary.entriesOf(word).length === 0 || dictionary.entriesOf(word).some(({ pos }) => pos === 'verb'))
