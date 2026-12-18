import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { CaseId } from '../noun-declension/cells'
import { ADJECTIVE_DECLENSION_GENERATORS } from './generators'
import type { SentenceNounItem } from './items'
import { SentencePage } from './page'
import { PREPOSITION_RULES } from './prepositions'
import { answerLineNodes, twoFieldView } from './sentence-mount'
import type { AnswerPart } from './sentence-page'
import { t } from './texts'

const labels = (html: string) => [...html.matchAll(/data-i18n-label="([^"]*)"/g)].map((match) => match[1])

describe('the round of a sentence quiz of two fields', () => {
  it('labels the first field by what fills it, and the second by the noun', () => {
    const page = new SentencePage({
      items: [],
      generator: ADJECTIVE_DECLENSION_GENERATORS.cs!,
      prepositionRule: PREPOSITION_RULES.cs!,
      settings: { get: () => undefined, set: () => {} },
      record: () => {},
      random: () => 0,
    })
    expect(labels(twoFieldView(page, t).html)).toEqual(['field.adjective', 'field.noun'])
  })

  it('without a page, which shows no round, gives the first field no label key rather than one without its kind', () => {
    expect(labels(twoFieldView<SentenceNounItem, 'adjective', CaseId>(undefined, t).html)).toEqual(['field.noun'])
  })
})

describe('the nodes of an answer line', () => {
  // The tests run without a page: this document makes the elements an answer line is drawn with, and `markup` writes
  // them out as the page would.
  class Element {
    className = ''
    lang = ''
    textContent = ''
    constructor(readonly tagName: string) {}
  }
  beforeEach(() => vi.stubGlobal('document', { createElement: (tagName: string) => new Element(tagName) }))
  afterEach(() => vi.unstubAllGlobals())

  const markup = (nodes: readonly (Node | string)[]) =>
    nodes
      .map((node) => {
        if (typeof node === 'string') return node
        const { tagName, className, lang, textContent } = node as unknown as Element
        return `<${tagName}${className && ` class="${className}"`}${lang && ` lang="${lang}"`}>${textContent}</${tagName}>`
      })
      .join('')

  type Remark = 'rare' | 'spoken'
  const chips = (key: `remark.${Remark}`) => ({ 'remark.rare': 'rare', 'remark.spoken': 'spoken' })[key]
  const form = (value: string): AnswerPart<Remark> => ({ kind: 'form', value })
  const remark = (code: Remark): AnswerPart<Remark> => ({ kind: 'remark', code })

  it('in a quiz of two fields, whose line is all in bold, is the forms joined by " / ", one text, as it has always been', () => {
    expect(answerLineNodes([form('dobrým'), form('dobrými')], chips, { bold: 'whole-line' })).toEqual(['dobrým / dobrými'])
    expect(answerLineNodes([form('advokátem')], chips, { bold: 'whole-line' })).toEqual(['advokátem'])
  })

  it('in a quiz of two fields, follows each form with remarks by a chip per remark, in the UI language, the forms still text', () => {
    const nodes = answerLineNodes([form('svým'), remark('rare'), remark('spoken'), form('mým'), form('tvým'), remark('rare')], chips, {
      bold: 'whole-line',
    })
    expect(markup(nodes)).toBe(
      'svým <span class="remark" lang="en">rare</span> <span class="remark" lang="en">spoken</span> / mým / tvým <span class="remark" lang="en">rare</span>',
    )
  })

  it('in personal pronouns, has each form in bold, but not the slashes or the chips', () => {
    const nodes = answerLineNodes([form('jeho'), remark('rare'), form('jej'), form('ho'), remark('spoken')], chips, { bold: 'each-form' })
    expect(markup(nodes)).toBe(
      '<strong>jeho</strong> <span class="remark" lang="en">rare</span> / <strong>jej</strong> / <strong>ho</strong> <span class="remark" lang="en">spoken</span>',
    )
  })

  it('is nothing for a line of nothing: a field that is open, or right', () => {
    expect(answerLineNodes<Remark>([], chips, { bold: 'whole-line' })).toEqual([])
    expect(answerLineNodes<Remark>([], chips, { bold: 'each-form' })).toEqual([])
  })
})
