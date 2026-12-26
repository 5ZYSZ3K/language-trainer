import type { Credits, Source } from './source'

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
    '.',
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
  provides: [{ language: 'cs', quizType: 'word-from-definitions', delivery: { kind: 'joined' }, manual: true, credits: definitionsCredits }],
}
