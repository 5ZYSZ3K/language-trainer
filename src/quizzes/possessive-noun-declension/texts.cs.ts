import type { PossessiveNounTextKey } from './texts.en'

// A draft for the owner to review: judging Czech is the owner's call. The quiz's name and the field's are the owner's.
export const cs: Record<PossessiveNounTextKey, string> = {
  title: 'Trénink přivlastňovacích zájmen s podstatnými jmény',
  name: 'Přivlastňovací zájmena s podstatnými jmény',
  intro: 'Doplňte přivlastňovací zájmeno a podstatné jméno v tvaru, který věta potřebuje, a potom odpovědi zkontrolujte. Tlačítkem Filtry můžete procvičovat jen některé tvary.',
  empty: 'Zatím tu nejsou žádná podstatná jména k procvičování.',

  'case.nom': '1. pád – nominativ',
  'case.gen': '2. pád – genitiv',
  'case.dat': '3. pád – dativ',
  'case.acc': '4. pád – akuzativ',
  'case.loc': '6. pád – lokál',
  'case.ins': '7. pád – instrumentál',
  'number.sg': 'jednotné číslo',
  'number.pl': 'množné číslo',
  form: '{case}, {number}',
  'field.pronoun': 'Přivlastňovací zájmeno',
  'field.noun': 'Podstatné jméno',
  nothing: 'Současné filtry nenechávají nic k procvičení.',
  next: 'Další věta',

  'filters.open': 'Filtry',
  'filters.title': 'Tvary k procvičování',
  'filters.hint': 'Zaškrtněte tvary, na které se chcete nechat ptát. Nadpis řádku nebo sloupce přepne celý řádek nebo sloupec.',
  'filters.number.sg': 'Jednotné číslo',
  'filters.number.pl': 'Množné číslo',
  'filters.selectAll': 'Vybrat vše',
  'filters.clearAll': 'Zrušit výběr',
  'filters.done': 'Hotovo',

  'remark.less-commonly-used': 'méně časté',

  'remark.dual': 'duál',
  'remark.meaning': 'jiný význam',
  'remark.set-phrase': 'ustálené spojení',
  'remark.bookish': 'knižní',
  'remark.colloquial': 'hovorové',
  'remark.expressive': 'expresivní',
  'remark.archaic': 'zastaralé',
  'explanation.open': 'Vysvětlit tento tvar',
  'explanation.close': 'Zavřít',

  'meter.pronouns': 'Správné tvary přivlastňovacích zájmen',
  'meter.nouns': 'Správné tvary podstatných jmen',
  'meter.sentences': 'Zcela správné věty',
}
