import type { TranslationKey } from './en'

export const cs: Record<TranslationKey, string> = {
  'menu.open': 'Otevřít nabídku',
  'menu.title': 'Nabídka',
  'menu.close': 'Zavřít nabídku',
  'menu.learnedLanguage': 'Jazyk, který se učíte',
  'menu.unverified': 'neověřený zdroj',
  'language.label': 'Jazyk stránky',
  'language.switchLabel': 'CZ',

  'info.open': 'O tomto cvičení',
  'info.shortcuts': 'Zkratky při psaní',

  'notice.open': 'Upozornění: neověřený zdroj',
  'notice.title': 'Neověřený zdroj:',
  'notice.text': 'tyto odpovědi nebyly ověřeny podle autoritativního zdroje.',
  'notice.source': 'Zdroj:',

  'scores.title': 'Skóre',
  'scores.reset': 'Vynulovat všechna skóre',
  'scores.resetConfirm': 'Opravdu vynulovat všechna skóre? Tuto akci nelze vrátit.',

  'licences.title': 'Licence',
  'licences.back': 'Zpět na cvičení',
  'licences.intro': 'Jednotlivé části tohoto webu mají různé licence.',
  'licences.site': 'Web',
  'licences.siteText': 'Kód tohoto webu a texty, které pro něj byly napsány, jsou pod licencí MIT. Ta se nevztahuje na data a písmo uvedené níže.',
  'licences.data': 'Data',
  'licences.font': 'Písmo',
  'licences.fontText': 'Písmo Comic Relief je pod licencí SIL Open Font License 1.1.',

  'status.loading': 'Načítání…',
  'status.loadError': 'Nepodařilo se načíst data cvičení. Pokud aplikaci spouštíte lokálně, nejdřív spusťte „npm run scrape:cs:verbs“ nebo „npm run scrape:cs:nouns“.',
}
