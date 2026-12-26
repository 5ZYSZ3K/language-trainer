import type { UiLanguage } from '../i18n'

/**
 * How the page gets a dataset.
 * - `bundled`: Vite imports its file in data/ lazily, so each dataset becomes its own JS chunk.
 * - `joined`: it has no file; its join (`JOINS` in src/datasets/joins.ts) makes it from bundled inputs when its quiz opens.
 * - `github`: specified and typed, not implemented (no loader exists, so no source may use it yet).
 */
export type Delivery = { readonly kind: 'bundled' } | { readonly kind: 'joined' } | { readonly kind: 'github' }

/** A link in a text: what it says, and where it leads. */
export interface TextLink {
  readonly text: string
  readonly url: string
}

/** A text in every UI language, in pieces, some of them links. */
export type LinkedText = Readonly<Record<UiLanguage, readonly (string | TextLink)[]>>

/**
 * Where the data of one pool comes from, how it was used and under which licence. The page's footer shows it. Every source it names is linked, and so is every licence.
 */
export type Credits = LinkedText

/** Where data comes from. Trust is a property of the source, not of a language or a quiz. */
export interface Source {
  /** Also the folder name under data/. */
  readonly id: string
  /** A proper name, not translated. */
  readonly name: string
  readonly url: string
  readonly trust: 'trusted' | 'unverified'
  /** The licence of its data, if it has one, and where its text is. The credits of every pool with that data name and link it. */
  readonly license?: { readonly name: string; readonly url: string }
  /**
   * Under what terms its data may be reused, for the Licences page: it links the source, and names and links its licence,
   * or says that there is none.
   */
  readonly terms: LinkedText
  /** The datasets this source has: at most one per (language, quiz type). */
  readonly provides: readonly {
    /** Language id. */
    readonly language: string
    /** Quiz type id. */
    readonly quizType: string
    readonly delivery: Delivery
    /** What the page's footer says while the quiz is open. A pool may credit several sources. */
    readonly credits: Credits
    /** True: no adapter exists or is needed; the dataset is written by hand or joined. */
    readonly manual?: boolean
  }[]
}
