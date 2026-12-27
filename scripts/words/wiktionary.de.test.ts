import { describe, expect, it } from 'vitest'
import { definitionsJoin } from '../../src/quizzes/word-from-definitions/join'
import type { WordChanges } from './changes'
import { germanWordLanguage } from './de'
import { vocabularyOf } from './language'
import { NO_CHANGES } from './test-support'
import { dictionaryOf, formOnlyOf, type ExportEntry } from './wiktionary'
import { makeWordData, quizzesOf } from './word-data'

type Lists = Pick<ExportEntry, 'forms' | 'synonyms'>

const file = (name: string) => ({ language: 'de', source: 'dewiktionary', file: name })
const german = { definitions: definitionsJoin({ language: 'de', source: 'dewiktionary', facts: file('word-facts'), definitions: file('definitions') }) }

/** An entry whose forms and synonyms are written `form` or `form[tag,tag]`; a noun is neuter unless it is given other genders. */
const entry = (word: string, pos: string, senses: (string | NonNullable<ExportEntry['senses']>[number])[], { forms = [], synonyms = [], genders = ['neuter'] }: { forms?: string[]; synonyms?: string[]; genders?: string[] } = {}): ExportEntry => ({
  word,
  pos,
  ...(pos === 'noun' && { tags: genders }),
  lang_code: 'de',
  senses: senses.map((sense, i) => (typeof sense === 'string' ? { sense_index: String(i + 1), glosses: [sense] } : sense)),
  ...({
    forms: forms.map((form) => ({ form: form.replace(/\[.*$/, ''), tags: /\[(.*)\]$/.exec(form)?.[1]?.split(',') ?? [] })),
    synonyms: synonyms.map((synonym) => ({ word: synonym.replace(/^\d+ /, ''), sense_index: /^\d+/.exec(synonym)?.[0] ?? '1' })),
  } satisfies Lists),
})
const formOf = (word: string, pos: string, of: string, forms: string[] = []) =>
  entry(word, pos, [{ glosses: [`Genitiv Singular des Substantivs ${of}`], tags: ['form-of'], form_of: [{ word: of }] }], { forms })

const dataOf = (words: string[], entries: ExportEntry[], particles: string[] = [], changes: Partial<WordChanges> = {}) =>
  makeWordData({ words, dictionary: dictionaryOf(entries, germanWordLanguage.entries, new Set(particles)), changes: { ...NO_CHANGES, ...changes } })

/** The vocabulary with these words as its nouns. */
const vocabularyOfWords = (nouns: string[]) => ({ ...vocabularyOf(german, {}), 'de/vocabulary/nouns.txt': nouns })

function make(words: string[], entries: ExportEntry[], particles: string[] = []) {
  const data = dataOf(words, entries, particles)
  const { made, problems } = quizzesOf(data, german, vocabularyOfWords(words))
  expect(problems).toEqual([])
  return made.definitions
}
/** The item of `word`, of which the entries have a definition of no interest unless they are given with one. */
const only = (word: string, ...entries: ExportEntry[]) => make([word], entries).items[0]!
const listing = (word: string, pos: string, lists: Parameters<typeof entry>[3]) => only(word, entry(word, pos, ['was hier nicht zählt'], lists))

describe('a German word', () => {
  it('is one spelling, capitals included, with its page in the German Wiktionary', () => {
    const entries = [entry('Essen', 'noun', ['zubereitete Speise']), entry('essen', 'verb', ['Nahrung zu sich nehmen'])]
    expect(make(['Essen', 'essen'], entries).items.map(({ prompt, sourceUrl, partsOfSpeech }) => [prompt, sourceUrl, partsOfSpeech])).toEqual([
      ['Essen', 'https://de.wiktionary.org/wiki/Essen', ['noun']],
      ['essen', 'https://de.wiktionary.org/wiki/essen', ['verb']],
    ])
    expect(only('Tür', entry('Tür', 'noun', ['Öffnung in der Wand'])).sourceUrl).toBe('https://de.wiktionary.org/wiki/T%C3%BCr')
  })

  it('has references that count through all its entries', () => {
    const band = [entry('Band', 'noun', ['ein Streifen', 'ein Streifen wie [1]']), entry('Band', 'noun', ['ein Buch', 'der Inhalt von [1]'])]
    expect(only('Band', ...band).meanings.map(({ text }) => text)).toEqual(['ein Streifen', 'ein Streifen wie [1]', 'ein Buch', 'der Inhalt von [3]'])
  })

  it('has nothing of an entry that only names a form of another word, nor the forms of a surname', () => {
    const haus = [entry('Haus', 'noun', ['ein Gebäude'], { forms: ['Häuser'] }), formOf('Haus', 'verb', 'Hau', ['hausend']), entry('Haus', 'name', ['ein Nachname'], { forms: ['Hausens'] })]
    expect(only('Haus', ...haus)).toMatchObject({ partsOfSpeech: ['noun'], forms: ['Häuser'], furtherForms: [], meanings: [{ text: 'ein Gebäude' }] })
    expect(make(['Hauses'], [formOf('Hauses', 'noun', 'Haus')]).leftOut).toEqual([{ word: 'Hauses', reason: 'noEntry' }])
  })

  it('is an adverb by its entry as a particle only where the vocabulary has it as one', () => {
    const entries = [entry('sehr', 'particle', ['in hohem Maße']), entry('schwer', 'adj', ['von großem Gewicht']), entry('schwer', 'particle', ['in hohem Maße'])]
    expect(make(['sehr', 'schwer'], entries, ['sehr']).items.map(({ partsOfSpeech, meanings }) => [partsOfSpeech, meanings.length])).toEqual([[['adverb'], 1], [['adjective'], 1]])
  })
})

describe('the entries that only name a form', () => {
  const named = (entry: ExportEntry) => formOnlyOf(dictionaryOf([entry], germanWordLanguage.entries).entriesOf(entry.word)[0]!, germanWordLanguage.entries)

  it('still say of which words, each once', () => {
    const senses = ['Nominativ', 'Dativ'].map((name) => ({ glosses: [`${name} Plural des Substantivs Haus`], form_of: [{ word: 'Haus' }] }))
    expect(named(entry('Häuser', 'noun', senses))).toEqual(['Haus'])
    expect(named(entry('verliebt', 'verb', ['[1] Partizip Perfekt des Verbs verlieben']))).toEqual(['verlieben'])
    expect(named(entry('bog', 'verb', ['1. Person Singular Indikativ Präteritum des Verbs biegen']))).toEqual(['biegen'])
    expect(named(entry('Plural', 'noun', ['Form eines Wortes, die mehrere bezeichnet']))).toBeUndefined()
  })
})

describe('the forms of a German word', () => {
  it('are without the words that the tables write around them, and none of several words', () => {
    const forms = ['freue[present]', 'freu![imperative]', 'sich freuen[infinitive]', 'sich zu freuen', 'sich freuend', 'er/sie/es freut sich', 'ich freute mich', 'freuen Sie sich!', 'Höflichkeitsform[imperative]', 'ihr habt euch gefreut', 'Sg. 2. Pers.', 'haben[auxiliary,perfect]', 'gefreut']
    expect(listing('freuen', 'verb', { forms })).toMatchObject({ forms: ['freue', 'freu', 'freuend', 'freut', 'freute', 'gefreut'], furtherForms: [] })
    expect(listing('anrufen', 'verb', { forms: ['rufe an', 'ich anrufe', 'anzurufen'] }).forms).toEqual(['anrufe', 'anzurufen'])
    expect(listing('groß', 'adj', { forms: ['größer[comparative]', 'am größten[superlative]', 'er ist groß', 'großer'] }).forms).toEqual(['größer', 'größten', 'großer'])
    expect(listing('sein', 'verb', { forms: ['er/sie/es ist', 'ich bin gewesen'] }).forms).toEqual(['ist'])
  })

  it('are not another word: a diminutive, an abbreviation, the noun of the other gender or the Swiss spelling', () => {
    const forms = ['Häuschen[diminutive]', 'Hs.[abbreviation]', 'Hs[abbreviation]', 'Häusin[feminine]', 'Hausherr[masculine,rare]', 'Hauses[genitive,singular]']
    expect(listing('Haus', 'noun', { forms })).toMatchObject({ forms: ['Hauses'], furtherForms: [], synonyms: [] })
    expect(listing('groß', 'adj', { forms: ['gross[alternative,Switzerland,Liechtenstein]'] })).toMatchObject({ furtherForms: [], synonyms: [] })
    expect(listing('Spaß', 'noun', { forms: ['Spass[alternative]'] })).toMatchObject({ furtherForms: [], synonyms: [] })
  })

  it('have `Erwachsene` for `Erwachsener`, by its declension', () => {
    const forms = ['Erwachsene[feminine]', 'der Erwachsene[nominative,singular]', 'keine Erwachsenen[nominative,plural]']
    expect(listing('Erwachsener', 'noun', { forms }).forms).toEqual(['Erwachsene', 'Erwachsenen'])
  })

  it('have those out of use apart, and a variant of the dictionary form among the synonyms', () => {
    const forms = ['Friede[variant]', 'Frid[obsolete]', 'Friedens[genitive]']
    expect(listing('Frieden', 'noun', { forms })).toMatchObject({ forms: ['Friedens'], furtherForms: ['Friede', 'Frid'], synonyms: ['Friede'] })
    expect(listing('einmal', 'adv', { forms: ['ein Mal[alternative]'] })).toMatchObject({ furtherForms: [], synonyms: ['ein Mal'] })
    expect(listing('mögen', 'verb', { forms: ['gemocht[variant]'] })).toMatchObject({ forms: ['gemocht'], synonyms: [] })
    expect(listing('Krise', 'noun', { forms: ['Kris[dative,singular,variant]', 'Krisen'] })).toMatchObject({ forms: ['Krisen'], synonyms: [] })
  })
})

describe('what a German word is as a noun', () => {
  /** A noun's entry with its table of inflection: each row `der Monat` as the export has it, or `=der Erwachsene` for one with the definite article in the form. */
  const nounEntry = (word: string, tags: string[], table: string[], forms: string[] = []): ExportEntry => {
    const read = entry(word, 'noun', [`ein Sinn von ${tags.join()}`], { genders: tags, forms })
    const rows = table.map((row) => {
      const number = row.startsWith('pl ') ? 'plural' : 'singular'
      const [article, form] = row.replace(/^pl /, '').split(' ') as [string, string]
      return row.startsWith('=') ? { form: row.slice(1), tags: ['nominative', number] } : { form, article, tags: ['nominative', number] }
    })
    return { ...read, forms: [...read.forms!, ...rows] }
  }
  const nounsOf = (...entries: ExportEntry[]) => only(entries[0]!.word, ...entries).nouns
  const erwachsener = (word: string, form: string, ...forms: string[]) => nounEntry(word, ['masculine'], [`=${word}`, `=der ${form}`, `=ein ${word}`], forms)

  it('has the gender of its entry', () => {
    expect(nounsOf(nounEntry('Haus', ['neuter'], ['das Haus', 'pl die Häuser']))).toEqual([{ genders: ['neuter'] }])
  })

  it('has several in the order of the table, whose first is the main one, and then one that the table lacks', () => {
    expect(nounsOf(nounEntry('Virus', ['masculine', 'neuter'], ['das Virus', 'der Virus', 'pl die Viren']))).toEqual([{ genders: ['neuter', 'masculine'] }])
    expect(nounsOf(nounEntry('Schild', ['masculine', 'neuter'], ['=der Schild']))).toEqual([{ genders: ['masculine', 'neuter'] }])
    expect(nounsOf(nounEntry('Schild', ['masculine', 'neuter'], ['das Schild']))).toEqual([{ genders: ['neuter', 'masculine'] }])
  })

  it('has what its entries differ in, once each, and then each meaning has its own genders', () => {
    const [das, der] = [nounEntry('Band', ['neuter'], ['das Band']), nounEntry('Band', ['masculine'], ['der Band'])]
    expect(only('Band', das, der, das)).toMatchObject({
      nouns: [{ genders: ['neuter'] }, { genders: ['masculine'] }],
      meanings: [{ genders: ['neuter'] }, { genders: ['masculine'] }, { genders: ['neuter'] }],
    })
    expect(only('Band', das, das).meanings.map(({ genders }) => genders)).toEqual([undefined, undefined])
  })

  it('has no singular if its table has only a plural and the entry no gender', () => {
    expect(nounsOf(nounEntry('Eltern', [], ['pl die Eltern']))).toEqual([{ genders: [], noSingular: true }])
  })

  it('has the form after the definite article of an adjective used as a noun, and the feminine if it is the same form and in use', () => {
    const declined = (form: string, ...genders: string[]) => [{ genders: [genders[0]], afterDefiniteArticle: { form, genders } }]
    expect(nounsOf(erwachsener('Erwachsener', 'Erwachsene', 'Erwachsene[feminine]'))).toEqual(declined('Erwachsene', 'masculine', 'feminine'))
    expect(nounsOf(erwachsener('Beamter', 'Beamte', 'Beamtin[feminine]', 'Beamte[feminine,rare]'))).toEqual(declined('Beamte', 'masculine'))
    expect(nounsOf(nounEntry('Inneres', ['neuter'], ['=Inneres', '=das Innere', '=ein Inneres']))).toEqual(declined('Innere', 'neuter'))
  })

  it('has no such form if it is the dictionary form itself, or of a language, which has both', () => {
    expect(nounsOf(nounEntry('Linke', ['feminine'], ['=Linke', '=die Linke', '=eine Linke']))).toEqual([{ genders: ['feminine'] }])
    expect(nounsOf(nounEntry('Deutsch', ['neuter'], ['=(das) Deutsch', '=das Deutsche']))).toEqual([{ genders: ['neuter'] }])
  })

  it('has nothing of an entry that only names a form, of a surname or of another part of speech', () => {
    const haus = [nounEntry('Haus', ['neuter'], ['das Haus']), formOf('Haus', 'noun', 'Hau'), { ...entry('Haus', 'name', ['ein Nachname']), tags: ['masculine'] }]
    expect(nounsOf(...haus)).toEqual([{ genders: ['neuter'] }])
    expect(only('essen', entry('essen', 'verb', ['Nahrung zu sich nehmen']))).not.toHaveProperty('nouns')
  })

  it('has the gender given by hand where an entry has none', () => {
    const schwarz = [nounEntry('Schwarz', ['neuter'], ['das Schwarz']), nounEntry('Schwarz', [], [])]
    const genders = [{ word: 'Schwarz', gender: 'neuter' as const }]
    const data = dataOf(['Schwarz'], schwarz, [], { genders })
    expect(data.unmatched).toEqual([])
    expect(data.facts[0]!.nouns).toEqual([{ genders: ['neuter'] }])
    expect(data.definitions[0]!.meanings.map((meaning) => meaning.genders)).toEqual([undefined, undefined])
    expect(quizzesOf(dataOf(['Schwarz'], schwarz), german, vocabularyOfWords(['Schwarz'])).problems).toEqual(['data/de/dewiktionary/word-facts.json: "Schwarz": noun 2 must have either a gender or no singular'])
  })

  it('has a gender given by hand reported if it matches nothing', () => {
    const entries = [nounEntry('Haus', ['neuter'], ['das Haus']), entry('essen', 'verb', ['Nahrung zu sich nehmen'])]
    const genders = ['Haus', 'essen', 'Gassi', 'Hof'].map((word) => ({ word, gender: 'neuter' as const }))
    expect(dataOf(['Haus', 'essen', 'Gassi'], entries, [], { genders }).unmatched).toEqual([
      'genders: Hof is not a word of the vocabulary',
      'genders: Gassi is not a word that a word quiz has',
      'genders: Haus has no noun that lacks a gender',
      'genders: essen has no noun that lacks a gender',
    ])
  })
})

describe('a German verb', () => {
  const reflexive = (senses: Parameters<typeof entry>[2], forms: string[]) => only('schämen', entry('schämen', 'verb', senses, { forms })).meanings.map((meaning) => meaning.reflexive)

  it('is reflexive in every meaning if its tables have no form without the pronoun and no meaning says so', () => {
    expect(reflexive(['Scham empfinden'], ['schäme', 'ich schäme mich', 'er/sie/es schämt sich'])).toEqual(['only'])
    expect(reflexive(['Scham empfinden'], ['ich schäme', 'ich schäme mich'])).toEqual([undefined])
    expect(reflexive(['Scham empfinden'], ['schäme'])).toEqual([undefined])
    expect(reflexive([{ glosses: ['Freude empfinden'], tags: ['reflexive'] }, 'jemandem Freude bereiten'], ['ich schäme mich'])).toEqual(['only', undefined])
  })

  it('has the declined participles that its definitions use among its forms, so that they are blanked', () => {
    const forms = ['schneidet', 'schneidend[participle,present]', 'geschnitten[participle,perfect]', 'zu schneidender[participle,gerundive]']
    const item = only('schneiden', entry('schneiden', 'verb', ['ein schneidendes Werkzeug verwenden', 'Geschnittenes im geschnittenen Zustand'], { forms }))
    expect(item.forms).toEqual(['schneidet', 'schneidend', 'geschnitten', 'schneidendes', 'geschnittenen', 'geschnittenes'])
  })
})

describe('the synonyms of a German word', () => {
  it('have no diminutive and no noun of the other gender that one of its entries lists', () => {
    const katze = [
      entry('Katze', 'noun', ['ein Haustier'], { forms: ['Kätzchen[diminutive]'], synonyms: ['Kätzchen', 'Mieze', 'Katz'] }),
      entry('Katze', 'noun', ['ein Beutel'], { forms: ['Katz[archaic,masculine]', 'Katzen[plural]'], synonyms: ['Beutel'] }),
    ]
    expect(only('Katze', ...katze)).toMatchObject({ forms: ['Katzen'], furtherForms: [], synonyms: ['Mieze', 'Beutel'] })
  })

  it('have an adjective used as a noun in its form after the definite article too, whether or not a quiz asks it, but only for a noun', () => {
    const table = (word: string, form: string): ExportEntry => ({
      ...entry(word, 'noun', ['eine Person'], { genders: ['masculine'] }),
      forms: [word, `der ${form}`, `ein ${word}`].map((row) => ({ form: row, tags: ['nominative', 'singular'] })),
    })
    const vorgesetzter = table('Vorgesetzter', 'Vorgesetzte')
    const herr = entry('Herr', 'noun', ['ein Mann'], { synonyms: ['Vorgesetzter', 'Mann', 'Unbelegter'] })
    expect(only('Herr', herr, vorgesetzter).synonyms).toEqual(['Vorgesetzter', 'Vorgesetzte', 'Mann', 'Unbelegter'])
    expect(only('leiten', entry('leiten', 'verb', ['führen'], { synonyms: ['führen'] }), vorgesetzter).synonyms).toEqual(['führen'])
    const byHand = dataOf(['Mann'], [entry('Mann', 'noun', ['ein Mensch']), vorgesetzter], [], { synonyms: [{ word: 'Mann', add: ['Vorgesetzter'] }] })
    expect(byHand.facts[0]!.synonyms).toEqual(['Vorgesetzter', 'Vorgesetzte'])
  })

  it('have a reflexive verb without its pronoun too, but not a phrase that begins with it', () => {
    expect(listing('freuen', 'verb', { synonyms: ['sich amüsieren', '(sich) ergötzen', 'sich auf den Weg machen'] }).synonyms).toEqual(['amüsieren', 'sich amüsieren', 'ergötzen', 'sich ergötzen', 'sich auf den Weg machen'])
  })

  it('have no pieces of a phrase of a verb', () => {
    const synonyms = ['1 Schmutz', '1 entfernen', '1 reinigen', '1 sauber', '1 machen', '1 säubern', '2 Wurf', '3 spülen', '3 sich', '3 abspülen', '3 ver-', '3 schwemmen', '3 rein waschen']
    expect(listing('waschen', 'verb', { synonyms }).synonyms).toEqual(['reinigen', 'säubern', 'spülen', 'abspülen', 'schwemmen', 'rein waschen'])
    expect(listing('Haus', 'noun', { synonyms: ['Gebäude', 'Bau'] }).synonyms).toEqual(['Gebäude', 'Bau'])
  })
})
