import { adjectiveFitsNoun, isCategory, type AdjectiveToFit, type Category, type NamedNounToFit } from '../../src/quizzes/adjective-noun-declension/categories'
import { ADJECTIVE_DECLENSION_GENERATORS, type AdjectiveDeclensionGenerator } from '../../src/quizzes/adjective-noun-declension/generators'
import { adjectiveNounContract, adjectivePartsProblems, type AdjectiveItem, type SentenceNounItem } from '../../src/quizzes/adjective-noun-declension/items'
import { isText } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import { nounCaseIds } from '../../src/quizzes/noun-declension'
import { nounName, type AdjectiveListEntry, type SentenceInputs } from '../../src/quizzes/sentence/join'
import { czechAdjectivesWithNouns } from '../../src/quizzes/sentence/joins.cs'
import type { JoinCheck, JoinCheckResult } from './check'
import { faultyEntryProblem, listedNames, listEntries } from './list-entries'
import { adjectiveName, checkSentenceJoin, czechSentenceCheck, firstFormProblem, type AdjectiveChecks } from './sentence'

/**
 * Checks the join of adjectives with nouns (see checkSentenceJoin). Besides what every sentence quiz refuses, a plural
 * gender must be one that `generator`, the learned language's adjective declension generator, knows, every adjective of
 * the adjective list must be usable, and an adjective must fit every noun (see adjectiveChecks).
 *
 * Besides what every sentence quiz warns about, it warns about an adjective that fits no noun, and about one that names
 * nouns its categories already fit, with `pruneCommand`, the command that removes them from the adjective list (see
 * adjectiveWarnings).
 */
export function checkAdjectivesWithNouns(inputs: SentenceInputs, generator: AdjectiveDeclensionGenerator, pruneCommand: string): JoinCheckResult {
  return checkSentenceJoin(inputs, {
    contract: adjectiveNounContract,
    genders: generator.genders,
    adjectives: adjectiveChecks(inputs, generator),
    warnings: ({ nouns, adjectives }) => adjectiveWarnings(nouns, adjectives, pruneCommand),
  })
}

/**
 * The nouns `adjective` names that its `categories` already fit, in the order it names them: those of `nouns` that are
 * among its `nouns` and share a category with it (see adjectiveFitsNoun). Naming them changes nothing, so check-data
 * warns about them and the report's `--prune` removes them. None for an adjective without `categories` or without `nouns`.
 */
export function namedNounsAlreadyFitted(adjective: AdjectiveToFit, nouns: readonly NamedNounToFit[]): string[] {
  if (adjective.categories === undefined || adjective.nouns === undefined) return []
  const byCategories: AdjectiveToFit = { categories: adjective.categories }
  const fitted = new Set(nouns.filter((noun) => adjectiveFitsNoun(byCategories, noun)).map((noun) => noun.prompt))
  return adjective.nouns.filter((noun) => fitted.has(noun))
}

/**
 * What check-data warns about the adjectives, one line each: first, in adjective list order, every adjective that fits no
 * noun (it names none, since a noun it names is in the noun list, so no noun has one of its categories); then, in the
 * same order, every adjective that names nouns its categories already fit, with how many they are and `pruneCommand`,
 * the command that removes them (see namedNounsAlreadyFitted). Neither is a mistake: the first is never drawn, and the
 * names of the second change nothing.
 */
function adjectiveWarnings(nouns: readonly SentenceNounItem[], adjectives: readonly AdjectiveItem[], pruneCommand: string): string[] {
  const unused = adjectives.filter((adjective) => !nouns.some((noun) => adjectiveFitsNoun(adjective, noun)))
  return [
    ...unused.map(
      ({ adjective, categories = [] }) => `${adjectiveName(adjective)} fits no noun: it names none, and no noun has a category it fits (${categories.join(', ')})`,
    ),
    ...adjectives.flatMap((adjective) => {
      const fitted = namedNounsAlreadyFitted(adjective, nouns).length
      return fitted === 0 ? [] : [`${adjectiveName(adjective.adjective)} names ${fitted} ${fitted === 1 ? 'noun' : 'nouns'} that its categories already fit. Run: ${pruneCommand}`]
    }),
  ]
}

/**
 * Checks the adjective list. A problem is listed if it is not a list; an entry is not an object, has no `adjective`, or
 * has one that an earlier entry has; an adjective has neither `categories` nor `nouns`, or one of them is empty, is not a
 * list of text, holds a value twice or, for `categories`, holds an id that is not a category (see adjectivePartsProblems);
 * or an adjective names a noun that is not in the noun list. With the nouns made, also if an adjective cannot be declined
 * in some form of a noun it fits (see declensionProblem), or no adjective fits a noun.
 *
 * Every problem of an adjective is listed: one whose `categories` or `nouns` have a problem is still checked against the
 * nouns, by what can be read of them (see readable).
 */
function adjectiveChecks(inputs: SentenceInputs, generator: AdjectiveDeclensionGenerator): AdjectiveChecks {
  const adjectiveList: unknown = inputs.adjectiveList
  if (!Array.isArray(adjectiveList)) return { usable: [], problems: ['the adjective list must be a list of adjectives'], problemsWith: () => [] }

  // The nouns of the noun list, whether or not the join could make them: a noun with a problem of its own is still one.
  const nounList: unknown = inputs.nounList
  const nounsListed = Array.isArray(nounList) ? listedNames(nounList, 'noun') : undefined
  const read: { adjective: string; fit: AdjectiveToFit }[] = []
  const usable: AdjectiveListEntry[] = []
  const problems: string[] = []
  for (const listed of listEntries(adjectiveList, 'adjective')) {
    if (listed.fault !== undefined) {
      problems.push(faultyEntryProblem(listed, 'adjective', 'an adjective and the categories it fits, the nouns it names or both'))
      continue
    }
    const { entry, name: adjective } = listed
    const fit = readable(entry)
    read.push({ adjective, fit })
    // Without a noun list there is nothing to look a name up in, and the check of the nouns has said so.
    const unlisted = fit.nouns.filter((noun) => nounsListed !== undefined && !nounsListed.has(noun))
    const found = [
      ...adjectivePartsProblems(entry).map((problem) => `${adjectiveName(adjective)}: ${problem}`),
      ...unlisted.map((noun) => `${adjectiveName(adjective)} names the noun ${JSON.stringify(noun)}, which is not in the noun list`),
    ]
    problems.push(...found)
    if (found.length === 0) usable.push(entry as unknown as AdjectiveListEntry)
  }
  return {
    usable,
    problems,
    problemsWith: (nouns) => [
      ...read.flatMap(({ adjective, fit }) => {
        const problem = declensionProblem(generator, adjective, nouns.filter((noun) => adjectiveFitsNoun(fit, noun)))
        return problem === undefined ? [] : [`${adjectiveName(adjective)} cannot be declined in ${problem}`]
      }),
      ...nouns.filter((noun) => !read.some(({ fit }) => adjectiveFitsNoun(fit, noun))).map((noun) => `${nounName(noun.prompt)} has no adjective that fits it`),
    ],
  }
}

/**
 * What can be read of an adjective list entry, whatever is wrong with it: the categories its `categories` hold and the
 * texts its `nouns` hold, each once. For an entry without a problem that is the entry's own.
 */
const readable = (entry: Record<string, unknown>): { categories: Category[]; nouns: string[] } => ({
  categories: Array.isArray(entry.categories) ? [...new Set(entry.categories.filter(isCategory))] : [],
  nouns: Array.isArray(entry.nouns) ? [...new Set(entry.nouns.filter(isText))] : [],
})

/**
 * Where, and why, `adjective` does not decline with `nouns`, the nouns it fits: the first form it throws in or gives no
 * form for, named by its cell (and `(dual)` for a form that agrees with a dual form) and the first noun that has it. A
 * form is a case, a number, a gender, a plural gender and whether it agrees with a dual form: those that are checked
 * in each of a noun's cells (see firstFormProblem). The adjective is declined once in each, however many of the nouns have
 * it.
 */
function declensionProblem(generator: AdjectiveDeclensionGenerator, adjective: string, nouns: readonly SentenceNounItem[]): string | undefined {
  const declined = new Set<string>()
  for (const noun of nouns) {
    const problem = firstFormProblem(
      noun,
      nounCaseIds,
      (form, where) => {
        const key = [form.caseId, form.number, form.gender, form.pluralGender, form.dual].join('|')
        if (declined.has(key)) return undefined
        declined.add(key)
        return generator.decline(adjective, form).some((value) => value.trim() !== '') ? undefined : `${where}: it gives no form`
      },
      `of the noun ${JSON.stringify(noun.prompt)}`,
    )
    if (problem !== undefined) return problem
  }
  return undefined
}

/** The command that removes from the Czech adjective list the nouns an adjective names that its categories already fit (scripts/report-sentences.ts). */
export const CZECH_PRUNE = 'npm run report:cs:sentences -- --prune'

export const czechAdjectivesCheck: JoinCheck = czechSentenceCheck({
  join: czechAdjectivesWithNouns,
  command: 'npm run join:cs:adjectives',
  declensions: ADJECTIVE_DECLENSION_GENERATORS,
  declensionName: 'adjective declension generator',
  check: (inputs, generator) => checkAdjectivesWithNouns(inputs, generator, CZECH_PRUNE),
})
