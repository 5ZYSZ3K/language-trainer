import { createT, joinTexts, type Dictionaries } from '../../i18n'
import { uiTexts } from '../../ui'
import { wordTexts, type WordTextKey } from '../word/texts'
import { cs } from './texts.cs'
import { de } from './texts.de'
import { en, type DefinitionsTextKey } from './texts.en'

export type WordFromDefinitionsTextKey = WordTextKey | DefinitionsTextKey

/** The quiz's texts, per UI language: its own and those of both word quizzes. */
export const wordFromDefinitionsTexts: Dictionaries<WordFromDefinitionsTextKey> = joinTexts(wordTexts, { en, cs, de })

/** Translates what the quiz's area shows: the quiz's texts and the shared type-in ones. */
export const t = createT(joinTexts(uiTexts, wordFromDefinitionsTexts))
