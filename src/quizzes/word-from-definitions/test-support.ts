import type { DefinedWord, Meaning } from './items'

/** The items the tests of this quiz use. Their definitions are invented. */

const word = (prompt: string, meanings: Meaning[], facts: Partial<DefinedWord> = {}): DefinedWord => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${encodeURIComponent(prompt)}`,
  partsOfSpeech: ['noun'],
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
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
