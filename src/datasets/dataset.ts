import type { Pool } from './pool'

/**
 * A dataset: the envelope, which names its pool (a file's must match the file's location and the registries), and the
 * pool's items, from its file or from its join. What an item looks like is the quiz type's contract; the
 * things that move datasets around treat items as opaque.
 */
export interface Dataset<Item = unknown> extends Pool {
  items: Item[]
}
