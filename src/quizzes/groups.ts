import type { UiLanguage } from '../i18n'

/** Quiz types that practise the same kind of thing; the menu shows them under the group's name. */
export interface QuizGroup {
  readonly id: string
  readonly texts: Record<UiLanguage, { readonly name: string }>
}

/** The quiz groups, in display order. To add one: add it here, and quiz types can name it. */
export const QUIZ_GROUPS = [
  { id: 'word-forms', texts: { en: { name: 'Word forms' }, cs: { name: 'Tvary slov' } } },
  { id: 'sentences', texts: { en: { name: 'Sentences' }, cs: { name: 'Věty' } } },
  { id: 'vocabulary', texts: { en: { name: 'Vocabulary' }, cs: { name: 'Slovní zásoba' } } },
] as const satisfies readonly QuizGroup[]

export type QuizGroupId = (typeof QUIZ_GROUPS)[number]['id']
