import siteLicence from '../../LICENSE?raw'
import fontLicence from '../fonts/Comic-Relief-OFL.txt?raw'
import { getUiLanguage, t } from '../i18n'
import { fillTexts } from '../i18n/dom'
import type { Source } from '../sources'
import { finder, linkedText } from '../ui'

// The licences themselves are in English in every UI language: only the original wording counts.
const PAGE = `
  <main class="licences">
    <p><a href="./" data-i18n="licences.back"></a></p>
    <h1 data-i18n="licences.title"></h1>
    <p data-i18n="licences.intro"></p>

    <h2 data-i18n="licences.site"></h2>
    <p data-i18n="licences.siteText"></p>
    <pre id="site-licence" lang="en"></pre>

    <h2 data-i18n="licences.data"></h2>
    <div id="sources"></div>

    <h2 data-i18n="licences.font"></h2>
    <p data-i18n="licences.fontText"></p>
    <pre id="font-licence" lang="en"></pre>
  </main>
`

/** The Licences page: the licence of the site itself, the terms of every source's data, and the font's licence. */
export function mountLicences(root: HTMLElement, sources: readonly Source[]): void {
  document.documentElement.lang = getUiLanguage()
  document.title = t('licences.title')
  root.innerHTML = PAGE
  fillTexts(root, t)

  const find = finder(root)
  find('#site-licence').textContent = siteLicence
  find('#font-licence').textContent = fontLicence
  find('#sources').append(
    ...sources.flatMap((source) => {
      const name = document.createElement('h3')
      name.textContent = source.name
      const terms = document.createElement('p')
      terms.append(...linkedText(source.terms[getUiLanguage()]))
      return [name, terms]
    }),
  )
}
