import { joinFileKey, type JoinFile, type JoinInputs } from '../../datasets/join'
import type { WordFacts } from './word-facts'

/**
 * What the two Wiktionaries say of each word that a Czech word quiz may ask, each word once. The join of every such quiz
 * reads it, and each quiz has its own words in a file of its own (ADR 3).
 */
export const WORD_FACTS: JoinFile = { language: 'cs', source: 'wiktionary', file: 'word-facts' }

/** The facts among a join's inputs, by word. */
export const factsByWord = ({ datasets }: JoinInputs): ReadonlyMap<string, WordFacts> =>
  new Map((datasets[joinFileKey(WORD_FACTS)] as readonly WordFacts[]).map((facts) => [facts.prompt, facts]))

/** The facts of a word that a quiz asks. */
export function factsOfAsked(prompt: string, facts: ReadonlyMap<string, WordFacts>): WordFacts {
  const found = facts.get(prompt)
  if (!found) throw new Error(`"${prompt}" is asked, but has no facts`)
  return found
}
