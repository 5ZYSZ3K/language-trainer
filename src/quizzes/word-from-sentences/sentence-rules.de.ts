/** The German rules of words from sentences. Capitals tell words apart (`Arbeit`, `arbeite`), and a separable verb may be split. */
import { isCorrect } from '../../core/matching'
import { JOINED_WORDS, partsToBlank, type PlacedWord, type TextRange } from '../word/blank'
import { dictionaryAnswers, indefiniteAnswers } from '../word/nouns'
import { withoutParticle, withPronoun } from '../word/word-rules'
import { answersByArticle, withoutArticle } from './articles.de'
import { splitFormsOf, type SeparableParts } from './inflection'
import { hiddenIn, plainSentenceRules, type Blank, type SentenceRules } from './plain-sentence-rules'

/** What may stand between the end of a sentence and the first word of the next one: spaces, quotation marks, brackets, dashes. */
const BEFORE_FIRST_WORD = /[\s"'„“”‚‘’»«›‹()[\]–—-]*$/

/** The point of an ordinal (`am 3. Mai`), a number of one or two digits, which ends nothing. A year (`Das war 1990.`) is longer. */
const ORDINAL_END = /(?<!\d)\d{1,2}\.$/

/** Whether the word at `start` begins a sentence, so that its capital says nothing: the first of the text, or the first after `.`, `!`, `?`, `:` or `…`. */
export function beginsSentence(text: string, start: number): boolean {
  const before = text.slice(0, start).replace(BEFORE_FIRST_WORD, '')
  return before === '' || (/[.!?:…]$/.test(before) && !ORDINAL_END.test(before))
}

/** The ways to look up a word of a text: as it is written, and if it begins a sentence with a small first letter too. */
export function lookedUpAs(written: string, start: number, text: string): string[] {
  const small = written.charAt(0).toLowerCase() + written.slice(1)
  return small !== written && beginsSentence(text, start) ? [written, small] : [written]
}

/** What ends a clause: punctuation, but not the quotation marks and hyphens within it, or one of the words that begin another part. */
const PUNCTUATION = /[.,;:!?…()[\]–—]/
const CLAUSE_WORDS: ReadonlySet<string> = new Set(['und', 'oder', 'aber', 'denn', 'sondern', 'als', 'wie'])
/** Phrases that begin with what looks like a separable prefix at the end of its clause: `Er ruft ab und zu an` is not `abrufen`. */
const PAIRS: ReadonlySet<string> = new Set(['ab und an', 'ab und zu', 'auf und ab', 'hin und her', 'hin und wieder', 'nach und nach'])

/** A number, which counts as a word here: with the points, commas and colons in it (`6.30`, `2:30`), and with the point of an ordinal. */
const NUMBER = String.raw`\d+(?:[.,:]\d+)*(?:(?<=(?<!\d)\d{1,2})\.(?=\s+\p{L}))?`
const WORDS_AND_NUMBERS = new RegExp(`${JOINED_WORDS.source}|${NUMBER}`, 'gu')

/** The words and numbers of `text`, in runs that no punctuation divides. */
function runsIn(text: string): PlacedWord[][] {
  const runs: PlacedWord[][] = []
  let end: number | undefined
  for (const { 0: written, index: start } of text.matchAll(WORDS_AND_NUMBERS)) {
    if (end === undefined || PUNCTUATION.test(text.slice(end, start))) runs.push([])
    end = start + written.length
    runs.at(-1)!.push({ written, start, end })
  }
  return runs
}

const beginsPair = (run: readonly PlacedWord[], i: number): boolean => PAIRS.has(run.slice(i, i + 3).map(({ written }) => written.toLowerCase()).join(' '))

/** An infinitive looks like a finite form (`Er fing zu malen an`). */
const isAfterZu = (run: readonly PlacedWord[], i: number): boolean => run[i - 1]?.written.toLowerCase() === 'zu'

/** What may stand before an imperative at the start of its clause. */
const BEFORE_IMPERATIVE: ReadonlySet<string> = new Set(['bitte', 'dann', 'also', 'jetzt', 'nun', 'na', 'so', 'komm'])

/**
 * Whether `form` is a short imperative of the verb whose infinitive is `plain`, the infinitive without its ending, though the
 * `i`th word of a run is not where one stands: at the start of its clause (`Bitte mal das Haus an!`). Elsewhere it is mostly another
 * word (`noch mal`, `sehr reich`, `nimmt teil an`).
 */
function isMisplacedImperative(form: string, plain: string, run: readonly PlacedWord[], i: number): boolean {
  if (form !== plain.replace(/e?n$/, '')) return false
  const before = run.slice(0, i).map(({ written }) => written.toLowerCase())
  const clause = before.map((word) => CLAUSE_WORDS.has(word)).lastIndexOf(true) + 1
  return !before.slice(clause).every((word) => BEFORE_IMPERATIVE.has(word))
}

/** The same of the word that starts at `start` in `text`, for the verb `verb`. */
export const hasMisplacedImperative = (verb: string, text: string, start: number): boolean =>
  runsIn(text).some((run) => run.some((word, i) => word.start === start && lookedUpAs(word.written, start, text).some((form) => isMisplacedImperative(form, verb, run, i))))

/**
 * The places in `text` where the separable verb `prompt` is split, each as its finite form and its separable prefix: a form of `separable`
 * with the prefix as the last word of the same clause.
 */
export function splitsIn(prompt: string, separable: SeparableParts, text: string): [TextRange, TextRange][] {
  const plain = prompt.slice(separable.prefix.length)
  const splits: [TextRange, TextRange][] = []
  for (const run of runsIn(text)) {
    let finite: PlacedWord | undefined
    run.forEach((word, i) => {
      const next = run[i + 1]
      if (CLAUSE_WORDS.has(word.written.toLowerCase())) finite = undefined
      else if (finite && word.written === separable.prefix && (!next || CLAUSE_WORDS.has(next.written.toLowerCase())) && !beginsPair(run, i)) splits.push([[finite.start, finite.end], [word.start, word.end]])
      // Of two forms in one clause the first is the finite verb.
      else if (lookedUpAs(word.written, word.start, text).some((form) => separable.forms.includes(form) && !isMisplacedImperative(form, plain, run, i)) && !isAfterZu(run, i)) finite ??= word
    })
  }
  return splits
}

/** Where a sentence may have the two parts of a split verb: the start of its finite form and that of its separable prefix. */
export type PossibleSplit = readonly [finite: number, prefix: number]

/**
 * Where `text` may have a split verb, by `isSplit`, which says whether a form and a separable
 * prefix are of one. This finds more than `splitsIn` and is less sure: the prefix may come after a word that ends a clause
 * (`Er sieht wie ein Arzt aus`), or before `zu` (`Sie zieht es vor zu gehen`).
 */
export function possibleSplitsIn(text: string, isSplit: (form: string, prefix: string) => boolean): PossibleSplit[] {
  return runsIn(text).flatMap((run) => {
    const prefixes = run.flatMap(({ written, start }, i) => {
      const next = run[i + 1]?.written.toLowerCase()
      return next === undefined || next === 'zu' || CLAUSE_WORDS.has(next) ? [{ written, start, i }] : []
    })
    return run.flatMap(({ written, start }, i) => {
      const forms = lookedUpAs(written, start, text)
      return prefixes.filter((prefix) => prefix.i > i && forms.some((form) => isSplit(form, prefix.written))).map((prefix): PossibleSplit => [start, prefix.start])
    })
  })
}

export const germanSentenceRules: SentenceRules = {
  /**
   * A form counts with the capitals it is written with (`beim Beobachten` is none of `beobachten`), except where it begins a
   * sentence. A split verb is one blank of two parts, and none if its separable prefix is not there.
   */
  blanksIn({ prompt, forms, inflection }, text, rules) {
    const own = new Set([withoutParticle(prompt, rules), ...forms])
    const splits: Blank[] = inflection?.separable ? splitsIn(prompt, inflection.separable, text) : []
    const inSplit = new Set(splits.flat().map(([start]) => start))
    const whole = partsToBlank(text, (_, written, start) => !inSplit.has(start) && lookedUpAs(written, start, text).some((form) => own.has(form)))
    return [...splits, ...whole.map((at): Blank => [at])].sort(([[a]], [[b]]) => a - b)
  },

  /** The dictionary form and what the blanks hide; a noun also with its articles, and a reflexive verb with its pronoun. */
  rightAnswers(word, sentences, rules) {
    return [
      word.prompt,
      ...hiddenIn(sentences),
      ...dictionaryAnswers(word, rules),
      ...indefiniteAnswers(word, rules),
      ...answersByArticle(word, sentences),
      ...(word.inflection?.reflexive ? [withPronoun(word.prompt, rules)] : []),
    ]
  },

  /** The plain near answers, a separable verb without its prefix or split as no sentence has it, and a noun's synonyms with any article. */
  nearAnswer(word, typed, rules) {
    const { inflection } = word
    if (inflection?.separable && isCorrect(typed, inflection.separable.forms)) return 'missing-separable-prefix'
    if (isCorrect(typed, splitFormsOf(inflection))) return 'other-form'
    const near = plainSentenceRules.nearAnswer(word, typed, rules)
    // No article is missing here. What is left of such answers is the form after the definite article (`Erwachsene`).
    if (near) return near === 'missing-definite-article' ? 'other-form' : near
    const rest = word.nouns && withoutArticle(typed)
    if (rest === undefined || isCorrect(rest, [word.prompt, ...word.forms])) return undefined
    return isCorrect(rest, word.synonyms.flatMap((synonym) => [synonym, ...(word.synonymAndPartnerForms[synonym] ?? [])])) ? 'synonym' : undefined
  },

  introNotes: ['intro.article-optional', 'intro.two-blanks'],
}
