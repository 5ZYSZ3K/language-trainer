import type { Credits, Source } from './source'

const url = 'https://prirucka.ujc.cas.cz/'

const credits: Credits = {
  en: ['The forms were taken from the ', { text: 'Internetová jazyková příručka', url }, ' (ÚJČ AV ČR).'],
  cs: ['Tvary byly převzaty z ', { text: 'Internetové jazykové příručky', url }, ' (ÚJČ AV ČR).'],
}

export const prirucka: Source = {
  id: 'prirucka',
  name: 'Internetová jazyková příručka',
  url,
  trust: 'trusted',
  provides: [
    { language: 'cs', quizType: 'verb-present-tense', delivery: { kind: 'bundled' }, credits },
    { language: 'cs', quizType: 'noun-declension', delivery: { kind: 'bundled' }, credits },
  ],
}
