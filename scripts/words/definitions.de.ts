/** How the German Wiktionary writes its definitions: what of one the quiz shows, and what its labels say of it. */
import type { Reflexive } from '../../src/quizzes/word-from-definitions/items'
import { withReferences } from '../../src/quizzes/word-from-definitions/references'
import { outOfUseBy, partOfSpeech, wordsOfForm, type EntryRules, type Listed, type Sense } from './wiktionary'

/** The labels that the export left untranslated, each on its own: it keeps `übertragen, veraltet` as one. */
const labelsOf = ({ raw_tags = [] }: Listed): string[] => raw_tags.flatMap((label) => label.split(/[;,]/)).map((label) => label.trim())

const REGION_TAGS: ReadonlySet<string> = new Set([
  'Austrian German', 'Vienna', 'Swiss Standard German', 'Alemannic', 'Swabian', 'Bavarian', 'South German', 'South-German',
  'North German', 'Northwestern Germany', 'Central German', 'Erzgebirgisch',
])
/**
 * A label that names a part of the German-speaking world. `Österreichisches Strafrecht` is a subject, and with `auch` or `außer`, or as
 * `in der Schweiz selten`, it says something else.
 */
const REGION =
  /(süd|nord|ost|west|mittel|ober|nieder)\S*deutsch|österr|schweiz|ba[iy]e?ri?sch|bayern|schwäbisch|alemannisch|fränkisch|pfälzisch|hessisch|sächsisch|thüringisch|berlin|rheinland|tirol|salzburg|badisch|hohenlohisch|schwarzwäldisch|meißnisch|pommersch|märkisch|brandenburg|sachsen|schlesien|sauerland|namibia|südafrika|luxemburg|ostbelgien/i
const NO_REGION = /recht|armee|hilfsverb|\bauch\b|außer|schriftdeutsch|^in [^,;]* (selten|veraltet)$/i

const hasRegion = ({ tags = [], raw_tags = [] }: Listed): boolean => tags.some((tag) => REGION_TAGS.has(tag)) || raw_tags.some((label) => REGION.test(label) && !NO_REGION.test(label))
/** Used all over Germany: such a meaning is no regional one, though Austria may be named with it. */
const isGerman = ({ tags = [], raw_tags = [] }: Listed): boolean => tags.includes('Germany') || raw_tags.some((label) => /\bDeutschland\b|\bbundesdeutsch\b/.test(label))

const byLabel = outOfUseBy({
  obsolete: /^heute ungebräuchlich$/,
  archaic: /^altertümlich$/,
  dated: /^(stark )?veralte(t|te|nd)\b(?!.*\bauch\b)|^früher$/,
  rare: /^((eher |sehr )?selten|seltener gebraucht)$/,
  dialectal: /^(dialektal|mundartlich)$/,
  regional: /^(teilweise )?(landschaftlich|regional)\b(?!.*\bauch\b)/,
})

/**
 * The ways to be out of use. One named with a region (`österreichisch, selten`) is so in that region alone, and in use
 * elsewhere, so there is nothing to mark. The export calls `veraltend` archaic, though it says that a word is going out of use.
 */
export const outOfUseOf: EntryRules['outOfUseOf'] = (listed) => {
  const tags = (listed.tags ?? []).map((tag) => (tag === 'archaic' ? 'dated' : tag))
  const found = byLabel({ tags, raw_tags: labelsOf(listed) })
  const inRegion = hasRegion(listed)
  if ((inRegion || isGerman(listed)) && found.some((kind) => kind !== 'dialectal' && kind !== 'regional')) return []
  return inRegion && !isGerman(listed) && !found.includes('regional') ? [...found, 'regional'] : found
}

/**
 * Labels that make a reflexive meaning one that need not be: the verb has it without the pronoun too. `Transitiv` says so,
 * but `intransitiv` only that the verb has no other object (`beeilen`).
 */
const OPTIONALLY = /^(auch|oder)$|\b(auch|oft|meist|häufig|gewöhnlich|teilweise) reflexiv|reflexiv.* auch$|(^|[^\p{L}])trans(itiv|$)/iu

/**
 * How labels that show the verb `word` in use have it: with the pronoun (`sich bei jemandem melden`, `etwas entscheidet
 * sich`), or with it as one object of several (`sich/etwas/jemanden versichern`) or as an addition (`beschleunigen + sich`).
 * A pronoun after a preposition (`in sich begreifen`) or of another verb (`es sich gutgehen lassen`) says nothing of this one.
 */
function shownReflexive(word: string, labels: readonly string[], forms: ReadonlySet<string>): Reflexive | undefined {
  // The export splits a label at a comma or a slash, also within brackets.
  const label = labels.join(', ').replace(/\s*\/\s*/g, ', ').replace(/[()„“]/g, '')
  if (/\+ sich(?!\p{L})/u.test(label)) return 'optional'
  const infinitive = new RegExp(String.raw`(?:^|[,;:] )(?:es )?sich(,?)(?: [^;:]*?)? ${word}(?!\p{L}| lassen)`, 'u').exec(label)
  if (infinitive) return infinitive[1] === '' ? 'only' : 'optional'
  return [...label.matchAll(/(\p{L}+) sich(?!\p{L})/gu)].some(([, before]) => forms.has(before!.toLowerCase())) ? 'only' : undefined
}

/** How a sense of the verb `word` is reflexive: by its tag, by a label, or by one that shows the verb in use, which outweighs the tag `transitive`. */
function reflexiveOf(word: string, { tags = [], raw_tags = [] }: Sense, forms: ReadonlySet<string>): Reflexive | undefined {
  const shown = shownReflexive(word, raw_tags, forms)
  if (!tags.includes('reflexive') && !shown && !raw_tags.some((label) => /\breflexiv/i.test(label))) return undefined
  const isOptional = shown === 'optional' || (!shown && tags.includes('transitive')) || raw_tags.some((label) => OPTIONALLY.test(label))
  return isOptional ? 'optional' : 'only'
}

/** A definition that only says which form of which word this is; most of them, but not all, are tagged so. */
const INFLECTION =
  /^(?:\[\d+\] )?(?:(?:Nominativ|Genitiv|Dativ|Akkusativ|Alle Kasus) (?:Singular|Plural)|Variante für den Dativ|[123]\. Person (?:Singular|Plural)|Partizip (?:Perfekt|Präsens|I|II)) (?:.* )?(?:des|vom) (?:Substantivs?|Verbs?|Adjektivs?|Adverbs?|Partizips?|Possessivpronomens?)(?: (.+))?$/

export const inflectionOf: EntryRules['inflectionOf'] = (definition) => {
  const found = INFLECTION.exec(definition)
  return found ? (found[1] === undefined ? [] : [found[1]]) : undefined
}

/** Whether a sense only names a form of another word. */
export const isInflection = (sense: Sense): boolean => sense.tags?.includes('form-of') || wordsOfForm(sense, inflectionOf) !== undefined

/** A line that heads the meanings after it (`mit Plural:`), which the source gives no number. */
const isHeading = ({ sense_index, glosses = [] }: Sense): boolean => sense_index === undefined && /:\s*$/.test(glosses.join(' '))

/** One or more numbers of meanings in brackets: `[2]`, `[3a]`, `[1, 2]`, `[1–3]`. */
const NUMBERS = /\[(\d+[a-z]?(?:\s*(?:[,;–-]|und)\s*\d+[a-z]?)*)\]/
const RAISED = String.raw`[\^_]\((?:${NUMBERS.source}(?:, | und )?)+\)`
/** Raised numbers right after a word belong to it: they mean a meaning of that word, which is mostly another one. */
const RAISED_ON_WORD = new RegExp(String.raw`(?<=[^\s(])${RAISED}`, 'g')
/** Those after a noun and a space, and the ones of them that end the phrase, unless the noun has the definite article. */
const RAISED_AFTER_NOUN = new RegExp(String.raw`(?<=(?<![\p{L}-])(\p{Lu}[\p{L}-]*))\s+${RAISED}`, 'gu')
const RAISED_AT_END = new RegExp(String.raw`(?<!(?<!\p{L})[Dd](?:er|ie|as|es|em|en) \p{Lu}[\p{L}-]*)${RAISED_AFTER_NOUN.source}(?=\s*(?:[,.;:!?)]|$))`, 'gu')
const RAISED_ANYWHERE = new RegExp(RAISED, 'g')
/** The same as a small digit (`Körper¹`). A unit (`dm³`) or a formula (`sin²`) has fewer letters before it. */
const RAISED_DIGIT = /(?<=\p{L}{4})[¹²³⁰⁴-⁹]+/gu

/**
 * A definition without the wiki's own marks: raised signs (`männliche^☆`), links to other wikis (`^(→ en)`) and raised
 * numbers that belong to a word, and with a list in one line. A raised number after a space belongs to the noun before it
 * if that is a form of the word itself (`um einen Tisch ^([1]) versammelt`) or if the phrase ends there (`mehrerer Bauelemente ^([1])`). Any
 * other stands for a noun of its own (`der ^([1]) betreibt`, `der Form und Funktionalität ^([1]) nachempfunden`) or says
 * which one is meant (`ein Werk der Gattung ^([1])`), so it is a reference.
 */
const withoutMarks = (gloss: string, forms: ReadonlySet<string>): string =>
  gloss
    .replace(/:\s*\n[\s:*#]*(\[\d+[a-z]?\])?/g, ': ')
    .replace(/\s*\n[\s:*#]*\[\d+[a-z]?\]/g, ';')
    .replace(RAISED_DIGIT, '')
    .replace(RAISED_ON_WORD, '')
    .replace(RAISED_AT_END, '')
    .replace(RAISED_AFTER_NOUN, (raised, noun: string) => (forms.has(noun.toLowerCase()) ? '' : raised))
    .replace(RAISED_ANYWHERE, (raised) => raised.slice(2, -1))
    .replace(/\s*\^(\([→?[][^)]*\)|[☆®])/g, '')

/** The numbers of the source's meanings that a reference names; `1–3` is all three. */
const numbersIn = (reference: string): string[] =>
  reference.split(/\s*(?:[,;]|und)\s*/).flatMap((part) => {
    const [from, to] = part.split(/\s*[–-]\s*/)
    if (to === undefined) return [part]
    return Array.from({ length: Math.max(0, Number.parseInt(to) - Number.parseInt(from!) + 1) }, (_, i) => String(Number.parseInt(from!) + i))
  })

/** A sense's definition. The source divides some (`3a`, `3b`): then it is the whole's, which leads the part's in. */
const definitionOf = ({ glosses = [] }: Sense): string => glosses.reduce((whole, part) => (/[:;,.]\s*$/.test(whole) ? `${whole} ${part}` : `${whole}: ${part}`))

/** What stands before a colon at the start of a definition may be a label (`regional: Anstreicher`), as is `reflexiv, …`. It stays in the text. */
const LEADING_LABEL = /^(?:([^:.]{1,40}): |(reflexiv), )/

/** Stands for a number that names no other meaning. Positions count from 1, so `withReferences` can remove it like any reference, with what joins it to the text. */
const NO_POSITION = 0

/**
 * The meanings of an entry. A sense that only names a form of another word, that heads others or has no definition is none. A
 * reference to another one goes by the source's number, which is unique in an entry only, and a number of several parts
 * (`2a`, `2b`) stands for all of them; one that names none, or the meaning itself, is removed.
 */
export const meaningsIn: EntryRules['meaningsIn'] = (entry, forms) => {
  const senses = (entry.senses ?? []).filter((sense) => !isInflection(sense) && !isHeading(sense) && /\p{L}/u.test(sense.glosses?.join('') ?? ''))
  const positionsOf = (number: string): number[] => {
    const own = senses.findIndex(({ sense_index }) => sense_index === number)
    if (own >= 0) return [own + 1]
    return senses.flatMap(({ sense_index = '' }, i) => (/^\d+$/.test(number) && sense_index.replace(/[a-z]+$/, '') === number ? [i + 1] : []))
  }
  return senses.map((sense, i) => {
    const text = withoutMarks(definitionOf(sense), forms).replace(new RegExp(NUMBERS, 'g'), (_, reference: string) => {
      const positions = [...new Set(numbersIn(reference).flatMap(positionsOf))].filter((position) => position !== i + 1)
      return (positions.length > 0 ? positions : [NO_POSITION]).map((position) => `[${position}]`).join(', ')
    })
    const shown = tidy(withReferences(text, (position) => (position === NO_POSITION ? undefined : position)))
    const label = LEADING_LABEL.exec(shown)?.slice(1).find((found) => found !== undefined)
    const labelled = label === undefined ? sense : { ...sense, raw_tags: [...(sense.raw_tags ?? []), label] }
    const outOfUse = outOfUseOf(labelled)
    const reflexive = partOfSpeech(entry) === 'verb' ? reflexiveOf(entry.word, labelled, forms) : undefined
    return {
      text: shown,
      ...(outOfUse.length > 0 && { outOfUse }),
      ...(reflexive && { reflexive }),
    }
  })
}

const tidy = (text: string): string =>
  text
    .replace(/\s+/g, ' ')
    .replace(/(?<=\() | (?=[,;:)]|\.(?!\.))/g, '')
    .replace(/[\s,;:]+$/, '')
    .trim()
