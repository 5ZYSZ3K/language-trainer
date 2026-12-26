import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../i18n'
import { SOURCES, type TextLink } from './index'

// The Licences page shows them. That they exist in every UI language is up to the compiler.
describe.each(SOURCES.map((source) => [source.id, source] as const))('the terms of %s', (_id, source) => {
  it.each(UI_LANGUAGES)('link the source, and name and link its licence if it has one (%s)', (uiLanguage) => {
    const links = source.terms[uiLanguage].filter((piece): piece is TextLink => typeof piece !== 'string')
    expect(links.map(({ url }) => url)).toContain(source.url)
    if (source.license) expect(links).toContainEqual({ text: source.license.name, url: source.license.url })
  })
})
