import { closeOnClickOutside, finder } from '../../ui'
import { t } from './texts'
import { isRemarkCode, legendOf, parseRemark, type NumeralVersion } from './versions'

export interface VersionsDialog {
  /** Opens the dialog on `versions`, in their order. */
  open(versions: readonly NumeralVersion[]): void
}

/**
 * Builds the dialog of a number's versions inside `dialog` (a `<dialog>` the quiz put in its area): every version with
 * its remarks, and the legend of those. It scrolls, and its Close button stays in view. It is filled in, in the UI
 * language, each time it opens, and emptied when it closes, so that the page holds no answer before a check; the static
 * texts are filled in with the rest of the quiz's area. The button, Esc or a click outside closes it, and the browser puts
 * the focus back where it was.
 */
export function createVersionsDialog(dialog: HTMLDialogElement, htmlLang: string): VersionsDialog {
  dialog.innerHTML = `
    <form method="dialog">
      <h2 id="versions-title"><span data-i18n="versions.title"></span> <span id="versions-count"></span></h2>
      <ul id="versions" class="versions"></ul>
      <div id="legend" class="legend">
        <h3 data-i18n="legend.title"></h3>
        <dl id="legend-list"></dl>
        <p id="legend-parts" data-i18n="legend.parts"></p>
      </div>
      <div class="versions-actions">
        <button type="submit" class="primary" data-i18n="versions.close"></button>
      </div>
    </form>
  `
  dialog.setAttribute('aria-labelledby', 'versions-title')
  const find = finder(dialog)

  function versionItem(version: NumeralVersion): HTMLElement {
    const item = document.createElement('li')
    const value = document.createElement('span')
    value.className = 'version'
    value.lang = htmlLang
    value.textContent = version.value
    item.append(value, ...remarkTags(version, htmlLang))
    return item
  }

  /** Explains the remarks of `versions`, and the brackets if any remark has them. Hidden when there are none. */
  function renderLegend(versions: readonly NumeralVersion[]): void {
    const { codes, hasParts } = legendOf(versions)
    find('#legend').hidden = codes.length === 0
    find('#legend-parts').hidden = !hasParts
    find('#legend-list').replaceChildren(
      ...codes.map((code) => {
        const row = document.createElement('div')
        const term = document.createElement('dt')
        term.textContent = isRemarkCode(code) ? t(`remark.${code}`) : code
        const description = document.createElement('dd')
        description.textContent = isRemarkCode(code) ? t(`legend.${code}`) : ''
        row.append(term, description)
        return row
      }),
    )
  }

  function fill(versions: readonly NumeralVersion[]): void {
    find('#versions-count').textContent = `(${versions.length})`
    find('#versions').replaceChildren(...versions.map(versionItem))
    renderLegend(versions)
  }

  closeOnClickOutside(dialog)
  dialog.addEventListener('close', () => fill([]))

  return {
    open(versions) {
      fill(versions)
      dialog.showModal()
      dialog.scrollTop = 0
    },
  }
}

/** One tag per remark: its label in the UI language, and the part of the number it is about in brackets. */
export function remarkTags(version: NumeralVersion, htmlLang: string): HTMLElement[] {
  return version.remarks.map((remark) => {
    const { code, part } = parseRemark(remark)
    const tag = document.createElement('span')
    tag.className = 'remark'
    tag.append(isRemarkCode(code) ? t(`remark.${code}`) : code)
    if (part !== undefined) {
      const partEl = document.createElement('span')
      partEl.lang = htmlLang
      partEl.textContent = part
      tag.append(' (', partEl, ')')
    }
    return tag
  })
}
