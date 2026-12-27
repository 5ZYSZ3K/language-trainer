/** How Wikislovník writes its definitions: what of one the quiz shows, and the grammar note that may lead it. */
import { FUNCTION_WORDS } from './stems.cs'
import { outOfUseBy, type EntryRules } from './wiktionary'
import { wordsIn } from './words-in'

/** The ways to be out of use, by the tags of the export and the labels of Wikislovník that it left untranslated. */
export const outOfUseOf = outOfUseBy({
  obsolete: /zastar/,
  archaic: /^staročesky$/,
  dated: /^dříve$/,
  rare: /řidčeji|řídce|zřídka/,
  dialectal: /nářeč/,
  regional: /hantec|^v okolí /,
})

/** The meanings of an entry; a sense that the export has no definition of is none. */
export const meaningsIn: EntryRules['meaningsIn'] = ({ senses = [] }, forms) =>
  senses.flatMap((sense) => {
    const definition = cleanDefinition(sense.glosses?.join(' ') ?? '')
    if (!/\p{L}/u.test(definition)) return []
    const { note, text } = splitNote(definition, forms)
    const label = LEADING_LABEL.exec(definition)?.[1]
    const outOfUse = outOfUseOf({ tags: sense.tags, raw_tags: [...(sense.raw_tags ?? []), ...(label ? [label] : [])] })
    return [{ ...(note && { note }), text, ...(outOfUse.length > 0 && { outOfUse }) }]
  })

/** A label in brackets at the start that says what a tag otherwise does. It stays in the text. */
const LEADING_LABEL = /^\((dříve|staročesky|zastarale|řidčeji|nářečně)\)/

/** The definition without the numbers in brackets that refer to other meanings of the page: they are not the numbers the quiz shows. */
const cleanDefinition = (gloss: string): string =>
  gloss
    .replace(/(,?\s*(\(\d{1,2}(,\s*\d{1,2})*\)|\[\d{1,2}(,\s*\d{1,2})*\]))+/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ (?=[,;.)])/g, '')
    .replace(/[\s,;:]+$/, '')
    .trim()

/** Terms that make the brackets a grammar note, though they name no case and don't show the word. */
const GRAMMAR_TERM =
  /sloves|přechodn|tranzitivn|singulár|plurál|množném|\bmn\.|počitateln|hromadné|pomnožné|stupňovateln|zvratn|osobně|\brodu\b|uvozuje|připojuje|vazb|způsobu|absolutně|infinitiv|\bve spojení\b|^\((místa|času|míry)\)$/

/**
 * Takes the grammar notes off the start of a definition: brackets with a `+`, a form of the word, a term of grammar, or
 * nothing but words such as `něco`. Any other brackets there say what the meaning is about (`(o rybách)`), so they stay
 * in the text, also in front of a note.
 */
function splitNote(definition: string, forms: ReadonlySet<string>): { note?: string; text: string } {
  const notes: string[] = []
  const about: string[] = []
  let rest = definition
  for (let end = closingBracket(rest); end !== undefined; end = closingBracket(rest)) {
    const brackets = rest.slice(0, end + 1)
    ;(isGrammarNote(brackets, forms) ? notes : about).push(brackets)
    rest = rest.slice(end + 1).replace(/^[\s:,;]+/, '')
  }
  return notes.length > 0 && rest !== '' ? { note: notes.join(' '), text: [...about, rest].join(' ') } : { text: definition }
}

function isGrammarNote(brackets: string, forms: ReadonlySet<string>): boolean {
  const words = wordsIn(brackets)
  return brackets.includes('+') || GRAMMAR_TERM.test(brackets) || words.some((word) => forms.has(word)) || words.every((word) => FUNCTION_WORDS.has(word))
}

/** Where the brackets that open `text` close, or undefined if it opens with none. */
function closingBracket(text: string): number | undefined {
  if (!text.startsWith('(')) return undefined
  let depth = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') depth++
    else if (text[i] === ')' && --depth === 0) return i
  }
  return undefined
}
