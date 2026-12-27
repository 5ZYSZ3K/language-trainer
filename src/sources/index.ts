import { dewiktionary } from './dewiktionary'
import { languageTrainer } from './language-trainer'
import { prirucka } from './prirucka'
import type { Source } from './source'
import { tatoeba } from './tatoeba'
import { wiktionary } from './wiktionary'

export type { Credits, Delivery, LinkedText, Source, TextLink } from './source'

/** The data sources. To add one: create its file and add it here. */
export const SOURCES: readonly Source[] = [prirucka, languageTrainer, wiktionary, dewiktionary, tatoeba]
