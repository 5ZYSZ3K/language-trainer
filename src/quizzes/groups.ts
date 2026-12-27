import type { UiLanguage } from '../i18n'

/** Quiz types that practise the same kind of thing; the menu shows them under the group's name. */
export interface QuizGroup {
  readonly id: string
  readonly texts: Record<UiLanguage, { readonly name: string }>
}

/** The quiz groups, in display order. To add one: add it here, and quiz types can name it. */
export const QUIZ_GROUPS = [
  { id: 'word-forms', texts: { en: { name: 'Word forms' }, cs: { name: 'Tvary slov' }, de: { name: 'Wortformen' } } },
  { id: 'sentences', texts: { en: { name: 'Sentences' }, cs: { name: 'Věty' }, de: { name: 'Sätze' } } },
  { id: 'vocabulary', texts: { en: { name: 'Vocabulary' }, cs: { name: 'Slovní zásoba' }, de: { name: 'Wortschatz' } } },
] as const satisfies readonly QuizGroup[]

export type QuizGroupId = (typeof QUIZ_GROUPS)[number]['id']
