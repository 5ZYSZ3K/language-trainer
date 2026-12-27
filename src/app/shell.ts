import { Scores, type StorageLike } from '../core/scores'
import { Settings } from '../core/settings'
import { poolKey, type Pool } from '../datasets/pool'
import { createT, getUiLanguage, joinTexts, uiLanguageLabel, setUiLanguage, shellTexts, UI_LANGUAGES } from '../i18n'
import { fillTexts } from '../i18n/dom'
import type { Meter, QuizInstance } from '../quizzes'
import { findById } from '../registry'
import { choose, type Choice, type Registries } from '../selection'
import { closeOnClickOutside, finder, linkedText } from '../ui'
import { CHEVRON_ICON, CLOSE_ICON, INFO_ICON, MENU_ICON, WARNING_ICON } from './icons'
import { menuOf, type MenuTile } from './menu'
import { loadPoolChoice, savePoolChoice } from './pool-choice'
import { attachPopover, returnFocus } from './popover'

export interface ShellDeps {
  /** What can be practised. The page opens on the pool the learner chose last, else on the default one. */
  registries: Registries
  storage: StorageLike
  /** A pool's dataset. The shell only hands its items to the quiz. */
  loadData: (pool: Pool) => Promise<{ items: readonly unknown[] }>
}

// All visible text is filled in from the dictionaries by applyTexts() via the data-i18n attributes. `menu.*`,
// `language.*`, `info.*`, `notice.*`, `licences.*` and `scores.*` are the shell's own texts; `title`, `name`, `intro`, the notes on
// the intro and the typing shortcuts (and the meter labels and the `empty` status) are the quiz type's, shown here on its behalf. The
// quiz owns everything inside #quiz.
const SHELL = `
  <header class="top">
    <h1 class="visually-hidden" data-i18n="title"></h1>
    <button type="button" class="icon-button" id="menu-open" aria-haspopup="dialog" data-i18n-label="menu.open">${MENU_ICON}</button>
    <span class="warning-slot">
      <button type="button" class="icon-button warning" id="notice-open" popovertarget="notice" data-i18n-label="notice.open" hidden>${WARNING_ICON}</button>
    </span>
    <button type="button" class="icon-button" id="info-open" popovertarget="info" data-i18n-label="info.open">${INFO_ICON}</button>
    <button type="button" class="main-meter" id="scores-open" popovertarget="scores">
      <span class="visually-hidden"><span data-i18n="scores.title"></span>, <span id="main-meter-label"></span>:</span>
      <span id="main-meter"></span>${CHEVRON_ICON}
    </button>
  </header>

  <dialog class="menu" id="menu" aria-labelledby="menu-title">
    <div class="menu-panel">
      <div class="menu-top">
        <h2 id="menu-title" data-i18n="menu.title"></h2>
        <button type="button" class="icon-button" id="menu-close" data-i18n-label="menu.close">${CLOSE_ICON}</button>
      </div>
      <section id="menu-languages">
        <h3 id="learned-language-title" data-i18n="menu.learnedLanguage"></h3>
        <div class="switch" id="learned-language" role="group" aria-labelledby="learned-language-title"></div>
      </section>
      <div id="menu-groups"></div>
      <section class="page-language">
        <h3 id="page-language-title" data-i18n="language.label"></h3>
        <div class="switch" id="page-language" role="group" aria-labelledby="page-language-title"></div>
      </section>
    </div>
  </dialog>

  <section class="popover notice" id="notice" popover aria-labelledby="notice-title">
    <strong id="notice-title" data-i18n="notice.title"></strong> <span data-i18n="notice.text"></span>
    <span data-i18n="notice.source"></span> <a id="notice-source" target="_blank" rel="noopener"></a>
  </section>

  <section class="popover" id="info" popover aria-labelledby="info-title">
    <h2 id="info-title" data-i18n="name"></h2>
    <p data-i18n="intro"></p>
    <div id="info-intro-notes"></div>
    <h3 id="info-shortcuts-title" data-i18n="info.shortcuts"></h3>
    <ul id="info-shortcuts"></ul>
  </section>

  <section class="popover" id="scores" popover aria-labelledby="scores-title">
    <h2 id="scores-title" data-i18n="scores.title"></h2>
    <dl id="score-rows"></dl>
    <button type="button" class="link" id="reset" data-i18n="scores.reset"></button>
  </section>

  <div class="stage">
    <p id="status" role="status"></p>
    <div id="quiz"></div>
  </div>

  <footer class="footer">
    <p id="credits"></p>
    <p><a href="./licences.html" target="_blank" data-i18n="licences.title"></a></p>
  </footer>
`

/**
 * The page around a quiz: the header (the menu's button, the warning for a source that is not trusted, the info and the
 * quiz type's main meter), the menu (the learned languages, the quizzes in their quiz groups, the page's language), what
 * the header's other buttons open (the notice about the source, the info, every meter of the quiz type), the status line,
 * the container the quiz is mounted into once the pool's items are loaded, and the footer with the pool's credits, which
 * knows nothing about the round, and the link to the Licences page (in a new tab, so that the round stays). Choosing something else in the menu opens
 * that pool in place, and is remembered.
 */
export async function mountShell(root: HTMLElement, { registries, storage, loadData }: ShellDeps): Promise<void> {
  const first = choose(registries, loadPoolChoice(storage))
  if (!first) throw new Error('No pool is registered, so there is nothing to practise.')
  let choice: Choice = first

  root.innerHTML = SHELL
  const find = finder(root)

  const scores = new Scores(storage)
  const settings = new Settings(storage)
  // What the current pool uses; `openChoice` sets them again whenever the learner chooses another.
  let scoreKey: string
  let text: (key: string) => string
  const statusEl = find('#status')
  const quizEl = find('#quiz')
  const menuEl = find<HTMLDialogElement>('#menu')
  let quiz: QuizInstance | undefined

  // ---- text -------------------------------------------------------------------------------------

  function applyTexts(): void {
    document.documentElement.lang = getUiLanguage()
    document.title = text('title')
    fillTexts(root, text, quizEl)
    root.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === getUiLanguage()))
    })
    renderMenu()
    renderNotice()
    renderIntroNotes()
    renderShortcuts()
    renderCredits()
    quiz?.applyTexts()
  }

  /** The warning in the header, while the pool's source is unverified, and the source its notice links to. */
  function renderNotice(): void {
    const { source } = choice.source
    find('#notice-open').hidden = source.trust !== 'unverified'
    const link = find<HTMLAnchorElement>('#notice-source')
    link.href = source.url
    link.textContent = source.name
  }

  /** What the quiz type adds to its intro for the learned language. */
  function renderIntroNotes(): void {
    const notes = choice.quiz.quizType.introNotes?.[choice.language.id] ?? []
    find('#info-intro-notes').replaceChildren(
      ...notes.map((note) => {
        const line = document.createElement('p')
        line.textContent = text(note)
        return line
      }),
    )
  }

  /** The learned language's typing shortcuts, then the notes the quiz type adds to them. */
  function renderShortcuts(): void {
    const notes = choice.quiz.quizType.shortcutNotes ?? []
    const lines = [...choice.language.texts[getUiLanguage()].shortcutHelp, ...notes.map(text)]
    find('#info-shortcuts-title').hidden = lines.length === 0
    find('#info-shortcuts').replaceChildren(
      ...lines.map((line) => {
        const item = document.createElement('li')
        item.textContent = line
        return item
      }),
    )
  }

  /** The footer: where the pool's data comes from, with links to the sources and their licences. */
  function renderCredits(): void {
    find('#credits').replaceChildren(...linkedText(choice.quiz.credits[getUiLanguage()]))
  }

  function showStatus(key: 'status.loading' | 'status.loadError' | 'empty' | null): void {
    statusEl.hidden = key === null
    if (key) statusEl.dataset.i18n = key
    else delete statusEl.dataset.i18n
    statusEl.textContent = key ? text(key) : ''
  }

  /** One row per meter of the quiz type, in its order: the meter's label and the pool's correct/total. */
  function buildScoreRows(): void {
    find('#main-meter-label').dataset.i18n = mainMeter().label
    find('#score-rows').replaceChildren(
      ...choice.quiz.quizType.meters.map((meter) => {
        const label = document.createElement('dt')
        label.dataset.i18n = meter.label
        const value = document.createElement('dd')
        value.id = `score-${meter.id}`
        const row = document.createElement('div')
        row.append(label, value)
        return row
      }),
    )
  }

  function renderScores(): void {
    const poolScores = scores.get(scoreKey)
    const countOf = (meter: Meter) => {
      const { correct, total } = poolScores[meter.id] ?? { correct: 0, total: 0 }
      return `${correct}/${total}`
    }
    for (const meter of choice.quiz.quizType.meters) find(`#score-${meter.id}`).textContent = countOf(meter)
    find('#main-meter').textContent = countOf(mainMeter())
  }

  /** The quiz type's main meter. That it is one of its meters is checked by the registry test. */
  function mainMeter(): Meter {
    const { meters, mainMeter: id } = choice.quiz.quizType
    return findById(meters, id)!
  }

  // ---- menu -------------------------------------------------------------------------------------

  function switchTo(change: Partial<Pool>): void {
    const next = choose(registries, { ...choice.quiz.pool, ...change })
    if (!next) return
    savePoolChoice(storage, next.quiz.pool)
    void openChoice(next)
  }

  /**
   * Draws what the menu offers: the learned languages, once there are two, and the tiles of the quizzes under their quiz
   * groups. It is redrawn on every choice and on every change of the UI language, whose names it shows.
   */
  function renderMenu(): void {
    const uiLanguage = getUiLanguage()
    const { languages, groups } = menuOf(registries, choice)

    find('#menu-languages').hidden = languages.length === 0
    find('#learned-language').replaceChildren(
      ...languages.map((language) => {
        const current = language === choice.language
        const button = switchButton(language.texts[uiLanguage].name, () => {
          if (current) return
          switchTo({ language: language.id })
          // The buttons have been drawn anew, the one with the focus too.
          find('#learned-language [aria-pressed="true"]').focus()
        })
        button.setAttribute('aria-pressed', String(current))
        return button
      }),
    )

    find('#menu-groups').replaceChildren(
      ...groups.map(({ group, tiles }) => {
        const section = document.createElement('section')
        const title = document.createElement('h3')
        title.id = `group-${group.id}`
        title.textContent = group.texts[uiLanguage].name
        section.setAttribute('aria-labelledby', title.id)
        const tilesEl = document.createElement('div')
        tilesEl.className = 'tiles'
        tilesEl.append(...tiles.map(tileElement))
        section.append(title, tilesEl)
        return section
      }),
    )
  }

  /** One of the buttons side by side in a switch (`.switch`). Which one is pressed is up to the caller. */
  function switchButton(label: string, onClick: () => void): HTMLButtonElement {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.addEventListener('click', onClick)
    return button
  }

  /** A quiz's button in the menu. It opens the quiz, unless it is the one on the page, whose round goes on. */
  function tileElement({ quiz: { pool, quizType }, source, current, namesSource }: MenuTile): HTMLElement {
    const tile = document.createElement('button')
    tile.type = 'button'
    tile.className = 'tile'
    if (current) tile.setAttribute('aria-current', 'true')

    const name = document.createElement('span')
    name.className = 'tile-name'
    name.textContent = quizType.texts[getUiLanguage()].name
    if (namesSource) {
      const sourceName = document.createElement('span')
      sourceName.className = 'tile-source'
      sourceName.textContent = source.name
      name.append(' ', sourceName)
    }
    tile.append(name)
    if (source.trust === 'unverified') {
      const warning = document.createElement('span')
      warning.className = 'visually-hidden'
      warning.textContent = ` (${text('menu.unverified')})`
      tile.append(warning)
      tile.insertAdjacentHTML('beforeend', WARNING_ICON)
    }
    tile.addEventListener('click', () => {
      menuEl.close()
      if (!current) switchTo(pool)
    })
    return tile
  }

  // ---- header and static controls --------------------------------------------------------------

  const langGroup = find('#page-language')
  for (const uiLanguage of UI_LANGUAGES) {
    const button = switchButton(uiLanguageLabel(uiLanguage), () => {
      setUiLanguage(uiLanguage, storage)
      applyTexts()
    })
    button.dataset.lang = uiLanguage
    langGroup.append(button)
  }

  const menuOpenEl = find('#menu-open')
  const menuCloseEl = find('#menu-close')
  menuOpenEl.addEventListener('click', () => {
    // Safari does not give a pressed button the focus, but the focus must come back here when the menu closes.
    menuOpenEl.focus({ preventScroll: true })
    menuEl.showModal()
    // Safari still takes the menu for hidden while it opens, and does not give the focus to anything in it.
    menuCloseEl.focus({ preventScroll: true })
  })
  menuCloseEl.addEventListener('click', () => menuEl.close())
  closeOnClickOutside(menuEl)
  menuEl.addEventListener('close', () => returnFocus(menuOpenEl))

  attachPopover(find('#notice-open'), find('#notice'))
  attachPopover(find('#info-open'), find('#info'))
  attachPopover(find('#scores-open'), find('#scores'))

  find('#reset').addEventListener('click', () => {
    if (window.confirm(text('scores.resetConfirm'))) {
      scores.reset()
      renderScores()
    }
  })

  // ---- pools ------------------------------------------------------------------------------------

  /** (Re)builds the quiz in its container. Without items it shows no round. */
  function mountQuiz(items: readonly unknown[]): void {
    const { quizType } = choice.quiz
    const key = scoreKey
    quiz = quizType.mount(quizEl, {
      items,
      pool: key,
      language: choice.language,
      settings: { get: () => settings.get(key), set: (value) => settings.set(key, value) },
      record(meterId, correct) {
        scores.record(key, meterId, correct)
        renderScores()
      },
    })
  }

  /** Bumped by every opened pool, so that a dataset that arrives after the learner moved on is dropped. */
  let opened = 0

  /** Makes `next` the pool on the page: its texts, meters and scores first, then its quiz once the dataset is loaded. */
  async function openChoice(next: Choice): Promise<void> {
    const mine = ++opened
    choice = next
    const { pool, quizType } = next.quiz
    scoreKey = poolKey(pool)
    text = createT(joinTexts(shellTexts, quizType.texts))
    quiz = undefined
    buildScoreRows()
    applyTexts()
    renderScores()
    showStatus('status.loading')
    // While the dataset loads (and if it fails or is empty) the quiz is mounted with no items.
    mountQuiz([])
    let items: readonly unknown[]
    try {
      items = (await loadData(pool)).items
    } catch {
      if (mine === opened) showStatus('status.loadError')
      return
    }
    if (mine !== opened) return
    if (items.length === 0) {
      showStatus('empty')
      return
    }
    showStatus(null)
    mountQuiz(items)
  }

  await openChoice(first)
}
