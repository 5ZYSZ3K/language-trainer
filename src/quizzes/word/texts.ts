import type { Dictionaries } from '../../i18n'
import { cs } from './texts.cs'
import { de } from './texts.de'
import { en, type WordTextKey } from './texts.en'

export type { WordTextKey }

/** The texts both word quizzes have, per UI language. */
export const wordTexts: Dictionaries<WordTextKey> = { en, cs, de }
