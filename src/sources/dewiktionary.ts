import type { Credits, LinkedText, Source } from './source'

const url = 'https://de.wiktionary.org/'
const license = { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const licenceLink = { text: license.name, url: license.url }

const definitionsCredits: Credits = {
  en: ['The definitions were taken from ', { text: 'Deutsches Wiktionary', url }, ', ', licenceLink, ': selected, shortened, and with words blanked.'],
  cs: [
    'Definice byly převzaty z ',
    { text: 'německého Wikislovníku', url },
    ', ',
    licenceLink,
    ': jsou vybrané, zkrácené a některá slova jsou v nich vynechaná.',
  ],
  de: [
    'Die Definitionen stammen aus dem ',
    { text: 'deutschsprachigen Wiktionary', url },
    ', ',
    licenceLink,
    ': Sie sind ausgewählt und gekürzt, und einzelne Wörter sind durch Lücken ersetzt.',
  ],
}

const terms: LinkedText = {
  en: [
    'The definitions, word forms and synonyms were taken from ',
    { text: 'Deutsches Wiktionary', url },
    ', the German Wiktionary, by the authors named in the history of each entry, and changed. This data, as changed, is under ',
    licenceLink,
    '.',
  ],
  cs: [
    'Definice, tvary slov a synonyma byly převzaty z ',
    { text: 'německého Wikislovníku', url },
    ', jehož autoři jsou uvedeni v historii hesel, a byly upraveny. Tato upravená data jsou pod licencí ',
    licenceLink,
    '.',
  ],
  de: [
    'Die Definitionen, Wortformen und Synonyme stammen aus dem ',
    { text: 'deutschsprachigen Wiktionary', url },
    ', dessen Autoren in der Versionsgeschichte der Einträge genannt sind, und wurden bearbeitet. Die bearbeiteten Daten stehen unter ',
    licenceLink,
    '.',
  ],
}

/**
 * The German Wiktionary, which anyone may edit: hence `unverified`. It is a source of its own, apart from Wikislovník: another
 * edition, by other authors. No adapter fetches its pages: a command makes its join files from a published export
 * (scripts/make-word-quizzes.ts).
 */
export const dewiktionary: Source = {
  id: 'dewiktionary',
  name: 'Deutsches Wiktionary',
  url,
  trust: 'unverified',
  license,
  terms,
  provides: [{ language: 'de', quizType: 'word-from-definitions', delivery: { kind: 'joined' }, manual: true, credits: definitionsCredits }],
}
