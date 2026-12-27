import type { PersonalPronounTextKey } from './texts.en'

export const de: Record<PersonalPronounTextKey, string> = {
  title: 'Tschechische Personalpronomen',
  name: 'Personalpronomen',
  intro: 'Ersetzen Sie das Substantiv durch sein Personalpronomen in der Form, die der Satz verlangt, und prüfen Sie dann Ihre Antwort. Über „Filter“ können Sie auch nur bestimmte Formen üben.',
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
  'field.pronoun': 'Das Personalpronomen',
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
  'remark.unstressed-not-sentence-initial': 'unbetont',
  'remark.ijp-animate-only': 'IJP: nur belebt',

  'meter.pronouns': 'Richtige Pronomen',
}
