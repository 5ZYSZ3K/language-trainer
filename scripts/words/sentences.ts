/** Chooses the example sentences that words from sentences asks each word by, and says why a word is left out. */
import type { Inflection } from '../../src/quizzes/word-from-sentences/inflection'
import { MOST_SENTENCES, SHOWN_SENTENCES, type ExampleSentence } from '../../src/quizzes/word-from-sentences/items'
import type { WordSentences } from '../../src/quizzes/word-from-sentences/join'
import { textOf, type Blank, type BlankedWord } from '../../src/quizzes/word-from-sentences/sentence-rules'
import { withoutParticle } from '../../src/quizzes/word/word-rules'
import { AppliedChanges, type WordChanges } from './changes'
import { inflectedForms, readEntriesOf } from './facts'
import type { SentenceRules } from './language'
import { formOnlyOf, formsIn, type Dictionary } from './wiktionary'
import { placedWordsIn, wordsIn } from './words-in'

/** How long a sentence may be, in words; a number counts as one. */
const FEWEST_WORDS = 4
const MOST_WORDS = 12

/** The level at which a Tatoeba member speaks their native language. */
const NATIVE = '5'

/** Why a word is left out. For a word with too few sentences, it is the first rule, in this order, that leaves it fewer than three. */
export const SENTENCES_LEFT_OUT_REASONS = {
  excluded: 'excluded by hand',
  noEntry: 'no entry of its own in the export',
  few: 'fewer than three sentences of a native speaker, 4 to 12 words long, have a form of it',
  crude: 'fewer than three without a crude or grim word',
  oldSpelling: 'fewer than three without an old or Swiss spelling',
  shared: 'fewer than three with a form that no other word has',
  particle: 'fewer than three with its reflexive particle',
  family: 'fewer than three without another word of its word family',
  sentencesExcluded: 'fewer than three once those excluded by hand are gone',
} as const
export type SentencesLeftOutReason = keyof typeof SENTENCES_LEFT_OUT_REASONS

/** The reasons that a language can have: one without reflexive particles, or without a rule for old spellings, lacks those. */
export const reasonsFor = ({ join, oldSpelling }: Pick<SentenceRules, 'join' | 'oldSpelling'>): SentencesLeftOutReason[] =>
  (Object.keys(SENTENCES_LEFT_OUT_REASONS) as SentencesLeftOutReason[]).filter((reason) => (reason === 'particle' ? join.rules.particles !== '' : reason === 'oldSpelling' ? oldSpelling !== undefined : true))

export interface MadeSentences {
  /** In the order of the words given. */
  readonly items: WordSentences[]
  readonly leftOut: { readonly word: string; readonly reason: SentencesLeftOutReason }[]
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: string[]
}

export interface SentenceSources {
  /** The words of the vocabulary; a repeated one counts once. */
  readonly words: readonly string[]
  readonly dictionary: Dictionary
  /** Those that pass `readSentence`, in any order. */
  readonly sentences: readonly ExampleSentence[]
  /** The crude and grim words, in lower case. One that ends in `*` stands for every word that starts so. */
  readonly crudeWords: readonly string[]
  /** The learned language's. */
  readonly rules: SentenceRules
  readonly changes: WordChanges
}

/** The name of the member that a line of Tatoeba's `user_languages.csv` says is a native speaker of the language with this code there, or undefined. */
export function nativeSpeaker(line: string, code: string): string | undefined {
  const [language, level, name] = line.split('\t')
  return language === code && level === NATIVE ? name : undefined
}

/** The sentence of a line of Tatoeba's sentences, or undefined unless it is 4 to 12 words long and one of `natives` owns it. */
export function readSentence(line: string, natives: ReadonlySet<string>): ExampleSentence | undefined {
  const [id, , text = '', author = ''] = line.split('\t')
  if (!natives.has(author)) return undefined
  const words = text.match(/[\p{L}\p{M}\p{N}]+(-[\p{L}\p{M}\p{N}]+)*/gu)?.length ?? 0
  return words >= FEWEST_WORDS && words <= MOST_WORDS ? { id: Number(id), author, text } : undefined
}

export function makeExampleSentences(sources: SentenceSources): MadeSentences {
  const { dictionary, rules } = sources
  const items: WordSentences[] = []
  const leftOut: { word: string; reason: SentencesLeftOutReason }[] = []
  const vocabulary = new Set(sources.words)
  const applied = new SentenceChanges('sentences', sources.changes, vocabulary)
  const sentencesOf = sentenceFinder(sources, applied)

  for (const word of vocabulary) {
    if (applied.excludesWord(word)) {
      leftOut.push({ word, reason: 'excluded' })
      continue
    }
    const entries = readEntriesOf(word, dictionary)
    if (entries.length === 0) {
      leftOut.push({ word, reason: 'noEntry' })
      continue
    }
    const inflection = rules.inflectionOf?.(word, dictionary)
    const sentences = sentencesOf({ prompt: word, forms: inflectedForms(word, entries, dictionary.rules), ...(inflection && { inflection }) })
    if (typeof sentences === 'string') {
      leftOut.push({ word, reason: sentences })
      continue
    }
    items.push({ prompt: word, sentences: choose(sentences) })
  }
  return { items, leftOut, unmatched: applied.unmatched() }
}

/** The changes as they apply to sentences. `takeOutSentence` also notes that the change has matched something. */
class SentenceChanges extends AppliedChanges {
  private readonly excluded = new Set(this.changes.excludedSentences)
  private readonly matched = new Set<number>()

  /** Whether the sentence, which some word would have, is excluded. */
  takeOutSentence(id: number): boolean {
    if (this.excluded.has(id)) this.matched.add(id)
    return this.excluded.has(id)
  }

  override unmatched(): string[] {
    const missing = this.changes.excludedSentences.filter((id) => !this.matched.has(id))
    return [...super.unmatched(), ...missing.map((id) => `excludedSentences: no word would have the sentence ${id}`)]
  }
}

/** Finds every sentence that a word with these forms may be asked by, or the reason that fewer than three are left. */
function sentenceFinder(
  { words, dictionary, sentences, crudeWords, rules }: SentenceSources,
  changes: SentenceChanges,
): (word: BlankedWord) => FoundSentence[] | SentencesLeftOutReason {
  const find = sentencesByWord(sentences)
  const isOther = rules.otherUses?.(dictionary, new Set(words)) ?? sharedForms(dictionary)
  const isOldText = rules.oldSpelling?.(dictionary)
  const isOld = once(({ text }: ExampleSentence) => isOldText?.(text) ?? false)
  const isCrude = once(crudeTest(crudeWords, rules))
  const splitWordsIn = rules.splitWords?.(dictionary)
  const hasCrude = once(({ text }: ExampleSentence) => [...wordsIn(text), ...(splitWordsIn?.(text) ?? [])].some(isCrude))

  return (word) => {
    const { prompt, forms, inflection } = word
    const particle = dictionary.rules.particleOf(prompt).trim()
    const inFamily = once(rules.wordFamily(prompt, dictionary))

    let left = find([withoutParticle(prompt, dictionary.rules), ...forms], inflection?.separable).flatMap((sentence): FoundSentence[] => {
      const blanks = rules.join.sentenceRules.blanksIn(word, sentence.text, dictionary.rules)
      return blanks.length > 0 ? [{ sentence, blanks }] : []
    })
    let reason: SentencesLeftOutReason | undefined = left.length < SHOWN_SENTENCES ? 'few' : undefined
    const keepIf = (why: SentencesLeftOutReason, test: (found: FoundSentence) => boolean) => {
      left = left.filter(test)
      if (left.length < SHOWN_SENTENCES) reason ??= why
    }
    keepIf('crude', ({ sentence }) => !hasCrude(sentence))
    keepIf('oldSpelling', ({ sentence }) => !isOld(sentence))
    keepIf('shared', ({ sentence, blanks }) => blanks.some((blank) => !isOther(prompt, blank, sentence)))
    keepIf('particle', ({ sentence }) => particle === '' || wordsIn(sentence.text).includes(particle))
    // A form that is out of use is no blank, but it is of the family, so it doesn't stay readable either.
    keepIf('family', ({ sentence, blanks }) => !otherWords(sentence.text, blanks).some(inFamily))
    keepIf('sentencesExcluded', ({ sentence }) => !changes.takeOutSentence(sentence.id))
    return reason ?? left
  }
}

/** A sentence with the blanks that the page will find in it. */
interface FoundSentence {
  readonly sentence: ExampleSentence
  readonly blanks: readonly Blank[]
}

/** The words of `text`, in lower case, that are none of the parts blanked. One within such a part (`mail` in `e-mail`) or around it still counts. */
const otherWords = (text: string, blanks: readonly Blank[]): string[] => {
  const hidden = blanks.flat()
  return placedWordsIn(text).filter(({ start, end }) => !hidden.some(([from, to]) => start === from && end === to)).map(({ written }) => written.toLowerCase())
}

/** `test`, run only once for each thing asked: a common word is in thousands of sentences, and a sentence is one of several words. */
function once<Asked>(test: (asked: Asked) => boolean): (asked: Asked) => boolean {
  const known = new Map<Asked, boolean>()
  return (asked) => {
    const found = known.get(asked) ?? test(asked)
    known.set(asked, found)
    return found
  }
}

/** Finds the sentences that have one of some forms, whatever their capitals, or a finite form of a separable verb and its separable prefix. */
function sentencesByWord(sentences: readonly ExampleSentence[]): (forms: readonly string[], separable?: Inflection['separable']) => ExampleSentence[] {
  const byWord = new Map<string, ExampleSentence[]>()
  for (const sentence of sentences) {
    for (const word of new Set(wordsIn(sentence.text))) {
      const same = byWord.get(word)
      if (same) same.push(sentence)
      else byWord.set(word, [sentence])
    }
  }
  const having = (words: readonly string[]) => words.flatMap((word) => byWord.get(word.toLowerCase()) ?? [])
  return (forms, separable) => {
    const withPrefix = new Set(separable && having([separable.prefix]))
    return [...new Set([...having(forms), ...(separable ? having(separable.forms).filter((sentence) => withPrefix.has(sentence)) : [])])]
  }
}

/**
 * The plain test for a use of `word` that could be another word's: its form, as it is written, is one that another word has too, of all words of the language in the export. Another
 * spelling is another word, so `učit se` shares its forms with `učit`. An entry that only says which form of which word
 * it is makes no word, but its spelling is a form of the word it names, which may have no entry that lists it. Case
 * counts, since a surname `Hora` does not make every `hora` doubtful, but a capital letter may just begin the sentence,
 * so such a form is looked up both ways.
 */
function sharedForms(dictionary: Dictionary): (word: string, blank: Blank, sentence: ExampleSentence) => boolean {
  const { rules } = dictionary
  const words = new Map<string, Set<string>>()
  const add = (form: string, word: string) => void (words.get(form)?.add(word) ?? words.set(form, new Set([word])))
  for (const word of dictionary.words) {
    for (const entry of dictionary.entriesOf(word)) {
      const named = formOnlyOf(entry, rules)
      if (named) for (const other of named) add(withoutParticle(word, rules), other)
      else for (const form of [withoutParticle(word, rules), ...formsIn(entry, rules)]) add(form, word)
    }
  }
  return (word, blank, { text }) => [textOf(blank, text), textOf(blank, text).toLowerCase()].some((written) => [...(words.get(written) ?? [])].some((other) => other !== word))
}

/** The test for a crude or grim word, given in lower case; its negative (`nezabil`) is one too, where the language has one. */
export function crudeTest(crudeWords: readonly string[], { negatedBy }: Pick<SentenceRules, 'negatedBy'>): (word: string) => boolean {
  const whole = new Set(crudeWords.filter((word) => !word.endsWith('*')))
  const starts = crudeWords.filter((word) => word.endsWith('*')).map((word) => word.slice(0, -1))
  const isListed = (word: string) => whole.has(word) || starts.some((start) => word.startsWith(start))
  return (word) => [word, negatedBy?.(word)].some((form) => form !== undefined && isListed(form))
}

/**
 * The sentences a word is asked by, at most twelve, in a fixed order: by their ids, first each one that has a form of the
 * word that none before it has, then the others.
 */
function choose(found: readonly FoundSentence[]): ExampleSentence[] {
  const seen = new Set<string>()
  const [fresh, others]: [ExampleSentence[], ExampleSentence[]] = [[], []]
  for (const { sentence, blanks } of [...found].sort((a, b) => a.sentence.id - b.sentence.id)) {
    const forms = blanks.map((blank) => textOf(blank, sentence.text).toLowerCase())
    ;(forms.some((form) => !seen.has(form)) ? fresh : others).push(sentence)
    for (const form of forms) seen.add(form)
  }
  return [...fresh, ...others].slice(0, MOST_SENTENCES)
}
