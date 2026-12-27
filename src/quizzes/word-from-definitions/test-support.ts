import type { DefinedWord, Meaning, Reflexive } from './items'

/** The items the tests of this quiz use. Their definitions are invented. */

const word = (prompt: string, meanings: Meaning[], facts: Partial<DefinedWord> = {}): DefinedWord => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${encodeURIComponent(prompt)}`,
  partsOfSpeech: ['noun'],
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0,
  meanings,
  ...facts,
})

/** A noun and a verb: two meanings of the noun, one of them out of use, and one of the verb, with a note and a form of the word. */
export const kout = word(
  'kout',
  [
    { partOfSpeech: 'noun', text: 'místo, kde se stýkají dvě stěny' },
    { partOfSpeech: 'verb', note: '(kout + akuzativ)', text: 'tvarovat žhavý kov kováním' },
    { partOfSpeech: 'noun', text: 'odlehlá krajina', outOfUse: ['archaic'] },
  ],
  { partsOfSpeech: ['noun', 'verb'], forms: ['koutu', 'kovat'], furtherForms: ['kováním'] },
)

/** A noun with a meaning more than the page shows at first, and one more. */
export const hlava = word(
  'hlava',
  ['část těla', 'přední konec', 'vedoucí osoba', 'rozum', 'část knihy', 'horní část hřebíku', 'jeden kus dobytka'].map((text) => ({ partOfSpeech: 'noun', text })),
)

export const maminka = word('maminka', [{ partOfSpeech: 'noun', text: 'žena, která má dítě' }], { forms: ['maminky'], synonyms: ['matka'] })

/** A German verb with a meaning of each kind: only reflexive, reflexive or not, and not reflexive. */
export const freuen = word(
  'freuen',
  (
    [
      ['Freude empfinden', 'only'],
      ['froh sein oder jemanden froh machen', 'optional'],
      ['jemandem gefallen, wie man sich freut', undefined],
    ] satisfies [string, Reflexive | undefined][]
  ).map(([text, reflexive]) => ({ partOfSpeech: 'verb', text, ...(reflexive && { reflexive }) })),
  { partsOfSpeech: ['verb'], forms: ['freut'] },
)

/** German nouns of invented entries: two of different genders, one of which has a secondary one, and a noun of one gender. */
export const keks = word(
  'Keks',
  [
    { partOfSpeech: 'noun', text: 'ein Gebäck', genders: ['masculine', 'neuter'] },
    { partOfSpeech: 'noun', text: 'der Kopf', genders: ['masculine'] },
  ],
  { nouns: [{ genders: ['masculine', 'neuter'] }, { genders: ['masculine'] }], forms: ['Kekse'] },
)
export const haus = word('Haus', [{ partOfSpeech: 'noun', text: 'ein Gebäude zum Wohnen' }], { nouns: [{ genders: ['neuter'] }], forms: ['Häuser'] })

/** A German word whose meanings refer to each other by their positions: a noun and a verb in turn, and more than the page shows at first. */
export const bau = word(
  'Bau',
  [
    { partOfSpeech: 'verb', text: 'etwas errichten' },
    { partOfSpeech: 'noun', text: 'Ergebnis von [1], ein Bau wie [3]' },
    { partOfSpeech: 'noun', text: 'Teil des unter [2] beschriebenen Baus' },
    { partOfSpeech: 'noun', text: 'Höhle eines Tiers' },
    { partOfSpeech: 'noun', text: 'Gegenstück zu [7]' },
    { partOfSpeech: 'noun', text: 'Haft in der Kaserne' },
    { partOfSpeech: 'noun', text: 'Art, wie [2] gemacht ist' },
  ],
  { partsOfSpeech: ['noun', 'verb'], forms: ['Baus'] },
)
