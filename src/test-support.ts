import type { Language } from './languages'
import type { QuizGroupId, QuizType } from './quizzes'
import type { Credits, Source } from './sources'

// Made-up registry entries, for the tests of what is made from the registries.

export const testLanguage = (id: string): Language => ({
  id,
  htmlLang: id,
  specialChars: [],
  shortcuts: {},
  texts: { en: { name: id, shortcutHelp: [] }, cs: { name: id, shortcutHelp: [] }, de: { name: id, shortcutHelp: [] } },
})

const noTexts = { title: '', name: '', intro: '', empty: '' }
export const testQuizType = (id: string, group: QuizGroupId = 'word-forms'): QuizType<unknown> => ({
  id,
  group,
  contract: { validateItem: () => [], keyOf: () => '' },
  meters: [{ id: 'answers', label: 'meter.answers' }],
  mainMeter: 'answers',
  texts: { en: noTexts, cs: noTexts, de: noTexts },
  mount: () => ({ applyTexts: () => {} }),
})

/** The credits of a made-up dataset, which name it. */
export const testCredits = (source: string, language: string, quizType: string): Credits => {
  const text = [`${source}/${language}/${quizType}`]
  return { en: text, cs: text, de: text }
}

type Provides = [language: string, quizType: string]
export const testSource = (id: string, trust: Source['trust'], provides: Provides[], name = id): Source => ({
  id,
  name,
  url: `https://${id}.example/`,
  trust,
  terms: { en: [], cs: [], de: [] },
  provides: provides.map(([language, quizType]) => ({ language, quizType, delivery: { kind: 'bundled' }, credits: testCredits(id, language, quizType) })),
})
