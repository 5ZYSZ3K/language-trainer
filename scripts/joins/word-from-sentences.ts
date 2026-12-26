import { isRecord } from '../../src/core/is-record'
import { joinFileKey, joinFilePath, type JoinFile, type JoinInputs } from '../../src/datasets/join'
import { czechWordsFromSentences, EXAMPLE_SENTENCES, SENTENCE_WORDS } from '../../src/quizzes/word-from-sentences/join.cs'
import { wordFromSentencesContract, type SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { contractProblems, type JoinCheck } from './check'

/**
 * The check of words from sentences: the same words in both join files, each once, and every item as the contract wants it.
 * It has nothing to warn about.
 */
export const czechWordsFromSentencesCheck: JoinCheck = {
  join: czechWordsFromSentences,
  check(inputs) {
    const problems: string[] = []
    const withSentences = promptsOf(EXAMPLE_SENTENCES, inputs, problems)
    const withFacts = promptsOf(SENTENCE_WORDS, inputs, problems)
    for (const word of withSentences) if (!withFacts.has(word)) problems.push(`${nameOf(SENTENCE_WORDS)} has no facts of "${word}", which has sentences`)
    for (const word of withFacts) if (!withSentences.has(word)) problems.push(`${nameOf(EXAMPLE_SENTENCES)} has no sentences of "${word}", which has facts`)
    if (problems.length > 0) return { items: [], problems, warnings: [] }

    const items = czechWordsFromSentences.make(inputs) as SentenceWord[]
    problems.push(...contractProblems(wordFromSentencesContract, items, ({ prompt }) => `"${prompt}"`))
    return { items: problems.length > 0 ? [] : items, problems, warnings: [] }
  },
}

const nameOf = (file: JoinFile): string => `data/${joinFilePath(file)}`

/** The words of a join file. One without a word, or with the word of an earlier one, is a problem. */
function promptsOf(file: JoinFile, { datasets }: JoinInputs, problems: string[]): Set<string> {
  const prompts = new Set<string>()
  for (const [i, item] of (datasets[joinFileKey(file)] ?? []).entries()) {
    const prompt = isRecord(item) ? item.prompt : undefined
    if (typeof prompt !== 'string' || prompt.trim() === '') problems.push(`${nameOf(file)}: item ${i + 1} has no prompt`)
    else if (prompts.has(prompt)) problems.push(`${nameOf(file)}: item ${i + 1} repeats "${prompt}"`)
    else prompts.add(prompt)
  }
  return prompts
}
