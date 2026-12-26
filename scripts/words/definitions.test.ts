import { describe, expect, it } from 'vitest'
import { wordFromDefinitionsContract } from '../../src/quizzes/word-from-definitions/items'
import type { WordChanges } from './changes'
import { makeDefinedWords } from './definitions'
import { entry, FAMILIES } from './test-support'
import { aspectPartnersOf, dictionaryOf, type AspectEntry, type ExportEntry } from './wiktionary'

const NO_CHANGES: WordChanges = { excludedWords: [], excludedFromDefinitions: [], excludedFromSentences: [], excludedMeanings: [], excludedSentences: [], censoring: [], synonyms: [] }

function make(words: string[], entries: ExportEntry[], { changes = {}, english = [] }: { changes?: Partial<WordChanges>; english?: AspectEntry[] } = {}) {
  const made = makeDefinedWords({ words, dictionary: dictionaryOf(entries), aspectPartnersOf: aspectPartnersOf(english), changes: { ...NO_CHANGES, ...changes } })
  for (const item of made.items) expect(wordFromDefinitionsContract.validateItem(item), item.prompt).toEqual([])
  return made
}
const only = (...args: Parameters<typeof make>) => {
  const { items } = make(...args)
  expect(items).toHaveLength(1)
  return items[0]!
}
const texts = (...args: Parameters<typeof make>) => only(...args).meanings.map(({ text }) => text)

const kout = [
  entry('kout', 'noun', { senses: ['místo v rohu místnosti'], forms: ['kouta', 'kouty'], synonyms: ['roh'], related: ['koutek'] }),
  entry('kout', 'phrase', { senses: ['kuchyňská část pokoje'] }),
  entry('kout', 'verb', { senses: ['tvarovat kov údery', 'tajně něco chystat'], forms: ['kuji'], synonyms: ['kovat'] }),
]

describe('the items of words from definitions', () => {
  it('are one per spelling, with the meanings and the facts of all its parts of speech, and in the order of the words', () => {
    expect(only(['kout', 'kout'], kout)).toEqual({
      prompt: 'kout',
      sourceUrl: 'https://cs.wiktionary.org/wiki/kout',
      partsOfSpeech: ['noun', 'verb'],
      forms: ['kouta', 'kouty', 'kuji'],
      synonyms: ['roh', 'kovat'],
      aspectPartners: [],
      meanings: [
        { partOfSpeech: 'noun', text: 'místo v rohu místnosti' },
        { partOfSpeech: 'verb', text: 'tvarovat kov údery' },
        { partOfSpeech: 'verb', text: 'tajně něco chystat' },
      ],
    })
    const more = [...kout, entry('auto', 'noun', { senses: ['vozidlo na čtyřech kolech'] })]
    expect(make(['auto', 'kout'], more).items.map(({ prompt }) => prompt)).toEqual(['auto', 'kout'])
  })

  it('keep the whole text and say which parts of it are censored', () => {
    const hrac = entry('hráč', 'noun', { senses: ['člověk hrající nějakou hru, hráč sportu'], forms: ['hráči'] })
    expect(only(['hráč'], [hrac, ...FAMILIES]).meanings).toEqual([
      { partOfSpeech: 'noun', text: 'člověk hrající nějakou hru, hráč sportu', censored: [[28, 32]] },
    ])
  })

  it('leave out a meaning with fewer than two content words left, and a word with no meaning left', () => {
    const lesni = entry('lesní', 'adj', { senses: ['část lesního', 'rostoucí v lese mezi stromy'], forms: ['lesního'], related: ['les'] })
    const les = entry('les', 'noun', { senses: ['háj'], forms: ['lesem', 'lese'] })
    const { items, leftOut } = make(['lesní', 'les'], [lesni, les])
    expect(items.map(({ meanings }) => meanings.map(({ text }) => text))).toEqual([['rostoucí v lese mezi stromy']])
    expect(leftOut).toEqual([{ word: 'les', reason: 'thin' }])
  })

  it('leave out what is marked obsolete, archaic, dated, rare, dialectal or regional, in a tag or in words', () => {
    const senses = [
      ...['obsolete', 'archaic', 'outdated', 'rare', 'dialectal', 'regional'].map((tag) => ({ glosses: [`význam ${tag} navíc`], tags: [tag] })),
      { glosses: ['jiný tvar věci'], raw_tags: ['řidčeji'] },
      '(staročesky) malý kus země',
      { glosses: ['velký kus země'], tags: ['literary', 'colloquially'] },
    ]
    expect(texts(['lán'], [entry('lán', 'noun', { senses })])).toEqual(['velký kus země'])
    expect(make(['lán'], [entry('lán', 'noun', { senses: senses.slice(0, -1) })]).leftOut).toEqual([{ word: 'lán', reason: 'outOfUse' }])
  })

  it('leave out a definition that only says which form of another word this is', () => {
    const senses = [{ glosses: ['genitiv plurálu slova peso'], form_of: [{ word: 'peso' }] }, 'instrumentál jednotného čísla podstatného jména peso', 'domácí šelma, která štěká']
    expect(texts(['pes'], [entry('pes', 'noun', { senses })])).toEqual(['domácí šelma, která štěká'])
    expect(make(['pes'], [entry('pes', 'noun', { senses: senses.slice(0, 2) })]).leftOut).toEqual([{ word: 'pes', reason: 'noDefinition' }])
  })

  it('need an entry of their own: a reflexive verb is not given that of the plain one, nor a word that of a phrase', () => {
    const entries = [entry('koulet', 'verb', { senses: ['otáčet něčím po zemi'] }), entry('zub', 'phrase', { senses: ['zub moudrosti v čelisti'] })]
    expect(make(['koulet se', 'zub'], entries)).toMatchObject({ items: [], leftOut: [{ word: 'koulet se', reason: 'noEntry' }, { word: 'zub', reason: 'noEntry' }] })
  })

  it('have the grammar note that leads a definition apart, and other brackets in the text', () => {
    const senses = ['(těšit se na + akuzativ) čekat na něco příjemného', '(jen v singuláru) dobrý pocit z něčeho', '(o rybách (i velkých)) plavat proti proudu']
    expect(only(['těšit se'], [entry('těšit se', 'verb', { senses })]).meanings).toEqual([
      { partOfSpeech: 'verb', note: '(těšit se na + akuzativ)', text: 'čekat na něco příjemného' },
      { partOfSpeech: 'verb', note: '(jen v singuláru)', text: 'dobrý pocit z něčeho' },
      { partOfSpeech: 'verb', text: '(o rybách (i velkých)) plavat proti proudu' },
    ])
  })

  it('have all the grammar notes that lead a definition in the note', () => {
    const senses = ['(nepřechodné nebo) (trpět + něčím) snášet velkou bolest', '(v trpném rodu) (být trpěn) (o lidech) snášet velkou nouzi', '(o strojích) (trpět + něčím) často se kazit']
    expect(only(['trpět'], [entry('trpět', 'verb', { senses, forms: ['trpěn'] })]).meanings).toEqual([
      { partOfSpeech: 'verb', note: '(nepřechodné nebo) (trpět + něčím)', text: 'snášet velkou bolest' },
      { partOfSpeech: 'verb', note: '(v trpném rodu) (být trpěn)', text: '(o lidech) snášet velkou nouzi' },
      { partOfSpeech: 'verb', note: '(trpět + něčím)', text: '(o strojích) často se kazit' },
    ])
  })

  it('have a variant of the dictionary form among the synonyms, censored as a form of the answer', () => {
    const velky = entry('velký', 'adj', { senses: ['veliký co do rozměrů a váhy'], forms: ['veliký[alternative]', 'velikej[alternative,dialectal]', 'velká'], synonyms: ['rozměrný'] })
    expect(only(['velký'], [velky])).toMatchObject({ forms: ['velká'], synonyms: ['rozměrný', 'veliký'], meanings: [{ censored: [[0, 6]] }] })
    const vratit = entry('vrátit se', 'verb', { senses: ['přijít znovu na totéž místo'], forms: ['vrátiti se[alternative]', 'vrátím se'] })
    expect(only(['vrátit se'], [vratit])).toMatchObject({ forms: ['vrátím'], synonyms: ['vrátiti se'] })
  })

  it('have no synonym of a verb that the export knows, but not as a verb: it is a piece of a phrase', () => {
    const lhat = entry('lhát', 'verb', { senses: ['říkat vědomě něco nesprávného'], synonyms: ['neříkat', 'pravdu', 'klamat'] })
    expect(only(['lhát'], [lhat, entry('pravdu', 'noun'), entry('klamat', 'verb')]).synonyms).toEqual(['neříkat', 'klamat'])
  })

  it('have a text without references to the other meanings of the page', () => {
    expect(texts(['mléko'], [entry('mléko', 'noun', { senses: ['druh nápoje (1) [2], [3] z kravína (asi 20) , teplý'] })])).toEqual(['druh nápoje z kravína (asi 20), teplý'])
  })

  it('have the forms of a reflexive verb without its particle and without its bare infinitive', () => {
    const bat = entry('bát se', 'verb', { senses: ['mít velký strach z něčeho'], forms: ['bojím se', 'boj se', 'bát se', 'báti se[obsolete]'], synonyms: ['obávat se'] })
    expect(only(['bát se'], [bat])).toMatchObject({ sourceUrl: 'https://cs.wiktionary.org/wiki/b%C3%A1t_se', forms: ['bojím', 'boj'], synonyms: ['obávat se'] })
  })

  it('have the words of the export without its signs, notes and abbreviations', () => {
    const den = entry('den', 'noun', { senses: ['doba od rána do večera'], forms: ['dni / dny', 'dnů*', '–', '(hovorově: dnama)'], synonyms: ['24 hodin', '☼', 'koukat (se)', 'd.', 'den'] })
    expect(only(['den'], [den])).toMatchObject({ forms: ['dni', 'dny', 'dnů'], synonyms: ['koukat', 'koukat se'] })
  })

  it('have the aspect partners of the English export, a reflexive verb those of the plain one with its particle', () => {
    const verb = (word: string, partner: string, tag: string, senses: string[] = []): AspectEntry => ({ word, pos: 'verb', forms: [{ form: partner, tags: [tag] }, { form: 'jiný', tags: ['alternative'] }], senses: senses.map((sense) => ({ tags: [sense] })) })
    const english = [verb('koupit', 'kupovat', 'imperfective'), verb('dívat', 'podívat', 'perfective', ['reflexive']), verb('stát', 'stávat', 'imperfective', ['reflexive'])]
    const entries = ['koupit', 'dívat se', 'stát'].map((word) => entry(word, 'verb', { senses: ['dělat něco docela určitého'] }))
    expect(make(['koupit', 'dívat se', 'stát'], entries, { english }).items.map(({ aspectPartners }) => aspectPartners)).toEqual([['kupovat'], ['podívat se'], []])
  })
})

describe('the changes written by hand', () => {
  const posta = entry('pošta', 'noun', { senses: ['podnik zabývající se poskytováním služeb', 'budova toho podniku'] })

  it('take out a word or a meaning, correct the censoring and add synonyms, on every run', () => {
    const changes = {
      excludedWords: ['být'],
      excludedMeanings: [{ word: 'kout', meaning: 'tajně něco chystat' }],
      censoring: [{ word: 'pošta', censor: ['Služeb'], keep: ['poskytováním'] }],
      synonyms: [{ word: 'kout', add: ['kraj', 'roh'] }],
    }
    const run = () => make(['být', 'kout', 'pošta'], [...kout, posta, entry('být', 'verb', { senses: ['někde právě existovat'] })], { changes })
    const { items, leftOut, unmatched } = run()
    expect(leftOut).toEqual([{ word: 'být', reason: 'excluded' }])
    expect(items[0]).toMatchObject({ synonyms: ['roh', 'kovat', 'kraj'], meanings: [{ partOfSpeech: 'noun' }, { text: 'tvarovat kov údery' }] })
    expect(items[1]!.meanings[0]).toEqual({ partOfSpeech: 'noun', text: 'podnik zabývající se poskytováním služeb', censored: [[34, 40]] })
    expect(unmatched).toEqual([])
    expect(run()).toEqual({ items, leftOut, unmatched })
  })

  it('leave out a word whose last meanings they take out, and find a meaning by its note too', () => {
    const entries = [entry('jít', 'verb', { senses: ['(jít o + akuzativ) mít za hlavní téma'] })]
    const excluded = (meaning: string) => make(['jít'], entries, { changes: { excludedMeanings: [{ word: 'jít', meaning }] } })
    expect(excluded('mít za hlavní téma').leftOut).toEqual([{ word: 'jít', reason: 'meaningsExcluded' }])
    expect(excluded('(jít o + akuzativ) mít za hlavní téma')).toMatchObject({ items: [], unmatched: [] })
  })

  it('are reported when they match nothing', () => {
    const changes = {
      excludedWords: ['bít'],
      excludedMeanings: [{ word: 'kout', meaning: 'roh' }],
      censoring: [{ word: 'pošta', censor: ['dopis'], keep: ['poskytováním'] }],
      synonyms: [{ word: 'matka', add: ['máma'] }],
    }
    expect(make(['kout', 'pošta'], [...kout, posta], { changes }).unmatched).toEqual([
      'excludedWords: bít is not a word of the vocabulary',
      'synonyms: matka is not a word of the vocabulary',
      'excludedMeanings: kout has no meaning "roh"',
      'censoring: no definition of pošta has the word dopis',
    ])
  })

  it('may leave out a word of this quiz alone, and one that matches nothing is reported; words from sentences has its own', () => {
    const changes = { excludedFromDefinitions: ['kout', 'koud'], excludedFromSentences: ['pošta', 'pošda'] }
    const { items, leftOut, unmatched } = make(['kout', 'pošta'], [...kout, entry('pošta', 'noun', { senses: ['budova se službami'] })], { changes })
    expect(items.map(({ prompt }) => prompt)).toEqual(['pošta'])
    expect(leftOut).toEqual([{ word: 'kout', reason: 'excluded' }])
    expect(unmatched).toEqual(['excludedFromDefinitions: koud is not a word of the vocabulary'])
  })

  it('may give synonyms to a word that only words from sentences asks, excluded here or without a usable definition', () => {
    const taxik = entry('taxík', 'noun', { senses: ['auto'] })
    const changes = { excludedFromDefinitions: ['kout'], synonyms: [{ word: 'kout', add: ['kovat'] }, { word: 'taxík', add: ['drožka'] }] }
    expect(make(['kout', 'taxík'], [...kout, taxik], { changes })).toMatchObject({ items: [], leftOut: [{ word: 'kout' }, { word: 'taxík', reason: 'thin' }], unmatched: [] })
  })
})
