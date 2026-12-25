import type { QuizHost, QuizInstance } from '../quiz-type'
import { mountWordRounds, type WordView } from '../word/word-mount'
import type { DefinedWord } from './items'
import { DefinitionsPage, type FullMeaning } from './page'
import { t } from './texts'

/** The clue, a numbered list of meanings with "Show all" under it; and the result, the link to the word's entry over every meaning in full. */
function definitionsView(page: DefinitionsPage): WordView {
  return {
    clue: `
      <h2 id="clue-title" data-i18n="clue.title"></h2>
      <ol id="clue-list" class="meanings" aria-labelledby="clue-title"></ol>
      <button type="button" id="show-all" class="link"></button>
    `,
    result: `
      <p id="entry"></p>
      <h2 id="result-title" data-i18n="result.title"></h2>
      <ol id="result-list" class="meanings" aria-labelledby="result-title"></ol>
    `,
    attach(find, htmlLang) {
      const clueEl = find('#clue-list')
      const resultEl = find('#result-list')
      const toggle = find('#show-all')
      clueEl.lang = htmlLang
      resultEl.lang = htmlLang

      function render(): void {
        clueEl.replaceChildren(...page.clue.map((text) => meaningItem({ text })))
        toggle.hidden = !page.hasMore
        toggle.textContent = page.expanded ? t('clue.showFewer') : `${t('clue.showAll')} (${page.clueCount})`
        toggle.setAttribute('aria-expanded', String(page.expanded))
        // Both give the answer away, so they are in the page only once the round is checked.
        find('#entry').replaceChildren(...(page.answer ? [entryLink(page.answer.sourceUrl)] : []))
        resultEl.replaceChildren(...page.meanings.map(meaningItem))
      }

      toggle.addEventListener('click', () => {
        page.toggleAll()
        render()
      })
      return render
    },
  }
}

function meaningItem({ note, text }: FullMeaning): HTMLElement {
  const item = document.createElement('li')
  if (note !== undefined) {
    const noteEl = document.createElement('span')
    noteEl.className = 'meaning-note'
    noteEl.textContent = note
    item.append(noteEl, ' ')
  }
  item.append(text)
  return item
}

function entryLink(url: string): HTMLElement {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = t('result.entry')
  return link
}

/**
 * The word quizzes' page (see mountWordRounds) with the word's meanings as its clue: censored and the first five at
 * first, then, once the word is checked, all of them in full, with a link to the word's entry. Records into the meter
 * `words` (per checked word).
 */
export function mountWordFromDefinitions(container: HTMLElement, host: QuizHost<DefinedWord>): QuizInstance {
  const page = new DefinitionsPage({ items: host.items, settings: host.settings, record: host.record, random: Math.random })
  return mountWordRounds(container, host, { page, t, view: definitionsView(page) })
}
