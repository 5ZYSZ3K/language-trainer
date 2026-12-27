/** Makes the definitions of the words that words from definitions may ask: every meaning that the export has of them. */
import type { Meaning } from '../../src/quizzes/word-from-definitions/items'
import { withReferences } from '../../src/quizzes/word-from-definitions/references'
import type { WordDefinitions } from '../../src/quizzes/word-from-definitions/join'
import { AppliedChanges, type WordChanges } from './changes'
import { readEntriesOf } from './facts'
import { partOfSpeech, type Dictionary, type ExportEntry } from './wiktionary'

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

/** Every meaning of `word`, in the order of its entries. An entry's references count its own meanings, so they move on by those before it. */
function meaningsOf(word: string, entries: readonly ExportEntry[], dictionary: Dictionary): Meaning[] {
  const forms = dictionary.formsOf(word)
  const meanings: Meaning[] = []
  for (const entry of entries) {
    const before = meanings.length
    const own = dictionary.rules.meaningsIn(entry, forms)
    meanings.push(...own.map((meaning) => ({ partOfSpeech: partOfSpeech(entry)!, ...meaning, text: withReferences(meaning.text, (position) => position + before) })))
  }
  return meanings
}
