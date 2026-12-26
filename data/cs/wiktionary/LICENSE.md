# Licence of the data in this folder

The forms, synonyms and parts of speech in `word-facts.json`, the definitions in `definitions.json` and the forms in
`other-forms.json` come from [Wikislovník](https://cs.wiktionary.org/), the Czech Wiktionary, by its authors. The
`sourceUrl` of each item of `word-facts.json` is the page of its entry, whose history lists them; the definitions of the
same word come from that entry too. The forms in `other-forms.json` come from the entry of their own word, at
`https://cs.wiktionary.org/wiki/<prompt>`, with its `prompt`. The verbs' aspect partners, in `word-facts.json`, come from the Czech entries of the
[English Wiktionary](https://en.wiktionary.org/), by its authors. Both were read from the exports of
[kaikki.org](https://kaikki.org/).

The text was changed: words and meanings were selected, notes and references to other meanings were taken out of the
definitions or set apart, some synonyms were added by hand, and each item of `definitions.json` says which words
of a definition the quiz shows blanked. Examples and quotations were not taken.

This data is available under the
[Creative Commons Attribution-ShareAlike 4.0 International licence](https://creativecommons.org/licenses/by-sa/4.0/)
(CC BY-SA 4.0), as both sources are.
