import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { wordFactsProblems, type PartOfSpeech, type WordFacts } from '../word/word-facts'

/** One meaning of a word: the whole definition, and which parts of it give the word away. */
export interface Meaning {
  partOfSpeech: PartOfSpeech
  /** The grammar note that leads the definition, brackets included (`(těšit se na + akuzativ)`). Shown only after the check. */
  note?: string
  /** The definition without its note, never censored. */
  text: string
  /** The parts of `text` to blank before the check, as `[start, end)` string offsets, in order and apart. Left out if there are none. */
  censored?: [start: number, end: number][]
}

/** A word with its meanings, in the source's order. */
export interface DefinedWord extends WordFacts {
  meanings: Meaning[]
}

/**
 * What the quiz needs of a word: its facts (see `wordFactsProblems`) and at least one meaning for each of its parts of
 * speech, so that a word drawn for a ticked part of speech always has a clue. Other properties are ignored.
 */
export const wordFromDefinitionsContract: Contract<DefinedWord> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    const problems = wordFactsProblems(value)
    if (!Array.isArray(value.meanings) || value.meanings.length === 0) return [...problems, 'needs at least one meaning']

    const parts: unknown[] = Array.isArray(value.partsOfSpeech) ? value.partsOfSpeech : []
    const used = new Set<unknown>()
    value.meanings.forEach((meaning: unknown, i) => {
      const where = `meaning ${i + 1}`
      if (!isRecord(meaning)) return void problems.push(`${where} must be an object`)
      used.add(meaning.partOfSpeech)
      if (!parts.includes(meaning.partOfSpeech)) problems.push(`${where} has the part of speech ${String(meaning.partOfSpeech)}, which the word does not have`)
      if (meaning.note !== undefined && (typeof meaning.note !== 'string' || meaning.note.trim() === '')) problems.push(`${where}: note must be text`)
      if (typeof meaning.text !== 'string' || meaning.text.trim() === '') problems.push(`${where} has no text`)
      else if (meaning.censored !== undefined && !areRanges(meaning.censored, meaning.text.length)) {
        problems.push(`${where}: censored must be a non-empty list of [start, end) ranges inside the text, in order and apart`)
      }
    })
    for (const part of parts) if (!used.has(part)) problems.push(`no meaning for the part of speech ${String(part)}`)
    return problems
  },

  keyOf: (item) => item.prompt,
}

function areRanges(value: unknown, length: number): boolean {
  if (!Array.isArray(value) || value.length === 0) return false
  let last = -1
  return value.every((range: unknown) => {
    if (!Array.isArray(range) || range.length !== 2 || !range.every(Number.isInteger)) return false
    const [start, end] = range as [number, number]
    const fits = start > last && start < end && end <= length && start >= 0
    last = end
    return fits
  })
}
