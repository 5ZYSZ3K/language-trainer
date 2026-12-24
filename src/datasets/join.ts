import type { Pool } from './pool'

/** What a join reads, as parsed: neither kind is checked here (check-data has checked both). */
export interface JoinInputs {
  /** The items of each dataset it names, by pool key. */
  readonly datasets: Readonly<Record<string, readonly unknown[]>>
  /** Each list it names, by path below lists/. */
  readonly lists: Readonly<Record<string, unknown>>
}

/**
 * What makes one joined dataset, which has no file of its own, from its inputs. The page runs it when the quiz opens; the
 * build runs it too, to check its inputs and the items it makes (scripts/check-data.ts).
 */
export interface Join {
  /** The joined dataset. */
  readonly pool: Pool
  /** The datasets it reads, each one with a file. */
  readonly datasets: readonly Pool[]
  /** The lists it reads, JSON files by path below lists/. */
  readonly lists: readonly string[]
  /** The dataset's items. It trusts its inputs, and throws if one lacks something it names. */
  make(inputs: JoinInputs): unknown[]
}
