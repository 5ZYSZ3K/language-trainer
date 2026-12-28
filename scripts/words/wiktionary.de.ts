/** How the entries of German words are read: what the German Wiktionary's say in German. */
import { GENDERS, type Gender, type NounFacts } from '../../src/quizzes/word/nouns'
import { germanArticles, germanWordRules } from '../../src/quizzes/word/word-rules.de'
import type { Inflection, SeparableParts } from '../../src/quizzes/word-from-sentences/inflection'
import { inflectionOf, isInflection, meaningsIn, outOfUseOf } from './definitions.de'
import { isOutOfUse, isVariant, partOfSpeech, wordsOfForm, type EntryRules, type ExportEntry, type Sense } from './wiktionary'
import { wordsIn } from './words-in'

type Form = NonNullable<ExportEntry['forms']>[number]
type Synonym = NonNullable<ExportEntry['synonyms']>[number]

/** The part of speech that an entry gets which only says that it is an old or a Swiss spelling of another word (`daß`). */
export const SPELLING_ONLY = 'spelling'

/** German's way of reading the entries of the German Wiktionary. */
export const germanEntries: EntryRules = {
  ...germanWordRules,
  code: 'de',
  entryUrl: (word) => `https://de.wiktionary.org/wiki/${encodeURIComponent(word.replace(/ /g, '_'))}`,
  meaningsIn,
  inflectionOf,
  outOfUseOf,

  /**
   * An entry that only names forms of other words (`Haus`, the genitive of `Hau`) is no entry of the word: it keeps no
   * part of speech and no forms, only the words it names. A surname (`Junge`) has forms of its own, not the word's.
   */
  adapt(entry) {
    const { word, lang_code, pos, senses = [], forms = [], synonyms = [] } = entry
    if (senses.length > 0 && senses.every(isInflection)) return { word, lang_code, pos: partOfSpeech(entry) ? 'form' : pos, senses: namesOf(senses) }
    if (pos === 'unknown' && entry.tags?.includes('alt-of')) return { word, lang_code, pos: SPELLING_ONLY }
    if (pos === 'name') return { ...entry, forms: [] }
    const otherWords = forms.filter(isOtherWord).map(({ form }) => form)
    const read = { ...entry, forms: formsOfWord(word, forms), ...(otherWords.length > 0 && { otherWords }), ...(pos === 'noun' && { noun: readNoun(entry) }) }
    const inflection = inflectionIn(entry)
    if (pos !== 'verb') return { ...read, ...(inflection && { inflection }) }
    return {
      ...read,
      senses: isAlwaysReflexive(entry) ? senses.map((sense) => ({ ...sense, tags: [...(sense.tags ?? []), 'reflexive'] })) : senses,
      forms: [...read.forms, ...declinedParticiples(entry)],
      synonyms: withoutPhrasePieces(synonyms),
      ...(inflection && { inflection }),
    }
  },

  /** `sich beeilen` is also `beeilen`, by which the vocabulary and the dictionary know it, and so is `(sich) beeilen`. */
  spellingsOf(text) {
    const plain = /^(?:sich|\(sich\)) (\S+)$/.exec(text)?.[1]
    return plain === undefined ? [text] : [plain, `sich ${plain}`]
  },
}

/** The words that senses name, each once: an adjective's form has a sense for each of a dozen cases. */
function namesOf(senses: readonly Sense[]): ExportEntry['senses'] {
  const names = new Set(senses.flatMap((sense) => wordsOfForm(sense, inflectionOf) ?? []))
  return names.size > 0 ? [{ form_of: [...names].map((word) => ({ word })) }] : [{ glosses: senses[0]!.glosses, tags: senses[0]!.tags }]
}

/** What the export lists among the forms, though it is another word or no word: `Häuschen`, `Hs.`, `♓`. */
const NO_FORM: ReadonlySet<string> = new Set(['diminutive', 'affective', 'abbreviation', 'symbol'])
/** The head of the column with `freuen Sie sich!`, the only one that is a word. */
const TABLE_HEAD = 'Höflichkeitsform'
const CASES: ReadonlySet<string> = new Set(['nominative', 'genitive', 'dative', 'accusative'])

/** Whether a listed form is the other gender's noun (`Lehrer` for `Lehrerin`): it has no case, as a form of an adjective or of `Erwachsener` has. */
const isOtherGender = ({ tags = [] }: Form): boolean => !tags.some((tag) => CASES.has(tag)) && (tags.includes('masculine') || tags.includes('feminine'))

/** Whether a listed form is a word of its own with another meaning: a diminutive or the other gender's noun. */
const isOtherWord = (form: Form): boolean => form.tags?.includes('diminutive') || isOtherGender(form)

/** Whether a listed form is one of the word at all. */
function isForm({ form, tags = [] }: Form, word: string): boolean {
  if (tags.some((tag) => NO_FORM.has(tag))) return false
  if (form === TABLE_HEAD) return false
  // The verb that the perfect is formed with.
  if (tags.includes('auxiliary') && (form === 'haben' || form === 'sein')) return false
  // The Swiss spelling (`gross`), which is not always tagged as one.
  if ((tags.includes('Switzerland') && isVariant({ tags })) || (word.includes('ß') && form === word.replaceAll('ß', 'ss'))) return false
  if (isOtherGender({ form, tags })) return false
  // The export makes a dative without the final -e of a feminine noun (`Kris` for `Krise`).
  return !(tags.some((tag) => CASES.has(tag)) && tags.includes('variant'))
}

const { definite } = germanArticles
const GENDER_OF: ReadonlyMap<string | undefined, Gender> = new Map(GENDERS.map((gender) => [definite[gender], gender]))
/** A form that the table of inflection has with its definite article (`der Erwachsene`), in two parts. */
const WITH_DEFINITE_ARTICLE = new RegExp(`^(${Object.values(definite).join('|')}) (.+)$`)

/**
 * What a noun's entry says of its definite articles. The export's tags name the genders in alphabetical order, so the main one is
 * the first of the table of inflection, whose rows have a definite article each. A noun with no gender and only plurals in its
 * table has no singular. An adjective used as a noun has another form after the definite article (`der Erwachsene`), which
 * is its dictionary form without the ending; the feminine counts if the entry lists that same form for it, in use
 * (`Beamte`, which is rare, does not: the woman is a `Beamtin`).
 */
function readNoun({ word, tags = [], forms = [] }: ExportEntry): NounFacts {
  const nominatives = forms.filter((form) => form.tags?.includes('nominative'))
  const singulars = nominatives.filter((form) => form.tags!.includes('singular'))
  const named = GENDERS.filter((gender) => tags.includes(gender))
  const inTable = singulars.flatMap(({ form, article = WITH_DEFINITE_ARTICLE.exec(form)?.[1] }) => GENDER_OF.get(article) ?? []).filter((gender) => named.includes(gender))
  const genders = [...new Set([...inTable, ...named])]
  if (genders.length === 0) return singulars.length === 0 && nominatives.length > 0 ? { genders, noSingular: true } : { genders }

  const declined = singulars.map(({ form }) => WITH_DEFINITE_ARTICLE.exec(form)?.[2]).find((form) => form !== undefined && (word === `${form}r` || word === `${form}s`))
  if (declined === undefined) return { genders }
  const hasFeminine = forms.some((form) => form.form === declined && isOtherGender(form) && form.tags!.includes('feminine') && outOfUseOf(form).length === 0)
  return { genders, afterDefiniteArticle: { form: declined, genders: hasFeminine ? [...genders, 'feminine'] : genders } }
}

/** The words that the tables of inflection write around a form: `er/sie/es freut sich`, `freuen Sie sich!`, `der Erwachsene`, `am größten`. */
const BEFORE = /^(?:er\/sie\/es|ich|du|er|sie|es|wir|ihr|der|die|das|des|dem|den|eine?[mnrs]?|keine?[mnrs]?|am) /
const PRONOUN = '(?:mich|mir|dich|dir|sich|uns|euch)'
/** What may stand between a finite form and its separable prefix in a table. */
const BETWEEN = new RegExp(`^(?:Sie|${PRONOUN})$`)
const plainForm = (form: string): string =>
  form
    .replace(/\s*[!…]$/, '')
    .replace(BEFORE, '')
    .replace(new RegExp(`^${PRONOUN} `), '')
    .replace(new RegExp(` (?:Sie|${PRONOUN}|Sie sich)$`), '')

/**
 * The listed forms that are forms of the word, as the word quizzes have them: without the words around them, and each
 * once for each way it is marked, since a verb has hundreds. What is still several words then (`habe gefreut`,
 * `rufe an`) is dropped, but for a variant of the dictionary form (`stehen bleiben`).
 */
function formsOfWord(word: string, forms: readonly Form[]): Form[] {
  const kept = new Map<string, Form>()
  for (const listed of forms) {
    if (!isForm(listed, word)) continue
    const tags = tagsOf(listed)
    // The words of a variant are its own: `ein Mal` for `einmal`.
    const form = isVariant({ tags }) ? listed.form : plainForm(listed.form)
    if (form.includes(' ') && !isVariant({ tags })) continue
    const key = [form, isVariant({ tags }), ...outOfUseOf(listed)].join()
    if (!kept.has(key)) kept.set(key, { form, tags, ...(listed.raw_tags && { raw_tags: listed.raw_tags }) })
  }
  return [...kept.values()]
}

/** What the tables of an entry say that its forms, each a single word without its place in the table, do not. */
function inflectionIn(entry: ExportEntry): Inflection | undefined {
  if (entry.pos === 'noun') {
    const pluralOnly = pluralOnlyIn(entry)
    return pluralOnly.length > 0 ? { pluralOnly } : undefined
  }
  const separable = entry.pos === 'verb' ? separableIn(entry) : undefined
  return separable && { separable }
}

/** The forms of a noun that its tables have in the plural and nowhere in the singular; none for a noun with no singular. */
function pluralOnlyIn({ word, forms = [] }: ExportEntry): string[] {
  const inTables = forms.filter((form) => isForm(form, word) && form.tags?.some((tag) => tag === 'singular' || tag === 'plural')).map(({ form, tags }) => ({ form: plainForm(form), tags: tags! }))
  const singulars = new Set([word, ...inTables.filter(({ tags }) => tags.includes('singular')).map(({ form }) => form)])
  if (!inTables.some(({ tags }) => tags.includes('singular'))) return []
  return [...new Set(inTables.map(({ form }) => form))].filter((form) => !singulars.has(form) && !form.includes(' '))
}

/** A verb's separable prefix and the finite forms that its tables have before it (`rufe an`, `rufen Sie an!`, `er/sie/es ruft an`); undefined for any other verb. */
function separableIn({ word, forms = [] }: ExportEntry): SeparableParts | undefined {
  let prefix: string | undefined
  const finite = new Set<string>()
  for (const listed of forms) {
    if (!listed.form.includes(' ')) continue
    const [form, last, ...others] = plainForm(listed.form).split(' ').filter((part, i) => i === 0 || !BETWEEN.test(part))
    if (form === undefined || last === undefined || others.length > 0 || last.length >= word.length || !word.startsWith(last)) continue
    // A label may stand in the form's place: `selten: leid!`.
    if (!/^\p{L}+$/u.test(form) || isOutOfUse(listed, { outOfUseOf })) continue
    prefix ??= last
    if (last === prefix) finite.add(form)
  }
  return prefix === undefined ? undefined : { prefix, forms: [...finite] }
}

/** A variant is one of the dictionary form (`Friede` for `Frieden`), unless a label names its place in the table or it is a verb's participle (`gemocht`). */
function tagsOf({ form, tags = [], raw_tags = [] }: Form): readonly string[] {
  if (!tags.includes('variant') || raw_tags.some((label) => /\b(Singular|Plural)\b/.test(label)) || /^ge\S+(t|en)$/.test(form)) return tags
  return [...tags.filter((tag) => tag !== 'variant'), 'alternative']
}

/** Whether a verb is reflexive though none of its meanings says so (`schämen`): its tables have it with the pronoun alone (`ich schäme mich`). */
function isAlwaysReflexive({ senses = [], forms = [] }: ExportEntry): boolean {
  if (senses.some(({ tags }) => tags?.includes('reflexive'))) return false
  const conjugated = forms.filter(({ form }) => /^(ich|er\/sie\/es) /.test(form))
  return conjugated.length > 0 && conjugated.every(({ form }) => new RegExp(` ${PRONOUN}(?!\\p{L})`, 'u').test(form))
}

/**
 * The declined participles (`schneidendes`) that a verb's definitions have. The export does not list them, but they are
 * forms of the word and would give it away; all of every verb would make the data a tenth larger.
 */
function declinedParticiples({ senses = [], forms = [] }: ExportEntry): Form[] {
  const participles = new Set(forms.filter(({ form, tags }) => tags?.includes('participle') && !form.includes(' ')).map(({ form }) => form))
  const words = new Set(senses.flatMap(({ glosses = [] }) => glosses.flatMap(wordsIn)))
  return [...participles].flatMap((participle) => ['e', 'em', 'en', 'er', 'es'].map((ending) => participle + ending)).filter((form) => words.has(form)).map((form) => ({ form }))
}

/** What a verb's synonym of one word looks like. */
const INFINITIVE = /^\p{Ll}*(?:e[lr]?n|sein|tun)$/u

/**
 * A verb's synonyms without the phrases that the export broke into words: `Schmutz`, `entfernen`. A piece that is no
 * infinitive shows one, and the infinitive after it in the list, for the same meaning, ends it; but after `sich` it is a reflexive verb.
 */
function withoutPhrasePieces(synonyms: readonly Synonym[]): Synonym[] {
  let piece: Synonym | undefined
  return synonyms.filter((synonym) => {
    const before = piece
    piece = undefined
    if (synonym.word.includes(' ')) return true
    if (!INFINITIVE.test(synonym.word)) {
      // Half a word (`ver-`) is none of a phrase.
      if (!/^-|-$/.test(synonym.word)) piece = synonym
      return false
    }
    return before === undefined || before.word === 'sich' || before.sense_index !== synonym.sense_index
  })
}
