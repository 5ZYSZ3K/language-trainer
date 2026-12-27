import { createT, joinTexts, type Dictionaries } from '../../i18n'
import { uiTexts } from '../../ui'
import { cs } from './texts.cs'
import { de } from './texts.de'
import { en, type PersonalPronounTextKey } from './texts.en'

export type { PersonalPronounTextKey }

/** The quiz's own texts, per UI language. */
export const personalPronounTexts: Dictionaries<PersonalPronounTextKey> = { en, cs, de }

/** Translates what the quiz's area shows: its own texts and the shared type-in ones. */
export const t = createT(joinTexts(uiTexts, personalPronounTexts))
