import type { QuizHost, QuizInstance } from '../quiz-type'
import { mountWordRounds, type WordView } from '../word/word-mount'
import type { DefinedWord } from './items'
import { DefinitionsPage, type ShownMeaning } from './page'
import { t } from './texts'

/**
 * The clue, a numbered list of meanings with "Show all" under it, which the check fills in where it
 * stands; and the result, the link to the word's entry.
 */
function definitionsView(page: DefinitionsPage): WordView {
  return {
    clue: `
      <h2 id="clue-title" data-i18n="clue.title"></h2>
      <ol id="clue-list" class="meanings" aria-labelledby="clue-title"></ol>
      <p class="show-all"><button type="button" id="show-all" class="link"></button></p>
    `,
    result: '<span id="entry"></span>',
    attach(find, htmlLang) {
      const clueEl = find('#clue-list')
      const toggle = find('#show-all')
      clueEl.lang = htmlLang

      function render(): void {
        clueEl.replaceChildren(...page.meanings.map(meaningItem))
        toggle.hidden = !page.hasMore
        toggle.textContent = page.expanded ? t('clue.showFewer') : `${t('clue.showAll')} (${page.meaningCount})`
        toggle.setAttribute('aria-expanded', String(page.expanded))
        // It gives the answer away, so it is in the page only once the round is checked.
        find('#entry').replaceChildren(...(page.answer ? [entryLink(page.answer.sourceUrl)] : []))
      }

      toggle.addEventListener('click', () => {
        page.toggleAll()
        render()
      })
      return render
    },
  }
}

function meaningItem({ note, text }: ShownMeaning): HTMLElement {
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
 * The word quizzes' page (see mountWordRounds) with the word's meanings as its clue: censored until the word is
 * checked, then in full in the same place, with a link to the word's entry beside the word. Records into the meter
 * `words` (per checked word).
 */
export function mountWordFromDefinitions(container: HTMLElement, host: QuizHost<DefinedWord>): QuizInstance {
  const page = new DefinitionsPage({ items: host.items, settings: host.settings, record: host.record, random: Math.random })
  return mountWordRounds(container, host, { page, t, view: definitionsView(page) })
}
