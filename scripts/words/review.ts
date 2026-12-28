/** The report for the owner's review of the word quizzes: for each of them, counts by reason and random items to read. */
import { drawSome } from '../../src/core/pick'
import { blanksIn, type DefinedWord, type Meaning } from '../../src/quizzes/word-from-definitions/items'
import { withBlanks } from '../../src/quizzes/word/blank'
import type { WordRules } from '../../src/quizzes/word/word-rules'
import { plainSentenceRules, textOf, type SentenceRules } from '../../src/quizzes/word-from-sentences/sentence-rules'
import { sentenceUrl, SHOWN_SENTENCES, type SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { LEFT_OUT_REASONS } from './definitions'
import { SENTENCES_LEFT_OUT_REASONS } from './sentences'

const REVIEWED = 50
/** Fixed, so that nobody picks the items: the same data gives the same ones. */
const SEED = 52

/** Numbers from 0 up to 1, always the same ones for a seed (mulberry32). */
function randomFrom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}

/** `count` items drawn at random with a fixed seed, in the order they are drawn; all of them if there are fewer. */
export const drawItems = <Item>(items: readonly Item[], count = REVIEWED, seed = SEED): Item[] => drawSome(items, count, randomFrom(seed))

/** A quiz's words: the items of those kept, and those left out, each with the id of its reason. */
export interface MadeQuiz<Item> {
  readonly items: readonly Item[]
  readonly leftOut: readonly { readonly word: string; readonly reason: string }[]
  /** The ids of the reasons that the language can have, if not all of the quiz's. */
  readonly reasons?: readonly string[]
}

/** What a run has made of each word quiz. */
export interface MadeQuizzes {
  readonly definitions: MadeQuiz<DefinedWord>
  /** Left out for a language that has only words from definitions. */
  readonly sentences?: MadeQuiz<SentenceWord>
}

/** How many words of a quiz, by its name, are kept and left out. */
interface QuizCounts {
  readonly quiz: string
  readonly counts: ReturnType<typeof countsOf>
}

export const countsByQuiz = ({ definitions, sentences }: MadeQuizzes): [definitions: QuizCounts, ...sentences: QuizCounts[]] => [
  { quiz: 'Words from definitions', counts: countsOf(definitions, LEFT_OUT_REASONS) },
  ...(sentences ? [{ quiz: 'Words from sentences', counts: countsOf(sentences, SENTENCES_LEFT_OUT_REASONS) }] : []),
]

/** How many words are kept, and left out for each of `reasons`, which says what each id means. */
const countsOf = ({ items, leftOut, reasons: applying }: MadeQuiz<unknown>, reasons: Readonly<Record<string, string>>): { readonly what: string; readonly words: number }[] => [
  { what: 'kept', words: items.length },
  ...Object.entries(reasons).filter(([id]) => applying?.includes(id) ?? true).map(([id, reason]) => ({ what: `left out: ${reason}`, words: leftOut.filter((word) => word.reason === id).length })),
  { what: 'all', words: items.length + leftOut.length },
]

/** `text` as the cell of a Markdown table shows it literally, blanks and pipes included. */
const cell = (text: string): string => text.replace(/[\\|_*`~<>[\]]/g, '\\$&')

const numbered = (meanings: readonly Meaning[], textOf: (meaning: Meaning) => string): string =>
  meanings.map((meaning, i) => `${i + 1}. ${cell(textOf(meaning))}`).join('<br>')

const row = (word: DefinedWord, rules: WordRules): string =>
  `| [${cell(word.prompt)}](${word.sourceUrl}) | ${numbered(word.meanings, ({ text }) => withBlanks(text, blanksIn(word, text, rules)))} | ${numbered(word.meanings, ({ note, text }) => (note ? `${note} ${text}` : text))} |`

/** Three of the sentences of the `i`th word drawn, drawn too. */
const sentencesCell = ({ sentences }: SentenceWord, i: number): string =>
  drawItems(sentences, SHOWN_SENTENCES, SEED + i).map(({ id, text }) => `[${id}](${sentenceUrl(id, 'en')}) ${cell(text)}`).join('<br>')

/** Each sentence of `words` in which the word is split into two blanks, with the word it was given to and the form it has there. */
const splitSentences = (words: readonly SentenceWord[], rules: WordRules, sentenceRules: SentenceRules) =>
  words.flatMap((word) =>
    word.sentences.flatMap((sentence) => {
      const split = sentenceRules.blanksIn(word, sentence.text, rules).find((blank) => blank.length > 1)
      return split ? [{ word, sentence, form: textOf(split, sentence.text) }] : []
    }),
  )

/** The report as Markdown: for each quiz the counts, then the table of the items drawn; and split sentences, if the language has any. */
export function reviewOf(made: MadeQuizzes, rules: WordRules, sentenceRules: SentenceRules = plainSentenceRules): string {
  const [definitions, sentences] = countsByQuiz(made)
  const sentenceRows = drawItems(made.sentences?.items ?? []).map((item, i) => `| [${cell(item.prompt)}](${item.sourceUrl}) | ${sentencesCell(item, i)} |`)
  const splits = splitSentences(made.sentences?.items ?? [], rules, sentenceRules)
  const splitRows = drawItems(splits).map(({ word, sentence: { id, text }, form }) => `| [${cell(word.prompt)}](${word.sourceUrl}) | ${cell(form)} | [${id}](${sentenceUrl(id, 'en')}) ${cell(text)} |`)
  return [
    section(definitions, ['Word', 'As shown', 'In full'], drawItems(made.definitions.items).map((word) => row(word, rules))),
    ...(sentences ? [section(sentences, ['Word', 'Three of its sentences'], sentenceRows)] : []),
    ...(splits.length > 0 ? [`## Split sentences\n\n${splits.length} in all. ${table(['Word', 'Form', 'Sentence'], splitRows)}`] : []),
  ].join('\n')
}

const section = ({ quiz, counts }: QuizCounts, columns: readonly string[], rows: readonly string[]): string =>
  [
    `## ${quiz}`,
    '',
    '| Words | |',
    '| --- | ---: |',
    ...counts.map(({ what, words }) => `| ${what} | ${words} |`),
    '',
    table(columns, rows),
  ].join('\n')

const table = (columns: readonly string[], rows: readonly string[]): string =>
  [`${rows.length} random items (seed ${SEED}):`, '', `| ${columns.join(' | ')} |`, `| ${columns.map(() => '---').join(' | ')} |`, ...rows, ''].join('\n')
