/** The German articles in every case, for words from sentences: which ones a sentence uses with its noun, and what is right to type by them. */
import { firstWordOf, type Gender, type NounFacts } from '../word/nouns'
import { germanArticles } from '../word/word-rules.de'
import type { SentenceWord } from './items'
import type { BlankedSentence } from './plain-sentence-rules'

/** One thing that an article can be, with the ending that an adjective has after it then. */
interface Reading {
  readonly article: string
  readonly of: Gender | 'plural'
  readonly ending: 'e' | 'en' | 'er' | 'es'
}

const reading = (article: string, of: Reading['of'], ending: Reading['ending']): Reading => ({ article, of, ending })
const READINGS: readonly Reading[] = [
  reading('der', 'masculine', 'e'), reading('den', 'masculine', 'en'), reading('dem', 'masculine', 'en'), reading('des', 'masculine', 'en'),
  reading('die', 'feminine', 'e'), reading('der', 'feminine', 'en'),
  reading('das', 'neuter', 'e'), reading('dem', 'neuter', 'en'), reading('des', 'neuter', 'en'),
  reading('die', 'plural', 'en'), reading('der', 'plural', 'en'), reading('den', 'plural', 'en'),
  reading('ein', 'masculine', 'er'), reading('einen', 'masculine', 'en'), reading('einem', 'masculine', 'en'), reading('eines', 'masculine', 'en'),
  reading('eine', 'feminine', 'e'), reading('einer', 'feminine', 'en'),
  reading('ein', 'neuter', 'es'), reading('einem', 'neuter', 'en'), reading('eines', 'neuter', 'en'),
]
const ARTICLES: ReadonlySet<string> = new Set(READINGS.map(({ article }) => article))
const NOMINATIVE: ReadonlySet<string> = new Set([...Object.values(germanArticles.definite), germanArticles.plural])

/** Words without an ending that may stand between an article and its noun, before or between the adjectives. */
const UNINFLECTED: ReadonlySet<string> = new Set([
  'und', 'sehr', 'ganz', 'so', 'zu', 'recht', 'ziemlich', 'wirklich', 'besonders', 'äußerst',
  'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf',
])
/** Common words that end as an adjective does, but are none: the article before one is a pronoun (`Die haben Kinder`). */
const NO_ADJECTIVES: ReadonlySet<string> = new Set([
  'keine', 'keinen', 'meine', 'meinen', 'deine', 'deinen', 'seine', 'seinen', 'ihre', 'ihren', 'unsere', 'unseren', 'eure', 'euren',
  'diese', 'diesen', 'jene', 'jenen', 'jede', 'jeden', 'manche', 'manchen', 'alle', 'allen', 'eine', 'einen',
  'ohne', 'gegen', 'neben', 'zwischen', 'wegen', 'hinten', 'oben', 'unten', 'innen', 'außen', 'morgen', 'gerne', 'heute', 'beinahe',
  'habe', 'haben', 'hatte', 'hatten', 'hätte', 'hätten', 'waren', 'wäre', 'wären', 'werde', 'werden', 'wurde', 'wurden', 'würde', 'würden',
  'können', 'konnte', 'konnten', 'könnte', 'könnten', 'müssen', 'musste', 'mussten', 'müsste', 'müssten', 'sollen', 'sollte', 'sollten',
  'wollen', 'wollte', 'wollten', 'dürfen', 'durfte', 'durften', 'mögen', 'mochte', 'mochten', 'möchte', 'möchten',
  'brauchen', 'brauchte', 'brauchten', 'machen', 'machte', 'machten', 'sagen', 'sagte', 'sagten', 'geben', 'gehen', 'kommen', 'lassen', 'lieben', 'essen', 'trinken',
])

/** Adjectives with a capital, as names have them: by their endings (`Atlantischen`, `Königlichen`), and the common others. A noun may end as an adjective does (`eine Flasche Milch`). */
const CAPITAL_ADJECTIVE = /^\p{Lu}\p{Ll}*(?:isch|lich|jährig)e[nrs]?$/u
const CAPITAL_ADJECTIVES: ReadonlySet<string> = new Set(
  [
    'erst', 'zweit', 'dritt', 'viert', 'fünft', 'sechst', 'siebt', 'acht', 'neunt', 'zehnt', 'oberst', 'alt', 'neu', 'groß', 'klein', 'hoh', 'weit', 'nah', 'fern', 'heilig', 'kalt', 'still',
    'rot', 'schwarz', 'weiß', 'blau', 'grün', 'gelb', 'golden', 'deutsch', 'vereint', 'vereinigt', 'freiwillig', 'anonym', 'bürgerlich',
  ].flatMap((stem) => ['e', 'en', 'er', 'es'].map((ending) => stem + ending)),
)

/** The article before the noun that starts at `start`, in lower case, with the adjectives between them; undefined if there is none or something else stands there. */
function articleBefore(text: string, start: number): { readonly article: string; readonly adjectives: readonly string[] } | undefined {
  const adjectives: string[] = []
  let end = start
  for (;;) {
    // A comma may stand between two adjectives, but not before the noun.
    const found = /([\p{L}\p{M}]+)(,?\s+)$/u.exec(text.slice(0, end))
    if (!found || (found[2]!.startsWith(',') && adjectives.length === 0)) return undefined
    const [, written] = found
    const word = written!.toLowerCase()
    if (ARTICLES.has(word)) return found[2]!.startsWith(',') ? undefined : { article: word, adjectives }
    if (!UNINFLECTED.has(word)) {
      const isCapital = written !== word
      if ((isCapital && !CAPITAL_ADJECTIVE.test(written!) && !CAPITAL_ADJECTIVES.has(word)) || NO_ADJECTIVES.has(word) || !/e[nrs]?$/.test(word)) return undefined
      adjectives.push(word)
    }
    end = found.index
  }
}

const gendersOf = ({ genders, afterDefiniteArticle }: NounFacts): readonly Gender[] => afterDefiniteArticle?.genders ?? genders

/**
 * What is right by the articles that the sentences use with the noun `word`: the article with the form there, and with the
 * dictionary form too if the two can be a singular. Where they can be a singular or a plural, they are read as a singular.
 * An article that the noun cannot have, by its genders and the ending of the adjectives, is not its own.
 */
export function answersByArticle({ prompt, nouns = [], inflection }: SentenceWord, sentences: readonly BlankedSentence[]): string[] {
  return sentences.flatMap(({ text, blanks }) =>
    blanks.flatMap(([[start, end], ...rest]) => {
      const found = rest.length === 0 ? articleBefore(text, start) : undefined
      if (!found) return []
      const { article, adjectives } = found
      const form = text.slice(start, end)
      const readings = READINGS.filter((reading) => reading.article === article && adjectives.every((adjective) => adjective.endsWith(reading.ending)))
      const isPlural = readings.some(({ of }) => of === 'plural')
      const singulars = inflection?.pluralOnly?.includes(form) ? [] : nouns.filter((noun) => readings.some(({ of }) => of !== 'plural' && gendersOf(noun).includes(of)))
      if (singulars.length === 0) return isPlural ? [`${article} ${form}`] : []
      return [`${article} ${form}`, ...singulars.flatMap((noun) => dictionaryForms(prompt, noun, article)).map((known) => `${article} ${known}`)]
    }),
  )
}

/** The dictionary form after `article`: of an adjective used as a noun, the one it has after the definite article, and after an article of another case than the nominative either. */
function dictionaryForms(prompt: string, { afterDefiniteArticle }: NounFacts, article: string): string[] {
  if (!afterDefiniteArticle) return [prompt]
  return NOMINATIVE.has(article) ? [afterDefiniteArticle.form] : [afterDefiniteArticle.form, prompt]
}

/** `typed` without the article before it, whichever it is; undefined if it has none. */
export function withoutArticle(typed: string): string | undefined {
  const [article, rest] = firstWordOf(typed)
  return ARTICLES.has(article.toLowerCase()) ? rest : undefined
}
