/** What the exports of the Wiktionaries say, as wiktextract writes them: the parts that the word quizzes read. */
import { isRecord } from '../../src/core/is-record'
import { OUT_OF_USE, type OutOfUse } from '../../src/quizzes/word/out-of-use'
import type { PartOfSpeech } from '../../src/quizzes/word/word-facts'
import { withoutParticle, type WordRules } from '../../src/quizzes/word/word-rules'
import type { Meaning } from '../../src/quizzes/word-from-definitions/items'

/** A word that an entry lists, or one of its forms, with the export's tags; `raw_tags` are those it could not translate. */
export interface Listed {
  readonly tags?: readonly string[]
  readonly raw_tags?: readonly string[]
}

/** An entry of an export: one part of speech of one spelling. */
export interface ExportEntry {
  readonly word: string
  readonly lang_code: string
  readonly pos: string
  readonly senses?: readonly (Listed & { readonly glosses?: readonly string[]; readonly form_of?: readonly { readonly word: string }[] })[]
  readonly forms?: readonly (Listed & { readonly form: string })[]
  readonly related?: readonly (Listed & { readonly word: string })[]
  readonly synonyms?: readonly (Listed & { readonly word: string })[]
}

/** How the entries of a learned language's words are read, where it depends on the language that they are of and are written in. */
export interface EntryRules extends WordRules {
  /** The code that the exports give the language's entries. */
  readonly code: string
  /**
   * An entry as the word quizzes are to read it, where the export's own way does not fit the language: with the part of
   * speech it counts as (`pos`, by the names the export has for those the quizzes ask) and without the listed forms that are
   * no forms of the word at all. Without it every entry is read as it is.
   */
  adapt?(entry: ExportEntry): ExportEntry
  /** The address of the page of a word's entry. */
  entryUrl(word: string): string
  /**
   * What the senses of `entry` mean, in their order, each with its text as the quiz shows it; one that says nothing is left
   * out. `forms` are those of the word, in lower case.
   */
  meaningsIn(entry: ExportEntry, forms: ReadonlySet<string>): Omit<Meaning, 'partOfSpeech'>[]
  /**
   * For a definition that only says which form of which words this is, though the export has not tagged it so: those words,
   * or none if it does not name them. Undefined for any other definition.
   */
  inflectionOf(definition: string): string[] | undefined
  /** The words that one word written in an export stands for, if it has a way to write several at once: itself, if not. */
  spellingsOf(text: string): string[]
  /** The ways in which a meaning or a form is marked as out of use, in the order of `OUT_OF_USE`; none if it is in use. */
  outOfUseOf(listed: Listed): OutOfUse[]
}

/** A line of an export, or undefined if it is no entry of the language with this code. Some lines are redirects, which have no language. */
export const entryOf = (value: unknown, code: string): ExportEntry | undefined =>
  isRecord(value) && value.lang_code === code && typeof value.word === 'string' ? (value as unknown as ExportEntry) : undefined

const PART_OF_SPEECH: Readonly<Record<string, PartOfSpeech>> = { noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb' }

/** The word quizzes' part of speech of an entry, or undefined if it has another one. */
export const partOfSpeech = ({ pos }: ExportEntry): PartOfSpeech | undefined => PART_OF_SPEECH[pos]

/** Entries that list phrases with the word, or say what it stands for or what it sounds like, though the export tags them as forms. */
const NEVER_A_FORM = new Set(['phrase', 'proverb', 'abbrev', 'prefix', 'suffix', 'intj'])

/**
 * The words that `entry` is a form of, if that is all its meanings say: `bílý` and `bílit` for `bílí`. An entry with any
 * other meaning, or with none, is a word of its own: undefined. Phrases that have the word are none of them.
 */
export function formOnlyOf({ pos, senses = [] }: ExportEntry, rules: EntryRules): string[] | undefined {
  const named = senses.map(({ form_of = [], glosses = [] }) => (form_of.length > 0 ? form_of.map(({ word }) => word) : rules.inflectionOf(glosses.join(' ').trim())))
  if (named.length === 0 || named.includes(undefined)) return undefined
  if (NEVER_A_FORM.has(pos)) return []
  return [...new Set(named.flatMap((words) => words!.flatMap((word) => wordsNamed(word, rules))))].filter((word) => !withoutParticle(word, rules).includes(' '))
}

/** The export's tags for each way to be out of use, which are the same for every language. */
const OUT_OF_USE_TAGS: Readonly<Record<OutOfUse, readonly string[]>> = {
  obsolete: ['obsolete'],
  archaic: ['archaic'],
  dated: ['dated', 'outdated'],
  rare: ['rare', 'uncommon'],
  dialectal: ['dialectal'],
  regional: ['regional'],
}

/** Reads the ways to be out of use from the export's tags, and from the labels it left untranslated, in the source's language: `labels`, by the way they say. */
export const outOfUseBy =
  (labels: Readonly<Partial<Record<OutOfUse, RegExp>>>): EntryRules['outOfUseOf'] =>
  ({ tags = [], raw_tags = [] }) =>
    OUT_OF_USE.filter((kind) => tags.some((tag) => OUT_OF_USE_TAGS[kind].includes(tag)) || raw_tags.some((label) => labels[kind]?.test(label)))

/** Whether a meaning or a form is marked obsolete, archaic, dated, rare, dialectal or regional. */
export const isOutOfUse = (listed: Listed, rules: EntryRules): boolean => rules.outOfUseOf(listed).length > 0

/**
 * The words that a field of an export names: `kameni / kamenu` names two, and one may stand for several (see `spellingsOf`).
 * Footnote marks are taken off, and what is no word (a sign, an abbreviation, a note, half a word such as `staro-`) is left out.
 */
export function wordsNamed(text: string, rules: EntryRules): string[] {
  return text
    .split(/\s*[/,]\s*/)
    .flatMap((part) => rules.spellingsOf(part))
    .map((part) => part.replace(/[*^†]/g, '').trim())
    .filter((part) => /^\p{L}[\p{L}\p{M} -]*\p{L}$/u.test(part))
}

/** The forms an entry lists that are one word, without their reflexive particle. */
export const formsIn = ({ forms = [] }: ExportEntry, rules: EntryRules, keep: (form: Listed) => boolean = () => true): string[] =>
  forms.filter(keep).flatMap(({ form }) => wordsNamed(form, rules).map((word) => withoutParticle(word, rules))).filter((form) => !form.includes(' '))

/** Whether a form is a variant of the dictionary form (`veliký` of `velký`), not an inflected form. */
export const isVariant = ({ tags = [] }: Listed): boolean => tags.includes('alternative')

/** The variants of the dictionary form that an entry lists and that are in use, with their reflexive particle. */
export const variantsIn = ({ forms = [] }: ExportEntry, rules: EntryRules): string[] =>
  forms.filter((form) => isVariant(form) && !isOutOfUse(form, rules)).flatMap(({ form }) => wordsNamed(form, rules))

/** The entries of a learned language's words in its Wiktionary. */
export interface Dictionary {
  /** How its entries are read. */
  readonly rules: EntryRules
  /** Every spelling that has an entry. */
  readonly words: readonly string[]
  /** The entries of a spelling, in the export's order. */
  entriesOf(word: string): readonly ExportEntry[]
  /** A word's forms in lower case, itself among them. */
  formsOf(word: string): ReadonlySet<string>
  /** The words related to `word`, in its own entry or in theirs, without the phrases. */
  relatedTo(word: string): readonly string[]
}

export function dictionaryOf(entries: Iterable<ExportEntry>, rules: EntryRules): Dictionary {
  const bySpelling = new Map<string, ExportEntry[]>()
  const related = new Map<string, Set<string>>()
  const add = <Value>(map: Map<string, Set<Value>>, key: string, value: Value) => void (map.get(key)?.add(value) ?? map.set(key, new Set([value])))

  for (const listed of entries) {
    const entry = rules.adapt?.(listed) ?? listed
    const same = bySpelling.get(entry.word)
    if (same) same.push(entry)
    else bySpelling.set(entry.word, [entry])
    if (partOfSpeech(entry) === undefined) continue
    for (const { word } of entry.related ?? []) {
      if (!isOneWord(withoutParticle(word, rules))) continue
      add(related, entry.word, word)
      add(related, word, entry.word)
    }
  }

  const known = new Map<string, ReadonlySet<string>>()
  const entriesOf = (word: string) => bySpelling.get(word) ?? []
  return {
    rules,
    words: [...bySpelling.keys()],
    entriesOf,
    relatedTo: (word) => [...(related.get(word) ?? [])],
    formsOf(word) {
      const found = known.get(word) ?? new Set([withoutParticle(word, rules), ...entriesOf(word).flatMap((entry) => formsIn(entry, rules))].map((form) => form.toLowerCase()))
      known.set(word, found)
      return found
    },
  }
}

const isOneWord = (word: string): boolean => /^\p{L}[\p{L}\p{M}]+$/u.test(word)

/** The parts of a verb's entry that name its aspect partners. */
export type AspectEntry = Pick<ExportEntry, 'word' | 'pos' | 'forms' | 'senses'>
