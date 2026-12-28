import { describe, expect, it } from 'vitest'
import { germanWordRules } from '../word/word-rules.de'
import { partsOf, textOf, type BlankedWord } from './plain-sentence-rules'
import { germanSentenceRules, splitsIn } from './sentence-rules.de'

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

  it('may be looked for across the words that end a clause', () => {
    const aussehen = { prefix: 'aus', forms: ['sieht'] }
    const text = 'Er sieht wie ein Arzt aus.'
    expect(splitsIn(text, aussehen)).toEqual([])
    expect(splitsIn(text, aussehen, { acrossWords: true })).toHaveLength(1)
  })
})
