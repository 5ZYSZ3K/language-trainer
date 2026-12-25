/** Makes the items of words from definitions: which words and meanings are kept, and what of each is censored. */
import type { DefinedWord, Meaning } from '../../src/quizzes/word-from-definitions/items'
import { PARTS_OF_SPEECH } from '../../src/quizzes/word/word-facts'
import { censor, wordFamily, wordsIn, type Corrections } from './censor'
import type { WordChanges } from './changes'
import { FUNCTION_WORDS, withoutParticle } from './word-family.cs'
import { formsIn, isOutOfUse, partOfSpeech, wordsNamed, type Dictionary, type ExportEntry } from './wiktionary'

/** How many content words a meaning must have left to be a clue. */
const ENOUGH_WORDS = 2

/** Why a word is left out. A word is counted under the last thing that took its meanings away, in this order. */
export const LEFT_OUT_REASONS = {
  excluded: 'excluded by hand',
  noEntry: 'no entry of its own in the export',
  noDefinition: 'an entry without a definition, or only as a form of another word',
  outOfUse: 'every meaning is obsolete, archaic, dated, rare, dialectal or regional',
  meaningsExcluded: 'its last meanings are excluded by hand',
  thin: 'no meaning has two content words left',
} as const
export type LeftOutReason = keyof typeof LEFT_OUT_REASONS

export interface MadeWords {
  /** In the order of the words given. */
  readonly items: DefinedWord[]
  readonly leftOut: { readonly word: string; readonly reason: LeftOutReason }[]
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: string[]
}

export interface WordSources {
  /** The words of the vocabulary; a repeated one counts once. */
  readonly words: readonly string[]
  readonly dictionary: Dictionary
  readonly aspectPartnersOf: (verb: string) => readonly string[]
  readonly changes: WordChanges
}

export function makeDefinedWords({ words, dictionary, aspectPartnersOf, changes }: WordSources): MadeWords {
  const items: DefinedWord[] = []
  const leftOut: { word: string; reason: LeftOutReason }[] = []
  const matches = new Matches(changes)

  for (const word of new Set(words)) {
    if (matches.excludesWord(word)) {
      leftOut.push({ word, reason: 'excluded' })
      continue
    }
    const entries = dictionary.entriesOf(word).filter((entry) => partOfSpeech(entry) !== undefined)
    const meanings = meaningsOf(word, entries, dictionary, matches)
    if (typeof meanings === 'string') {
      leftOut.push({ word, reason: meanings })
      continue
    }
    const others = (list: readonly string[]) => [...new Set(list)].filter((other) => other !== word)
    const plain = withoutParticle(word)
    items.push({
      prompt: word,
      sourceUrl: `https://cs.wiktionary.org/wiki/${encodeURIComponent(word.replace(/ /g, '_'))}`,
      partsOfSpeech: PARTS_OF_SPEECH.filter((part) => meanings.some((meaning) => meaning.partOfSpeech === part)),
      forms: others(entries.flatMap((entry) => formsIn(entry, (form) => !isOutOfUse(form)))).filter((form) => form !== plain),
      synonyms: others([...entries.flatMap(({ synonyms = [] }) => synonyms.flatMap((synonym) => wordsNamed(synonym.word))), ...matches.synonymsOf(word)]),
      aspectPartners: others(aspectPartnersOf(word)),
      meanings,
    })
  }
  return { items, leftOut, unmatched: matches.unmatched() }
}

/** The meanings to ask `word` by, or why there are none. */
function meaningsOf(word: string, entries: readonly ExportEntry[], dictionary: Dictionary, changes: Matches): Meaning[] | LeftOutReason {
  if (entries.length === 0) return 'noEntry'
  const isFamily = wordFamily(word, dictionary)
  const { forms } = dictionary.formsOf(word)

  const meanings: Meaning[] = []
  let reason: LeftOutReason = 'noDefinition'
  const lost = (why: LeftOutReason) => {
    const order = Object.keys(LEFT_OUT_REASONS)
    if (order.indexOf(why) > order.indexOf(reason)) reason = why
  }
  for (const entry of entries) {
    for (const sense of entry.senses ?? []) {
      const definition = cleanDefinition(sense.glosses?.join(' ') ?? '')
      if (!/\p{L}/u.test(definition) || (sense.form_of?.length ?? 0) > 0 || INFLECTION.test(definition)) continue
      if (isOutOfUse(sense) || LEADING_OLD_LABEL.test(definition)) {
        lost('outOfUse')
        continue
      }
      const { note, text } = splitNote(definition, forms)
      const corrections = changes.correctionsOf(word, text)
      if (changes.excludesMeaning(word, note, text)) {
        lost('meaningsExcluded')
        continue
      }
      const { censored, wordsLeft } = censor(text, isFamily, corrections)
      if (wordsLeft < ENOUGH_WORDS) {
        lost('thin')
        continue
      }
      meanings.push({ partOfSpeech: partOfSpeech(entry)!, ...(note && { note }), text, ...(censored.length > 0 && { censored }) })
    }
  }
  return meanings.length > 0 ? meanings : reason
}

/** A definition that only says which form of which word this is; most of them, but not all, are tagged so. */
const INFLECTION =
  /^((první|druhá|třetí) osoba|nominativ|genitiv|dativ|akuzativ|vokativ|lokál|instrumentál) (singuláru|plurálu|jednotného|množného)|^(příčestí|přechodník) .*slovesa /

/** A label in brackets at the start that says what a tag otherwise does. */
const LEADING_OLD_LABEL = /^\((dříve|staročesky|zastarale|řidčeji|nářečně)\)/

/** The definition without the numbers in brackets that refer to other meanings of the page: they are not the numbers the quiz shows. */
const cleanDefinition = (gloss: string): string =>
  gloss
    .replace(/(,?\s*(\(\d{1,2}(,\s*\d{1,2})*\)|\[\d{1,2}(,\s*\d{1,2})*\]))+/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ (?=[,;.)])/g, '')
    .replace(/[\s,;:]+$/, '')
    .trim()

/** Terms that make the brackets a grammar note, though they name no case and don't show the word. */
const GRAMMAR_TERM =
  /sloves|přechodn|tranzitivn|singulár|plurál|množném|\bmn\.|počitateln|hromadné|pomnožné|stupňovateln|zvratn|osobně|\brodu\b|uvozuje|připojuje|vazb|způsobu|absolutně|infinitiv|\bve spojení\b|^\((místa|času|míry)\)$/

/**
 * Takes the grammar note off the start of a definition: brackets with a `+`, a form of the word, a term of grammar, or
 * nothing but words such as `něco`. Any other brackets there say what the meaning is about (`(o rybách)`), so they stay.
 */
function splitNote(definition: string, forms: ReadonlySet<string>): { note?: string; text: string } {
  const end = closingBracket(definition)
  if (end === undefined) return { text: definition }
  const note = definition.slice(0, end + 1)
  const words = wordsIn(note)
  const isGrammar = note.includes('+') || GRAMMAR_TERM.test(note) || words.some((word) => forms.has(word)) || words.every((word) => FUNCTION_WORDS.has(word))
  const text = definition.slice(end + 1).replace(/^[\s:,;]+/, '')
  return isGrammar && text !== '' ? { note, text } : { text: definition }
}

/** Where the brackets that open `text` close, or undefined if it opens with none. */
function closingBracket(text: string): number | undefined {
  if (!text.startsWith('(')) return undefined
  let depth = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') depth++
    else if (text[i] === ')' && --depth === 0) return i
  }
  return undefined
}

/** The changes written by hand, and which of them have matched something so far. */
class Matches {
  private readonly matched = new Set<unknown>()

  constructor(private readonly changes: WordChanges) {}

  excludesWord(word: string): boolean {
    return this.changes.excludedWords.includes(word) && this.match(word)
  }

  excludesMeaning(word: string, note: string | undefined, text: string): boolean {
    const found = this.changes.excludedMeanings.filter((entry) => entry.word === word && (entry.meaning === text || entry.meaning === `${note} ${text}`))
    return found.map((entry) => this.match(entry)).length > 0
  }

  /** The corrections of `word`. Those that name a word of `text` count as matched. */
  correctionsOf(word: string, text: string): Corrections {
    const { censor = [], keep = [] } = this.changes.censoring.find((entry) => entry.word === word) ?? {}
    const found = new Set(wordsIn(text))
    for (const corrected of [...censor, ...keep]) if (found.has(corrected.toLowerCase())) this.match(`${word}/${corrected}`)
    return { censor: censor.map((other) => other.toLowerCase()), keep: keep.map((other) => other.toLowerCase()) }
  }

  /** The synonyms added to `word`, which is an item. */
  synonymsOf(word: string): readonly string[] {
    const entry = this.changes.synonyms.find((synonym) => synonym.word === word)
    if (entry) this.match(entry)
    return entry?.add ?? []
  }

  unmatched(): string[] {
    const { excludedWords, excludedMeanings, censoring, synonyms } = this.changes
    const missing = (key: unknown) => !this.matched.has(key)
    return [
      ...excludedWords.filter(missing).map((word) => `excludedWords: ${word} is not a word of the vocabulary`),
      ...excludedMeanings.filter(missing).map(({ word, meaning }) => `excludedMeanings: ${word} has no meaning "${meaning}"`),
      ...censoring.flatMap(({ word, censor = [], keep = [] }) =>
        [...censor, ...keep].filter((corrected) => missing(`${word}/${corrected}`)).map((corrected) => `censoring: no definition of ${word} has the word ${corrected}`),
      ),
      ...synonyms.filter(missing).map(({ word }) => `synonyms: ${word} is not a word that the quiz asks`),
    ]
  }

  private match(key: unknown): true {
    this.matched.add(key)
    return true
  }
}
