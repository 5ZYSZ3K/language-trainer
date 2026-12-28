import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseList } from '../../src/core/word-list'
import { germanWordLanguage } from './de'
import { vocabularyOf } from './language'
import { crudeTest } from './sentences'
import { NO_CHANGES } from './test-support'
import { dictionaryOf, type ExportEntry } from './wiktionary'
import { makeWordData, quizzesOf } from './word-data'

type Table = Record<string, string[]>
/** An entry with its forms by their tags (`{ 'present': ['rufe an'] }`), all of invented meaning. */
const entry = (word: string, pos: string, table: Table = {}, more: Partial<ExportEntry> = {}): ExportEntry => ({
  word,
  pos,
  lang_code: 'de',
  ...(pos === 'noun' && { tags: ['neuter'] }),
  senses: [{ sense_index: '1', glosses: ['was hier nicht zählt'] }],
  forms: Object.entries(table).flatMap(([tags, forms]) => forms.map((form) => ({ form, tags: tags.split(' ') }))),
  ...more,
})

/** The German data of `words`, whose sentences have the ids 1, 2, 3 and so on. */
function make(words: string[], entries: ExportEntry[], texts: string[], crudeWords: string[] = []) {
  const data = makeWordData({
    words,
    dictionary: dictionaryOf(entries, germanWordLanguage.entries),
    forSentences: { rules: germanWordLanguage.sentences!, sentences: texts.map((text, i) => ({ id: i + 1, author: 'jana', text })), crudeWords },
    changes: NO_CHANGES,
  })
  const { made, problems } = quizzesOf(data, germanWordLanguage, { ...vocabularyOf(germanWordLanguage, {}), 'de/vocabulary/nouns.txt': words })
  expect(problems).toEqual([])
  return { data, items: made.sentences!.items, leftOut: made.sentences!.leftOut }
}
/** Of `texts`, those that the first of `words` is asked by, though it has three others besides, `sure`. */
function kept(words: string[], entries: ExportEntry[], sure: [string, string, string], texts: string[], crudeWords?: string[]) {
  const item = make(words, entries, [...sure, ...texts], crudeWords).items.find(({ prompt }) => prompt === words[0])!
  expect(item.sentences.map(({ text }) => text)).toEqual(expect.arrayContaining(sure))
  return texts.filter((text) => item.sentences.some((sentence) => sentence.text === text))
}

const rufen = entry('rufen', 'verb', { present: ['rufe', 'rufst', 'ruft'], past: ['rief'], 'imperative singular': ['ruf!'] })
const anrufen = entry('anrufen', 'verb', {
  present: ['rufe an', 'rufst an', 'ruft an', 'ich anrufe', 'er/sie/es anruft'],
  past: ['rief an', 'ich rief an'],
  'participle-2': ['angerufen'],
  'imperative singular': ['ruf an!', 'habe angerufen!'],
  'imperative honorific': ['rufen Sie an!'],
})
const three: [string, string, string] = ['Ich rufe laut nach ihr.', 'Er ruft den Hund herein.', 'Wir rufen nun alle.']

describe('a form that could be another word’s', () => {
  const arbeiten = entry('arbeiten', 'verb', { present: ['arbeite', 'arbeitet'] })
  const Arbeit = entry('Arbeit', 'noun', { 'nominative singular': ['die Arbeit'], 'nominative plural': ['die Arbeiten'] })
  const jobs: [string, string, string] = ['Die Arbeit macht mir Spaß.', 'Sie sucht eine neue Arbeit.', 'Das ist harte Arbeit.']

  it('is told by its capitals within a sentence, but not where it begins one', () => {
    expect(kept(['Arbeit', 'arbeiten'], [Arbeit, arbeiten], jobs, ['Diese Arbeiten sind fertig.', 'Arbeiten sind hier nötig.', 'Was fehlt? Arbeiten für alle.', 'Er sagt: „Arbeiten gibt es.“'])).toEqual(['Diese Arbeiten sind fertig.'])
  })

  it('counts for a word of the vocabulary, not for a rare one', () => {
    const heute = entry('heute', 'adv')
    const heuen = entry('heuen', 'verb', { past: ['heute'] })
    const days: [string, string, string] = ['Er kommt heute zu uns.', 'Wir gehen heute ins Kino.', 'Was machst du heute noch?']
    expect(make(['heute'], [heute, heuen], days).items).toHaveLength(1)
    expect(make(['heute', 'heuen'], [heute, heuen], days).leftOut).toContainEqual({ word: 'heute', reason: 'shared' })
  })

  it('counts for a word that is no noun, verb, adjective or adverb, though the vocabulary lacks it', () => {
    const meinen = entry('meinen', 'verb', { present: ['meine', 'meint'] })
    const mein = entry('mein', 'pron', { nominative: ['meine'] })
    const sure: [string, string, string] = ['Er meint es sicher gut.', 'Was meint ihr denn dazu?', 'Das meint sie nicht so.']
    expect(kept(['meinen'], [meinen, mein], sure, ['Ich meine es ernst.'])).toEqual([])
    expect(kept(['meinen'], [meinen], sure, ['Ich meine es ernst.'])).toEqual(['Ich meine es ernst.'])
  })
})

describe('a phrase with an entry of its own', () => {
  it('claims none of its words', () => {
    const phrase = entry('Himmel, Arsch und Zwirn', 'intj', { alternative: ['Himmel, Arsch und Wolkenbruch'] })
    expect(make(['Himmel'], [entry('Himmel', 'noun'), phrase], ['Der Himmel ist heute blau.', 'Am Himmel steht ein Stern.', 'Sie sieht in den Himmel.']).items).toHaveLength(1)
  })
})

describe('a separable verb', () => {
  it('is asked by split and unsplit sentences, mixed', () => {
    const { items } = make(['anrufen'], [anrufen], ['Ich rufe dich morgen an.', 'Er hat mich gestern angerufen.', 'Ruf mich bitte bald an!', 'Rufen Sie mich morgen an!', 'Er ruft nach dem Hund.'])
    expect(items[0]!.sentences.map(({ id }) => id)).toEqual([1, 2, 3, 4])
  })

  it('has its split forms from the export, which are in none of the facts', () => {
    const { data } = make(['anrufen'], [anrufen], ['Ich rufe dich morgen an.', 'Er hat mich gestern angerufen.', 'Ruf mich bitte bald an!'])
    expect(data.inflections).toEqual([{ prompt: 'anrufen', separable: { prefix: 'an', forms: ['rufe', 'rufst', 'ruft', 'rief', 'ruf', 'rufen'] } }])
    expect(data.facts[0]).toMatchObject({ forms: ['anrufe', 'anruft', 'angerufen'], furtherForms: [] })
  })

  it('keeps its split sentences from the plain verb, also if the vocabulary lacks it', () => {
    const split = ['Ich rufe dich morgen an.', 'Er ruft öfter als du an.', 'Ich rufe an der Tür.']
    expect(kept(['rufen'], [rufen, anrufen], three, split)).toEqual(['Ich rufe an der Tür.'])
    expect(kept(['rufen'], [rufen], three, split)).toEqual(split)
  })

  it('keeps its separable prefix from a word that is spelled the same', () => {
    const teilnehmen = entry('teilnehmen', 'verb', { past: ['nahm teil'], 'participle-2': ['teilgenommen'] })
    const teilen = entry('teilen', 'verb', { present: ['teilt'], 'imperative singular': ['teil!'] })
    const sure: [string, string, string] = ['Sie teilt das Brot.', 'Er teilt alles mit ihr.', 'Wer teilt sich das Zimmer?']
    expect(kept(['teilen'], [teilen, teilnehmen], sure, ['Er nahm am Rennen teil.', 'Er nimmt teil an dem Rennen.', 'Bitte teil das Brot!'])).toEqual(['Bitte teil das Brot!'])
  })

  it('has only words among its split forms, not a label of the table', () => {
    const leiden = entry('leiden', 'verb', { present: ['leide', 'leidet'], 'imperative singular': ['selten: leid!'] })
    expect(make(['leiden'], [leiden], ['Er leidet sehr unter ihr.', 'Ich leide an Kopfschmerzen.', 'Wer leidet denn hier so?']).data.inflections).toEqual([])
  })

  it('is no other one that has the same split form', () => {
    const anlegen = entry('anlegen', 'verb', { present: ['legt an'], past: ['lag an'], 'participle-2': ['angelegt'] })
    const anliegen = entry('anliegen', 'verb', { present: ['liegt an'], past: ['lag an'] })
    const sure: [string, string, string] = ['Das Schiff legt hier an.', 'Er hat es angelegt.', 'Sie legt den Garten an.']
    expect(kept(['anlegen', 'anliegen'], [anlegen, anliegen], sure, ['Das Kleid lag eng an.'])).toEqual([])
  })

  it('gives a synonym its split forms', () => {
    const telefonieren = entry('telefonieren', 'verb', { present: ['telefoniert'] }, { synonyms: [{ word: 'anrufen' }] })
    const { data, items } = make(['telefonieren'], [telefonieren, anrufen], ['Er telefoniert gerade mit ihr.', 'Sie telefoniert den ganzen Tag.', 'Wer telefoniert da so laut?'])
    expect(data.inflections.map(({ prompt }) => prompt)).toEqual(['anrufen'])
    expect(items[0]!.synonymAndPartnerForms.anrufen).toEqual(expect.arrayContaining(['angerufen', 'ruf an']))
  })
})

describe('the inflection of a word', () => {
  it('names the forms of a noun that are only plural', () => {
    const forms = { 'nominative singular': ['das Haus'], 'dative singular': ['dem Haus', 'dem Hause'], 'nominative plural': ['die Häuser'], 'dative plural': ['den Häusern'] }
    const { data } = make(['Haus'], [entry('Haus', 'noun', forms)], ['Das Haus ist sehr alt.', 'Ich sehe ein Haus.', 'Er kauft das Haus nicht.'])
    expect(data.inflections).toEqual([{ prompt: 'Haus', pluralOnly: ['Häuser', 'Häusern'] }])
  })

  it('has no plural form that is one of the singular too, and none of a noun with no singular', () => {
    const junge = entry('Junge', 'noun', { 'nominative singular': ['der Junge'], 'accusative singular': ['den Jungen'], 'nominative plural': ['die Jungen'] })
    const eltern = entry('Eltern', 'noun', { 'nominative plural': ['die Eltern'] }, { tags: [] })
    expect(make(['Junge'], [junge], ['Der Junge ist noch klein.', 'Ich sehe den Jungen.', 'Dort steht ein Junge.']).data.inflections).toEqual([])
    expect(make(['Eltern'], [eltern], ['Meine Eltern sind im Urlaub.', 'Wo sind deine Eltern?', 'Die Eltern kommen heute.']).data.inflections).toEqual([])
  })

  it('says of a verb whether any of its meanings is reflexive', () => {
    const freuen = entry('freuen', 'verb', { present: ['freut'] }, { senses: [{ glosses: ['froh sein'], tags: ['reflexive'] }, { glosses: ['froh machen'] }] })
    expect(make(['freuen'], [freuen], ['Das freut mich wirklich sehr.', 'Er freut sich auf dich.', 'Es freut uns alle.']).data.inflections).toEqual([{ prompt: 'freuen', reflexive: true }])
  })
})

describe('an old spelling', () => {
  const words = [entry('Hund', 'noun'), entry('dass', 'conj'), entry('groß', 'adj', { positive: ['großer', 'großes'] }), entry('Maß', 'noun'), entry('Masse', 'noun', { 'nominative plural': ['Massen'] }), entry('Grosses', 'name'), { ...entry('daß', 'unknown'), senses: [{}], tags: ['alt-of', 'no-gloss', 'obsolete'] }]
  const dogs: [string, string, string] = ['Der Hund bellt sehr laut.', 'Wir haben einen Hund.', 'Dieser Hund ist lieb.']

  it('keeps its sentence out, the Swiss one too', () => {
    const texts = ['Ich weiß, daß der Hund bellt.', 'Der Hund ist gross.', 'Ein grosser Hund kommt.', 'Ich weiß, dass der Hund schläft.', 'Der Hund ist groß.', 'Eine Masse, ein Hund, ein Maß.', 'Der Hund hat Großes vor.']
    expect(kept(['Hund'], words, dogs, texts)).toEqual(texts.slice(3))
  })
})

describe('a Swiss spelling that is also a form of a rare word', () => {
  it('keeps its sentence out, if the vocabulary has the word it is a spelling of', () => {
    const words = [entry('Hund', 'noun'), entry('Straße', 'noun'), entry('Strass', 'noun', { 'nominative plural': ['die Strasse'] }), entry('Buße', 'noun'), entry('Bus', 'noun', { 'nominative plural': ['die Busse'] })]
    const texts = ['Der Hund läuft auf die Strasse.', 'Der Hund bellt die Busse an.']
    expect(kept(['Hund', 'Straße', 'Bus', 'Buße'], words, ['Der Hund bellt sehr laut.', 'Wir haben einen Hund.', 'Dieser Hund ist lieb.'], texts)).toEqual([texts[1]])
  })
})

describe('the word family', () => {
  const books: [string, string, string] = ['Das Buch ist sehr spannend.', 'Ich lese ein Buch.', 'Er kauft das Buch nicht.']
  const Buch = entry('Buch', 'noun', { 'nominative plural': ['die Bücher'] })

  it('is another word with the answer’s stem, umlauts aside', () => {
    expect(kept(['Buch'], [Buch], books, ['Ein Wörterbuch ist ein Buch.', 'Das Buch hat die Bücherei.', 'Das Buch der Bücher liegt hier.', 'Das Buch ist rot.'])).toEqual(['Das Buch der Bücher liegt hier.', 'Das Buch ist rot.'])
  })

  it('is a word of five letters or more whose stem the answer has', () => {
    const sure: [string, string, string] = ['Das war ein großer Misserfolg.', 'Der Misserfolg tat ihm weh.', 'Sie fürchtet jeden Misserfolg.']
    expect(kept(['Misserfolg'], [entry('Misserfolg', 'noun')], sure, ['Misserfolg kommt vor den Erfolgen.', 'Ein Misserfolg folgt dem anderen.'])).toEqual(['Ein Misserfolg folgt dem anderen.'])
  })

  it('is a word that the export relates to the answer', () => {
    expect(kept(['Buch'], [{ ...Buch, related: [{ word: 'lesen' }] }, entry('lesen', 'verb', { present: ['liest'] })], ['Das Buch ist sehr spannend.', 'Dort liegt ein Buch.', 'Er kauft das Buch nicht.'], ['Er liest gern ein Buch.'])).toEqual([])
  })

  it('has no part of the answer’s own spelling', () => {
    expect(make(['T-Shirt'], [entry('T-Shirt', 'noun')], ['Das T-Shirt ist rot.', 'Er kauft ein T-Shirt.', 'Wo ist mein T-Shirt?']).items).toHaveLength(1)
  })

  it('has no function word, and no part of the split verb itself', () => {
    const vorstellen = entry('vorstellen', 'verb', { present: ['stelle vor', 'stellt vor'], 'participle-2': ['vorgestellt'] })
    expect(make(['vorstellen'], [vorstellen], ['Ich stelle euch meinen Freund vor.', 'Er stellt sich allen vor.', 'Sie hat ihn mir vorgestellt.']).items).toHaveLength(1)
    const einig = entry('einig', 'adj')
    const sure: [string, string, string] = ['Wir sind uns längst einig.', 'Sie waren sich nie einig.', 'Darin sind alle einig.']
    expect(kept(['einig'], [einig, entry('einige', 'pron')], sure, ['Nur einige sind sich einig.'])).toEqual(['Nur einige sind sich einig.'])
  })
})

describe('a crude or grim word', () => {
  it('keeps its sentence out where it is split too', () => {
    const umbringen = entry('umbringen', 'verb', { present: ['bringe um'] })
    const cats: [string, string, string] = ['Die Katze schläft sehr viel.', 'Ich sehe eine Katze.', 'Diese Katze ist lieb.']
    expect(kept(['Katze'], [entry('Katze', 'noun'), umbringen], cats, ['Ich bringe die Katze um.', 'Ich bringe die Katze heim.'], ['umbring*'])).toEqual(['Ich bringe die Katze heim.'])
  })
})

describe('the German list of crude and grim words', () => {
  const isCrude = crudeTest(parseList(readFileSync('lists/de/vocabulary/word-quiz-crude-words.txt', 'utf8')), germanWordLanguage.sentences!)

  it('has them in their forms and compounds, and not ordinary death nor words that only look alike', () => {
    for (const word of ['scheiße', 'beschissen', 'ermordet', 'selbstmord', 'mörder', 'tötete', 'vergewaltigt', 'folterte', 'terroristen', 'nazis', 'leichen', 'sexuell']) expect(isCrude(word), word).toBe(true)
    for (const word of ['sterben', 'tod', 'tot', 'gestorben', 'folge', 'folgte', 'leicht', 'leichter', 'sechs', 'modern', 'nation', 'arsenal', 'getöse', 'hingen']) expect(isCrude(word), word).toBe(false)
  })
})
