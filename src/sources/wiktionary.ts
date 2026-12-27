import type { Credits, LinkedText, Source } from './source'
import { SYN2020 } from './syn2020'

const url = 'https://cs.wiktionary.org/'
const license = { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const licenceLink = { text: license.name, url: license.url }

/** The English Wiktionary is no source of its own: only the verbs' aspect partners come from it, under the same licence. */
export const ENGLISH_WIKTIONARY_URL = 'https://en.wiktionary.org/'

const definitionsCredits: Credits = {
  en: [
    'The definitions were taken from ',
    { text: 'Wikislovník', url },
    ', ',
    licenceLink,
    ': selected, shortened, and with words blanked. The aspect partners were taken from the ',
    { text: 'English Wiktionary', url: ENGLISH_WIKTIONARY_URL },
    ', ',
    licenceLink,
    '. How common a word is follows the ',
    SYN2020,
    ' corpus.',
  ],
  cs: [
    'Definice byly převzaty z ',
    { text: 'Wikislovníku', url },
    ', ',
    licenceLink,
    ': jsou vybrané, zkrácené a některá slova jsou v nich vynechaná. Vidové protějšky byly převzaty z ',
    { text: 'anglického Wikislovníku', url: ENGLISH_WIKTIONARY_URL },
    ', ',
    licenceLink,
    '. Četnost slov vychází z korpusu ',
    SYN2020,
    '.',
  ],
  de: [
    'Die Definitionen stammen aus dem ',
    { text: 'Wikislovník', url },
    ', ',
    licenceLink,
    ': Sie sind ausgewählt und gekürzt, und einzelne Wörter sind durch Lücken ersetzt. Die Aspektpartner stammen aus dem ',
    { text: 'englischsprachigen Wiktionary', url: ENGLISH_WIKTIONARY_URL },
    ', ',
    licenceLink,
    '. Wie häufig ein Wort ist, richtet sich nach dem Korpus ',
    SYN2020,
    '.',
  ],
}

const terms: LinkedText = {
  en: [
    'The definitions, word forms and synonyms were taken from ',
    { text: 'Wikislovník', url },
    ' and the aspect partners from the ',
    { text: 'English Wiktionary', url: ENGLISH_WIKTIONARY_URL },
    ', by the authors named in the history of each entry, and changed. This data, as changed, is under ',
    licenceLink,
    '.',
  ],
  cs: [
    'Definice, tvary slov a synonyma byly převzaty z ',
    { text: 'Wikislovníku', url },
    ' a vidové protějšky z ',
    { text: 'anglického Wikislovníku', url: ENGLISH_WIKTIONARY_URL },
    ', jejichž autoři jsou uvedeni v historii hesel, a byly upraveny. Tato upravená data jsou pod licencí ',
    licenceLink,
    '.',
  ],
  de: [
    'Die Definitionen, Wortformen und Synonyme stammen aus dem ',
    { text: 'Wikislovník', url },
    ' und die Aspektpartner aus dem ',
    { text: 'englischsprachigen Wiktionary', url: ENGLISH_WIKTIONARY_URL },
    ', deren Autoren in der Versionsgeschichte der Einträge genannt sind, und wurden bearbeitet. Die bearbeiteten Daten stehen unter ',
    licenceLink,
    '.',
  ],
}

/**
 * The Czech Wiktionary, which anyone may edit: hence `unverified`. No adapter fetches its pages: a command makes
 * its join files from published exports (scripts/make-word-quizzes.ts). Its own dataset is joined from them, and words
 * from sentences takes its facts from them too.
 */
export const wiktionary: Source = {
  id: 'wiktionary',
  name: 'Wikislovník',
  url,
  trust: 'unverified',
  license,
  terms,
  provides: [{ language: 'cs', quizType: 'word-from-definitions', delivery: { kind: 'joined' }, manual: true, credits: definitionsCredits }],
}
