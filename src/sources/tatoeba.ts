import type { Credits, LinkedText, Source } from './source'
import { dewiktionary } from './dewiktionary'
import { SYN2020 } from './syn2020'
import { ENGLISH_WIKTIONARY_URL, wiktionary } from './wiktionary'

const url = 'https://tatoeba.org/'
const license = { name: 'CC BY 2.0 FR', url: 'https://creativecommons.org/licenses/by/2.0/fr/' }
const licenceLink = { text: license.name, url: license.url }
const wiktionaryLicenceLink = { text: wiktionary.license!.name, url: wiktionary.license!.url }

const czechSentencesCredits: Credits = {
  en: [
    'The sentences were taken from ',
    { text: 'Tatoeba', url },
    ', ',
    licenceLink,
    ', each credited to the member named with it, and with a word blanked. The word forms and synonyms were taken from ',
    { text: 'Wikislovník', url: wiktionary.url },
    ', ',
    wiktionaryLicenceLink,
    ', and the aspect partners from the ',
    { text: 'English Wiktionary', url: ENGLISH_WIKTIONARY_URL },
    ', ',
    wiktionaryLicenceLink,
    '. How common a word is follows the ',
    SYN2020,
    ' corpus.',
  ],
  cs: [
    'Věty byly převzaty z ',
    { text: 'Tatoeby', url },
    ', ',
    licenceLink,
    '; u každé je uveden člen, kterému patří, a jedno slovo je v ní vynechané. Tvary slov a synonyma byly převzaty z ',
    { text: 'Wikislovníku', url: wiktionary.url },
    ', ',
    wiktionaryLicenceLink,
    ', a vidové protějšky z ',
    { text: 'anglického Wikislovníku', url: ENGLISH_WIKTIONARY_URL },
    ', ',
    wiktionaryLicenceLink,
    '. Četnost slov vychází z korpusu ',
    SYN2020,
    '.',
  ],
  de: [
    'Die Sätze stammen von ',
    { text: 'Tatoeba', url },
    ', ',
    licenceLink,
    '; bei jedem ist das Mitglied genannt, dem er gehört, und ein Wort ist durch eine Lücke ersetzt. Die Wortformen und Synonyme stammen aus dem ',
    { text: 'Wikislovník', url: wiktionary.url },
    ', ',
    wiktionaryLicenceLink,
    ', und die Aspektpartner aus dem ',
    { text: 'englischsprachigen Wiktionary', url: ENGLISH_WIKTIONARY_URL },
    ', ',
    wiktionaryLicenceLink,
    '. Wie häufig ein Wort ist, richtet sich nach dem Korpus ',
    SYN2020,
    '.',
  ],
}

const dewiktionaryLink = (text: string) => ({ text, url: dewiktionary.url })
const dewiktionaryLicenceLink = { text: dewiktionary.license!.name, url: dewiktionary.license!.url }

const germanSentencesCredits: Credits = {
  en: [
    'The sentences were taken from ',
    { text: 'Tatoeba', url },
    ', ',
    licenceLink,
    ', each credited to the member named with it, and with a word blanked. The word forms, genders and synonyms were taken from ',
    dewiktionaryLink('Deutsches Wiktionary'),
    ', ',
    dewiktionaryLicenceLink,
    '.',
  ],
  cs: [
    'Věty byly převzaty z ',
    { text: 'Tatoeby', url },
    ', ',
    licenceLink,
    '; u každé je uveden člen, kterému patří, a jedno slovo je v ní vynechané. Tvary slov, rody a synonyma byly převzaty z ',
    dewiktionaryLink('německého Wikislovníku'),
    ', ',
    dewiktionaryLicenceLink,
    '.',
  ],
  de: [
    'Die Sätze stammen von ',
    { text: 'Tatoeba', url },
    ', ',
    licenceLink,
    '; bei jedem ist das Mitglied genannt, dem er gehört, und ein Wort ist durch eine Lücke ersetzt. Die Wortformen, Genera und Synonyme stammen aus dem ',
    dewiktionaryLink('deutschsprachigen Wiktionary'),
    ', ',
    dewiktionaryLicenceLink,
    '.',
  ],
}

const terms: LinkedText = {
  en: ['The sentences were taken from ', { text: 'Tatoeba', url }, '. Each belongs to the member named with it, and is under ', licenceLink, '.'],
  cs: ['Věty byly převzaty z ', { text: 'Tatoeby', url }, '. Každá patří členovi, který je u ní uveden, a je pod licencí ', licenceLink, '.'],
  de: ['Die Sätze stammen von ', { text: 'Tatoeba', url }, '. Jeder gehört dem Mitglied, das bei ihm genannt ist, und steht unter ', licenceLink, '.'],
}

/**
 * Tatoeba, a collection of sentences that anyone may add to: hence `unverified`. Its datasets are joined, from its sentences
 * and the facts of the language's Wiktionary; a command makes the files of both from published exports (scripts/make-word-quizzes.ts).
 */
export const tatoeba: Source = {
  id: 'tatoeba',
  name: 'Tatoeba',
  url,
  trust: 'unverified',
  license,
  terms,
  provides: [
    { language: 'cs', quizType: 'word-from-sentences', delivery: { kind: 'joined' }, manual: true, credits: czechSentencesCredits },
    { language: 'de', quizType: 'word-from-sentences', delivery: { kind: 'joined' }, manual: true, credits: germanSentencesCredits },
  ],
}
