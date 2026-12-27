import type { PossessiveNounTextKey } from './texts.en'

export const de: Record<PossessiveNounTextKey, string> = {
  title: 'Tschechische Possessivpronomen mit Substantiven',
  name: 'Possessivpronomen mit Substantiven',
  intro: 'Ergänzen Sie das Possessivpronomen und das Substantiv in der Form, die der Satz verlangt, und prüfen Sie dann Ihre Antworten. Über „Filter“ können Sie auch nur bestimmte Formen üben.',
  empty: 'Es gibt noch keine Substantive zum Üben.',

  'case.nom': '1. Nominativ',
  'case.gen': '2. Genitiv',
  'case.dat': '3. Dativ',
  'case.acc': '4. Akkusativ',
  'case.loc': '6. Lokativ',
  'case.ins': '7. Instrumental',
  'number.sg': 'Singular',
  'number.pl': 'Plural',
  form: '{case}, {number}',
  'field.pronoun': 'Das Possessivpronomen',
  'field.noun': 'Das Substantiv',
  nothing: 'Die aktuellen Filter lassen nichts zum Abfragen übrig.',
  next: 'Weiter',

  'filters.open': 'Filter',
  'filters.title': 'Formen zum Üben',
  'filters.hint': 'Kreuzen Sie die Formen an, die abgefragt werden sollen. Eine Zeilen- oder Spaltenüberschrift schaltet die ganze Zeile oder Spalte um.',
  'filters.number.sg': 'Singular',
  'filters.number.pl': 'Plural',
  'filters.selectAll': 'Alle auswählen',
  'filters.clearAll': 'Auswahl aufheben',
  'filters.done': 'Fertig',

  'remark.less-commonly-used': 'seltener',

  'remark.dual': 'Dual',
  'remark.meaning': 'andere Bedeutung',
  'remark.set-phrase': 'feste Wendung',
  'remark.bookish': 'gehoben',
  'remark.colloquial': 'umgangssprachlich',
  'remark.expressive': 'expressiv',
  'remark.archaic': 'veraltet',
  'explanation.open': 'Diese Form erklären',
  'explanation.close': 'Schließen',

  'meter.pronouns': 'Richtige Pronomenformen',
  'meter.nouns': 'Richtige Substantivformen',
  'meter.sentences': 'Vollständig richtige Sätze',
}
