import { describe, expect, it } from 'vitest'
import type { NounFacts } from '../word/nouns'
import { germanWordRules } from '../word/word-rules.de'
import type { ExampleSentence, SentenceWord } from './items'
import { SentencesPage } from './page'
import { germanSentenceRules } from './sentence-rules.de'

/** Invented words' data: real German words, with sentences, ids and authors made up. */
const word = (prompt: string, texts: string[], facts: Partial<SentenceWord> = {}): SentenceWord => ({
  prompt,
  sourceUrl: `https://de.wiktionary.org/wiki/${encodeURIComponent(prompt)}`,
  partsOfSpeech: ['noun'],
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0,
  synonymAndPartnerForms: {},
  sentences: texts.map((text, i): ExampleSentence => ({ id: 101 + i, author: `mitglied${i + 1}`, text })),
  ...facts,
})

const masculine: NounFacts = { genders: ['masculine'] }
const junge = (...texts: string[]) =>
  word('Junge', texts, { nouns: [masculine], forms: ['Jungen', 'Jungs'], inflection: { pluralOnly: ['Jungs'] }, synonyms: ['Knabe'], synonymAndPartnerForms: { Knabe: ['Knaben'] } })
const haus = (...texts: string[]) => word('Haus', texts, { nouns: [{ genders: ['neuter'] }], forms: ['Hauses', 'Häuser', 'Häusern'], inflection: { pluralOnly: ['Häuser', 'Häusern'] } })
const eltern = word('Eltern', ['Meine Eltern schlafen.', 'Ich danke den Eltern.', 'Eltern haben es schwer.'], { nouns: [{ genders: [], noSingular: true }] })
const erwachsener = (...texts: string[]) =>
  word('Erwachsener', texts, {
    nouns: [{ genders: ['masculine'], afterDefiniteArticle: { form: 'Erwachsene', genders: ['masculine', 'feminine'] } }],
    forms: ['Erwachsene', 'Erwachsenen', 'Erwachsenem'],
  })
const anrufen = word('anrufen', ['Ich rufe dich morgen an.', 'Er hat mich angerufen.', 'Willst du sie anrufen?', 'Du rufst nie an.'], {
  partsOfSpeech: ['verb'],
  forms: ['anrufe', 'angerufen'],
  inflection: { separable: { prefix: 'an', forms: ['rufe', 'rufst', 'ruf'] } },
  synonyms: ['durchklingeln'],
  synonymAndPartnerForms: { durchklingeln: ['durchgeklingelt', 'klingle durch'] },
})
const freuen = word('freuen', ['Ich freue mich sehr.', 'Er freut sich auch.', 'Wir freuen uns alle.'], { partsOfSpeech: ['verb'], forms: ['freue', 'freut'], inflection: { reflexive: true } })

function pageOf(item: SentenceWord) {
  const page = new SentencesPage({ items: [item], settings: { get: () => undefined, set: () => {} }, record: () => {}, random: () => 0, rules: germanWordRules, sentenceRules: germanSentenceRules })
  page.start()
  return page
}
const shown = (page: SentencesPage) => page.sentences.map(({ pieces }) => pieces.map(({ text, isAnswer }) => (isAnswer ? `[${text}]` : text)).join(''))
/** What the page makes of each of `typed`, in a round of its own with the first three sentences. */
const checks = (item: SentenceWord, ...typed: string[]) =>
  Object.fromEntries(
    typed.map((text) => {
      const page = pageOf(item)
      page.check(text)
      return [text, page.near?.kind ?? page.state]
    }),
  )
/** The same result for all of `typed`. */
const all = (result: string, ...typed: string[]) => Object.fromEntries(typed.map((text) => [text, result]))

describe('a separable verb', () => {
  it('has two blanks where it is split, and both parts are marked after the check', () => {
    const page = pageOf(anrufen)
    expect(shown(page)).toEqual(['Ich [___] dich morgen [___].', 'Er hat mich [___].', 'Willst du sie [___]?'])
    page.check('anrufen')
    expect(shown(page)[0]).toBe('Ich [rufe] dich morgen [an].')
  })

  it('gives neither the word nor the id of a sentence away before the check', () => {
    const page = pageOf(anrufen)
    expect(JSON.stringify(page.sentences)).not.toMatch(/ruf|\ban\b|"id"|http/)
    expect(page.answer).toBeUndefined()
  })

  it('is right in the dictionary form and as it is on the page, whole or split', () => {
    const typed = ['anrufen', 'rufe an', 'Rufe  An', 'angerufen']
    expect(checks(anrufen, ...typed)).toEqual(all('correct', ...typed))
  })

  it('is a near answer without its separable prefix, which alone is wrong', () => {
    expect(checks(anrufen, 'rufe', 'Rufst', 'an')).toEqual({ rufe: 'missing-separable-prefix', Rufst: 'missing-separable-prefix', an: 'wrong' })
  })

  it('is another form where none of the three sentences has it so', () => {
    expect(checks(anrufen, 'rufst an', 'anrufe')).toEqual(all('other-form', 'rufst an', 'anrufe'))
  })

  it('has synonyms that may be split too', () => {
    const typed = ['durchklingeln', 'durchgeklingelt', 'klingle durch']
    expect(checks(anrufen, ...typed)).toEqual(all('synonym', ...typed))
  })
})

describe('a reflexive verb', () => {
  it('is as right with its pronoun as without it, and another verb is not', () => {
    expect(checks(freuen, 'freuen', 'sich freuen', 'freut')).toEqual(all('correct', 'freuen', 'sich freuen', 'freut'))
    expect(checks(anrufen, 'sich anrufen')).toEqual({ 'sich anrufen': 'wrong' })
  })
})

describe('a noun', () => {
  const withDem = junge('Der Junge lacht.', 'Ich helfe dem Jungen.', 'Ein Junge weint.')
  const withoutDem = junge('Der Junge lacht.', 'Ich sehe den Jungen.', 'Ein Junge weint.')

  it('is right with no article and with a nominative one of its gender', () => {
    const typed = ['Junge', 'junge', 'der Junge', 'ein Junge', 'Jungen']
    expect(checks(withDem, ...typed)).toEqual(all('correct', ...typed))
  })

  it('is wrong with an article of another gender', () => {
    expect(checks(withDem, 'das Junge', 'eine Junge', 'die Junge')).toEqual(all('wrong', 'das Junge', 'eine Junge', 'die Junge'))
  })

  it('is right with another article only as a sentence on the page uses it: with the form there and with the dictionary form', () => {
    expect(checks(withDem, 'dem Jungen', 'dem Junge')).toEqual(all('correct', 'dem Jungen', 'dem Junge'))
    expect(checks(withoutDem, 'dem Jungen', 'dem Junge')).toEqual(all('wrong', 'dem Jungen', 'dem Junge'))
  })

  it.each(['dem kleinen Jungen', 'dem sehr kleinen, alten Jungen', 'dem kleinen und lauten Jungen', 'Dem kleinen Jungen'])('has the article before its adjectives: %s', (phrase) => {
    expect(checks(junge(`${phrase} helfe ich.`, 'Jungen lachen.', 'Jungen weinen.'), 'dem Junge')).toEqual({ 'dem Junge': 'correct' })
  })

  it.each(['Ich helfe dem in Jungen Verliebten.', 'Wem? Dem! Jungen lachen.', 'Dem keine Jungen helfen.', 'Dem haben Jungen geholfen.', 'Mit dem Hund Jungen suchen.'])(
    'has none where something else stands between: %s',
    (text) => expect(checks(junge(text, 'Jungen lachen.', 'Jungen weinen.'), 'dem Junge')).toEqual({ 'dem Junge': 'wrong' }),
  )

  it('takes an article that is used with a plural with that plural only', () => {
    const plural = haus('Das Dach der Häuser ist rot.', 'Haus für Haus.', 'Ein Haus brennt.')
    expect(checks(plural, 'der Häuser', 'der Haus', 'das Haus', 'die Häuser')).toEqual({ 'der Häuser': 'correct', 'der Haus': 'wrong', 'das Haus': 'correct', 'die Häuser': 'other-form' })
    expect(checks(junge('Die Jungen lachen.', 'Jungen lachen.', 'Jungen weinen.'), 'die Jungen', 'die Junge')).toEqual({ 'die Jungen': 'correct', 'die Junge': 'wrong' })
  })

  it('reads an article and a form that could be either as a singular', () => {
    expect(checks(junge('Ich gebe es den Jungen.', 'Jungen lachen.', 'Jungen weinen.'), 'den Junge')).toEqual({ 'den Junge': 'correct' })
  })

  it('has no article that cannot be its own', () => {
    expect(checks(haus('Der baute Haus und Hof.', 'Die Haus und Hof verloren, weinen.', 'Haus für Haus.'), 'der Haus')).toEqual({ 'der Haus': 'wrong' })
  })

  it('takes the articles of any of its genders', () => {
    const band = word('Band', ['Das Band ist rot.', 'Sie spielt in der Band.', 'Der Band ist dick.'], { nouns: [{ genders: ['neuter'] }, { genders: ['masculine'] }, { genders: ['feminine'] }] })
    const typed = ['Band', 'das Band', 'der Band', 'die Band', 'ein Band', 'eine Band']
    expect(checks(band, ...typed)).toEqual(all('correct', ...typed))
    expect(checks(band, 'dem Band')).toEqual({ 'dem Band': 'wrong' })
  })

  it('without a singular is right with and without the plural’s article', () => {
    expect(checks(eltern, 'Eltern', 'die Eltern', 'den Eltern', 'der Eltern', 'ein Eltern')).toEqual({ ...all('correct', 'Eltern', 'die Eltern', 'den Eltern'), ...all('wrong', 'der Eltern', 'ein Eltern') })
  })

  it('that is an adjective has the ending that goes with the article', () => {
    const texts = ['Er hilft einem Erwachsenen.', 'Mit dem Erwachsenen redet er.', 'Ein Erwachsener kommt.']
    const typed = ['Erwachsener', 'ein Erwachsener', 'der Erwachsene', 'die Erwachsene', 'eine Erwachsene', 'dem Erwachsenen', 'dem Erwachsene', 'dem Erwachsener', 'Erwachsenen']
    expect(checks(erwachsener(...texts), ...typed)).toEqual(all('correct', ...typed))
    expect(checks(erwachsener(...texts), 'der Erwachsener', 'das Erwachsene', 'des Erwachsenen', 'Erwachsene')).toEqual({ ...all('wrong', 'der Erwachsener', 'das Erwachsene', 'des Erwachsenen'), Erwachsene: 'other-form' })
  })

  it('has as near answers its other forms, and synonyms in any form and with any article', () => {
    const typed = ['Knabe', 'Knaben', 'das Knabe', 'dem Knaben', 'eines Knaben']
    expect(checks(withDem, ...typed)).toEqual(all('synonym', ...typed))
    expect(checks(withDem, 'Jungs', 'die Jungs')).toEqual(all('other-form', 'Jungs', 'die Jungs'))
  })

  it('is shown with its definite article after the check', () => {
    const page = pageOf(withDem)
    expect(page.answerLine).toBeUndefined()
    page.check('Junge')
    expect(page.answerLine).toEqual({ text: 'der Junge', noSingular: false })
  })
})

describe('an adjective with a capital between the article and the noun', () => {
  const krieg = (...texts: string[]) => word('Weltkrieg', texts, { nouns: [masculine], forms: ['Weltkriege'], inflection: { pluralOnly: ['Weltkriege'] } })

  it('is one if its ending and the noun agree with the article', () => {
    expect(checks(krieg('Er starb nach dem Zweiten Weltkrieg.', 'Der Weltkrieg endete.', 'Ein Weltkrieg droht.'), 'dem Weltkrieg')).toEqual(all('correct', 'dem Weltkrieg'))
    expect(checks(krieg('Sie nannte der Alten Weltkrieg.', 'Der Weltkrieg endete.', 'Ein Weltkrieg droht.'), 'dem Weltkrieg')).toEqual(all('wrong', 'dem Weltkrieg'))
  })

  it('is none if it is another noun', () => {
    expect(checks(krieg('Er gab dem Mann Weltkrieg zu lesen.', 'Der Weltkrieg endete.', 'Ein Weltkrieg droht.'), 'dem Weltkrieg')).toEqual(all('wrong', 'dem Weltkrieg'))
  })
})
