/**
 * The shell's own texts. What a quiz type or the type-in blocks show lives with them. Its Czech twin is typed against
 * these keys, so a key missing there is a compile error.
 */
export const en = {
  'menu.open': 'Open the menu',
  'menu.title': 'Menu',
  'menu.close': 'Close the menu',
  'menu.learnedLanguage': 'Language to learn',
  /** After the name of a quiz whose source is not trusted, for screen readers. */
  'menu.unverified': 'unverified source',
  'language.label': 'Page language',
  'language.switchLabel': 'EN',

  'info.open': 'About this quiz',
  'info.shortcuts': 'Typing shortcuts',

  'notice.open': 'Warning: unverified source',
  'notice.title': 'Unverified source:',
  'notice.text': 'these answers have not been checked against an authoritative reference.',
  'notice.source': 'Source:',

  'scores.title': 'Score',
  'scores.reset': 'Reset all scores',
  'scores.resetConfirm': 'Reset all scores? This cannot be undone.',

  'status.loading': 'Loading…',
  'status.loadError': 'Could not load the exercise data. If you are running this locally, run "npm run scrape:cs:verbs" or "npm run scrape:cs:nouns" first.',
}

export type TranslationKey = keyof typeof en
