/** Entries as the exports write them, cut down to what the tests need. */
import { dictionaryOf, type Dictionary, type ExportEntry } from './wiktionary'

type Sense = NonNullable<ExportEntry['senses']>[number]

/** An entry with its definitions, forms (`form` or `form[tag,tag]`), related words and synonyms. */
export const entry = (
  word: string,
  pos: string,
  { senses = [], forms = [], related = [], synonyms = [] }: { senses?: (string | Sense)[]; forms?: string[]; related?: string[]; synonyms?: string[] } = {},
): ExportEntry => ({
  word,
  pos,
  lang_code: 'cs',
  senses: senses.map((sense) => (typeof sense === 'string' ? { glosses: [sense] } : sense)),
  forms: forms.map((form) => ({ form: form.replace(/\[.*$/, ''), tags: /\[(.*)\]$/.exec(form)?.[1]?.split(',') ?? [] })),
  related: related.map((other) => ({ word: other })),
  synonyms: synonyms.map((other) => ({ word: other })),
})

/** A few word families, with the forms and related words their entries list. */
export const FAMILIES: ExportEntry[] = [
  entry('hráč', 'noun', { forms: ['hráči', 'hráče'], related: ['hra', 'hrát', 'spoluhráč', 'být na tahu'] }),
  entry('hra', 'noun', { forms: ['hry', 'hru'] }),
  entry('hrát', 'verb', { forms: ['hraje', 'hrajíc[transgressive]', 'hrán[participle,passive]'] }),
  entry('žít', 'verb', { forms: ['žije'], related: ['život'] }),
  entry('život', 'noun', { forms: ['života'], related: ['životní'] }),
  entry('pes', 'noun', { forms: ['psa', 'psi'], related: ['psovitý'] }),
  entry('psovitý', 'adj', { forms: ['psovitá'] }),
  entry('zubař', 'noun', { forms: ['zubaři'], related: ['zubařský'] }),
  entry('pošta', 'noun', { forms: ['pošty'], related: ['poštovní'] }),
  entry('les', 'noun', { forms: ['lesa', 'lesů'], related: ['lesní'] }),
  entry('lesní', 'adj', { forms: ['lesního'] }),
  entry('tah', 'noun', { forms: ['tahu'] }),
]

export const familyDictionary: Dictionary = dictionaryOf(FAMILIES)
