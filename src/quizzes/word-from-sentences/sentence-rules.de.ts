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

/**
 * The places in `text` where a separable verb is split, each as its finite form and its separable prefix: a form of `separable`
 * with the prefix as the last word of the same clause. With `acrossWords` only punctuation ends a clause, which finds more
 * and is less sure (`Er sieht wie ein Arzt aus`).
 */
export function splitsIn(text: string, separable: NonNullable<Inflection['separable']>, { acrossWords = false } = {}): [TextRange, TextRange][] {
  const forms = new Set(separable.forms)
  const words = [...text.matchAll(JOINED_WORDS)].map(({ 0: written, index: start }) => ({ written, start, end: start + written.length }))
  const splits: [TextRange, TextRange][] = []
  words.forEach((word, i) => {
    if (!lookedUpAs(word.written, word.start, text).some((form) => forms.has(form))) return
    let last = word
    for (const next of words.slice(i + 1)) {
      if (PUNCTUATION.test(text.slice(last.end, next.start)) || (!acrossWords && CLAUSE_WORDS.has(next.written.toLowerCase()))) break
      last = next
    }
    // Of two forms in one clause the first is the finite verb.
    if (last === word || last.written !== separable.prefix || splits.some(([, [start]]) => start === last.start)) return
    splits.push([[word.start, word.end], [last.start, last.end]])
  })
  return splits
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
