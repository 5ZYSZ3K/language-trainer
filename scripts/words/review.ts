/** The reports for the owner's review of the word quizzes: counts by reason, and random items to read. */
import type { DefinedWord, Meaning } from '../../src/quizzes/word-from-definitions/items'
import { withBlanks } from '../../src/quizzes/word/blank'
import { SHOWN_SENTENCES, type SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { LEFT_OUT_REASONS, type MadeWords } from './definitions'
import { SENTENCES_LEFT_OUT_REASONS, type MadeSentenceWords } from './sentences'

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
export function drawItems<Item>(items: readonly Item[], count = REVIEWED, seed = SEED): Item[] {
  const random = randomFrom(seed)
  const left = [...items]
  return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(random() * left.length), 1)[0]!)
}

/** A run's words: those kept, and those left out, each with the id of its reason. */
interface Counted {
  readonly items: readonly unknown[]
  readonly leftOut: readonly { readonly reason: string }[]
}

/** How many words are kept, and left out for each of `reasons`, which says what each id means. */
export const countsOf = ({ items, leftOut }: Counted, reasons: Readonly<Record<string, string>>): { readonly what: string; readonly words: number }[] => [
  { what: 'kept', words: items.length },
  ...Object.entries(reasons).map(([id, reason]) => ({ what: `left out: ${reason}`, words: leftOut.filter((word) => word.reason === id).length })),
  { what: 'all', words: items.length + leftOut.length },
]

/** `text` as the cell of a Markdown table shows it literally, blanks and pipes included. */
const cell = (text: string): string => text.replace(/[\\|_*`~<>[\]]/g, '\\$&')

const numbered = (meanings: readonly Meaning[], textOf: (meaning: Meaning) => string): string =>
  meanings.map((meaning, i) => `${i + 1}. ${cell(textOf(meaning))}`).join('<br>')

const row = ({ prompt, sourceUrl, meanings }: DefinedWord): string =>
  `| [${cell(prompt)}](${sourceUrl}) | ${numbered(meanings, ({ text, censored }) => withBlanks(text, censored))} | ${numbered(meanings, ({ note, text }) => (note ? `${note} ${text}` : text))} |`

/** The report on words from definitions as Markdown: the counts, then the table of the items drawn. */
export const reviewOf = (made: MadeWords): string => report(countsOf(made, LEFT_OUT_REASONS), ['Word', 'As shown', 'In full'], drawItems(made.items).map(row))

/** The report on words from sentences: the counts, then the table of the words drawn, each with three of its sentences, drawn too. */
export function sentencesReviewOf(made: MadeSentenceWords): string {
  const sentencesOf = ({ sentences }: SentenceWord, i: number) =>
    drawItems(sentences, SHOWN_SENTENCES, SEED + i).map(({ id, text }) => `[${id}](https://tatoeba.org/en/sentences/show/${id}) ${cell(text)}`)
  const rows = drawItems(made.items).map((item, i) => `| [${cell(item.prompt)}](${item.sourceUrl}) | ${sentencesOf(item, i).join('<br>')} |`)
  return report(countsOf(made, SENTENCES_LEFT_OUT_REASONS), ['Word', 'Three of its sentences'], rows)
}

const report = (counts: ReturnType<typeof countsOf>, columns: readonly string[], rows: readonly string[]): string =>
  [
    '| Words | |',
    '| --- | ---: |',
    ...counts.map(({ what, words }) => `| ${what} | ${words} |`),
    '',
    `${rows.length} random items (seed ${SEED}):`,
    '',
    `| ${columns.join(' | ')} |`,
    `| ${columns.map(() => '---').join(' | ')} |`,
    ...rows,
    '',
  ].join('\n')
