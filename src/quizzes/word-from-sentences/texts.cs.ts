import type { SentencesTextKey } from './texts.en'

export const cs: Record<SentencesTextKey, string> = {
  title: 'Trénink slov: věty',
  name: 'Slova podle vět',
  intro:
    'Přečtěte si tři věty, ve kterých chybí stejné slovo, a potom slovo napište. Mezera (___) ho zakrývá ve tvaru, který věta potřebuje. Správně je základní tvar i každý tvar, který patří do některé z mezer.',

  'intro.article-optional': 'Podstatné jméno je správně se členem i bez něj.',
  'intro.two-blanks': 'Některá slovesa se ve větě dělí na dvě části. Taková věta má dvě mezery: napište obě části, například „rufe an“, nebo základní tvar.',

  'clue.title': 'Které slovo v těchto větách chybí?',
  'near.other-form': '„{word}“ je správné slovo, ale v tomto tvaru není v žádné z vět.',
}
