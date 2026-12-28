/** What a noun is with a definite or an indefinite article, in a language that has them: which ones it takes, how a typed one is read, and how the page shows the noun. */
import { isCorrect } from '../../core/matching'
import { isRecord } from '../../core/is-record'
import { sameSet } from '../../core/same-set'
import type { WordFacts } from './word-facts'
import type { WordRules } from './word-rules'

/** The genders that a noun can have. The ids are neutral: a language's rules have the definite and the indefinite article of each (`Articles`). */
export const GENDERS = ['masculine', 'feminine', 'neuter'] as const
export type Gender = (typeof GENDERS)[number]

/** What the source says of a word as a noun. A word whose entries differ in it is several nouns (`das Band`, `der Band`). */
export interface NounFacts {
  /** The genders of the dictionary form, the main one first. Empty only for a noun with no singular. */
  genders: Gender[]
  /** Set for a noun with no singular (`Eltern`), whose dictionary form is its plural. */
  noSingular?: true
  /**
   * For an adjective used as a noun, whose ending changes after the definite article (`Erwachsener`, but `der Erwachsene`):
   * that form, and the genders it has, with the feminine if the source lists one with the same form (`die Erwachsene`).
   */
  afterDefiniteArticle?: { form: string; genders: Gender[] }
}

/** The definite and the indefinite articles of a learned language, in the nominative. */
export interface Articles {
  readonly definite: Readonly<Record<Gender, string>>
  readonly indefinite: Readonly<Record<Gender, string>>
  /** The definite article of the plural. */
  readonly plural: string
  /** The word before the secondary definite articles of a noun with several genders (`der Monat (auch das)`). */
  readonly also: string
}

type NounWord = Pick<WordFacts, 'prompt' | 'partsOfSpeech' | 'nouns'>

/** The nouns that `word` is, if its language has a definite article; none for any other word. */
const nounsWithDefiniteArticle = ({ partsOfSpeech, nouns = [] }: NounWord, { articles }: WordRules): readonly NounFacts[] => (articles && partsOfSpeech.includes('noun') ? nouns : [])

const withArticles = (articles: Readonly<Record<Gender, string>>, genders: readonly Gender[], form: string): string[] => genders.map((gender) => `${articles[gender]} ${form}`)

/** What is right for a word by its dictionary form: a noun with its definite article, if its language has one, and any other word as it is. */
export function dictionaryAnswers(word: NounWord, rules: WordRules): string[] {
  const nouns = nounsWithDefiniteArticle(word, rules)
  const { articles } = rules
  if (!articles || nouns.length === 0) return [word.prompt]
  return nouns.flatMap(({ genders, noSingular, afterDefiniteArticle }) => {
    if (noSingular) return [`${articles.plural} ${word.prompt}`]
    return afterDefiniteArticle ? withArticles(articles.definite, afterDefiniteArticle.genders, afterDefiniteArticle.form) : withArticles(articles.definite, genders, word.prompt)
  })
}

/** A noun's dictionary form with each indefinite article that fits a gender of it, if its language has them; none for any other word, or for a noun with no singular. */
export const indefiniteAnswers = (word: NounWord, rules: WordRules): string[] => {
  const { articles } = rules
  if (!articles) return []
  return nounsWithDefiniteArticle(word, rules).flatMap(({ genders, afterDefiniteArticle }) => {
    const { form, genders: declined } = afterDefiniteArticle ?? { form: word.prompt, genders }
    // An adjective used as a noun has the dictionary form's ending in that form's own gender, and in the other the same as after `die`.
    const others = declined.filter((gender) => !genders.includes(gender))
    return [...withArticles(articles.indefinite, genders, word.prompt), ...withArticles(articles.indefinite, others, form)]
  })
}

/** Whether `typed` is a noun without its definite article: with none, or with an indefinite one that fits a gender of the noun. */
export function lacksDefiniteArticle(word: NounWord, typed: string, rules: WordRules): boolean {
  const nouns = nounsWithDefiniteArticle(word, rules)
  return nouns.length > 0 && isCorrect(typed, [word.prompt, ...nouns.flatMap(({ afterDefiniteArticle }) => afterDefiniteArticle?.form ?? []), ...indefiniteAnswers(word, rules)])
}

/** What `typed` is without its definite or indefinite article, for each thing an answer to a noun may be near to. */
export interface TypedNoun {
  /** To compare with the noun's other forms: only a definite article that one of them may have is taken off, the plural's or one of the noun's. */
  readonly asForm: string
  /** To compare with other words, whose articles nobody judges: any, definite or indefinite, is taken off. */
  readonly asOtherWord: string
}

/** The first word of `typed`, which may be an article, and what comes after it; an empty text if it is a single word. */
export function firstWordOf(typed: string): [first: string, rest?: string] {
  const [, first = '', rest] = /^\s*(\S+)\s+(.*\S)/.exec(typed) ?? []
  return rest === undefined ? [''] : [first, rest]
}

/**
 * Reads an answer that is neither right nor without its definite article. Undefined if it is the noun with an article, definite or indefinite, that it does
 * not have, which is close to nothing. The answer to a word that is no noun is left as it is.
 */
export function readTypedNoun(word: NounWord, typed: string, rules: WordRules): TypedNoun | undefined {
  const nouns = nounsWithDefiniteArticle(word, rules)
  const { articles } = rules
  const [article, rest = ''] = firstWordOf(typed)
  const isAmong = (list: readonly string[]) => isCorrect(article, list)
  if (!articles || nouns.length === 0 || !isAmong([...Object.values(articles.definite), ...Object.values(articles.indefinite), articles.plural])) {
    return { asForm: typed, asOtherWord: typed }
  }
  if (isCorrect(rest, [word.prompt, ...nouns.flatMap(({ afterDefiniteArticle }) => afterDefiniteArticle?.form ?? [])])) return undefined
  const own = nouns.flatMap(({ genders }) => genders.map((gender) => articles.definite[gender]))
  return { asForm: isAmong([articles.plural, ...own]) ? rest : typed, asOtherWord: rest }
}

/**
 * The definite articles of a noun, or of one of its meanings: the main one, and the secondary ones in brackets (`der (auch das)`),
 * with `prompt` between them if it is given (`der Monat (auch das)`).
 */
export function definiteArticleMark(genders: readonly Gender[], { definite, also }: Articles, prompt?: string): string {
  const [main, ...secondary] = genders.map((gender) => definite[gender])
  return [main, ...(prompt === undefined ? [] : [prompt]), ...(secondary.length > 0 ? [`(${also} ${secondary.join(', ')})`] : [])].join(' ')
}

/** A checked word as the page shows it under the field. */
export interface NounLine {
  readonly text: string
  /** Whether the page has to say that the noun has no singular. */
  readonly noSingular: boolean
}

/** A word as it is to be learned: a noun with its definite articles, if its language has them, and any other word as it is. */
export function nounLine(word: NounWord, rules: WordRules): NounLine {
  const { prompt } = word
  const nouns = nounsWithDefiniteArticle(word, rules)
  const { articles } = rules
  if (!articles || nouns.length === 0) return { text: prompt, noSingular: false }

  const plain = nouns.filter(({ noSingular, afterDefiniteArticle }) => !noSingular && !afterDefiniteArticle)
  const slashed = (genders: readonly Gender[]) => [...new Set(genders)].map((gender) => articles.definite[gender]).join(' / ')
  const plainText = () => (plain.length === 1 ? definiteArticleMark(plain[0]!.genders, articles, prompt) : `${slashed(plain.flatMap(({ genders }) => genders))} ${prompt}`)
  const texts = nouns.map((noun) => {
    if (noun.noSingular) return `${articles.plural} ${prompt}`
    const { afterDefiniteArticle: declined } = noun
    return declined ? `${prompt} (${slashed(declined.genders)} ${declined.form})` : plainText()
  })
  return { text: [...new Set(texts)].join(', '), noSingular: nouns.every(({ noSingular }) => noSingular) }
}

/** Whether nouns have different genders, whatever the order: then each meaning of the word says its own. */
export const haveDifferentGenders = (nouns: readonly NounFacts[]): boolean => nouns.some(({ genders }) => !sameSet(new Set(genders), new Set(nouns[0]!.genders)))

/** Whether `value` is a non-empty list of genders, each once. */
export const areGenders = (value: unknown): value is Gender[] =>
  Array.isArray(value) && value.length > 0 && value.every((gender) => (GENDERS as readonly unknown[]).includes(gender)) && new Set(value).size === value.length

/** What is wrong with the `nouns` of a word's facts, which a word may do without. */
export function nounsProblems(nouns: unknown): string[] {
  if (nouns === undefined) return []
  if (!Array.isArray(nouns) || nouns.length === 0) return ['nouns must be a non-empty list']
  return nouns.flatMap((noun: unknown, i) => {
    const where = `noun ${i + 1}`
    if (!isRecord(noun)) return [`${where} must be an object`]
    const { genders, noSingular, afterDefiniteArticle: declined } = noun
    const hasNone = Array.isArray(genders) && genders.length === 0
    if (!hasNone && !areGenders(genders)) return [`${where}: genders must be a list of ${GENDERS.join(', ')}, without repeats`]
    if (noSingular !== undefined && noSingular !== true) return [`${where}: noSingular must be true, or left out`]
    if (hasNone !== (noSingular === true)) return [`${where} must have either a gender or no singular`]
    if (hasNone && declined !== undefined) return [`${where} has no singular, so it has no afterDefiniteArticle`]
    const isDeclined = isRecord(declined) && typeof declined.form === 'string' && declined.form.trim() !== '' && areGenders(declined.genders)
    return declined === undefined || isDeclined ? [] : [`${where}: afterDefiniteArticle must have a form and its genders`]
  })
}
