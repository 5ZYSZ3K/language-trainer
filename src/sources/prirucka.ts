import type { Credits, LinkedText, Source } from './source'

const url = 'https://prirucka.ujc.cas.cz/'

const credits: Credits = {
  en: ['The forms were taken from the ', { text: 'Internetová jazyková příručka', url }, ' (ÚJČ AV ČR).'],
  cs: ['Tvary byly převzaty z ', { text: 'Internetové jazykové příručky', url }, ' (ÚJČ AV ČR).'],
  de: ['Die Formen stammen aus der ', { text: 'Internetová jazyková příručka', url }, ' (ÚJČ AV ČR).'],
}

const terms: LinkedText = {
  en: [
    'The noun and verb forms were taken from the ',
    { text: 'Internetová jazyková příručka', url },
    ' (ÚJČ AV ČR), which has granted no licence for them. The MIT licence of this site does not cover them.',
  ],
  cs: [
    'Tvary podstatných jmen a sloves byly převzaty z ',
    { text: 'Internetové jazykové příručky', url },
    ' (ÚJČ AV ČR), která k nim neposkytla žádnou licenci. Licence MIT tohoto webu se na ně nevztahuje.',
  ],
  de: [
    'Die Substantiv- und Verbformen stammen aus der ',
    { text: 'Internetová jazyková příručka', url },
    ' (ÚJČ AV ČR), die dafür keine Lizenz erteilt hat. Die MIT-Lizenz dieser Website gilt nicht für sie.',
  ],
}

export const prirucka: Source = {
  id: 'prirucka',
  name: 'Internetová jazyková příručka',
  url,
  trust: 'trusted',
  terms,
  provides: [
    { language: 'cs', quizType: 'verb-present-tense', delivery: { kind: 'bundled' }, credits },
    { language: 'cs', quizType: 'noun-declension', delivery: { kind: 'bundled' }, credits },
  ],
}
