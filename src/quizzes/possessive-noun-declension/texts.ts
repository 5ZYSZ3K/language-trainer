import { createT, joinTexts, type Dictionaries } from '../../i18n'
import { uiTexts } from '../../ui'
import { cs } from './texts.cs'
import { de } from './texts.de'
import { en, type PossessiveNounTextKey } from './texts.en'

export type { PossessiveNounTextKey }

/** The quiz's own texts, per UI language. */
export const possessiveNounTexts: Dictionaries<PossessiveNounTextKey> = { en, cs, de }

/** Translates what the quiz's area shows: its own texts and the shared type-in ones. */
export const t = createT(joinTexts(uiTexts, possessiveNounTexts))
