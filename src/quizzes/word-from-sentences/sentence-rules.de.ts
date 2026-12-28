/** The German rules of words from sentences. Capitals tell words apart (`Arbeit`, `arbeite`), and a separable verb may be split. */
import { isCorrect } from '../../core/matching'
import { JOINED_WORDS, partsToBlank, type TextRange } from '../word/blank'
import { dictionaryAnswers, indefiniteAnswers } from '../word/nouns'
import { withoutParticle, withPronoun } from '../word/word-rules'
import { answersByArticle, withoutArticle } from './articles.de'
import { splitFormsOf, type Inflection } from './inflection'
import { hiddenIn, plainSentenceRules, type Blank, type SentenceRules } from './plain-sentence-rules'

/** What may stand between the end of a sentence and the first word of the next one: spaces, quotation marks, brackets, dashes. */
const BEFORE_FIRST_WORD = /[\s"'„“”‚‘’»«›‹()[\]–—-]*$/

/** Whether the word at `start` begins a sentence, so that its capital says nothing: the first of the text, or the first after `.`, `!`, `?`, `:` or `…`. */
export function beginsSentence(text: string, start: number): boolean {
  const before = text.slice(0, start).replace(BEFORE_FIRST_WORD, '')
  return before === '' || /[.!?:…]$/.test(before)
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

interface PlacedWord {
  readonly written: string
  readonly start: number
  readonly end: number
}

/** The words of `text`, in runs that no punctuation divides. */
function runsIn(text: string): PlacedWord[][] {
  const runs: PlacedWord[][] = []
  let end: number | undefined
  for (const { 0: written, index: start } of text.matchAll(JOINED_WORDS)) {
    if (end === undefined || PUNCTUATION.test(text.slice(end, start))) runs.push([])
    end = start + written.length
    runs.at(-1)!.push({ written, start, end })
  }
  return runs
}

const beginsPair = (run: readonly PlacedWord[], i: number): boolean => PAIRS.has(run.slice(i, i + 3).map(({ written }) => written.toLowerCase()).join(' '))

/**
 * The places in `text` where a separable verb is split, each as its finite form and its separable prefix: a form of `separable`
 * with the prefix as the last word of the same clause.
 */
export function splitsIn(text: string, separable: NonNullable<Inflection['separable']>): [TextRange, TextRange][] {
  const forms = new Set(separable.forms)
  const splits: [TextRange, TextRange][] = []
  for (const run of runsIn(text)) {
    let finite: PlacedWord | undefined
    run.forEach((word, i) => {
      const next = run[i + 1]
      if (CLAUSE_WORDS.has(word.written.toLowerCase())) finite = undefined
      else if (finite && word.written === separable.prefix && (!next || CLAUSE_WORDS.has(next.written.toLowerCase())) && !beginsPair(run, i)) splits.push([[finite.start, finite.end], [word.start, word.end]])
      // Of two forms in one clause the first is the finite verb.
      else if (lookedUpAs(word.written, word.start, text).some((form) => forms.has(form))) finite ??= word
    })
  }
  return splits
}

/**
 * Where `text` has a word that may be the finite form of a split verb, by `isSplit`, which says whether a form and a separable
 * prefix are of one. This finds more than `splitsIn` and is less sure: the prefix may come after a word that ends a clause
 * (`Er sieht wie ein Arzt aus`), or before `zu` (`Sie zieht es vor zu gehen`).
 */
export function possibleSplitsIn(text: string, isSplit: (form: string, prefix: string) => boolean): number[] {
  return runsIn(text).flatMap((run) => {
    const prefixes = run.flatMap(({ written }, i) => {
      const next = run[i + 1]?.written.toLowerCase()
      return next === undefined || next === 'zu' || CLAUSE_WORDS.has(next) ? [{ written, i }] : []
    })
    return run.filter(({ written, start }, i) => lookedUpAs(written, start, text).some((form) => prefixes.some((prefix) => prefix.i > i && isSplit(form, prefix.written)))).map(({ start }) => start)
  })
}

export const germanSentenceRules: SentenceRules = {
  /**
   * A form counts with the capitals it is written with (`beim Beobachten` is none of `beobachten`), except where it begins a
   * sentence. A split verb is one blank of two parts, and none if its separable prefix is not there.
   */
  blanksIn({ prompt, forms, inflection }, text, rules) {
    const own = new Set([withoutParticle(prompt, rules), ...forms])
    const splits: Blank[] = inflection?.separable ? splitsIn(text, inflection.separable) : []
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
