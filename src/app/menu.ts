import { poolKey } from '../datasets/pool'
import type { Language } from '../languages'
import { QUIZ_GROUPS, type QuizGroup } from '../quizzes'
import type { Choice, QuizChoice, Registries } from '../selection'
import type { Source } from '../sources'

/** One quiz of one source, as the menu offers it. */
export interface MenuTile {
  readonly quiz: QuizChoice
  readonly source: Source
  /** Whether it is the pool on the page. */
  readonly current: boolean
  /** Whether the tile also names its source, because another source provides the same quiz type for the language. */
  readonly namesSource: boolean
}

export interface Menu {
  /** The learned languages to choose from; empty while there is only one, since there is nothing to choose. */
  readonly languages: readonly Language[]
  /** The quiz groups the language has something in, in display order. */
  readonly groups: readonly { readonly group: QuizGroup; readonly tiles: readonly MenuTile[] }[]
}

/**
 * What the menu offers while `choice` is on the page. The tiles of a group are in the order of the quiz type registry;
 * those of one quiz type are in the order of the sources (trusted first, then by name).
 */
export function menuOf({ quizTypes }: Registries, { quiz: chosen, selection }: Choice): Menu {
  const tiles = quizTypes.flatMap((quizType) => {
    const provided = selection.sources.flatMap(({ source, quizzes }) =>
      quizzes.filter((quiz) => quiz.quizType === quizType).map((quiz) => ({ source, quiz })),
    )
    return provided.map(({ source, quiz }) => ({
      quiz,
      source,
      current: poolKey(quiz.pool) === poolKey(chosen.pool),
      namesSource: provided.length > 1,
    }))
  })
  return {
    languages: selection.languages.length > 1 ? selection.languages : [],
    groups: QUIZ_GROUPS.map((group) => ({ group, tiles: tiles.filter((tile) => tile.quiz.quizType.group === group.id) })).filter(
      (entry) => entry.tiles.length > 0,
    ),
  }
}
