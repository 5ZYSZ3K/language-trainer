import type { ExampleSentence, SentenceWord } from './items'

/** The items the tests of this quiz use. Their sentences, ids and authors are invented. */

const word = (prompt: string, texts: string[], facts: Partial<SentenceWord> = {}): SentenceWord => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${encodeURIComponent(prompt)}`,
  partsOfSpeech: ['noun'],
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0,
  synonymAndPartnerForms: {},
  sentences: texts.map((text, i): ExampleSentence => ({ id: 101 + i, author: `autor${i + 1}`, text })),
  ...facts,
})

/** A noun with five sentences, two forms in the second one. Only the first three have `vůz`, `vozu`, `vozem` and `vozy`. */
export const vůz = word(
  'vůz',
  ['Vůz stojí před domem.', 'Vedle vozu stojí další vozy.', 'Přijel svým novým vozem.', 'O tom voze nic nevím.', 'Do vozů nastoupili lidé.'],
  { forms: ['vozu', 'vozem', 'voze', 'vozy', 'vozů'], synonyms: ['auto', 'vozidlo'], synonymAndPartnerForms: { auto: ['auta', 'autem'] } },
)

/** A reflexive verb, whose synonym is one too. */
export const bátSe = word('bát se', ['Pes se bojí hromu.', 'Vždycky jsem se bál tmy.', 'Nemusíš se vůbec bát.'], {
  partsOfSpeech: ['verb'],
  forms: ['bojím', 'bojí', 'bál', 'bála'],
  synonyms: ['obávat se'],
  synonymAndPartnerForms: { 'obávat se': ['obávám'] },
})

/** A verb with an aspect partner. */
export const koupit = word('koupit', ['Chci si koupit kolo.', 'Koupil jsem nový stůl.', 'Koupíš mi ten dárek?'], {
  partsOfSpeech: ['verb'],
  forms: ['koupil', 'koupíš', 'koupíme'],
  aspectPartners: ['kupovat'],
  synonymAndPartnerForms: { kupovat: ['kupuji', 'kupoval'] },
})
