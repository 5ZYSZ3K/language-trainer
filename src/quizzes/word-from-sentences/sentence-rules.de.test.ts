import { describe, expect, it } from 'vitest'
import { germanWordRules } from '../word/word-rules.de'
import { partsOf, textOf, type BlankedWord } from './plain-sentence-rules'
import { germanSentenceRules, possibleSplitsIn } from './sentence-rules.de'

const anrufen: BlankedWord = { prompt: 'anrufen', forms: ['anrufe', 'anruft', 'angerufen'], inflection: { separable: { prefix: 'an', forms: ['rufe', 'ruf', 'ruft', 'rief'] } } }
const beobachten: BlankedWord = { prompt: 'beobachten', forms: ['beobachtet', 'beobachtete'] }
const Arbeit: BlankedWord = { prompt: 'Arbeit', forms: ['Arbeiten'] }

const hidden = (word: BlankedWord, text: string) => germanSentenceRules.blanksIn(word, text, germanWordRules).map((blank) => textOf(blank, text))

describe('the blanks of a German sentence', () => {
  it('go by capitals within a sentence', () => {
    expect(hidden(beobachten, 'Beim Beobachten der Vögel beobachtet er auch uns.')).toEqual(['beobachtet'])
    expect(hidden(Arbeit, 'Wir arbeiten, denn die Arbeit ruft.')).toEqual(['Arbeit'])
  })

  it('do not go by the capital of a word that begins a sentence', () => {
    for (const text of ['Beobachten ist alles.', 'Na und? Beobachten!', 'Er sagt: „Beobachten hilft.“', 'Also… Beobachten wir es.']) expect(hidden(beobachten, text), text).toEqual(['Beobachten'])
  })

  it('are two parts of one blank where a separable verb is split', () => {
    const text = 'Ich rufe dich morgen an.'
    const blanks = germanSentenceRules.blanksIn(anrufen, text, germanWordRules)
    expect(blanks).toHaveLength(1)
    expect(partsOf(blanks).map(([start, end]) => text.slice(start, end))).toEqual(['rufe', 'an'])
    expect(hidden(anrufen, text)).toEqual(['rufe an'])
    expect(hidden(anrufen, 'Ruf mich an, wenn er dich anruft!')).toEqual(['Ruf an', 'anruft'])
  })

  it('need the separable prefix as the last word of the same clause', () => {
    for (const text of ['Ich rufe den Hund.', 'Ich rufe an der Tür nach ihm.', 'Ich rufe ihn, er zieht sich an.', 'Ich rufe ihn und er zieht sich an.', 'Der Ruf kommt an.']) expect(hidden(anrufen, text), text).toEqual([])
    for (const text of ['Ich rufe dich an und komme.', 'Er rief öfter an als du.', 'Er rief „Oma“ an.']) expect(hidden(anrufen, text), text).toHaveLength(1)
  })

  it('take no part of a pair for a separable prefix', () => {
    const abrufen: BlankedWord = { prompt: 'abrufen', forms: [], inflection: { separable: { prefix: 'ab', forms: ['ruft'] } } }
    expect(hidden(abrufen, 'Er ruft ab und zu an.')).toEqual([])
    expect(hidden(abrufen, 'Er ruft die Daten ab und geht.')).toEqual(['ruft ab'])
  })
})

describe('the words that may be of a split verb', () => {
  const of = (text: string) => possibleSplitsIn(text, (form, prefix) => ['sieht aus', 'zieht vor', 'brannte ab'].includes(`${form} ${prefix}`)).map((start) => /^\S+/.exec(text.slice(start))![0])

  it('are found past the words that end a clause, and before `zu`', () => {
    expect(of('Er sieht wie ein Arzt aus.')).toEqual(['sieht'])
    expect(of('Sie zieht es vor zu gehen.')).toEqual(['zieht'])
    expect(of('Das Haus brannte ab und stürzte ein.')).toEqual(['brannte'])
    expect(of('Er sieht, wie es ausgeht.')).toEqual([])
    expect(of('Das Haus brannte, ab da war alles neu.')).toEqual([])
  })
})
