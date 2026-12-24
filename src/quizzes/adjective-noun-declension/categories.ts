// The categories of the sentence quizzes (see the glossary) and the fit rule, which the page and check-data both use. A
// category is an id only: the page never shows it and it has no UI text. It is not per learned language. The README's
// table (Data) says what each one holds; to add one, add its id here and its row there.

/** Every category, in the order of the README's table. */
export const CATEGORIES = [
  'person',
  'role',
  'animal',
  'group',
  'plant',
  'tree',
  'body-part',
  'thing',
  'container',
  'vehicle',
  'clothing',
  'food',
  'dish',
  'drink',
  'substance',
  'building',
  'area',
  'site',
  'water',
  'event',
  'time',
  'day',
  'work',
  'artwork',
  'language',
  'field',
  'term',
  'idea',
  'trouble',
  'measure',
  'phenomenon',
  'sound',
] as const
export type Category = (typeof CATEGORIES)[number]

/** Whether `value` is the id of a category: one of `CATEGORIES`. */
export const isCategory = (value: unknown): value is Category => (CATEGORIES as readonly unknown[]).includes(value)

// The fit rule. There is no hierarchy, no exclusion list and no weighting: two lists of categories either share one or
// do not. Each function reads only what it needs, so an item of a dataset and an entry of a list can both be given.

/** What the fit rule reads of a noun: its categories, none for a noun with no category. */
export interface NounToFit {
  readonly categories: readonly Category[]
}

/** What the fit rule reads of a noun an adjective may name: its prompt too. */
export interface NamedNounToFit extends NounToFit {
  readonly prompt: string
}

/** What the fit rule reads of a governing verb: the categories it fits, if it names any. */
export interface VerbToFit {
  readonly categories?: readonly Category[]
}

/** What the fit rule reads of an adjective: the categories it fits and the nouns it names, by prompt. It has either or both. */
export interface AdjectiveToFit {
  readonly categories?: readonly Category[]
  readonly nouns?: readonly string[]
}

const sharesCategory = (categories: readonly Category[] | undefined, noun: NounToFit): boolean =>
  categories !== undefined && categories.some((category) => noun.categories.includes(category))

/**
 * Whether a governing verb fits a noun: it has no `categories`, or its `categories` and the noun's share at least one.
 * So only a verb without `categories` fits a noun with no category. (Which positions a verb allows is another rule:
 * `allows`, in personal pronouns' positions.ts.)
 */
export function verbFitsNoun(verb: VerbToFit, noun: NounToFit): boolean {
  return verb.categories === undefined || sharesCategory(verb.categories, noun)
}

/**
 * Whether an adjective fits a noun: it names the noun in its `nouns`, or its `categories` and the noun's share at least
 * one. So only an adjective that names it fits a noun with no category, and, unlike a governing verb, an adjective
 * without `categories` fits no noun but those it names.
 */
export function adjectiveFitsNoun(adjective: AdjectiveToFit, noun: NamedNounToFit): boolean {
  return adjective.nouns?.includes(noun.prompt) === true || sharesCategory(adjective.categories, noun)
}

// The checks of a `categories` key, which the contracts and check-data share, so that they word a problem alike. Each
// problem reads after what has the categories (`noun "dítě": …`).

/**
 * Every problem with a noun's `categories`, which must be a list of category ids, none twice. An empty list has none: it
 * is a noun with no category. A value that is not a category is named, with the categories there are.
 */
export function categoriesProblems(categories: unknown): string[] {
  if (!Array.isArray(categories)) return ['categories must be a list of category ids']
  const values: readonly unknown[] = categories
  const distinct = [...new Set(values)]
  const unknown = distinct.filter((value) => !isCategory(value))
  const repeated = distinct.filter((value) => isCategory(value) && values.indexOf(value) !== values.lastIndexOf(value))
  return [
    ...unknown.map((value) => `${JSON.stringify(value)} is not a category (the categories are ${CATEGORIES.join(', ')})`),
    ...repeated.map((category) => `the category ${JSON.stringify(category)} is there twice`),
  ]
}

/**
 * Every problem with the `categories` of what fits nouns by them (a governing verb, an adjective), where it has the key:
 * those of a noun's (see categoriesProblems), and an empty list, since having none is said by leaving the key out.
 */
export function fitCategoriesProblems(categories: unknown): string[] {
  if (Array.isArray(categories) && categories.length === 0) return ['categories must not be empty (leave it out instead)']
  return categoriesProblems(categories)
}
