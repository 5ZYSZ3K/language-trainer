/** Makes the items of words from sentences: which example sentences each word is asked by, and why a word is left out. */
import { formsInText, MOST_SENTENCES, SHOWN_SENTENCES, type ExampleSentence, type SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { particleOf, withoutParticle } from '../../src/quizzes/word/particles.cs'
import { PARTS_OF_SPEECH } from '../../src/quizzes/word/word-facts'
import { wordFamily, writtenWordsIn } from './censor'
import { excludedFrom, type WordChanges } from './changes'
import { factsOf, inflectedForms, readEntriesOf } from './facts'
import { formOnlyOf, formsIn, partOfSpeech, type Dictionary } from './wiktionary'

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
  shared: 'fewer than three with a form that no other word has',
  particle: 'fewer than three with its reflexive particle',
  family: 'fewer than three without another word of its word family',
  sentencesExcluded: 'fewer than three once those excluded by hand are gone',
} as const
export type SentencesLeftOutReason = keyof typeof SENTENCES_LEFT_OUT_REASONS

export interface MadeSentenceWords {
  /** In the order of the words given. */
  readonly items: SentenceWord[]
  readonly leftOut: { readonly word: string; readonly reason: SentencesLeftOutReason }[]
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: string[]
}

export interface SentenceSources {
  /** The words of the vocabulary; a repeated one counts once. */
  readonly words: readonly string[]
  readonly dictionary: Dictionary
  readonly aspectPartnersOf: (verb: string) => readonly string[]
  /** Those that pass `readSentence`, in any order. */
  readonly sentences: readonly ExampleSentence[]
  /** The crude and grim words, in lower case. One that ends in `*` stands for every word that starts so. */
  readonly crudeWords: readonly string[]
  readonly changes: WordChanges
}

/** The name of the member that a line of Tatoeba's `user_languages.csv` says is a native speaker of Czech, or undefined. */
export function nativeSpeaker(line: string): string | undefined {
  const [language, level, name] = line.split('\t')
  return language === 'ces' && level === NATIVE ? name : undefined
}

/** The sentence of a line of Tatoeba's sentences, or undefined unless it is 4 to 12 words long and one of `natives` owns it. */
export function readSentence(line: string, natives: ReadonlySet<string>): ExampleSentence | undefined {
  const [id, , text = '', author = ''] = line.split('\t')
  if (!natives.has(author)) return undefined
  const words = text.match(/[\p{L}\p{M}\p{N}]+(-[\p{L}\p{M}\p{N}]+)*/gu)?.length ?? 0
  return words >= FEWEST_WORDS && words <= MOST_WORDS ? { id: Number(id), author, text } : undefined
}

export function makeSentenceWords({ words, dictionary, aspectPartnersOf, sentences, crudeWords, changes }: SentenceSources): MadeSentenceWords {
  const items: SentenceWord[] = []
  const leftOut: { word: string; reason: SentencesLeftOutReason }[] = []
  const find = sentencesByWord(sentences)
  const isShared = sharedForms(dictionary)
  const isCrude = crudeTest(crudeWords)
  const excludedSentences = new Set(changes.excludedSentences)
  const matched = new Set<unknown>()

  for (const word of new Set(words)) {
    if (excludedFrom('sentences', changes).includes(word)) {
      matched.add(word)
      leftOut.push({ word, reason: 'excluded' })
      continue
    }
    const entries = readEntriesOf(word, dictionary)
    if (entries.length === 0) {
      leftOut.push({ word, reason: 'noEntry' })
      continue
    }
    const forms = inflectedForms(word, entries)
    const own = new Set([withoutParticle(word), ...forms].map((form) => form.toLowerCase()))
    const particle = particleOf(word).trim()
    const inFamily = wordFamily(word, dictionary)

    let left = find(own)
    let reason: SentencesLeftOutReason | undefined = left.length < SHOWN_SENTENCES ? 'few' : undefined
    const keepIf = (why: SentencesLeftOutReason, test: (sentence: ReadSentence) => boolean) => {
      left = left.filter(test)
      if (left.length < SHOWN_SENTENCES) reason ??= why
    }
    keepIf('crude', ({ lower }) => !lower.some(isCrude))
    keepIf('shared', ({ written }) => written.some((form) => own.has(form.toLowerCase()) && !isShared(form, word)))
    keepIf('particle', ({ lower }) => particle === '' || lower.includes(particle))
    // A form that is out of use is no blank, but it is of the family, so it doesn't stay readable either.
    keepIf('family', ({ lower }) => !lower.some((other) => !own.has(other) && inFamily(other)))
    for (const { sentence } of left) if (excludedSentences.has(sentence.id)) matched.add(sentence.id)
    keepIf('sentencesExcluded', ({ sentence }) => !excludedSentences.has(sentence.id))
    if (reason) {
      leftOut.push({ word, reason })
      continue
    }

    const addedSynonyms = changes.synonyms.find((entry) => entry.word === word)?.add ?? []
    const partsOfSpeech = PARTS_OF_SPEECH.filter((part) => entries.some((entry) => partOfSpeech(entry) === part))
    const facts = factsOf(word, entries, partsOfSpeech, { dictionary, aspectPartnersOf, addedSynonyms })
    const related = [...new Set([...facts.synonyms, ...facts.aspectPartners])].map((other) => [other, inflectedForms(other, readEntriesOf(other, dictionary))] as const)
    items.push({ ...facts, relatedForms: Object.fromEntries(related.filter(([, known]) => known.length > 0)), sentences: choose(left.map(({ sentence }) => sentence), facts) })
  }

  const isItem = (word: string) => items.some(({ prompt }) => prompt === word)
  const unmatchedWords = (list: 'excludedWords' | 'excludedFromSentences') =>
    changes[list].filter((word) => !matched.has(word)).map((word) => `${list}: ${word} is not a word of the vocabulary`)
  return {
    items,
    leftOut,
    unmatched: [
      ...unmatchedWords('excludedWords'),
      ...unmatchedWords('excludedFromSentences'),
      ...changes.excludedSentences.filter((id) => !matched.has(id)).map((id) => `excludedSentences: no word would have the sentence ${id}`),
      // The command of words from definitions reports the rest: only it knows whether that quiz asks the word.
      ...changes.synonyms
        .filter(({ word }) => changes.excludedFromDefinitions.includes(word) && !isItem(word))
        .map(({ word }) => `synonyms: ${word} is not a word that a quiz asks`),
    ],
  }
}

/** A sentence with its words, as they are written and in lower case; one with a hyphen as a whole and part by part. */
interface ReadSentence {
  readonly sentence: ExampleSentence
  readonly written: readonly string[]
  readonly lower: readonly string[]
}

/** Finds the sentences that have one of some words, given in lower case. */
function sentencesByWord(sentences: readonly ExampleSentence[]): (words: ReadonlySet<string>) => ReadSentence[] {
  const byWord = new Map<string, ReadSentence[]>()
  for (const sentence of sentences) {
    const written = writtenWordsIn(sentence.text)
    const read = { sentence, written, lower: written.map((word) => word.toLowerCase()) }
    for (const word of new Set(read.lower)) {
      const same = byWord.get(word)
      if (same) same.push(read)
      else byWord.set(word, [read])
    }
  }
  return (words) => [...new Set([...words].flatMap((word) => byWord.get(word) ?? []))]
}

/**
 * The test for a form, as it is written, that a word other than `word` has too, of all Czech words in the export. Another
 * spelling is another word, so `učit se` shares its forms with `učit`. An entry that only says which form of which word
 * it is makes no word, but its spelling is a form of the word it names, which may have no entry that lists it. Case
 * counts, since a surname `Hora` does not make every `hora` doubtful, but a capital letter may just begin the sentence,
 * so such a form is looked up both ways.
 */
function sharedForms(dictionary: Dictionary): (form: string, word: string) => boolean {
  const words = new Map<string, Set<string>>()
  const add = (form: string, word: string) => void (words.get(form)?.add(word) ?? words.set(form, new Set([word])))
  for (const word of dictionary.words) {
    for (const entry of dictionary.entriesOf(word)) {
      const named = formOnlyOf(entry)
      if (named) for (const other of named) add(withoutParticle(word), other)
      else for (const form of [withoutParticle(word), ...formsIn(entry)]) add(form, word)
    }
  }
  return (form, word) => [form, form.toLowerCase()].some((written) => [...(words.get(written) ?? [])].some((other) => other !== word))
}

/** The test for a crude or grim word, given in lower case; its negative (`nezabil`) is one too. */
export function crudeTest(crudeWords: readonly string[]): (word: string) => boolean {
  const whole = new Set(crudeWords.filter((word) => !word.endsWith('*')))
  const starts = crudeWords.filter((word) => word.endsWith('*')).map((word) => word.slice(0, -1))
  const isListed = (word: string) => whole.has(word) || starts.some((start) => word.startsWith(start))
  return (word) => isListed(word) || (word.startsWith('ne') && isListed(word.slice(2)))
}

/**
 * The sentences a word is asked by, at most twelve, in a fixed order: by their ids, first each one that has a form of the
 * word that none before it has, then the others.
 */
function choose(sentences: readonly ExampleSentence[], word: Pick<SentenceWord, 'prompt' | 'forms'>): ExampleSentence[] {
  const seen = new Set<string>()
  const [fresh, others]: [ExampleSentence[], ExampleSentence[]] = [[], []]
  for (const sentence of [...sentences].sort((a, b) => a.id - b.id)) {
    const forms = formsInText(word, sentence.text).map(([start, end]) => sentence.text.slice(start, end).toLowerCase())
    ;(forms.some((form) => !seen.has(form)) ? fresh : others).push(sentence)
    for (const form of forms) seen.add(form)
  }
  return [...fresh, ...others].slice(0, MOST_SENTENCES)
}
