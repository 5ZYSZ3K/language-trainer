import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { sameSet } from '../../core/same-set'
import { formsInText, isFormOf, wordsFound, type TextRange } from '../word/blank'
import { quizWordProblems, type QuizWord } from '../word/commonness'
import { areGenders, GENDERS, type Gender } from '../word/nouns'
import { OUT_OF_USE, type OutOfUse } from '../word/out-of-use'
import type { PartOfSpeech, WordFacts } from '../word/word-facts'
import type { WordRules } from '../word/word-rules'
import { referencesIn, withReferences } from './references'

/** How a verb's meaning may be reflexive, in a language whose dictionary form does not say so: always, or with the pronoun and without it. */
export const REFLEXIVE = ['only', 'optional'] as const
export type Reflexive = (typeof REFLEXIVE)[number]

/** One meaning of a word, as the source has it. The page finds the parts that give the word away (see `blanksIn`). */
export interface Meaning {
  partOfSpeech: PartOfSpeech
  /** The grammar note that leads the definition, brackets included (`(těšit se na + akuzativ)`). Shown only after the check. */
  note?: string
  /** The definition without its note, never censored. `[2]` in it refers to the word's second meaning (see references.ts). */
  text: string
  /** Why the meaning is out of use, in the order of `OUT_OF_USE`. Left out if it is in use. */
  outOfUse?: OutOfUse[]
  /** Left out if the meaning is not reflexive, or if the dictionary form says so itself (Czech `bát se`). */
  reflexive?: Reflexive
  /** The genders of the noun that the meaning is of, the main one first. Only where the word's entries have different ones (`das Band`, `der Band`). */
  genders?: Gender[]
}

/** A word with its meanings, in the source's order. */
export interface DefinedWord extends QuizWord {
  meanings: Meaning[]
}

/** What the blanks are found by: every form of the word that the source lists, in use or not. */
type AllForms = Pick<WordFacts, 'prompt' | 'forms' | 'furtherForms'>
const allForms = ({ prompt, forms, furtherForms }: AllForms) => ({ prompt, forms: [...forms, ...furtherForms] })

/** The parts of a definition of `word` to blank before the check. */
export const blanksIn = (word: AllForms, text: string, rules: WordRules): TextRange[] => formsInText(allForms(word), text, rules)

/** How many words, of any kind, a meaning with a blank must have outside its blanks not to be weak. */
const ENOUGH_WORDS = 3

/**
 * The meanings that the quiz shows of `word`, in their order: all but those that are nothing but blanks or references.
 * None if the word is not to be asked: every meaning left is weak, which one without a blank never is, however short.
 * The references are numbered by the meanings shown. One to a meaning that `meanings` never had stays, for the contract to refuse.
 */
export function meaningsToShow(word: AllForms, meanings: readonly Meaning[], rules: WordRules): Meaning[] {
  const isForm = isFormOf(allForms(word), rules)
  const read = meanings.filter(({ text }) => withReferences(text, () => undefined) !== '').map((meaning) => {
    const words = wordsFound(meaning.text, isForm)
    const wordsLeft = words.filter(({ isFound }) => !isFound).length
    return { meaning, hasBlank: wordsLeft < words.length, wordsLeft }
  })
  const shown = read.filter(({ hasBlank, wordsLeft }) => !hasBlank || wordsLeft > 0)
  if (shown.every(({ hasBlank, wordsLeft }) => hasBlank && wordsLeft < ENOUGH_WORDS)) return []
  const numbers = new Map(shown.map(({ meaning }, i) => [meaning, i + 1]))
  const numberOf = (position: number) => {
    const meaning = meanings[position - 1]
    return meaning ? numbers.get(meaning) : position
  }
  return shown.map(({ meaning }) => ({ ...meaning, text: withReferences(meaning.text, numberOf) }))
}

/**
 * What the quiz needs of a word: its facts and its commonness (see `quizWordProblems`) and at least one meaning for each of its parts of
 * speech, so that a word drawn for a ticked part of speech always has a clue. Other properties are ignored.
 */
export const wordFromDefinitionsContract: Contract<DefinedWord> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    const problems = quizWordProblems(value)
    if (!Array.isArray(value.meanings) || value.meanings.length === 0) return [...problems, 'needs at least one meaning']

    const parts: unknown[] = Array.isArray(value.partsOfSpeech) ? value.partsOfSpeech : []
    const nouns: unknown[] = Array.isArray(value.nouns) ? value.nouns : []
    const gendersOfNouns = nouns.map((noun) => new Set<unknown>(isRecord(noun) && Array.isArray(noun.genders) ? noun.genders : []))
    const used = new Set<unknown>()
    const { length } = value.meanings
    value.meanings.forEach((meaning: unknown, i) => {
      const where = `meaning ${i + 1}`
      if (!isRecord(meaning)) return void problems.push(`${where} must be an object`)
      used.add(meaning.partOfSpeech)
      if (!parts.includes(meaning.partOfSpeech)) problems.push(`${where} has the part of speech ${String(meaning.partOfSpeech)}, which the word does not have`)
      if (meaning.note !== undefined && (typeof meaning.note !== 'string' || meaning.note.trim() === '')) problems.push(`${where}: note must be text`)
      else if (meaning.note !== undefined && referencesIn(meaning.note).length > 0) problems.push(`${where}: note must not refer to a meaning`)
      if (typeof meaning.text !== 'string' || meaning.text.trim() === '') problems.push(`${where} has no text`)
      else {
        const unknown = referencesIn(meaning.text).filter((position) => position < 1 || position > length)
        problems.push(...unknown.map((position) => `${where} refers to meaning ${position}, which the word does not have`))
      }
      if (meaning.outOfUse !== undefined && !areOutOfUse(meaning.outOfUse)) {
        problems.push(`${where}: outOfUse must be a non-empty list of ${OUT_OF_USE.join(', ')}, in that order, without repeats`)
      }
      if (meaning.genders !== undefined) {
        const { genders } = meaning
        if (meaning.partOfSpeech !== 'noun') problems.push(`${where} has genders, but is no noun’s`)
        else if (!areGenders(genders)) problems.push(`${where}: genders must be a non-empty list of ${GENDERS.join(', ')}, without repeats`)
        else if (!gendersOfNouns.some((own) => sameSet(own, new Set(genders)))) problems.push(`${where} has genders that no noun of the word has`)
      }
      if (meaning.reflexive !== undefined) {
        if (!(REFLEXIVE as readonly unknown[]).includes(meaning.reflexive)) problems.push(`${where}: reflexive must be ${REFLEXIVE.join(' or ')}`)
        if (meaning.partOfSpeech !== 'verb') problems.push(`${where} is reflexive, but no verb`)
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
