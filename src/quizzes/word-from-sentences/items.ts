import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { partsToBlank, type TextRange } from '../word/blank'
import { withoutParticle } from '../word/particles.cs'
import { wordFactsProblems, type WordFacts } from '../word/word-facts'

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

/** What the quiz knows of a word beside its sentences. */
export interface SentenceWordFacts extends WordFacts {
  /** The other forms of the synonyms and the aspect partners, each under its dictionary form, without a particle. A word with no known forms is left out. */
  synonymAndPartnerForms: Record<string, string[]>
}

/** The address of a sentence's page at Tatoeba, in one of its languages. */
export const sentenceUrl = (id: number, language: string): string => `https://tatoeba.org/${language}/sentences/show/${id}`

/** A word with its example sentences. */
export interface SentenceWord extends SentenceWordFacts {
  sentences: ExampleSentence[]
}

/** The parts of `text` that are a form of `word`, for the blanks. A reflexive verb's particle is not one of them. */
export function formsInText({ prompt, forms }: Pick<WordFacts, 'prompt' | 'forms'>, text: string): TextRange[] {
  const blanked = new Set([withoutParticle(prompt), ...forms].map((form) => form.toLowerCase()))
  return partsToBlank(text, (word) => blanked.has(word))
}

/**
 * What the quiz needs of a word: its facts (see `wordFactsProblems`), forms only of its synonyms and aspect partners, and
 * 3 to 12 different sentences, each with its id, its author and a form of the word to blank. Other properties are ignored.
 */
export const wordFromSentencesContract: Contract<SentenceWord> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    const problems = [...wordFactsProblems(value), ...otherFormsProblems(value)]
    const { sentences } = value
    if (!Array.isArray(sentences) || sentences.length < SHOWN_SENTENCES || sentences.length > MOST_SENTENCES) {
      return [...problems, `needs ${SHOWN_SENTENCES} to ${MOST_SENTENCES} sentences`]
    }
    // Without valid facts there are no forms to look for.
    const word = problems.length === 0 ? (value as unknown as SentenceWord) : undefined
    const ids = new Set<unknown>()
    sentences.forEach((sentence: unknown, i) => {
      const where = `sentence ${i + 1}`
      if (!isRecord(sentence)) return void problems.push(`${where} must be an object`)
      if (!Number.isInteger(sentence.id) || (sentence.id as number) <= 0) problems.push(`${where} has no id`)
      else if (ids.has(sentence.id)) problems.push(`${where} repeats the id ${String(sentence.id)}`)
      ids.add(sentence.id)
      if (!isText(sentence.author)) problems.push(`${where} has no author`)
      if (!isText(sentence.text)) problems.push(`${where} has no text`)
      else if (word && formsInText(word, sentence.text).length === 0) problems.push(`${where} has no form of the word to blank`)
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
