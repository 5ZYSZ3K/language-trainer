import { REPOSITORY_URL } from '../config'
import type { Source } from './source'

/**
 * Temporary, like the one quiz it provides (#25 removes both): the vocabulary pages of a Czech course's handouts,
 * transcribed by hand. Trusted, as the course's own material. Trusted sources are sorted by name and the first one is
 * the default exercise, so its name sorts after the Internetová jazyková příručka's on purpose.
 */
export const handouts: Source = {
  id: 'handouts',
  name: 'Kurz češtiny (handouty)',
  url: REPOSITORY_URL,
  trust: 'trusted',
  provides: [{ language: 'cs', quizType: 'translation-from-polish', delivery: { kind: 'bundled' }, manual: true }],
}
