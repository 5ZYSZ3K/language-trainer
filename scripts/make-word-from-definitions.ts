/**
 * Usage: npm run make:cs:word-from-definitions [-- [--download] [--review <file>]]
 *
 * Makes the dataset of words from definitions, data/cs/wiktionary/word-from-definitions.json, from the vocabulary, the
 * file written by hand and two published exports. An export already in exports/ is used, and its date said; only a
 * missing one is downloaded, or both with --download. The same inputs give the same file, byte for byte.
 *
 * It prints how many words are kept and left out, by reason, and which words the export lacks. With --review it also
 * writes a Markdown report for the pull request: those counts and 50 random items, drawn with a fixed seed.
 *
 * If a change written by hand cannot be read or matches nothing, or an item breaks the quiz type's contract, it lists
 * every such problem, writes nothing and exits 1.
 */
import { datasetPath, type Pool } from '../src/datasets/pool'
import { wordFromDefinitionsContract } from '../src/quizzes/word-from-definitions/items'
import { contractProblems } from './joins/check'
import { changesMark } from './words/changes'
import { runIfStarted, runMakeCommand, type MadeData, type MakeOptions, type WordInputs } from './words/command'
import { LEFT_OUT_REASONS, makeDefinedWords } from './words/definitions'
import { CZECH_CHANGES, MAKE_DEFINITIONS } from './words/files'
import { countsOf, reviewOf } from './words/review'

const POOL: Pool = { language: 'cs', source: 'wiktionary', quizType: 'word-from-definitions' }

/** Runs the command over the repository at `root` and gives its exit code: 0, 1 if nothing was written, 2 for bad usage. */
export const runMake = (options: MakeOptions): Promise<number> => runMakeCommand({ script: MAKE_DEFINITIONS, make }, options)

function make(inputs: WordInputs): MadeData {
  const made = makeDefinedWords(inputs)
  const unmatched = made.unmatched.map((change) => `lists/${CZECH_CHANGES}: ${change}`)
  return {
    problems: unmatched.length > 0 ? unmatched : contractProblems(wordFromDefinitionsContract, made.items, ({ prompt }) => prompt),
    files: { [datasetPath(POOL)]: { ...POOL, items: made.items, changes: changesMark('definitions', inputs.changes, made.items.map(({ prompt }) => prompt)) } },
    counts: countsOf(made, LEFT_OUT_REASONS),
    lacking: made.leftOut.filter(({ reason }) => reason === 'noEntry').map(({ word }) => word),
    review: () => reviewOf(made),
  }
}

await runIfStarted(import.meta.url, runMake)
