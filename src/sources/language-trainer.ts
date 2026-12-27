import { REPOSITORY_URL } from '../config'
import { prirucka } from './prirucka'
import type { Credits, LinkedText, Source } from './source'

const numeralsCredits: Credits = {
  en: ['The numerals are made by ', { text: 'this site’s own rules', url: REPOSITORY_URL }, '.'],
  cs: ['Číslovky jsou vytvořeny podle ', { text: 'vlastních pravidel tohoto webu', url: REPOSITORY_URL }, '.'],
  de: ['Die Zahlwörter werden nach ', { text: 'eigenen Regeln dieser Website', url: REPOSITORY_URL }, ' gebildet.'],
}

/** The corpus that the forms of the prepositions follow (src/quizzes/sentence/prepositions.cs.corpus.ts). */
const SYN2020 = { text: 'SYN2020', url: 'https://wiki.korpus.cz/doku.php/cnk:syn2020' }

/** The Czech sentence quizzes share them: their joins read the same datasets, and their sentences follow the same rules. */
const sentenceCredits: Credits = {
  en: [
    'The noun and verb forms were taken from the ',
    { text: 'Internetová jazyková příručka', url: prirucka.url },
    ' (ÚJČ AV ČR). The other forms and the sentences follow ',
    { text: 'this site’s own rules', url: REPOSITORY_URL },
    '; the forms of the prepositions also follow the ',
    SYN2020,
    ' corpus.',
  ],
  cs: [
    'Tvary podstatných jmen a sloves byly převzaty z ',
    { text: 'Internetové jazykové příručky', url: prirucka.url },
    ' (ÚJČ AV ČR). Ostatní tvary a věty se řídí ',
    { text: 'vlastními pravidly tohoto webu', url: REPOSITORY_URL },
    '; podoby předložek vycházejí také z korpusu ',
    SYN2020,
    '.',
  ],
  de: [
    'Die Substantiv- und Verbformen stammen aus der ',
    { text: 'Internetová jazyková příručka', url: prirucka.url },
    ' (ÚJČ AV ČR). Die übrigen Formen und die Sätze folgen ',
    { text: 'eigenen Regeln dieser Website', url: REPOSITORY_URL },
    '; die Formen der Präpositionen richten sich auch nach dem Korpus ',
    SYN2020,
    '.',
  ],
}

const terms: LinkedText = {
  en: [{ text: 'This site’s own rules', url: REPOSITORY_URL }, ' and lists were written for it, and are under its MIT licence, above.'],
  cs: [{ text: 'Vlastní pravidla tohoto webu', url: REPOSITORY_URL }, ' a jeho seznamy byly napsány pro něj a jsou pod jeho licencí MIT, uvedenou výše.'],
  de: [{ text: 'Die eigenen Regeln dieser Website', url: REPOSITORY_URL }, ' und ihre Listen wurden für sie geschrieben und stehen unter ihrer oben genannten MIT-Lizenz.'],
}

/**
 * This site's own rules, written by its author and not checked against an authority: hence `unverified`, which the
 * page says wherever one of its quizzes is open. No adapter makes its datasets: the numerals ranges are written by
 * hand, and the adjectives with nouns, the demonstratives with nouns, the personal pronouns and the possessives with
 * nouns are joined, so they have no file (their adjective and pronoun forms come from the site's own rules).
 */
export const languageTrainer: Source = {
  id: 'language-trainer',
  name: 'Language trainer',
  url: REPOSITORY_URL,
  trust: 'unverified',
  terms,
  provides: [
    { language: 'cs', quizType: 'numerals', delivery: { kind: 'bundled' }, manual: true, credits: numeralsCredits },
    { language: 'cs', quizType: 'adjective-noun-declension', delivery: { kind: 'joined' }, manual: true, credits: sentenceCredits },
    { language: 'cs', quizType: 'demonstrative-noun-declension', delivery: { kind: 'joined' }, manual: true, credits: sentenceCredits },
    { language: 'cs', quizType: 'personal-pronoun-declension', delivery: { kind: 'joined' }, manual: true, credits: sentenceCredits },
    { language: 'cs', quizType: 'possessive-noun-declension', delivery: { kind: 'joined' }, manual: true, credits: sentenceCredits },
  ],
}
