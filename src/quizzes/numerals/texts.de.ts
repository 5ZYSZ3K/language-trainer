import type { NumeralsTextKey } from './texts.en'

export const de: Record<NumeralsTextKey, string> = {
  title: 'Tschechische Zahlwörter üben',
  name: 'Zahlwörter',
  intro: 'Schreiben Sie die Zahl auf Tschechisch in Worten und prüfen Sie sie dann.',
  empty: 'Es gibt noch keine Zahlen zum Üben.',

  'prompt.label': 'Schreiben Sie in Worten',
  'input.label': 'Die Zahl in Worten',
  next: 'Weiter',

  'result.yours': 'Ihre Version:',
  'result.correct': 'Richtige Version:',

  'versions.open': 'Alle Versionen',
  'versions.title': 'Alle richtigen Versionen',
  'versions.close': 'Schließen',

  'legend.title': 'Anmerkungen',
  'legend.parts': 'Ein Wort in Klammern nennt den Teil der Zahl, auf den sich die Anmerkung bezieht.',

  'remark.masculine': 'maskulin',
  'remark.feminine': 'feminin',
  'remark.neuter': 'neutral',
  'remark.counting-form': 'Zählform',
  'remark.less-commonly-used': 'seltener',
  'remark.inverted-form': 'umgekehrte Reihenfolge',
  'remark.mixed-form': 'gemischte Reihenfolge',
  'legend.masculine': 'die Form bei maskulinen Substantiven (jeden, dva)',
  'legend.feminine': 'die Form bei femininen Substantiven (jedna, dvě)',
  'legend.neuter': 'die Form bei neutralen Substantiven (jedno, dvě)',
  'legend.counting-form': 'die Form beim Zählen und für eine Zahl, die allein steht (jedna, dva)',
  'legend.less-commonly-used': 'richtig, wird aber seltener verwendet als die anderen Formen',
  'legend.inverted-form':
    'die Einer zuerst, in einem Wort: pětadvacet statt dvacet pět; danach steht immer der Genitiv Plural (pětadvacet milionů)',
  'legend.mixed-form': 'umgekehrte und übliche Reihenfolge in einer Zahl (jedenadvacet tisíc tři sta sedmdesát pět)',

  'help.versions':
    'Jede zulässige Schreibweise der Zahl gilt als richtig. Nach dem Prüfen zeigt „Alle Versionen“ auch die anderen, mit Anmerkungen zu ihren Besonderheiten.',

  'meter.numbers': 'Richtige Zahlen',
}
