import { mountTwoFieldSentenceQuiz } from '../adjective-noun-declension/sentence-mount'
import { sentencePageHost } from '../adjective-noun-declension/sentence-page'
import type { QuizHost, QuizInstance } from '../quiz-type'
import type { PossessiveNounItem } from './items'
import { PossessivePage } from './page'
import { POSSESSIVE_TABLES } from './tables'
import { t } from './texts'

/**
 * The page of a sentence quiz of two fields (see mountTwoFieldSentenceQuiz) with a possessive pronoun in the first
 * blank: the round's pronoun (`svůj`) and the noun in their base forms with the case and number above the sentence, then
 * the verb form, a field for the pronoun and one for the noun. A wrong pronoun field's answer line has a chip after each
 * form with remarks (`mí` *less common*). Filters offer the 12 forms of every case but the vocative. Records into the
 * meters `pronouns`, `nouns` (per checked field) and `sentences` (per completed sentence).
 */
export function mountPossessiveNounDeclension(container: HTMLElement, host: QuizHost<PossessiveNounItem>): QuizInstance {
  // Without a table for the learned language there is nothing to check answers against, and without its preposition rule
  // no sentence to write: no round, only the help.
  const table = POSSESSIVE_TABLES[host.language.id]
  const pageHost = sentencePageHost(host)
  const page = table && pageHost && new PossessivePage({ items: host.items, table, ...pageHost })
  return mountTwoFieldSentenceQuiz(container, host, { page, t })
}
