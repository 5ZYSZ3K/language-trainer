import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../i18n'
import { SOURCES, type TextLink } from './index'

const pools = SOURCES.flatMap((source) => source.provides.map((entry) => ({ ...entry, id: `${entry.language}/${source.id}/${entry.quizType}` })))

// SYN2020 is no registered source, so `check-data` cannot ask for it. The Czech vocabulary is in the order of its counts.
describe('the credits of the word quizzes', () => {
  const linksOf = (id: string, uiLanguage: (typeof UI_LANGUAGES)[number]) =>
    pools.find((pool) => pool.id === id)!.credits[uiLanguage].filter((piece): piece is TextLink => typeof piece !== 'string')
  const SYN2020 = { text: 'SYN2020', url: 'https://wiki.korpus.cz/doku.php/cnk:syn2020' }

  describe.each(UI_LANGUAGES)('in the UI language %s', (uiLanguage) => {
    it.each(['cs/wiktionary/word-from-definitions', 'cs/tatoeba/word-from-sentences'])('name and link SYN2020 for %s', (id) => {
      expect(linksOf(id, uiLanguage)).toContainEqual(SYN2020)
    })

    it.each(['de/dewiktionary/word-from-definitions', 'de/tatoeba/word-from-sentences'])('do not name it for %s, whose order is not from it', (id) => {
      expect(linksOf(id, uiLanguage)).not.toContainEqual(SYN2020)
    })

    it('name Tatoeba and the German Wiktionary for the German sentences, each with its licence', () => {
      expect(linksOf('de/tatoeba/word-from-sentences', uiLanguage).map(({ url }) => url)).toEqual([
        'https://tatoeba.org/',
        'https://creativecommons.org/licenses/by/2.0/fr/',
        'https://de.wiktionary.org/',
        'https://creativecommons.org/licenses/by-sa/4.0/',
      ])
    })
  })
})
