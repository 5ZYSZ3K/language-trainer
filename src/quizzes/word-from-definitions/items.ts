import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { formsInText, isFormOf, wordsFound, type TextRange } from '../word/blank'
import { wordFactsProblems, type PartOfSpeech, type WordFacts } from '../word/word-facts'

/** What a source may say of a meaning that is out of use, in the order the page shows them. The ids are neutral. */
export const OUT_OF_USE = ['obsolete', 'archaic', 'dated', 'rare', 'dialectal', 'regional'] as const
export type OutOfUse = (typeof OUT_OF_USE)[number]

/** One meaning of a word, as the source has it. The page finds the parts that give the word away (see `blanksIn`). */
export interface Meaning {
  partOfSpeech: PartOfSpeech
  /** The grammar note that leads the definition, brackets included (`(těšit se na + akuzativ)`). Shown only after the check. */
  note?: string
  /** The definition without its note, never censored. */
  text: string
  /** Why the meaning is out of use, in the order of `OUT_OF_USE`. Left out if it is in use. */
  outOfUse?: OutOfUse[]
}

/** A word with its meanings, in the source's order. */
export interface DefinedWord extends WordFacts {
  meanings: Meaning[]
}

/** What the blanks are found by: every form of the word that the source lists, in use or not. */
type AllForms = Pick<WordFacts, 'prompt' | 'forms' | 'furtherForms'>
const allForms = ({ prompt, forms, furtherForms }: AllForms) => ({ prompt, forms: [...forms, ...furtherForms] })

/** The parts of a definition of `word` to blank before the check. */
export const blanksIn = (word: AllForms, text: string): TextRange[] => formsInText(allForms(word), text)

/** How many words, of any kind, a meaning with a blank must have outside its blanks not to be weak. */
const ENOUGH_WORDS = 3

/**
 * The meanings that the quiz shows of `word`, in their order: all but those that are nothing but blanks. None if the word
 * is not to be asked: every meaning left is weak, which one without a blank never is, however short.
 */
export function meaningsToShow(word: AllForms, meanings: readonly Meaning[]): Meaning[] {
  const isForm = isFormOf(allForms(word))
  const read = meanings.map((meaning) => {
    const words = wordsFound(meaning.text, isForm)
    const wordsLeft = words.filter(({ isFound }) => !isFound).length
    return { meaning, hasBlank: wordsLeft < words.length, wordsLeft }
  })
  const shown = read.filter(({ hasBlank, wordsLeft }) => !hasBlank || wordsLeft > 0)
  return shown.every(({ hasBlank, wordsLeft }) => hasBlank && wordsLeft < ENOUGH_WORDS) ? [] : shown.map(({ meaning }) => meaning)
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
      if (meaning.outOfUse !== undefined && !areOutOfUse(meaning.outOfUse)) {
        problems.push(`${where}: outOfUse must be a non-empty list of ${OUT_OF_USE.join(', ')}, in that order, without repeats`)
      }
    })
    for (const part of parts) if (!used.has(part)) problems.push(`no meaning for the part of speech ${String(part)}`)
    return problems
  },

  keyOf: (item) => item.prompt,
}

/** Whether `value` is what a meaning's `outOfUse` may be. */
const areOutOfUse = (value: unknown): boolean =>
  Array.isArray(value) && value.length > 0 && JSON.stringify(value) === JSON.stringify(OUT_OF_USE.filter((kind) => value.includes(kind)))
