import type { Articles } from './nouns'
import type { WordTextKey } from './texts'
import { czechWordRules } from './word-rules.cs'
import { germanWordRules } from './word-rules.de'

/**
 * A learned language's own rules for the word quizzes: how it writes a reflexive verb, and its definite and indefinite articles. One language has a particle after
 * the verb, as part of its dictionary form (Czech `bát se`); the data has such a verb's other forms without it. Another has
 * a pronoun before the verb, which no dictionary form in the data has (German `sich freuen`, whose prompt is `freuen`):
 * the word's meanings say whether they are reflexive.
 */
export interface WordRules {
  /** Its particles, as the reply to a verb typed without its own names them (`se / si`); an empty text if it has none. */
  readonly particles: string
  /** The particle that ends a dictionary form, with the space before it, or an empty text if it has none. */
  particleOf(prompt: string): string
  /** The pronoun that stands before a reflexive verb's dictionary form; left out if the language has none. */
  readonly pronoun?: string
  /** The definite and indefinite articles of its nouns, which are typed and shown with the definite one; left out if the language has none. */
  readonly articles?: Articles
}

/** A dictionary form without its particle, as a text and the data's other forms have it. */
export const withoutParticle = (prompt: string, rules: WordRules): string => prompt.slice(0, prompt.length - rules.particleOf(prompt).length)

/** `forms`, which have no particle, and if `prompt` has one, each of them with it too: the learner may type either. */
export function withAndWithoutParticle(prompt: string, forms: readonly string[], rules: WordRules): string[] {
  const particle = rules.particleOf(prompt)
  return particle === '' ? [...forms] : [...forms, ...forms.map((form) => form + particle)]
}

/** A reflexive verb's dictionary form with the pronoun before it, if the language has one. */
export const withPronoun = (prompt: string, { pronoun }: WordRules): string => (pronoun === undefined ? prompt : `${pronoun} ${prompt}`)

/** The definite articles as the reply to a noun typed without its own names them (`der / die / das`); an empty text if the language has none. */
export const definiteArticlesNamed = ({ articles }: WordRules): string => Object.values(articles?.definite ?? {}).join(' / ')

/** What the info of a word quiz adds to its intro for a learned language with these rules, as keys of the texts of both word quizzes: how a noun is typed, if it is with a definite article. */
export const introNotesBy = ({ articles }: Partial<WordRules>): readonly WordTextKey[] => (articles ? ['intro.definite-article'] : [])

/** The rules of each learned language, by language id. A pool of a word quiz needs those of its language (a test checks that every provided pool has them). */
export const WORD_RULES: Readonly<Partial<Record<string, WordRules>>> = {
  cs: czechWordRules,
  de: germanWordRules,
}

/** The rules of a learned language that a word quiz is provided for. */
export function wordRulesOf(language: string): WordRules {
  const rules = WORD_RULES[language]
  if (!rules) throw new Error(`The language ${language} has no rules for the word quizzes.`)
  return rules
}
