import { describe, expect, it } from 'vitest'
import type { Cell } from '../../core/cell'
import { Round } from '../../core/round'
import { UI_LANGUAGES, type UiLanguage } from '../../i18n'
import { nounDeclension } from './index'
import { answerLine, explanationOf, hasSharedExplanation, NOUN_REMARK_CODES } from './remarks'

// What the page shows of remarks, without a DOM (this suite runs without one): the mount draws each checked cell's
// answer line from answerLine(), and fills the dialog an ⓘ opens from explanationOf(). Test data only.

const NO_EVENTS = { cellChecked: () => {}, itemCompleted: () => {} }

const manzelNomPl: Cell = { id: 'nom-pl', acceptedForms: [{ value: 'manželé' }, { value: 'manželové', remarks: ['meaning'] }] }
const manzelGenPl: Cell = { id: 'gen-pl', acceptedForms: [{ value: 'manželů' }] }
const manzel = {
  prompt: 'manžel',
  explanation: { en: '<em>manželové</em> are married men, <em>manželé</em> couples.', cs: '<em>manželové</em> jsou ženatí muži, <em>manželé</em> páry.', de: '<em>manželové</em> sind Ehemänner, <em>manželé</em> Paare.' },
  cells: [{ id: 'nom-sg', acceptedForms: [{ value: 'manžel' }] }, manzelNomPl, manzelGenPl],
}

describe('the codes', () => {
  it('have a shared explanation, but for meaning and set-phrase', () => {
    expect(NOUN_REMARK_CODES.filter((code) => !hasSharedExplanation(code))).toEqual(['meaning', 'set-phrase'])
  })
})

describe("a cell's answer line", () => {
  it('shows nothing while the cell is open, and once it is checked, the variants with a chip per remark and an ⓘ', () => {
    const round = new Round({ prompt: manzel.prompt, cells: [manzelNomPl, manzelGenPl] }, NO_EVENTS)
    expect(answerLine(manzelNomPl, round.state(0))).toEqual([])

    round.checkCell(0, 'manželé')
    expect(answerLine(manzelNomPl, round.state(0))).toEqual([
      { kind: 'form', value: 'manželé' },
      { kind: 'form', value: 'manželové' },
      { kind: 'remark', code: 'meaning' },
      { kind: 'explain', variant: { value: 'manželové', remarks: ['meaning'] } },
    ])
  })

  it('shows them for a wrong answer too', () => {
    const round = new Round({ prompt: manzel.prompt, cells: [manzelNomPl] }, NO_EVENTS)
    round.checkCell(0, 'manželi')
    expect(round.state(0)).toBe('wrong')
    expect(answerLine(manzelNomPl, round.state(0)).filter((part) => part.kind !== 'form')).toEqual([
      { kind: 'remark', code: 'meaning' },
      { kind: 'explain', variant: { value: 'manželové', remarks: ['meaning'] } },
    ])
  })

  it('gives plain variants neither chips nor an ⓘ', () => {
    expect(answerLine(manzelGenPl, 'correct')).toEqual([{ kind: 'form', value: 'manželů' }])
    const pan: Cell = { id: 'dat-sg', acceptedForms: [{ value: 'pánovi' }, { value: 'pánu' }] }
    expect(answerLine(pan, 'wrong')).toEqual([
      { kind: 'form', value: 'pánovi' },
      { kind: 'form', value: 'pánu' },
    ])
  })

  it('shows a set phrase as its chip, whatever its preposition, and leaves the preposition on the variant', () => {
    const sna = { value: 'sna', remarks: ['set-phrase:z'] }
    expect(answerLine({ id: 'gen-sg', acceptedForms: [sna, { value: 'snu' }] }, 'correct')).toEqual([
      { kind: 'form', value: 'sna' },
      { kind: 'remark', code: 'set-phrase' },
      { kind: 'explain', variant: sna },
      { kind: 'form', value: 'snu' },
    ])
  })

  it('puts the chips and the ⓘ right after their own variant, one ⓘ for all of its remarks', () => {
    const cell: Cell = {
      id: 'ins-pl',
      acceptedForms: [{ value: 'nohama', remarks: ['dual', 'non-final'] }, { value: 'nohami' }, { value: 'x', remarks: ['meaning'] }],
    }
    expect(answerLine(cell, 'correct')).toEqual([
      { kind: 'form', value: 'nohama' },
      { kind: 'remark', code: 'dual' },
      { kind: 'remark', code: 'non-final' },
      { kind: 'explain', variant: { value: 'nohama', remarks: ['dual', 'non-final'] } },
      { kind: 'form', value: 'nohami' },
      { kind: 'form', value: 'x' },
      { kind: 'remark', code: 'meaning' },
      { kind: 'explain', variant: { value: 'x', remarks: ['meaning'] } },
    ])
  })
})

describe('what the ⓘ opens', () => {
  const texts = nounDeclension.texts
  const noha = { en: '<em>nohama</em> is said of legs, <em>nohami</em> of a table’s.', cs: '<em>nohama</em> o končetinách, <em>nohami</em> o stole.', de: '<em>nohama</em> sagt man von Beinen, <em>nohami</em> von Tischbeinen.' }

  it('the shared explanation alone, for non-final on a noun without its own explanation', () => {
    expect(explanationOf(['non-final'], undefined, 'en')).toEqual([texts.en['remark-explanation.non-final']])
  })

  it("the noun's own explanation alone, for meaning", () => {
    expect(explanationOf(['meaning'], manzel.explanation, 'en')).toEqual([manzel.explanation.en])
  })

  it("the noun's own explanation alone, for a set phrase", () => {
    expect(explanationOf(['set-phrase'], manzel.explanation, 'cs')).toEqual([manzel.explanation.cs])
  })

  it('the shared explanation of each style and frequency remark, in every UI language', () => {
    const shown = (language: UiLanguage) =>
      (['bookish', 'colloquial', 'expressive', 'archaic', 'less-commonly-used'] as const).map((code) => explanationOf([code], undefined, language))
    expect(shown('en')).toEqual([
      ['A bookish form: correct, but it belongs to formal or literary writing. Everyday Czech uses the other variant.'],
      ['A colloquial form: usual in speech and informal writing, and the dictionaries accept it, but formal writing uses the other variant.'],
      ['An expressive form: it carries a feeling, such as scorn or fondness, and is not neutral. Neutral Czech uses the other variant.'],
      ['An old form. The dictionaries still list it, but it is hardly used today; the other variant is the usual one.'],
      ['Correct, but used less often than the other variant.'],
    ])
    expect(shown('cs')).toEqual([
      ['Knižní tvar: je správný, ale patří spíše do psaných, zvláště odborných nebo uměleckých textů. V běžné češtině se užívá druhý tvar.'],
      ['Hovorový tvar: běžný v mluvené řeči a v neformálních textech a slovníky ho uznávají, ve formálních textech se však užívá druhý tvar.'],
      ['Expresivní tvar: vyjadřuje citový postoj, například pohrdání nebo zálibu, a není neutrální. V neutrálních textech se užívá druhý tvar.'],
      ['Zastaralý tvar. Slovníky ho ještě uvádějí, dnes se ale téměř neužívá; běžný je druhý tvar.'],
      ['Správný tvar, ale užívá se méně často než druhý tvar.'],
    ])
    expect(shown('de')).toEqual([
      ['Eine gehobene Form: Sie ist richtig, gehört aber in formelle oder literarische Texte. Im Alltag verwendet man im Tschechischen die andere Variante.'],
      ['Eine umgangssprachliche Form: Sie ist in gesprochener Sprache und in informellen Texten üblich, und die Wörterbücher erkennen sie an. In formellen Texten verwendet man aber die andere Variante.'],
      ['Eine expressive Form: Sie drückt ein Gefühl aus, etwa Verachtung oder Zuneigung, und ist nicht neutral. In neutralen Texten verwendet man die andere Variante.'],
      ['Eine veraltete Form. Die Wörterbücher führen sie noch auf, aber heute wird sie kaum noch verwendet; üblich ist die andere Variante.'],
      ['Richtig, wird aber seltener verwendet als die andere Variante.'],
    ])
  })

  it("the shared explanation and then the noun's own, for dual on a noun with its own explanation", () => {
    expect(explanationOf(['dual'], noha, 'en')).toEqual([texts.en['remark-explanation.dual'], noha.en])
  })

  it('every shared explanation of the variant, in its order, before the noun’s own', () => {
    expect(explanationOf(['non-final', 'meaning', 'dual'], noha, 'en')).toEqual([
      texts.en['remark-explanation.non-final'],
      texts.en['remark-explanation.dual'],
      noha.en,
    ])
  })

  it('for dual alone on a noun without its own explanation, as in the sentence quizzes: the shared explanation, ending with the word that agrees with a dual form', () => {
    const agreeing = {
      en: 'In the instrumental plural, a word that agrees with a dual form takes its own dual form too (<em>malýma nohama</em>, <em>těma rukama</em>).',
      cs: 'V 7. pádě množného čísla má duálový tvar i přídavné jméno nebo zájmeno, které se s ním shoduje (<em>malýma nohama</em>, <em>těma rukama</em>).',
      de: 'Im Instrumental Plural hat auch ein Wort, das mit einer Dualform kongruiert, eine eigene Dualform (<em>malýma nohama</em>, <em>těma rukama</em>).',
    }
    for (const language of UI_LANGUAGES) {
      const [text, ...others] = explanationOf(['dual'], undefined, language)
      expect(others, language).toEqual([])
      expect(text, language).toBe(texts[language]['remark-explanation.dual'])
      expect(text?.slice(-agreeing[language].length - 1), language).toBe(` ${agreeing[language]}`)
    }
  })

  it('in the UI language, as the HTML it is written in', () => {
    expect(explanationOf(['dual'], noha, 'cs')).toEqual([texts.cs['remark-explanation.dual'], noha.cs])
    expect(explanationOf(['dual'], noha, 'cs')[1]).toBe('<em>nohama</em> o končetinách, <em>nohami</em> o stole.')
    expect(texts.cs['remark-explanation.dual']).not.toBe(texts.en['remark-explanation.dual'])
  })
})
