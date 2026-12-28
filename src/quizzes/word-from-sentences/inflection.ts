import { isRecord } from '../../core/is-record'

/** How a separable verb is split: its separable prefix (`an`), and its finite forms without it as a sentence has them split (`rufe`, `ruf`). */
export interface SeparableParts {
  prefix: string
  forms: string[]
}

/**
 * What the source says of a word's forms that only words from sentences needs, in a language whose sentence rules go by it.
 * A property is left out where it does not hold, and a word with none of them has no inflection.
 */
export interface Inflection {
  /** Set for a verb that any of its meanings has as reflexive, always or optionally. */
  reflexive?: true
  /** For a separable verb. */
  separable?: SeparableParts
  /** The forms of a noun that are only ever plural (`Häuser`, `Häusern`, but not `Teller`). A noun with no singular has none here. */
  pluralOnly?: string[]
}

/** One word of a file of inflections. */
export type WordInflection = Inflection & { prompt: string }

/** A separable verb's split forms as one types them: `rufe an`. None for any other word. */
export const splitFormsOf = ({ separable }: Inflection = {}): string[] => (separable ? separable.forms.map((form) => `${form} ${separable.prefix}`) : [])

/** What is wrong with an inflection; other properties are ignored. */
export function inflectionProblems(value: unknown): string[] {
  if (!isRecord(value)) return ['inflection must be an object']
  const { reflexive, separable, pluralOnly } = value
  const problems: string[] = []
  if ([reflexive, separable, pluralOnly].every((property) => property === undefined)) problems.push('inflection says nothing')
  if (reflexive !== undefined && reflexive !== true) problems.push('inflection: reflexive must be true, or left out')
  if (separable !== undefined && !(isRecord(separable) && isWord(separable.prefix) && areWords(separable.forms))) problems.push('inflection: separable must have a prefix and its split forms, without repeats')
  if (pluralOnly !== undefined && !areWords(pluralOnly)) problems.push('inflection: pluralOnly must be a non-empty list of forms, without repeats')
  return problems
}

/** One word of letters, which may have hyphens. */
const isWord = (value: unknown): value is string => typeof value === 'string' && /^[\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*$/u.test(value)
const areWords = (value: unknown): boolean => Array.isArray(value) && value.length > 0 && value.every(isWord) && new Set(value).size === value.length
