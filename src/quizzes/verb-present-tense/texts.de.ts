import type { VerbPresentTextKey } from './texts.en'

export const de: Record<VerbPresentTextKey, string> = {
  title: 'Tschechische Verben üben',
  name: 'Verben: Präsens',
  intro: 'Ergänzen Sie alle sechs Präsensformen des Verbs und prüfen Sie dann Ihre Antworten.',
  empty: 'Es gibt noch keine Verben zum Üben.',

  'prompt.label': 'Konjugieren Sie',
  'cell.1sg': 'ich (1. Pers. Sg.)',
  'cell.1pl': 'wir (1. Pers. Pl.)',
  'cell.2sg': 'du (2. Pers. Sg.)',
  'cell.2pl': 'ihr (2. Pers. Pl.)',
  'cell.3sg': 'er / sie / es (3. Pers. Sg.)',
  'cell.3pl': 'sie (3. Pers. Pl.)',
  'answer.label': 'Alle richtigen Formen:',
  next: 'Weiter',
  'goTo.label': 'Zum Verb gehen:',
  'goTo.notFound': 'Das Verb „{word}“ steht nicht in der Liste.',
  'help.reflexive': 'Geben Sie bei reflexiven Verben auch die Partikel (se / si) ein, z. B. bojím se.',

  'meter.cells': 'Richtige Formen',
  'meter.items': 'Vollständig richtige Verben',
}
