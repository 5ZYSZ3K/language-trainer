import { describe, expect, it } from 'vitest'
import type { WordChanges } from './changes'
import { entry, makeQuizzes } from './test-support'
import type { AspectEntry, ExportEntry } from './wiktionary'

function make(words: string[], entries: ExportEntry[], { changes = {}, english = [] }: { changes?: Partial<WordChanges>; english?: AspectEntry[] } = {}) {
  const { definitions, unmatched } = makeQuizzes(words, entries, { changes, english })
  return { ...definitions, unmatched }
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
      furtherForms: [],
      synonyms: ['roh', 'kovat'],
      aspectPartners: [],
      commonness: 0,
      meanings: [
        { partOfSpeech: 'noun', text: 'místo v rohu místnosti' },
        { partOfSpeech: 'verb', text: 'tvarovat kov údery' },
        { partOfSpeech: 'verb', text: 'tajně něco chystat' },
      ],
    })
    const more = [...kout, entry('auto', 'noun', { senses: ['vozidlo na čtyřech kolech'] })]
    expect(make(['auto', 'kout'], more).items.map(({ prompt }) => prompt)).toEqual(['auto', 'kout'])
  })

  it('have every meaning in the export’s order: a short one, one that is a form of the answer and one that only names a form of a word', () => {
    const pes = entry('pes', 'noun', { senses: ['šelma', 'psa', { glosses: ['genitiv plurálu slova peso'], form_of: [{ word: 'peso' }] }, 'instrumentál singuláru substantiva pes'], forms: ['psa'] })
    const { data, definitions } = makeQuizzes(['pes'], [pes])
    expect(data.definitions[0]!.meanings.map(({ text }) => text)).toEqual(['šelma', 'psa', 'genitiv plurálu slova peso', 'instrumentál singuláru substantiva pes'])
    // The quiz has rules of its own (see `meaningsToShow`), so `psa`, which is only a blank, is in the data alone.
    expect(definitions.items[0]!.meanings).toHaveLength(3)
  })

  it('leave out a word whose every meaning is weak, though the data has it', () => {
    const { data, definitions } = makeQuizzes(['les'], [entry('les', 'noun', { senses: ['patřící lesu'], forms: ['lesu'] })])
    expect(data.definitions).toHaveLength(1)
    expect(data.facts).toHaveLength(1)
    expect(definitions).toEqual({ items: [], leftOut: [{ word: 'les', reason: 'weak' }] })
  })

  it('leave out a word whose entry has no definition', () => {
    expect(make(['pes'], [entry('pes', 'noun', { senses: [{ tags: ['no-gloss'] }, '(1)'] })]).leftOut).toEqual([{ word: 'pes', reason: 'noDefinition' }])
  })

  it('say of a meaning that it is obsolete, archaic, dated, rare, dialectal or regional, as a tag, a label or the text has it', () => {
    const outOfUse = (sense: Parameters<typeof entry>[2] extends { senses?: (infer Sense)[] } | undefined ? Sense : never) => only(['lán'], [entry('lán', 'noun', { senses: [sense] })]).meanings[0]!.outOfUse
    const tagged = (...tags: string[]) => outOfUse({ glosses: ['kus země'], tags })
    const labelled = (...raw_tags: string[]) => outOfUse({ glosses: ['kus země'], raw_tags })
    for (const tag of ['obsolete', 'archaic', 'dated', 'rare', 'dialectal', 'regional']) expect(tagged(tag)).toEqual([tag])
    expect([tagged('outdated'), tagged('uncommon')]).toEqual([['dated'], ['rare']])
    expect([labelled('řidčeji'), labelled('dříve'), labelled('brněnský hantec'), labelled('v okolí Mirotic')]).toEqual([['rare'], ['dated'], ['regional'], ['regional']])
    expect(outOfUse({ glosses: ['kus země'], tags: ['regional', 'obsolete'], raw_tags: ['řidčeji'] })).toEqual(['obsolete', 'rare', 'regional'])
    expect(outOfUse('(zastarale) kus země')).toEqual(['obsolete'])
    expect([tagged('literary', 'colloquially'), labelled('o rybách')]).toEqual([undefined, undefined])
    expect(only(['lán'], [entry('lán', 'noun', { senses: ['(staročesky) kus země'] })]).meanings).toEqual([{ partOfSpeech: 'noun', text: '(staročesky) kus země', outOfUse: ['archaic'] }])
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

  it('have a variant of the dictionary form among the synonyms, and it and what is out of use among the further forms', () => {
    const velky = entry('velký', 'adj', { senses: ['veliký co do rozměrů a váhy'], forms: ['veliký[alternative]', 'velikej[alternative,dialectal]', 'velká'], synonyms: ['rozměrný'] })
    expect(only(['velký'], [velky])).toMatchObject({ forms: ['velká'], furtherForms: ['veliký', 'velikej'], synonyms: ['rozměrný', 'veliký'] })
    const vratit = entry('vrátit se', 'verb', { senses: ['přijít znovu na totéž místo'], forms: ['vrátiti se[alternative]', 'vrátím se'] })
    expect(only(['vrátit se'], [vratit])).toMatchObject({ forms: ['vrátím'], furtherForms: ['vrátiti'], synonyms: ['vrátiti se'] })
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
  it('take out a word and add synonyms, on every run, and are reported when they match nothing', () => {
    const changes = { excludedWords: ['být', 'bít'], synonyms: [{ word: 'kout', add: ['kraj', 'roh'] }, { word: 'matka', add: ['máma'] }] }
    const run = () => make(['být', 'kout'], [...kout, entry('být', 'verb', { senses: ['někde právě existovat'] })], { changes })
    const { items, leftOut, unmatched } = run()
    expect(leftOut).toEqual([{ word: 'být', reason: 'excluded' }])
    expect(items).toMatchObject([{ prompt: 'kout', synonyms: ['roh', 'kovat', 'kraj'] }])
    expect(unmatched).toEqual(['excludedWords: bít is not a word of the vocabulary', 'synonyms: matka is not a word of the vocabulary'])
    expect(run()).toEqual({ items, leftOut, unmatched })
  })

  it('may leave out a word of this quiz alone, and one that matches nothing is reported; words from sentences may still have it', () => {
    const changes = { excludedFromDefinitions: ['kout', 'koud'], excludedFromSentences: ['pošta'] }
    const { items, leftOut, unmatched } = make(['kout', 'pošta'], [...kout, entry('pošta', 'noun', { senses: ['budova se službami'] })], { changes })
    expect(items.map(({ prompt }) => prompt)).toEqual(['pošta'])
    expect(leftOut).toEqual([{ word: 'kout', reason: 'excluded' }])
    expect(unmatched).toEqual(['excludedFromDefinitions: koud is not a word of the vocabulary'])
  })
})
