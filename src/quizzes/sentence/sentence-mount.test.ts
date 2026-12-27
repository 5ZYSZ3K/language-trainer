import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ADJECTIVE_DECLENSION_GENERATORS } from '../adjective-noun-declension/generators'
import { SentencePage } from '../adjective-noun-declension/page'
import { t } from '../adjective-noun-declension/texts'
import type { CaseId } from '../noun-declension/cells'
import { PREPOSITION_RULES } from './prepositions'
import type { SentenceNounItem } from './sentence-items'
import { answerPartNodes, formExplainButton, twoFieldView } from './sentence-mount'
import type { AnswerPart, ExplainPart } from './sentence-page'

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

  it('keeps the two fields and the full stop in one unit, with the lines for the answers empty', () => {
    const { html } = twoFieldView<SentenceNounItem, 'adjective', CaseId>(undefined, t)
    const unit = html.slice(html.indexOf('class="fields"'))
    expect(html.indexOf('id="lead"')).toBeLessThan(html.indexOf('class="fields"'))
    expect([...unit.matchAll(/id="([^"]*)"/g)].map((match) => match[1])).toEqual(['field-word', 'field-noun', 'end'])
    expect([...unit.matchAll(/<strong class="answer-forms">(.*?)<\/strong>/g)].map((match) => match[1])).toEqual(['', ''])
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
    type = ''
    tabIndex = 0
    readonly dataset: Record<string, string> = {}
    readonly attributes: Record<string, string> = {}
    readonly listeners: Record<string, ((event: { preventDefault(): void }) => void)[]> = {}
    constructor(readonly tagName: string) {}
    setAttribute(name: string, value: string) {
      this.attributes[name] = value
    }
    addEventListener(type: string, listener: (event: { preventDefault(): void }) => void) {
      ;(this.listeners[type] ??= []).push(listener)
    }
    /** Fires an event of `type` at it, as the browser would; says whether a listener prevented its default. */
    fire(type: string): boolean {
      let prevented = false
      for (const listener of this.listeners[type] ?? []) listener({ preventDefault: () => (prevented = true) })
      return prevented
    }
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

  type Remark = 'rare' | 'spoken' | 'dual'
  const chips = (key: `remark.${Remark}`) => ({ 'remark.rare': 'rare', 'remark.spoken': 'spoken', 'remark.dual': 'dual' })[key]
  const form = (value: string): AnswerPart<Remark> => ({ kind: 'form', value })
  const remark = (code: Remark): AnswerPart<Remark> => ({ kind: 'remark', code })
  const explain = (value: string): AnswerPart<Remark> => ({ kind: 'explain', variant: { value, remarks: ['dual'] } })

  it('in a quiz of two fields, whose line is all in bold, is the forms joined by " / ", one text, as it has always been', () => {
    expect(answerPartNodes([form('dobrým'), form('dobrými')], chips, { bold: 'whole-line' })).toEqual(['dobrým / dobrými'])
    expect(answerPartNodes([form('advokátem')], chips, { bold: 'whole-line' })).toEqual(['advokátem'])
  })

  it('in a quiz of two fields, follows each form with remarks by a chip per remark, in the UI language, the forms still text', () => {
    const nodes = answerPartNodes([form('svým'), remark('rare'), remark('spoken'), form('mým'), form('tvým'), remark('rare')], chips, {
      bold: 'whole-line',
    })
    expect(markup(nodes)).toBe(
      'svým <span class="remark" lang="en">rare</span> <span class="remark" lang="en">spoken</span> / mým / tvým <span class="remark" lang="en">rare</span>',
    )
  })

  it('in a quiz of two fields, follows the chip of a dual form by its ⓘ, drawn by `explain`, the next form still after a slash', () => {
    const explainButton = ({ variant }: ExplainPart) =>
      Object.assign(new Element('button'), { className: 'explain', textContent: `ⓘ ${variant.value}` }) as unknown as Node
    const nodes = answerPartNodes([form('nohama'), remark('dual'), explain('nohama'), form('nohami')], chips, { bold: 'whole-line', explain: explainButton })
    expect(markup(nodes)).toBe('nohama <span class="remark" lang="en">dual</span> <button class="explain">ⓘ nohama</button> / nohami')
  })

  it('in personal pronouns, has each form in bold, but not the slashes or the chips', () => {
    const nodes = answerPartNodes([form('jeho'), remark('rare'), form('jej'), form('ho'), remark('spoken')], chips, { bold: 'each-form' })
    expect(markup(nodes)).toBe(
      '<strong>jeho</strong> <span class="remark" lang="en">rare</span> / <strong>jej</strong> / <strong>ho</strong> <span class="remark" lang="en">spoken</span>',
    )
  })

  it('after the ✓ of a right field, is only the chips of the form typed and their ⓘ, with nothing before them', () => {
    const explainButton = () => Object.assign(new Element('button'), { className: 'explain', textContent: 'ⓘ' }) as unknown as Node
    const nodes = answerPartNodes([remark('rare'), remark('dual'), explain('nohama')], chips, { bold: 'whole-line', explain: explainButton })
    expect(markup(nodes)).toBe('<span class="remark" lang="en">rare</span> <span class="remark" lang="en">dual</span> <button class="explain">ⓘ</button>')
    expect(markup(answerPartNodes([remark('rare')], chips, { bold: 'each-form' }))).toBe('<span class="remark" lang="en">rare</span>')
  })

  it('is nothing for a line of nothing: a field that is open, or right with a form without remarks', () => {
    expect(answerPartNodes<Remark>([], chips, { bold: 'whole-line' })).toEqual([])
    expect(answerPartNodes<Remark>([], chips, { bold: 'each-form' })).toEqual([])
  })

  describe('the ⓘ after a form’s chips', () => {
    const malýma: ExplainPart = { kind: 'explain', variant: { value: 'malýma', remarks: ['dual'] } }
    const opened: unknown[][] = []
    const dialog = { open: (...args: unknown[]) => void opened.push(args) }
    afterEach(() => void opened.splice(0))

    it('is a button out of the Tab order, labelled in the UI language by the quiz’s texts', () => {
      const button = formExplainButton(malýma, t, dialog) as unknown as Element
      expect(button).toMatchObject({ tagName: 'button', type: 'button', className: 'explain', tabIndex: -1, textContent: 'ⓘ' })
      expect(button.dataset.i18nLabel).toBe('explanation.open')
      expect(button.attributes['aria-label']).toBe('Explain this form')
    })

    it('opens the explanation dialog on the form with its chips, and does not take the focus', () => {
      const button = formExplainButton(malýma, t, dialog) as unknown as Element
      expect(button.fire('mousedown')).toBe(true)
      expect(opened).toEqual([])
      button.fire('click')
      expect(opened).toEqual([[{ value: 'malýma', remarks: ['dual'] }, undefined]])
    })

    it('hands the dialog the noun’s own explanation, if the noun has it', () => {
      const variant = { value: 'sna', remarks: ['set-phrase' as const] }
      const explanation = { en: 'After <em>ze</em> only.', cs: 'Jen po <em>ze</em>.', de: 'Nur nach <em>ze</em>.' }
      const button = formExplainButton({ kind: 'explain', variant, explanation }, t, dialog) as unknown as Element
      button.fire('click')
      expect(opened).toEqual([[variant, explanation]])
    })
  })
})
