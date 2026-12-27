/** How the entries of Czech words are read: what Wikislovník's say in Czech, and the aspect partners of the English edition. */
import { withoutParticle } from '../../src/quizzes/word/word-rules'
import { czechWordRules } from '../../src/quizzes/word/word-rules.cs'
import { meaningsIn, outOfUseOf } from './definitions.cs'
import { wordsNamed, type AspectEntry, type EntryRules } from './wiktionary'

/** A definition that only says which form of which word this is; most of them, but not all, are tagged so. */
const INFLECTION =
  /^((první|druhá|třetí) osoba|nominativ|genitiv|dativ|akuzativ|vokativ|lokál|instrumentál) (singuláru|plurálu|jednotného|množného)|^(příčestí|přechodník) .*slovesa /

/** What stands before the word in a definition that is not tagged with it: `třetí osoba jednotného čísla slovesa bílit`. */
const NAMED_AFTER = /.*\b(sloves[ao]?|substantiva?|adjektiva?|jména|slova|zájmena) /

/** Czech's way of reading the entries of Wikislovník. */
export const czechEntries: EntryRules = {
  ...czechWordRules,
  code: 'cs',
  entryUrl: (word) => `https://cs.wiktionary.org/wiki/${encodeURIComponent(word.replace(/ /g, '_'))}`,
  meaningsIn,

  inflectionOf(definition) {
    if (!INFLECTION.test(definition)) return undefined
    const gloss = definition.replace(/\([^)]*\)/g, ' ').trim()
    if (!NAMED_AFTER.test(gloss)) return []
    const [first = '', ...others] = gloss.replace(NAMED_AFTER, '').split(/ (?:a|nebo|či) |[,/]/)
    // A note may follow the word, so only the first one is taken out of what stands there.
    return [/^\S+( s[ei]\b)?/.exec(first)?.[0] ?? '', ...others.filter((other) => /^\S+( s[ei])?$/.test(other.trim()))]
  },

  outOfUseOf,

  /** `koukat (se)` is `koukat` or `koukat se`. */
  spellingsOf: (text) => (/ \((se|si)\)$/.test(text) ? [text.replace(/ \(.*$/, ''), text.replace(/[()]/g, '')] : [text]),
}

/**
 * The aspect partners of each verb of the English export. It keeps a reflexive verb under the plain one, so `dívat se`
 * gets the partner of `dívat` with its own particle, `podívat se`. An entry whose every sense is reflexive says nothing
 * of the plain verb.
 */
export function aspectPartnersOf(entries: Iterable<AspectEntry>): (verb: string) => string[] {
  const plainOf = (verb: string) => withoutParticle(verb, czechEntries)
  const partners = new Map<string, { verbs: string[]; reflexiveOnly: boolean }[]>()
  for (const { word, pos, forms = [], senses = [] } of entries) {
    if (pos !== 'verb') continue
    const verbs = forms
      .filter((form) => form.tags?.some((tag) => tag === 'perfective' || tag === 'imperfective') && czechEntries.outOfUseOf(form).length === 0)
      .flatMap(({ form }) => wordsNamed(form, czechEntries))
      .filter((verb) => !plainOf(verb).includes(' '))
    if (verbs.length === 0) continue
    const reflexiveOnly = senses.length > 0 && senses.every(({ tags }) => tags?.includes('reflexive'))
    partners.set(word, [...(partners.get(word) ?? []), { verbs, reflexiveOnly }])
  }
  return (verb) => {
    const particle = czechEntries.particleOf(verb)
    const own = partners.get(verb)?.filter((entry) => particle !== '' || !entry.reflexiveOnly)
    const plain = particle === '' ? [] : (partners.get(plainOf(verb)) ?? [])
    const found = own?.flatMap(({ verbs }) => verbs) ?? plain.flatMap(({ verbs }) => verbs.map((partner) => plainOf(partner) + particle))
    return [...new Set(found)].filter((partner) => partner !== verb)
  }
}
