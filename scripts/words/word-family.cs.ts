/** The word family of a Czech answer, which words from sentences passes over a sentence by. */
import { FUNCTION_WORDS, hasStem, holdsStem, isMadeOfParticiple, soundsOf, startsWithStem, stemOf } from './stems.cs'
import { formsIn, type Dictionary, type Listed } from './wiktionary'

/** What a word in lower case negates: `zabil` for `nezabil`. */
export const negatedBy = (word: string): string | undefined => /^ne(.+)$/.exec(word)?.[1]

/**
 * The test for `answer`'s word family, by which words from sentences passes over a sentence with another word of it. In
 * definitions only the forms of the answer are blanked: blanking the whole family left clues that nobody could solve
 * (`příslušník ___ národa` for `Fin`), see docs/research/censoring-and-guessing.md. The test says whether a word is a form
 * of the answer or of a word that Wikislovník relates to it, or shares a stem with the answer (either may hold the
 * other's, after a prefix or in a compound), or starts with the stem of a related word (`srbské` for `Srb`, by
 * `Srbsko`). A word may be negated (`nehrát`) or made of a participle (`hrající`), which the entries list no forms for. A
 * word with a grammatical role only counts just as a form of the answer, and one with a hyphen just as a form or by a
 * stem with a hyphen: its parts are words of their own.
 */
export function wordFamily(answer: string, dictionary: Dictionary): (word: string) => boolean {
  const own = dictionary.formsOf(answer)
  const relatedWords = dictionary.relatedTo(answer)
  const all = [answer, ...relatedWords].map((word) => ({ forms: dictionary.formsOf(word), participles: participlesOf(word, dictionary) }))
  const stem = stemOf(answer)
  // A stem of three letters is too short to go by when the word is only related.
  const relatedStems = relatedWords.map(stemOf).filter((other) => other !== undefined && !other.open)

  const isForm = (word: string) => all.some(({ forms }) => forms.has(word))
  return (word) => {
    const lower = word.toLowerCase()
    if (own.has(lower)) return true
    if (FUNCTION_WORDS.has(lower)) return false
    if (lower.includes('-')) return isForm(lower) || (stem !== undefined && stem.sounds[0].includes('-') && hasStem(lower, stem))
    const rest = negatedBy(lower)
    // With less than three letters left, `ne` is more often the word's own than a negative (`nebe`, `není`).
    const negated = rest !== undefined && rest.length >= 3 ? rest : undefined
    if ([lower, negated].some((form) => form !== undefined && (isForm(form) || all.some(({ participles }) => isMadeOfParticiple(form, participles))))) return true
    return holdsStem(answer, lower) || (stem !== undefined && hasStem(lower, stem)) || relatedStems.some((other) => startsWithStem(lower, other!))
  }
}

/** The participles of a word as they sound, which more words are made of. */
function participlesOf(word: string, dictionary: Dictionary): Set<string> {
  const isParticiple = ({ tags = [] }: Listed) => (tags.includes('participle') && tags.includes('passive')) || tags.includes('transgressive')
  const participles = dictionary.entriesOf(word).flatMap((entry) => formsIn(entry, dictionary.rules, isParticiple))
  // Only the transgressive in `-íc` makes an adjective, and a participle needs its `n` or `t`.
  return new Set(participles.filter((form) => /(íc|[nt])$/.test(form)).map((form) => soundsOf(form.toLowerCase())[0]))
}
