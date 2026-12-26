/** Makes the definitions of the words that words from definitions may ask: every meaning that the export has of them. */
import type { Meaning } from '../../src/quizzes/word-from-definitions/items'
import type { WordDefinitions } from '../../src/quizzes/word-from-definitions/join.cs'
import { AppliedChanges, type WordChanges } from './changes'
import { readEntriesOf } from './facts'
import { outOfUseOf, partOfSpeech, type Dictionary, type ExportEntry } from './wiktionary'
import { wordsIn } from './word-family'
import { FUNCTION_WORDS } from './word-family.cs'

/**
 * Why a word is left out. The last reason is the quiz's own (see `meaningsToShow`): such a word is among the definitions,
 * but the join makes no item of it.
 */
export const LEFT_OUT_REASONS = {
  excluded: 'excluded by hand',
  noEntry: 'no entry of its own in the export',
  noDefinition: 'an entry without a definition',
  weak: 'every meaning is only a blank, or has a blank and fewer than three words beside it',
} as const
export type LeftOutReason = keyof typeof LEFT_OUT_REASONS

export interface MadeDefinitions {
  /** In the order of the words given. */
  readonly items: WordDefinitions[]
  readonly leftOut: { readonly word: string; readonly reason: LeftOutReason }[]
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: string[]
}

export interface DefinitionSources {
  /** The words of the vocabulary; a repeated one counts once. */
  readonly words: readonly string[]
  readonly dictionary: Dictionary
  readonly changes: WordChanges
}

export function makeDefinitions({ words, dictionary, changes }: DefinitionSources): MadeDefinitions {
  const items: WordDefinitions[] = []
  const leftOut: { word: string; reason: LeftOutReason }[] = []
  const vocabulary = new Set(words)
  const applied = new AppliedChanges('definitions', changes, vocabulary)

  for (const word of vocabulary) {
    if (applied.excludesWord(word)) {
      leftOut.push({ word, reason: 'excluded' })
      continue
    }
    const entries = readEntriesOf(word, dictionary)
    const meanings = meaningsOf(word, entries, dictionary)
    if (meanings.length > 0) items.push({ prompt: word, meanings })
    else leftOut.push({ word, reason: entries.length === 0 ? 'noEntry' : 'noDefinition' })
  }
  return { items, leftOut, unmatched: applied.unmatched() }
}

/** Every meaning of `word`, in the order of its entries; a sense that the export has no definition of is none. */
function meaningsOf(word: string, entries: readonly ExportEntry[], dictionary: Dictionary): Meaning[] {
  const { forms } = dictionary.formsOf(word)
  return entries.flatMap((entry) =>
    (entry.senses ?? []).flatMap((sense): Meaning[] => {
      const definition = cleanDefinition(sense.glosses?.join(' ') ?? '')
      if (!/\p{L}/u.test(definition)) return []
      const { note, text } = splitNote(definition, forms)
      const label = LEADING_LABEL.exec(definition)?.[1]
      const outOfUse = outOfUseOf({ tags: sense.tags, raw_tags: [...(sense.raw_tags ?? []), ...(label ? [label] : [])] })
      return [{ partOfSpeech: partOfSpeech(entry)!, ...(note && { note }), text, ...(outOfUse.length > 0 && { outOfUse }) }]
    }),
  )
}

/** A label in brackets at the start that says what a tag otherwise does. It stays in the text. */
const LEADING_LABEL = /^\((dříve|staročesky|zastarale|řidčeji|nářečně)\)/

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
 * Takes the grammar notes off the start of a definition: brackets with a `+`, a form of the word, a term of grammar, or
 * nothing but words such as `něco`. Any other brackets there say what the meaning is about (`(o rybách)`), so they stay
 * in the text, also in front of a note.
 */
function splitNote(definition: string, forms: ReadonlySet<string>): { note?: string; text: string } {
  const notes: string[] = []
  const about: string[] = []
  let rest = definition
  for (let end = closingBracket(rest); end !== undefined; end = closingBracket(rest)) {
    const brackets = rest.slice(0, end + 1)
    ;(isGrammarNote(brackets, forms) ? notes : about).push(brackets)
    rest = rest.slice(end + 1).replace(/^[\s:,;]+/, '')
  }
  return notes.length > 0 && rest !== '' ? { note: notes.join(' '), text: [...about, rest].join(' ') } : { text: definition }
}

function isGrammarNote(brackets: string, forms: ReadonlySet<string>): boolean {
  const words = wordsIn(brackets)
  return brackets.includes('+') || GRAMMAR_TERM.test(brackets) || words.some((word) => forms.has(word)) || words.every((word) => FUNCTION_WORDS.has(word))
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
