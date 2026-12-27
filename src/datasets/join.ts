import type { Pool } from './pool'

/**
 * A join file: data that only joins read, one or several, so it is no dataset and no pool has it. It holds what one source
 * says, once, is named after its contents (ADR 3), and lies with the datasets of that source, which keeps each source's
 * licence with its own data. It has their shape: an envelope and items.
 */
export interface JoinFile {
  /** Language id. */
  readonly language: string
  /** The id of the source its data comes from, not always the joined dataset's. */
  readonly source: string
  /** What it is called, which no quiz type may be. */
  readonly file: string
}

/** The fields of a join file's envelope, in the order the file has them. */
export const JOIN_FILE_FIELDS = ['language', 'source', 'file'] as const satisfies readonly (keyof JoinFile)[]

/** The file's key among a join's inputs, e.g. `cs/tatoeba/example-sentences`. */
export const joinFileKey = ({ language, source, file }: JoinFile): string => `${language}/${source}/${file}`

/** Where it lies under data/, e.g. `cs/tatoeba/example-sentences.json`. */
export const joinFilePath = (file: JoinFile): string => `${joinFileKey(file)}.json`

/** Whether a list, by its path, is a word list (see parseList) and not a JSON file. */
export const isWordList = (path: string): boolean => path.endsWith('.txt')

/** What a join reads, as parsed: neither kind is checked here (check-data has checked both). */
export interface JoinInputs {
  /** The items of each dataset it names, by pool key, and of each join file, by its key. */
  readonly datasets: Readonly<Record<string, readonly unknown[]>>
  /** Each list it names, by path below lists/: a word list as its words, in their order. */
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
  /** The join files it reads, if any. */
  readonly files?: readonly JoinFile[]
  /** The lists it reads, JSON files and word lists, by path below lists/. The page bundles only some of those there (see load.ts). */
  readonly lists: readonly string[]
  /** The dataset's items. It trusts its inputs, and throws if one lacks something it names. */
  make(inputs: JoinInputs): unknown[]
}
