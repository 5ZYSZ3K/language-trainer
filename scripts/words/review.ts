/** The report for the owner's review of words from definitions: counts by reason, and random items to read. */
import type { DefinedWord, Meaning } from '../../src/quizzes/word-from-definitions/items'
import { withBlanks } from '../../src/quizzes/word/blank'
import { LEFT_OUT_REASONS, type LeftOutReason, type MadeWords } from './definitions'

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

/** How many words are kept, and left out for each reason. */
export function countLines({ items, leftOut }: MadeWords): { readonly what: string; readonly words: number }[] {
  const reasons = Object.keys(LEFT_OUT_REASONS) as LeftOutReason[]
  return [
    { what: 'kept', words: items.length },
    ...reasons.map((reason) => ({ what: `left out: ${LEFT_OUT_REASONS[reason]}`, words: leftOut.filter((word) => word.reason === reason).length })),
    { what: 'all', words: items.length + leftOut.length },
  ]
}

/** `text` as the cell of a Markdown table shows it literally, blanks and pipes included. */
const cell = (text: string): string => text.replace(/[\\|_*`~<>[\]]/g, '\\$&')

const numbered = (meanings: readonly Meaning[], textOf: (meaning: Meaning) => string): string =>
  meanings.map((meaning, i) => `${i + 1}. ${cell(textOf(meaning))}`).join('<br>')

const row = ({ prompt, sourceUrl, meanings }: DefinedWord): string =>
  `| [${cell(prompt)}](${sourceUrl}) | ${numbered(meanings, ({ text, censored }) => withBlanks(text, censored))} | ${numbered(meanings, ({ note, text }) => (note ? `${note} ${text}` : text))} |`

/** The report as Markdown: the counts, then the table of the items drawn. */
export function reviewOf(made: MadeWords): string {
  const drawn = drawItems(made.items)
  return [
    '| Words | |',
    '| --- | ---: |',
    ...countLines(made).map(({ what, words }) => `| ${what} | ${words} |`),
    '',
    `${drawn.length} random items (seed ${SEED}):`,
    '',
    '| Word | As shown | In full |',
    '| --- | --- | --- |',
    ...drawn.map(row),
    '',
  ].join('\n')
}
