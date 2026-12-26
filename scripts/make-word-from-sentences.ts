/**
 * Usage: npm run make:cs:word-from-sentences [-- [--download] [--review <file>]]
 *
 * Makes the two join files of words from sentences, from the vocabulary, the files written by hand and four published
 * exports: data/cs/tatoeba/example-sentences.json, the example sentences of each word, and
 * data/cs/wiktionary/example-sentence-words.json, what the dictionaries say of the same words. An export already in
 * exports/ is used, and its date said; only a missing one is downloaded, or all with --download. The same inputs give the
 * same files, byte for byte: it never looks at those made before.
 *
 * It prints how many words are kept and left out, by reason, and which words the export lacks. With --review it also
 * writes a Markdown report for the pull request: those counts and 50 random words with three of their sentences, drawn
 * with a fixed seed.
 *
 * If a change written by hand cannot be read or matches nothing, or an item breaks the quiz type's contract, it lists
 * every such problem, writes nothing and exits 1.
 */
import { parseList } from '../scraper/list'
import { joinFilePath, type JoinFile } from '../src/datasets/join'
import { EXAMPLE_SENTENCES, SENTENCE_WORDS } from '../src/quizzes/word-from-sentences/join.cs'
import { wordFromSentencesContract, type ExampleSentence } from '../src/quizzes/word-from-sentences/items'
import { contractProblems } from './joins/check'
import { changesMark } from './words/changes'
import { runIfStarted, runMakeCommand, type MadeData, type MakeOptions, type WordInputs } from './words/command'
import { readLines, SENTENCES_EXPORT, SPEAKERS_EXPORT } from './words/exports'
import { CZECH_CHANGES, CZECH_CRUDE_WORDS, MAKE_SENTENCES } from './words/files'
import { countsOf, sentencesReviewOf } from './words/review'
import { makeSentenceWords, nativeSpeaker, readSentence, SENTENCES_LEFT_OUT_REASONS } from './words/sentences'

/** Runs the command over the repository at `root` and gives its exit code: 0, 1 if nothing was written, 2 for bad usage. */
export const runMake = (options: MakeOptions): Promise<number> =>
  runMakeCommand({ script: MAKE_SENTENCES, exports: [SENTENCES_EXPORT, SPEAKERS_EXPORT], lists: [CZECH_CRUDE_WORDS], make }, options)

async function make({ lists, pathOf, ...inputs }: WordInputs): Promise<MadeData> {
  const natives = new Set<string>()
  for await (const line of readLines(pathOf(SPEAKERS_EXPORT))) {
    const name = nativeSpeaker(line)
    if (name) natives.add(name)
  }
  const sentences: ExampleSentence[] = []
  for await (const line of readLines(pathOf(SENTENCES_EXPORT))) {
    const sentence = readSentence(line, natives)
    if (sentence) sentences.push(sentence)
  }

  const made = makeSentenceWords({ ...inputs, sentences, crudeWords: parseList(lists[CZECH_CRUDE_WORDS]!) })
  const unmatched = made.unmatched.map((change) => `lists/${CZECH_CHANGES}: ${change}`)
  const changes = changesMark('sentences', inputs.changes, made.items.map(({ prompt }) => prompt))
  const fileOf = (file: JoinFile, items: unknown[]) => ({ [joinFilePath(file)]: { ...file, items, changes } })
  return {
    problems: unmatched.length > 0 ? unmatched : contractProblems(wordFromSentencesContract, made.items, ({ prompt }) => prompt),
    files: {
      ...fileOf(EXAMPLE_SENTENCES, made.items.map(({ prompt, sentences: chosen }) => ({ prompt, sentences: chosen }))),
      ...fileOf(SENTENCE_WORDS, made.items.map(({ sentences: _sentences, ...facts }) => facts)),
    },
    counts: countsOf(made, SENTENCES_LEFT_OUT_REASONS),
    lacking: made.leftOut.filter(({ reason }) => reason === 'noEntry').map(({ word }) => word),
    review: () => sentencesReviewOf(made),
  }
}

await runIfStarted(import.meta.url, runMake)
