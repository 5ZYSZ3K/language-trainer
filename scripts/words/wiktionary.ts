/** What the two Wiktionary exports say, as wiktextract writes them: the parts that the word quizzes read. */
import { isRecord } from '../../src/core/is-record'
import { OUT_OF_USE, type OutOfUse } from '../../src/quizzes/word-from-definitions/items'
import { particleOf, withoutParticle } from '../../src/quizzes/word/particles.cs'
import type { PartOfSpeech } from '../../src/quizzes/word/word-facts'
import { soundsOf } from './word-family.cs'

/** A word that an entry lists, or one of its forms, with the export's tags; `raw_tags` are those it could not translate. */
interface Listed {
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

/** A line of an export, or undefined if it is no Czech entry. Some lines are redirects, which have no language. */
export const czechEntry = (value: unknown): ExportEntry | undefined =>
  isRecord(value) && value.lang_code === 'cs' && typeof value.word === 'string' ? (value as unknown as ExportEntry) : undefined

const PART_OF_SPEECH: Readonly<Record<string, PartOfSpeech>> = { noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb' }

/** The word quizzes' part of speech of an entry, or undefined if it has another one. */
export const partOfSpeech = ({ pos }: ExportEntry): PartOfSpeech | undefined => PART_OF_SPEECH[pos]

/** A definition that only says which form of which word this is; most of them, but not all, are tagged so. */
const INFLECTION =
  /^((první|druhá|třetí) osoba|nominativ|genitiv|dativ|akuzativ|vokativ|lokál|instrumentál) (singuláru|plurálu|jednotného|množného)|^(příčestí|přechodník) .*slovesa /

/** Whether a meaning only says which form of which word this is. */
export const namesForm = ({ form_of = [], glosses = [] }: NonNullable<ExportEntry['senses']>[number]): boolean => form_of.length > 0 || INFLECTION.test(glosses.join(' ').trim())

/** What stands before the word in a definition that is not tagged with it: `třetí osoba jednotného čísla slovesa bílit`. */
const NAMED_AFTER = /.*\b(sloves[ao]?|substantiva?|adjektiva?|jména|slova|zájmena) /

/** Entries that list phrases with the word, or say what it stands for or what it sounds like, though the export tags them as forms. */
const NEVER_A_FORM = new Set(['phrase', 'proverb', 'abbrev', 'prefix', 'suffix', 'intj'])

/**
 * The words that `entry` is a form of, if that is all its meanings say: `bílý` and `bílit` for `bílí`. An entry with any
 * other meaning, or with none, is a word of its own: undefined. Phrases that have the word are none of them.
 */
export function formOnlyOf({ pos, senses = [] }: ExportEntry): string[] | undefined {
  if (senses.length === 0 || !senses.every(namesForm)) return undefined
  if (NEVER_A_FORM.has(pos)) return []
  const named = senses.flatMap(({ form_of = [], glosses = [] }) => {
    if (form_of.length > 0) return form_of.map(({ word }) => word)
    const gloss = glosses.join(' ').replace(/\([^)]*\)/g, ' ').trim()
    if (!NAMED_AFTER.test(gloss)) return []
    const [first = '', ...others] = gloss.replace(NAMED_AFTER, '').split(/ (?:a|nebo|či) |[,/]/)
    // A note may follow the word, so only the first one is taken out of what stands there.
    return [/^\S+( s[ei]\b)?/.exec(first)?.[0] ?? '', ...others.filter((other) => /^\S+( s[ei])?$/.test(other.trim()))]
  })
  return [...new Set(named.flatMap(wordsNamed))].filter((word) => !withoutParticle(word).includes(' '))
}

/** For each way to be out of use: the export's tags that say so, and the labels that it left untranslated. */
const OUT_OF_USE_MARKS: Readonly<Record<OutOfUse, { readonly tags: readonly string[]; readonly label: RegExp }>> = {
  obsolete: { tags: ['obsolete'], label: /zastar/ },
  archaic: { tags: ['archaic'], label: /^staročesky$/ },
  dated: { tags: ['dated', 'outdated'], label: /^dříve$/ },
  rare: { tags: ['rare', 'uncommon'], label: /řidčeji|řídce|zřídka/ },
  dialectal: { tags: ['dialectal'], label: /nářeč/ },
  regional: { tags: ['regional'], label: /hantec|^v okolí / },
}

/** The ways in which a meaning or a form is marked as out of use, in the order of `OUT_OF_USE`; none if it is in use. */
export const outOfUseOf = ({ tags = [], raw_tags = [] }: Listed): OutOfUse[] =>
  OUT_OF_USE.filter((kind) => {
    const marks = OUT_OF_USE_MARKS[kind]
    return tags.some((tag) => marks.tags.includes(tag)) || raw_tags.some((label) => marks.label.test(label))
  })

/** Whether a meaning or a form is marked obsolete, archaic, dated, rare, dialectal or regional. */
export const isOutOfUse = (listed: Listed): boolean => outOfUseOf(listed).length > 0

/**
 * The words that a field of an export names: `kameni / kamenu` names two, `koukat (se)` is `koukat` or `koukat se`.
 * Footnote marks are taken off, and what is no word (a sign, an abbreviation, a note, half a word such as `staro-`) is left out.
 */
export function wordsNamed(text: string): string[] {
  return text
    .split(/\s*[/,]\s*/)
    .flatMap((part) => (/ \((se|si)\)$/.test(part) ? [part.replace(/ \(.*$/, ''), part.replace(/[()]/g, '')] : [part]))
    .map((part) => part.replace(/[*^†]/g, '').trim())
    .filter((part) => /^\p{L}[\p{L}\p{M} -]*\p{L}$/u.test(part))
}

/** The forms an entry lists that are one word, without their reflexive particle. */
export const formsIn = ({ forms = [] }: ExportEntry, keep: (form: Listed) => boolean = () => true): string[] =>
  forms.filter(keep).flatMap(({ form }) => wordsNamed(form).map(withoutParticle)).filter((form) => !form.includes(' '))

/** Whether a form is a variant of the dictionary form (`veliký` of `velký`), not an inflected form. */
export const isVariant = ({ tags = [] }: Listed): boolean => tags.includes('alternative')

/** The variants of the dictionary form that an entry lists and that are in use, with their reflexive particle. */
export const variantsIn = ({ forms = [] }: ExportEntry): string[] => forms.filter((form) => isVariant(form) && !isOutOfUse(form)).flatMap(({ form }) => wordsNamed(form))

/** A word's forms in lower case, itself among them, and its participles as they sound, which more words are made of. */
export interface WordForms {
  readonly forms: ReadonlySet<string>
  readonly participles: ReadonlySet<string>
}

/** The Czech entries of the Czech export. */
export interface Dictionary {
  /** Every spelling that has an entry. */
  readonly words: readonly string[]
  /** The entries of a spelling, in the export's order. */
  entriesOf(word: string): readonly ExportEntry[]
  formsOf(word: string): WordForms
  /** The words related to `word`, in its own entry or in theirs, without the phrases. */
  relatedTo(word: string): readonly string[]
}

export function dictionaryOf(entries: Iterable<ExportEntry>): Dictionary {
  const bySpelling = new Map<string, ExportEntry[]>()
  const related = new Map<string, Set<string>>()
  const add = <Value>(map: Map<string, Set<Value>>, key: string, value: Value) => void (map.get(key)?.add(value) ?? map.set(key, new Set([value])))

  for (const entry of entries) {
    const same = bySpelling.get(entry.word)
    if (same) same.push(entry)
    else bySpelling.set(entry.word, [entry])
    if (partOfSpeech(entry) === undefined) continue
    for (const { word } of entry.related ?? []) {
      if (!isOneWord(word)) continue
      add(related, entry.word, word)
      add(related, word, entry.word)
    }
  }

  const known = new Map<string, WordForms>()
  const entriesOf = (word: string) => bySpelling.get(word) ?? []
  return {
    words: [...bySpelling.keys()],
    entriesOf,
    relatedTo: (word) => [...(related.get(word) ?? [])],
    formsOf(word) {
      const found = known.get(word) ?? wordForms(word, entriesOf(word))
      known.set(word, found)
      return found
    },
  }
}

const isOneWord = (word: string): boolean => /^\p{L}[\p{L}\p{M}]+$/u.test(withoutParticle(word))

function wordForms(word: string, entries: readonly ExportEntry[]): WordForms {
  const isParticiple = ({ tags = [] }: Listed) => (tags.includes('participle') && tags.includes('passive')) || tags.includes('transgressive')
  return {
    forms: new Set([withoutParticle(word), ...entries.flatMap((entry) => formsIn(entry))].map((form) => form.toLowerCase())),
    // Only the transgressive in `-íc` makes an adjective, and a participle needs its `n` or `t`.
    participles: new Set(entries.flatMap((entry) => formsIn(entry, isParticiple)).filter((form) => /(íc|[nt])$/.test(form)).map((form) => soundsOf(form.toLowerCase())[0])),
  }
}

/** The parts of a verb's entry in the English export that name its aspect partners. */
export type AspectEntry = Pick<ExportEntry, 'word' | 'pos' | 'forms' | 'senses'>

/**
 * The aspect partners of each verb of the English export. It keeps a reflexive verb under the plain one, so `dívat se`
 * gets the partner of `dívat` with its own particle, `podívat se`. An entry whose every sense is reflexive says nothing
 * of the plain verb.
 */
export function aspectPartnersOf(entries: Iterable<AspectEntry>): (verb: string) => string[] {
  const partners = new Map<string, { verbs: string[]; reflexiveOnly: boolean }[]>()
  for (const { word, pos, forms = [], senses = [] } of entries) {
    if (pos !== 'verb') continue
    const verbs = forms
      .filter((form) => form.tags?.some((tag) => tag === 'perfective' || tag === 'imperfective') && !isOutOfUse(form))
      .flatMap(({ form }) => wordsNamed(form))
      .filter((verb) => !withoutParticle(verb).includes(' '))
    if (verbs.length === 0) continue
    const reflexiveOnly = senses.length > 0 && senses.every(({ tags }) => tags?.includes('reflexive'))
    partners.set(word, [...(partners.get(word) ?? []), { verbs, reflexiveOnly }])
  }
  return (verb) => {
    const particle = particleOf(verb)
    const own = partners.get(verb)?.filter((entry) => particle !== '' || !entry.reflexiveOnly)
    const plain = particle === '' ? [] : (partners.get(withoutParticle(verb)) ?? [])
    const found = own?.flatMap(({ verbs }) => verbs) ?? plain.flatMap(({ verbs }) => verbs.map((partner) => withoutParticle(partner) + particle))
    return [...new Set(found)].filter((partner) => partner !== verb)
  }
}
