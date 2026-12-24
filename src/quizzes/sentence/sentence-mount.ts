import { getUiLanguage } from '../../i18n'
import { fillTexts } from '../../i18n/dom'
import { enableShortcuts, fillSpecialChars, finder, renderShortcutHelp, syncRoundActions, type UiTextKey } from '../../ui'
import type { CaseId } from '../noun-declension/cells'
import { createExplanationDialog, explainButton, type ExplanationDialog } from '../noun-declension/explanation-dialog'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { createFilterDialog } from './filter-dialog'
import type { SentenceNounItem } from './sentence-items'
import type { AnswerPart, ExplainPart, TwoFieldSentencePage, SentenceRoundPage } from './sentence-page'
import { fieldLabelKey, formText, remarkLabelKey, type NounRemarkTextKey, type SentenceTextKey } from './sentence-texts'

/** Looks up an element of the quiz's area (see finder). */
export type Find = ReturnType<typeof finder>

/**
 * A sentence quiz's own part of its area: its round, which the shared part puts above the special characters and the
 * buttons and hides while there is nothing to ask.
 */
export interface SentenceView {
  /**
   * The round's HTML: what is shown above the sentence, and the sentence with a `.blank` per field, in field order,
   * each an input and an `.answer` holding an `.answer-forms`, where its answer line goes, or the chips of a right form
   * (see answerPartNodes). Its texts are `data-i18n` attributes, filled in with the rest of the area.
   */
  readonly html: string
  /**
   * The HTML of the view's own dialogs, if it has any, which the shared part puts beside its filter dialog, outside the
   * exercise: an Enter in one is the dialog's, never the exercise's, which would start the next sentence.
   */
  readonly dialogs?: string
  /** The text of the button that checks every open field: `checkAll`, or `check` for a quiz of one field. */
  readonly checkKey: 'check' | 'checkAll'
  /**
   * Called once the HTML is in the area (`find` looks inside it), with the learned language's `lang`: gives what draws the
   * round on the page into it, its words and each checked field's answer line, on every change and language switch. The
   * fields' states are drawn by the shared part.
   */
  attach(find: Find, htmlLang: string): () => void
}

/**
 * What of an answer line is in bold: each form, in a `<strong>` of its own, the slashes not (personal pronouns'); or the
 * whole line, slashes too, since its `.answer-forms` is itself a `<strong>` (a quiz of two fields'), so the forms are
 * text in it.
 */
export type AnswerLineBold = 'each-form' | 'whole-line'

/**
 * What a checked field shows (see AnswerPart) as the nodes of its `.answer-forms`: a wrong one's answer line, the forms
 * joined by " / ", in bold as `bold` says, each one with remarks followed by a chip per remark and, if it has one, its ⓘ,
 * which `explain` makes (a line with no ⓘ needs none); or a right one's chips and ⓘ alone. The forms are in the learned
 * language, as the sentence they are in; a chip is in the UI language, its text `remark.<code>` from `t`, styled as
 * every remark's tag, never bold (see .remark). The text between two elements is one text, so a line of a quiz of two
 * fields without remarks is the one text it has always been (`dobrým / dobrými`).
 */
export function answerPartNodes<Remark extends string>(
  parts: readonly AnswerPart<Remark>[],
  t: (key: NoInfer<`remark.${Remark}`>) => string,
  { bold, explain }: { readonly bold: AnswerLineBold; readonly explain?: (part: ExplainPart) => Node },
): (Node | string)[] {
  const nodes: (Node | string)[] = []
  /** Adds `node` to the line, a text to the text the line ends with, if it does. */
  const add = (node: Node | string): void => {
    const last = nodes.length - 1
    if (typeof node === 'string' && typeof nodes[last] === 'string') nodes[last] += node
    else nodes.push(node)
  }
  let forms = 0
  for (const part of parts) {
    if (part.kind === 'explain') {
      if (explain) {
        add(' ')
        add(explain(part))
      }
      continue
    }
    if (part.kind === 'remark') {
      const chip = document.createElement('span')
      chip.className = 'remark'
      // The sentence is in the learned language, the chip in the UI language.
      chip.lang = getUiLanguage()
      chip.textContent = t(remarkLabelKey(part.code))
      // A right field has no form before its chips.
      if (nodes.length > 0) add(' ')
      add(chip)
      continue
    }
    if (forms++ > 0) add(' / ')
    if (bold === 'whole-line') {
      add(part.value)
      continue
    }
    const form = document.createElement('strong')
    form.textContent = part.value
    add(form)
  }
  return nodes
}

// The quiz's area of the page. The static texts are filled in by applyTexts() via the data-i18n attributes; the round
// is drawn by render(), the view's part of it by the view.
const area = ({ html, checkKey, dialogs = '' }: SentenceView) => `
  <main id="exercise" hidden>
    <div id="round">${html}</div>
    <p id="nothing" class="nothing" data-i18n="nothing" hidden></p>
    <div id="chars" class="chars" role="group" data-i18n-label="chars.label"></div>
    <div class="actions">
      <button type="button" id="filters" data-i18n="filters.open"></button>
      <button type="button" id="check-all" data-i18n="${checkKey}"></button>
      <button type="button" id="next"></button>
    </div>
  </main>

  <dialog id="filter-dialog" class="filters"></dialog>${dialogs}

  <section class="help" aria-labelledby="help-title">
    <h2 id="help-title" data-i18n="help.title"></h2>
    <ul id="help-list"></ul>
  </section>
`

/** What a sentence quiz hands the shared DOM: its page, the translator of its area and its own part of the area. */
export interface SentenceRoundsOptions<C extends CaseId> {
  /**
   * The quiz's page over the host's items, settings and meters; undefined when the learned language has nothing to check
   * answers against (no generator or table for it): then only the help is shown.
   */
  readonly page: SentenceRoundPage<unknown, C> | undefined
  /** Translates what the quiz's area shows: its own texts (every sentence quiz text, and its view's) and the shared type-in ones. */
  readonly t: (key: NoInfer<SentenceTextKey<C>> | UiTextKey) => string
  readonly view: SentenceView
}

/**
 * The page of any sentence quiz (see SentenceRoundPage, which decides everything this draws): the quiz's round (its
 * view), the special characters, and "Filters" (a dialog of the forms of the cases the quiz offers, a case and a number
 * each, as the noun quiz's), "Check all" (or "Check") and "Skip", which turns into "Next sentence" once every field is
 * checked. Enter checks a field and moves on to the next open one; once every field is checked, it starts the next
 * sentence. Records into the quiz's meters (per checked field, and per completed sentence if it has that meter).
 */
export function mountSentenceRounds<C extends CaseId>(container: HTMLElement, host: QuizHost<unknown>, { page, t, view }: SentenceRoundsOptions<C>): QuizInstance {
  const { items, language } = host
  container.innerHTML = area(view)
  const find = finder(container)

  const exerciseEl = find('#exercise')
  const roundEl = find('#round')
  const nothingEl = find('#nothing')
  const helpList = find('#help-list')
  const checkAllEl = find<HTMLButtonElement>('#check-all')
  const nextEl = find<HTMLButtonElement>('#next')
  const blanks = [...container.querySelectorAll<HTMLElement>('.blank')]
  const inputs = blanks.map((blank) => blank.querySelector('input')!)
  const renderView = view.attach(find, language.htmlLang)

  function applyStaticTexts(): void {
    // The language's shortcut lines are the whole list: this quiz has no notes of its own.
    renderShortcutHelp(helpList, language.texts[getUiLanguage()].shortcutHelp)
    fillTexts(container, t)
  }

  // Without a page there is nothing to check answers against: no round, only the help.
  if (!page) {
    applyStaticTexts()
    return { applyTexts: applyStaticTexts }
  }
  let lastFocused: HTMLInputElement | undefined

  function applyTexts(): void {
    applyStaticTexts()
    filterDialog.applyTexts()
    render()
  }

  /** Mirrors the page's state into the DOM. */
  function render(): void {
    const asking = page!.sentence !== undefined
    roundEl.hidden = !asking
    nothingEl.hidden = asking
    if (asking) renderView()
    page!.fields.forEach((field, i) => {
      blanks[i]!.dataset.state = field.state
      inputs[i]!.readOnly = field.state !== 'open'
    })
    syncRoundActions(checkAllEl, nextEl, page!.complete, t)
  }

  /** Draws the sentence the page has just started, with empty fields, and puts the focus in the first one. */
  function showNewSentence(): void {
    for (const input of inputs) input.value = ''
    lastFocused = undefined
    render()
    if (page!.sentence) inputs[0]!.focus()
  }

  function newSentence(): void {
    page!.start()
    showNewSentence()
  }

  // ---- static controls --------------------------------------------------------------------------

  // Closing the dialog applies its ticks; if they changed, the page has started a new sentence.
  const filterDialog = createFilterDialog(find<HTMLDialogElement>('#filter-dialog'), page.filterDraft, { cases: page.cases, t }, () => {
    if (page.closeFilter()) showNewSentence()
  })
  find('#filters').addEventListener('click', () => {
    page.openFilter()
    filterDialog.open()
  })

  // Characters go into the field last typed in, or the first one still open.
  fillSpecialChars(find('#chars'), language, () =>
    lastFocused && !lastFocused.readOnly ? lastFocused : inputs.find((input) => !input.readOnly),
  )

  inputs.forEach((input, i) => {
    input.lang = language.htmlLang
    enableShortcuts(input, language.shortcuts)
    input.addEventListener('focus', () => (lastFocused = input))
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return
      event.preventDefault()
      const next = page.enter(i, input.value)
      render()
      if (next !== undefined) inputs[next]!.focus()
    })
  })

  checkAllEl.addEventListener('click', () => {
    page.checkAll(inputs.map((input) => input.value))
    render()
  })
  nextEl.addEventListener('click', newSentence)

  // Enter once the sentence is done starts the next one, wherever in the exercise the focus is. This listens while the
  // event is still on its way down (capture), before any field or button sees it: so the Enter that checks the last
  // field (sentence not done yet) is left to the field, and only a later Enter gets here.
  exerciseEl.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' || !page.complete) return
      // Stop here: a button must not also be activated by this Enter.
      event.preventDefault()
      event.stopPropagation()
      newSentence()
    },
    true,
  )

  // ---- start ------------------------------------------------------------------------------------

  applyTexts()
  if (items.length > 0) {
    exerciseEl.hidden = false
    newSentence()
  }
  return { applyTexts }
}

/** What a sentence quiz of two fields hands the shared DOM: its page, and the translator of its area. */
export interface TwoFieldMountOptions<Noun extends SentenceNounItem, Kind extends string, C extends CaseId, Remark extends string = never> {
  /**
   * The quiz's page over the host's items, settings and meters; undefined when the learned language has nothing to check
   * answers against (no adjective declension generator, no demonstrative pronoun table): then only the help is shown.
   */
  readonly page: TwoFieldSentencePage<Noun, Kind, C, Remark> | undefined
  /**
   * Translates what the quiz's area shows: its own texts (every sentence quiz text, `field.<kind>`, `field.noun`, a
   * `remark.<code>` for each remark its word's variants may have, and the texts of a noun's remarks) and the shared type-in ones.
   */
  readonly t: (key: NoInfer<SentenceTextKey<C> | `field.${Kind}` | 'field.noun' | `remark.${Remark}` | NounRemarkTextKey> | UiTextKey) => string
}

/**
 * The ⓘ after a form's chips (see explainButton), labelled by the quiz's texts: it opens `dialog`, the noun quiz's
 * explanation dialog, on the form with its chips, over the shared explanations of its remarks and then the noun's own, if
 * the part has it.
 */
export function formExplainButton({ variant, explanation }: ExplainPart, t: (key: 'explanation.open') => string, dialog: ExplanationDialog): HTMLButtonElement {
  return explainButton(t('explanation.open'), () => dialog.open(variant, explanation))
}

/**
 * The round of a sentence quiz of two fields: the first blank's word and the noun in their base forms with the case and
 * number above the sentence, then the verb form, a field for the word and one for the noun, and a full stop. A wrong
 * field's answer line is every form it accepts, each with remarks followed by a chip per remark, in the UI language, and,
 * where a remark has an explanation, an ⓘ that opens the explanation dialog; a right field shows the chips and the ⓘ of the
 * form typed. The page's kind names the first field's label,
 * `field.<kind>`; without a page no round is shown, and that field has no label.
 */
export function twoFieldView<Noun extends SentenceNounItem, Kind extends string, C extends CaseId, Remark extends string = never>(
  page: TwoFieldSentencePage<Noun, Kind, C, Remark> | undefined,
  t: TwoFieldMountOptions<Noun, Kind, C, Remark>['t'],
): SentenceView {
  // Typed as a key of the translator, which the quiz's texts must have.
  const wordLabel: Parameters<typeof t>[0] | undefined = page && fieldLabelKey(page.kind)
  return {
    html: `
      <p id="prompt" class="prompt sentence-prompt"><strong id="word"></strong> · <strong id="noun"></strong> — <span id="form"></span></p>
      <p id="sentence" class="sentence">
        <span id="lead" class="lead"></span>
        <span class="cell blank" data-state="open">
          <input id="field-word" type="text"${wordLabel === undefined ? '' : ` data-i18n-label="${wordLabel}"`} autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" />
          <span class="answer"><strong class="answer-forms"></strong></span>
        </span>
        <span class="cell blank" data-state="open">
          <input id="field-noun" type="text" data-i18n-label="field.noun" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" />
          <span class="answer"><strong class="answer-forms"></strong></span>
        </span>
        <span id="end" class="end"></span>
      </p>
    `,
    checkKey: 'checkAll',
    dialogs: '<dialog id="explanation-dialog" class="explanation"></dialog>',
    attach(find, htmlLang) {
      for (const element of [find('#word'), find('#noun'), find('#sentence')]) element.lang = htmlLang
      const answerEls = [...find('#sentence').querySelectorAll<HTMLElement>('.answer-forms')]
      const leadEl = find('#lead')
      // Its Close button is labelled with the rest of the area, by the quiz's texts.
      const explanationDialog = createExplanationDialog(find<HTMLDialogElement>('#explanation-dialog'), htmlLang)
      const explain = (part: ExplainPart) => formExplainButton(part, t, explanationDialog)
      return () => {
        const sentence = page!.sentence!
        find('#word').textContent = sentence[page!.kind]
        find('#noun').textContent = sentence.noun
        find('#form').textContent = formText(t, sentence.caseId, sentence.number)
        leadEl.textContent = sentence.lead
        leadEl.hidden = sentence.lead === ''
        find('#end').textContent = sentence.end
        // A wrong field's answer line, a right one's chips. All of the line is bold here, the slashes too, as it has always
        // been in a quiz of two fields; a chip is not (see .remark), nor an ⓘ (see .explain).
        page!.answerParts.forEach((parts, i) => answerEls[i]!.replaceChildren(...answerPartNodes(parts, t, { bold: 'whole-line', explain })))
      }
    },
  }
}

/**
 * The page of a sentence quiz of two fields (see TwoFieldSentencePage, which decides everything this draws): one sentence
 * per round, with the first blank's word and the noun in their base forms with the case and number above it, then the
 * verb form, a field for the word and one for the noun, and a full stop (see twoFieldView, and mountSentenceRounds for
 * the rest of the page).
 */
export function mountTwoFieldSentenceQuiz<Noun extends SentenceNounItem, Kind extends string, C extends CaseId, Remark extends string = never>(
  container: HTMLElement,
  host: QuizHost<unknown>,
  { page, t }: TwoFieldMountOptions<Noun, Kind, C, Remark>,
): QuizInstance {
  return mountSentenceRounds(container, host, { page, t, view: twoFieldView(page, t) })
}
