import type { Source } from './source'

/**
 * The Czech Wiktionary, which anyone may edit: hence `unverified`. No adapter fetches its pages: a command makes its
 * dataset from published exports (scripts/make-word-from-definitions.ts).
 */
export const wiktionary: Source = {
  id: 'wiktionary',
  name: 'Wikislovník',
  url: 'https://cs.wiktionary.org/',
  trust: 'unverified',
  license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  provides: [{ language: 'cs', quizType: 'word-from-definitions', delivery: { kind: 'bundled' }, manual: true }],
}
