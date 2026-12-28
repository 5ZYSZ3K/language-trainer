import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { quizWordProblems, type QuizWord } from '../word/commonness'
import { inflectionProblems, type Inflection } from './inflection'

/** How many example sentences a round shows, so a word needs as many. */
export const SHOWN_SENTENCES = 3
/** The most example sentences a word has. */
export const MOST_SENTENCES = 12

/** A sentence as its source has it: the page does the blanking. */
export interface ExampleSentence {
  /** Its id at the source, which its page's address has. It gives the answer away. */
  id: number
  /** The member who owns it there, who is credited. */
  author: string
  text: string
}

/** The address of a sentence's page at Tatoeba, in one of its languages. */
export const sentenceUrl = (id: number, language: string): string => `https://tatoeba.org/${language}/sentences/show/${id}`

/** A word's facts and its commonness, with the forms of its synonyms and aspect partners and its example sentences. */
export interface SentenceWord extends QuizWord {
  /** The other forms of the synonyms and the aspect partners, each under its dictionary form, without a particle. A word with no known forms is left out. */
  synonymAndPartnerForms: Record<string, string[]>
  /** What the language's sentence rules need to know of its forms; left out where there is nothing to say. */
  inflection?: Inflection
  sentences: ExampleSentence[]
}

/**
 * What the quiz needs of a word: its facts and its commonness (see `quizWordProblems`), forms only of its synonyms and aspect partners, and
 * 3 to 12 different sentences, each with its id, its author and its text. Other properties are ignored. That each sentence
 * has a form of the word to blank goes by the learned language's rules, so the check of the join sees to it.
 */
export const wordFromSentencesContract: Contract<SentenceWord> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    const problems = [...quizWordProblems(value), ...otherFormsProblems(value), ...(value.inflection === undefined ? [] : inflectionProblems(value.inflection))]
    const { sentences } = value
    if (!Array.isArray(sentences) || sentences.length < SHOWN_SENTENCES || sentences.length > MOST_SENTENCES) {
      return [...problems, `needs ${SHOWN_SENTENCES} to ${MOST_SENTENCES} sentences`]
    }
    const ids = new Set<unknown>()
    sentences.forEach((sentence: unknown, i) => {
      const where = `sentence ${i + 1}`
      if (!isRecord(sentence)) return void problems.push(`${where} must be an object`)
      if (!Number.isInteger(sentence.id) || (sentence.id as number) <= 0) problems.push(`${where} has no id`)
      else if (ids.has(sentence.id)) problems.push(`${where} repeats the id ${String(sentence.id)}`)
      ids.add(sentence.id)
      if (!isText(sentence.author)) problems.push(`${where} has no author`)
      if (!isText(sentence.text)) problems.push(`${where} has no text`)
    })
    return problems
  },

  keyOf: (item) => item.prompt,
}

function otherFormsProblems({ synonymAndPartnerForms, synonyms, aspectPartners }: Record<string, unknown>): string[] {
  if (!isRecord(synonymAndPartnerForms)) return ['synonymAndPartnerForms must be an object of lists of forms by word']
  const known = [synonyms, aspectPartners].flatMap((words) => (Array.isArray(words) ? (words as unknown[]) : []))
  return Object.entries(synonymAndPartnerForms).flatMap(([word, forms]) => [
    ...(known.includes(word) ? [] : [`synonymAndPartnerForms has ${word}, which is neither a synonym nor an aspect partner`]),
    ...(Array.isArray(forms) && forms.length > 0 && forms.every(isText) ? [] : [`synonymAndPartnerForms: ${word} must have a non-empty list of forms`]),
  ])
}

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
