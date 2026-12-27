import { joinFileKey, type JoinFile, type JoinInputs } from '../../datasets/join'
import { nounsProblems, type NounFacts } from './nouns'

/** The parts of speech a word quiz's word can have, in the order the filter lists them. The ids are neutral. */
export const PARTS_OF_SPEECH = ['noun', 'verb', 'adjective', 'adverb'] as const
export type PartOfSpeech = (typeof PARTS_OF_SPEECH)[number]

/**
 * What every word quiz knows of its word, whatever its clue is: enough to filter the words and to recognise the near
 * answers. One spelling is one word, with the facts of all its parts of speech together.
 */
export interface WordFacts {
  /** The dictionary form, with its particle if it is a reflexive verb whose language has one (`bát se`, but `freuen`). */
  prompt: string
  /** The page of the word's entry. A credit needs it, and it gives the answer away. */
  sourceUrl: string
  /** At least one, in the order of `PARTS_OF_SPEECH`. */
  partsOfSpeech: PartOfSpeech[]
  /** What it is as a noun, in the source's order and without repeats; left out if it is none, or if its language has no definite article. */
  nouns?: NounFacts[]
  /** The word's other forms. A reflexive verb's come without the particle, and its bare infinitive is not among them. */
  forms: string[]
  /**
   * The forms that the source lists and `forms` leaves out, as `forms` has them: variants of the dictionary form
   * (`veliký` for `velký`), those out of use, and those of an entry as another part of speech. No near answer and no blank of an example sentence goes by them.
   */
  furtherForms: string[]
  /** Words that fit too, from the source or written by hand. */
  synonyms: string[]
  /** The verb's partners of the other aspect, with their particle if they have one. */
  aspectPartners: string[]
}

/** The facts among a join's inputs, those of the join file `file`, by word. */
export const factsByWord = ({ datasets }: JoinInputs, file: JoinFile): ReadonlyMap<string, WordFacts> =>
  new Map((datasets[joinFileKey(file)] as readonly WordFacts[]).map((facts) => [facts.prompt, facts]))

/** The facts of a word that a quiz has a clue for. */
export function factsOfWord(prompt: string, facts: ReadonlyMap<string, WordFacts>): WordFacts {
  const found = facts.get(prompt)
  if (!found) throw new Error(`"${prompt}" has no facts`)
  return found
}

const WORD_LISTS = ['forms', 'furtherForms', 'synonyms', 'aspectPartners'] as const

/** What is wrong with the facts of `value`; other properties are ignored. A list of words may be empty, but not repeat a word or hold the prompt. */
export function wordFactsProblems(value: Record<string, unknown>): string[] {
  const problems: string[] = []
  if (!isText(value.prompt)) problems.push('missing prompt')
  if (!isText(value.sourceUrl) || !value.sourceUrl.startsWith('https://')) problems.push('sourceUrl must be an https address')

  const parts = value.partsOfSpeech
  if (!Array.isArray(parts) || parts.length === 0) problems.push('partsOfSpeech must be a non-empty list')
  else {
    const positions = parts.map((part: unknown) => (PARTS_OF_SPEECH as readonly unknown[]).indexOf(part))
    if (positions.some((position, i) => position === -1 || (i > 0 && position <= positions[i - 1]!))) {
      problems.push(`partsOfSpeech must be among ${PARTS_OF_SPEECH.join(', ')}, in that order, without repeats, found ${parts.map(String).join(', ')}`)
    }
  }

  problems.push(...nounsProblems(value.nouns))

  for (const list of WORD_LISTS) {
    const words = value[list]
    if (!Array.isArray(words) || !words.every(isText)) problems.push(`${list} must be a list of words`)
    else if (new Set(words).size !== words.length) problems.push(`${list} repeats a word`)
    else if (words.includes(value.prompt as string)) problems.push(`${list} holds the word itself`)
  }
  return problems
}

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
