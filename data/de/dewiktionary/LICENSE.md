# Licence of the data in this folder

The forms, synonyms, parts of speech and genders in `word-facts.json`, the definitions in `definitions.json`, the forms of further words in
`other-forms.json` and what `inflection.json` says of the forms come from the
[Deutsches Wiktionary](https://de.wiktionary.org/), the German Wiktionary, by its authors. The `sourceUrl` of each item of
`word-facts.json` is the page of its entry, whose history lists them; what the other files say of the same word comes from that
entry too, and a word that is only in `other-forms.json` or `inflection.json` has its entry at `https://de.wiktionary.org/wiki/<word>`. They were read from the export of [kaikki.org](https://kaikki.org/).

The text was changed: words were selected, and particles such as `sehr` were made adverbs. In the definitions, numbers
that refer to other meanings were written anew or taken out, raised numbers on words and signs were taken out, and where
the source divides a meaning, the definition of the whole was put before that of each part. What marks a meaning as
reflexive or as out of use was put in the same few words. A noun's genders
were named in the same few words too, the first of its table of inflection first, and two nouns were given theirs by hand.
Of the forms listed, those that are none of the word, such as
abbreviations, diminutives, the other gender's nouns and Swiss spellings, were left out, and so were pieces of phrases
among the verbs' synonyms, and diminutives and the other gender's nouns among all synonyms. A noun's synonyms that are adjectives
used as nouns were given their form after the definite article too, and one synonym was added by hand. The declined participles
that a verb's definitions use were added to its forms. In `inflection.json`, the forms of separable verbs were put into the finite form and the
separable prefix, the forms of a noun were compared to find those that are only plural, and verbs are only marked as reflexive or not. Examples and quotations were not taken.

This data is available under the
[Creative Commons Attribution-ShareAlike 4.0 International licence](https://creativecommons.org/licenses/by-sa/4.0/)
(CC BY-SA 4.0), as the source is.
