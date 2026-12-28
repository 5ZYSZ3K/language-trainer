/** What German brings to the choice of the example sentences: which uses are another word's, old spellings, the word family and the inflection. */
import type { Inflection } from '../../src/quizzes/word-from-sentences/inflection'
import type { ExampleSentence } from '../../src/quizzes/word-from-sentences/items'
import { textOf } from '../../src/quizzes/word-from-sentences/sentence-rules'
import { hasMisplacedImperative, lookedUpAs, possibleSplitsIn } from '../../src/quizzes/word-from-sentences/sentence-rules.de'
import type { SentenceChoiceRules } from './language'
import { addTo } from './add-to'
import { formOnlyOf, formsIn, isOutOfUse, partOfSpeech, type Dictionary, type ExportEntry } from './wiktionary'
import { SPELLING_ONLY } from './wiktionary.de'
import { placedWordsIn } from './words-in'

/** The verb's or noun's inflection by all its entries: a form that is a singular in one of them is not only plural. */
export function wordInflectionOf(word: string, dictionary: Dictionary): Inflection | undefined {
  const entries = dictionary.entriesOf(word)
  const forms = dictionary.formsOf(word)
  const reflexive = entries.some((entry) => partOfSpeech(entry) === 'verb' && dictionary.rules.meaningsIn(entry, forms).some((meaning) => meaning.reflexive !== undefined))
  const separables = entries.flatMap(({ inflection }) => inflection?.separable ?? [])
  const [first] = separables
  const nouns = entries.filter((entry) => partOfSpeech(entry) === 'noun' && !entry.noun?.noSingular)
  const isPluralOnly = (form: string) => nouns.every(({ inflection, forms: own = [] }) => inflection?.pluralOnly?.includes(form) || !own.some((other) => other.form === form))
  const pluralOnly = [...new Set(nouns.flatMap(({ inflection }) => inflection?.pluralOnly ?? []))].filter(isPluralOnly)
  if (!reflexive && !first && pluralOnly.length === 0) return undefined
  return {
    ...(reflexive && { reflexive }),
    ...(first && { separable: { prefix: first.prefix, forms: [...new Set(separables.filter(({ prefix }) => prefix === first.prefix).flatMap((separable) => separable.forms))] } }),
    ...(pluralOnly.length > 0 && { pluralOnly }),
  }
}

/** A split verb is two words of its sentence, which may stand far apart. */
export const splitParts: NonNullable<SentenceChoiceRules['splitParts']> = ({ inflection }) => inflection?.separable?.forms.map((form) => [form, inflection.separable!.prefix]) ?? []

/** The separable prefixes that each finite form has in some verb of the export, not only of the vocabulary. */
function prefixesByForm(dictionary: Dictionary): ReadonlyMap<string, ReadonlySet<string>> {
  const prefixes = new Map<string, Set<string>>()
  for (const word of dictionary.words) {
    for (const { inflection } of dictionary.entriesOf(word)) for (const form of inflection?.separable?.forms ?? []) addTo(prefixes, form, inflection!.separable!.prefix)
  }
  return prefixes
}

/** The verbs that a sentence may have split, each as it would be in one word: `umbringe` for `Ich bringe dich um`. */
export const splitWords: NonNullable<SentenceChoiceRules['splitWords']> = (dictionary) => {
  const prefixesOf = prefixesByForm(dictionary)
  return (text) => {
    const found: string[] = []
    possibleSplitsIn(text, (form, prefix) => {
      if (prefixesOf.get(form)?.has(prefix)) found.push(prefix + form)
      return false
    })
    return found
  }
}

/** Entries that are no word of a sentence, or that only say something of other words. */
const NO_WORD: ReadonlySet<string> = new Set(['form', 'unknown', SPELLING_ONLY, 'phrase', 'proverb', 'abbrev', 'character', 'symbol', 'prefix', 'suffix', 'affix', 'interfix', 'circumfix', 'infix'])
/** Whether an entry is of a word that is no noun, verb, adjective or adverb: a function word, a numeral, a name. A phrase is none (`Himmel, Arsch und Zwirn`), whose words the export would list as its forms. */
const isOtherKind = (entry: ExportEntry): boolean => partOfSpeech(entry) === undefined && !NO_WORD.has(entry.pos) && /^[\p{L}\p{M}-]+$/u.test(entry.word)

/**
 * German's test for a use that could be another word's. Capitals count, except where the use begins a sentence, and only some
 * words can claim a form: those of the vocabulary, and those that are no noun, verb, adjective or adverb. Without that a rare
 * word such as `heuen` would take `heute` away.
 *
 * A finite form with a separable prefix at the end of its clause belongs to the separable verb, whichever the export has, and so
 * does the prefix: neither the plain verb is asked by it (`rufen`) nor a word spelled as the prefix is (`teil`). That goes past
 * the words that end a clause: it is better to pass over a sentence of `sehen` than to give it one of `aussehen` (`Er sieht wie
 * ein Arzt aus`). A short imperative that does not begin its clause is taken for another word too (`Er nimmt teil an dem Rennen`).
 */
export const otherUses: NonNullable<SentenceChoiceRules['otherUses']> = (dictionary, vocabulary) => {
  const claims = new Map<string, Set<string>>()
  const splitClaims = new Map<string, Set<string>>()
  const prefixesOf = prefixesByForm(dictionary)
  for (const word of dictionary.words) {
    for (const entry of dictionary.entriesOf(word)) {
      const separable = entry.inflection?.separable
      if (separable && vocabulary.has(word)) for (const form of separable.forms) addTo(splitClaims, `${form} ${separable.prefix}`, word)
      const named = formOnlyOf(entry, dictionary.rules)
      if (named) for (const other of named.filter((name) => vocabulary.has(name))) addTo(claims, word, other)
      else if (vocabulary.has(word) || isOtherKind(entry)) for (const form of [word, ...formsIn(entry, dictionary.rules)]) addTo(claims, form, word)
    }
  }
  const isVerb = (word: string) => dictionary.entriesOf(word).some((entry) => partOfSpeech(entry) === 'verb')
  const hasOther = (claimed: Map<string, Set<string>>, form: string, word: string) => [...(claimed.get(form) ?? [])].some((other) => other !== word)

  /** Where each sentence asked about has a part of a split verb. */
  const known = new WeakMap<ExampleSentence, ReadonlySet<number>>()
  const splitAt = (sentence: ExampleSentence): ReadonlySet<number> => {
    const found = known.get(sentence) ?? new Set(possibleSplitsIn(sentence.text, (form, prefix) => prefixesOf.get(form)?.has(prefix) ?? false).flat())
    known.set(sentence, found)
    return found
  }

  return (word, blank, sentence) => {
    const { text } = sentence
    const [[start, end], prefix] = blank
    const forms = lookedUpAs(text.slice(start, end), start, text)
    if (prefix) return forms.some((form) => hasOther(splitClaims, `${form} ${textOf([prefix], text)}`, word))
    return forms.some((form) => hasOther(claims, form, word)) || splitAt(sentence).has(start) || (isVerb(word) && hasMisplacedImperative(word, text, start))
  }
}

/** `word` with each `ß` as `ss`, and with any `ss` as `ß`. */
function swapped(word: string): string[] {
  const spellings = word.includes('ß') ? [word.replaceAll('ß', 'ss')] : []
  for (let at = word.indexOf('ss'); at >= 0; at = word.indexOf('ss', at + 2)) spellings.push(`${word.slice(0, at)}ß${word.slice(at + 2)}`)
  return spellings
}

/**
 * German's test for a sentence with a word that the dictionary knows only once `ß` and `ss` are swapped: `daß`, and Swiss
 * `gross`. An entry that only says that it is such a spelling does not count as knowing it, nor does a form out of use (`mußte`),
 * and a word outside the vocabulary counts for less than one in it: `Strasse` is taken for `Straße`, though it is a form of `Strass`.
 */
export const oldSpelling: NonNullable<SentenceChoiceRules['oldSpelling']> = (dictionary, vocabulary) => {
  /** The words with `ß` or `ss` that the dictionary knows; those of them that are of the vocabulary; and those that are no noun, verb, adjective or adverb. */
  const known = new Set<string>()
  const ofVocabulary = new Set<string>()
  const ofOtherKind = new Set<string>()
  for (const word of dictionary.words) {
    for (const entry of dictionary.entriesOf(word)) {
      if (entry.pos === SPELLING_ONLY) continue
      const isAsked = [word, ...(formOnlyOf(entry, dictionary.rules) ?? [])].some((name) => vocabulary.has(name))
      for (const form of [word, ...formsIn(entry, dictionary.rules, (listed) => !isOutOfUse(listed, dictionary.rules))]) {
        if (!/ß|ss/.test(form)) continue
        known.add(form)
        if (isAsked) ofVocabulary.add(form)
        if (isOtherKind(entry)) ofOtherKind.add(form)
      }
    }
  }
  return (text) =>
    /ß|ss/.test(text) &&
    placedWordsIn(text).some(({ written }) => {
      if (!/ß|ss/.test(written)) return false
      // Any capital, not only that of a sentence's first word: `etwas Großes` is no old spelling, though a name `Grosses` has an entry.
      const looked = [written, written.charAt(0).toLowerCase() + written.slice(1)]
      if (looked.some((word) => ofVocabulary.has(word) || ofOtherKind.has(word))) return false
      const better = looked.some((word) => known.has(word)) ? ofVocabulary : known
      return looked.some((word) => swapped(word).some((other) => better.has(other)))
    })
}

const FUNCTION_POS: ReadonlySet<string> = new Set(['pron', 'det', 'prep', 'postp', 'conj', 'particle', 'num', 'intj'])
const functionWords = new WeakMap<Dictionary, ReadonlySet<string>>()
/** The function words of the dictionary in all their forms, in lower case. */
function functionWordsOf(dictionary: Dictionary): ReadonlySet<string> {
  const known = functionWords.get(dictionary)
  if (known) return known
  const own = new Set<string>()
  for (const word of dictionary.words) {
    for (const entry of dictionary.entriesOf(word)) if (FUNCTION_POS.has(entry.pos)) for (const form of [word, ...formsIn(entry, dictionary.rules)]) own.add(form.toLowerCase())
  }
  functionWords.set(dictionary, own)
  return own
}

const FEWEST_OF_ANSWER = 4
const FEWEST_OF_OTHER = 5
const UMLAUTS: Readonly<Record<string, string>> = { ä: 'a', ö: 'o', ü: 'u' }
/** A word in small letters, with its umlauts as plain vowels: `Bücher` has the `buch` of `Buch`. */
const plainOf = (word: string): string => word.toLowerCase().replace(/[äöü]/g, (umlaut) => UMLAUTS[umlaut]!)

/**
 * The test for a word of `answer`'s word family, by spelling, since the export relates hardly any words: one that has the
 * answer's stem (`Wörterbuch` for `Buch`), or whose stem the answer has (`Erfolg` for `Misserfolg`); and a form of a word that the
 * export does relate, or of the answer itself, in or out of use. A function word is none (`seine` for `sein`), nor is a part of
 * the answer's own spelling (`Shirt` in `T-Shirt`).
 */
export function wordFamily(answer: string, dictionary: Dictionary): (word: string) => boolean {
  const exempt = functionWordsOf(dictionary)
  const related = [answer, ...dictionary.relatedTo(answer)].map((word) => dictionary.formsOf(word))
  const isVerb = dictionary.entriesOf(answer).some((entry) => partOfSpeech(entry) === 'verb')
  const parts = new Set(answer.includes('-') ? answer.toLowerCase().split('-') : [])
  const whole = plainOf(answer)
  const stem = whole.replace(isVerb ? /e?n$/ : /e$/, '')
  return (word) => {
    const lower = word.toLowerCase()
    if (exempt.has(lower) || parts.has(lower)) return false
    if (related.some((forms) => forms.has(lower))) return true
    const other = plainOf(lower)
    const otherStem = other.replace(/(?:e[mnrs]?|n|s)$/, '')
    return (stem.length >= FEWEST_OF_ANSWER && other.includes(stem)) || (otherStem.length >= FEWEST_OF_OTHER && whole.includes(otherStem))
  }
}
