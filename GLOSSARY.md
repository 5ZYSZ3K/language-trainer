# Language trainer

A backendless website for practising the words of a foreign language and how they inflect: a quiz shows a word, a number, a
sentence or a clue, the learner types what it asks for and checks it. Today the languages are Czech and, for the word
quizzes alone, German; the data is made ahead of time and shipped with the page.

## Language

### What is practised

**Language**:
The language being learned (Czech or German today). It defines the special characters and the typing shortcuts. Say *learned
language* wherever it could be mistaken for the UI language.
_Avoid_: target language, locale

**UI language**:
The language of the page's own texts (English, Czech or German today), chosen in the menu's *Page language*. It has
nothing to do with what is learned.
_Avoid_: language (on its own), locale

**Quiz type**:
One kind of quiz: present-tense verb conjugation, noun declension, numerals, adjectives with nouns, demonstratives with
nouns, personal pronouns, possessives with nouns, words from definitions or words from sentences. It owns its contract,
its interaction, its meters and its texts. Its id is permanent: a quiz type that is removed, such as
`translation-from-polish`, leaves its id unused for good.
_Avoid_: exercise, mode, game

**Quiz group**:
The quiz types that practise the same kind of thing, shown together in the page's menu: *word forms*, *sentences* or
*vocabulary*. Every quiz type is in one. It says nothing about the source.
_Avoid_: category (that is a noun's), section

**Source**:
Where data comes from: the Internetová jazyková příručka, Wikislovník (the Czech Wiktionary), the Deutsches Wiktionary (the
German one), Tatoeba, or the site's own rules. Every source has a trust level. Its id is permanent: a source that is removed, such as `handouts`, leaves its id
unused for good.
_Avoid_: provider, dictionary

**Trusted / unverified**:
A source's trust level. While a quiz of an unverified source is open, the page warns that its answers have not been
checked against an authoritative reference.

**Pool**:
A (language, source, quiz type) combination: the thing the learner practises. Items are drawn from the pool's dataset
alone, and scores and settings are kept per pool.
_Avoid_: deck, set, exercise

**Dataset**:
All the items of one quiz type, for one language, from one source. It has a file of its own, unless it is joined.
_Avoid_: word list, data file

**Credits**:
What the page's footer says about a pool: the sources its data comes from, how it was used, and the licence of a source
that has one. They are the same for every item; credit for one item, such as the link to a word's dictionary entry, is
part of the quiz.
_Avoid_: attribution, acknowledgements

**Terms**:
What the Licences page says about a source: under what licence its data may be reused, or that it has none. They are the
source's, where credits are a pool's.
_Avoid_: conditions, rights

**Manual dataset**:
A dataset that no adapter makes: one written by hand (the numerals ranges), or a joined dataset.

**Joined dataset**:
A manual dataset with no file of its own: a join makes it from other datasets, join files, lists and other hand-written
input when its quiz opens. The datasets of the sentence quizzes are joined, and those of words from definitions and words
from sentences.

**Join**:
What makes one joined dataset from its inputs. The page runs it when the quiz opens; the build runs it too, to check
its inputs and the items it makes. A problem stops the build; a gap is only warned about.
_Avoid_: merge, generate

**Join file**:
A data file that only joins read, one or several, so it is no dataset and no pool has it. It holds something a source
says, once, is named after its contents and is kept under that source: the example sentences under Tatoeba, the words'
facts and their meanings under the Wiktionary of their language.
_Avoid_: partial dataset, side file (that is source material's)

### A round

**Item**:
One thing a quiz can ask about: a word with its cells (verbs, nouns), a number range (numerals), or a noun of a
sentence quiz with its categories. The dataset of adjectives with nouns also holds its adjectives as items, each with
the categories it fits, the nouns it names, or both: a round on a noun takes an adjective that fits it. The dataset of a
sentence quiz also holds its governing verbs as items, each with the forms its sentences show and the categories it
fits, if it says any; they frame a round but are never asked about.
_Avoid_: entry, card, question, word (numerals items are not words)

**Prompt**:
What an item shows and is known by: a verb's infinitive with its reflexive particle (`bát se`), or a noun's dictionary
form (`dveře`). No two items of a dataset share one. In a word quiz the item is known by its word, which is the answer,
so the page shows the clue in its place.
_Avoid_: headword, lemma

**Cell**:
One form of an item for the learner to type, such as the 2nd person singular or the genitive plural, with every form
that counts as correct for it.
_Avoid_: field, slot, input (those are the page's controls)

**Accepted form**:
A form that counts as a correct answer for a cell: the value of one of its variants. A cell has at least one.
_Avoid_: answer, solution

**Variant**:
One of the forms a source lists for a cell (`mohu, můžu`): its value, which is an accepted form, plus optional
remarks.
_Avoid_: version (that is a numeral's)

**Remark**:
A tag saying what is special about a noun's variant (*dual*, *before another noun*, *other meaning*, *set phrase*,
*bookish*, *colloquial*, *expressive*, *archaic*, *less common*), a personal pronoun's form (*less common*,
*unstressed*, *IJP: animate only*), a possessive pronoun's form (*less common*, *dual*), an adjective's or a
demonstrative pronoun's form (*dual*) or a numeral's version (*less common*, *inverted order*, *masculine*); on a
version, sometimes with the part of the number it is about. A noun's *set phrase* remark may carry the phrase's
preposition. A noun's remark may have a shared explanation, the same for every noun that has it; *dual*'s is also the
one for a word that agrees with a dual form.

**Explanation**:
A noun's own hand-written note on its special variants, in every UI language.

**Given cell**:
The first cell of a noun (the nominative singular, or the nominative plural for a noun with no singular), shown filled
in and locked. It is never checked or scored.
_Avoid_: hint

**Round**:
One attempt at one item. Checking a cell locks it for the rest of the round; the round is done when every cell asked
has been checked. *Skip* abandons it unfinished.
_Avoid_: turn, question

**Matching rules**:
An input is correct when it equals an accepted form, ignoring letter case and surrounding or repeated whitespace.
Nothing else is forgiven, diacritics included.

**Go to**:
Opening one particular item by typing its prompt, instead of waiting for it to come up at random. The prompt is
matched by the matching rules.

**Typing shortcut**:
A key sequence that the page turns into a special character of the learned language as it is typed: `'` after `a` gives `á`
in Czech and `ä` in German.

**Meter**:
One score counter of a quiz type, e.g. forms correct of forms checked, or words fully correct of words completed.
_Avoid_: stat, counter

**Main meter**:
The one meter of a quiz type that is always in view; the others show on request. In a sentence quiz with two blanks it is
the sentences fully correct, elsewhere the single answers correct (forms, numbers, pronouns or words).
_Avoid_: main score, total

**Scores**:
The meters' counts, kept per pool in the learner's browser.

**Settings**:
What a quiz remembers about a pool between visits, such as the noun filter.
_Avoid_: preferences

**Filter**:
What the learner has chosen to be asked. In noun declension it is the noun cells to see: only those are shown, all of
them except the given cell are asked, and a random noun is only picked if at least one of its cells is asked. In the
sentence quizzes it is the same set of cells, a case and a number each, over the cases the quiz offers (demonstratives
with nouns, personal pronouns and possessives with nouns have no vocative), read as the forms a sentence may ask for: a
noun is only drawn in a form that is ticked and that it has. In the word quizzes it is a set of parts of speech: a word
is only drawn if one of its own is ticked.

**Commonness**:
A word's place among a word quiz's words of its part of speech, in the vocabulary's order, from the most used to the least used. It is never
compared across parts of speech. A word of several parts of speech has one, the most common of its places.
_Avoid_: frequency, rank, difficulty

**Lean**:
How strongly a word quiz prefers common or rare words, as the learner has chosen; in the middle every word comes up equally
often. It is set beside the filter, but it leaves no word out and does not change how often each part of speech comes up.
_Avoid_: frequency (that could be how often a word repeats), weight, bias, difficulty

### Grammar

**Reflexive particle**:
Czech `se` or `si`. It is part of a verb's prompt and part of every form the learner types. German has none: see
*reflexive pronoun*.

**Reflexive pronoun**:
German `sich`, which changes with the person (`mich`, `dich`, `uns`). It is not part of a verb's prompt: `freuen` is one item
with its reflexive meanings and its others, and `sich freuen` is as right as `freuen` if any of its meanings is reflexive.
Once a round is checked, a meaning in which the verb is always reflexive has the mark `sich`, and one in which it may be
either has `(sich)`.
_Avoid_: reflexive particle (that is Czech's)

**Separable prefix**:
The first part of a German verb that some of its forms split off and put at the end of the clause: `an` in `anrufen`
(`Ich rufe dich an`). A verb that has one is a *separable verb*. Czech has none.
_Avoid_: particle (that is the reflexive particle, or an adverb of degree or focus)

**Split form**:
A finite form of a separable verb with its separable prefix apart, as a main clause has it: `rufe an`, in a sentence with the
rest of the clause between the two.
_Avoid_: separated form, two-part form

**Inflection**:
What is said of how a German word inflects beyond its list of forms: whether a verb may be reflexive, how a separable verb is
split, and which forms of a noun are only ever plural. Czech words have none.
_Avoid_: declension or conjugation (those are the quizzes' tables of forms)

**Case**:
One of the seven Czech cases, nominative to instrumental, vocative included, in which nouns and adjectives decline.
Cases are known by name, never by number, because languages number them differently.
_Avoid_: pád, 1st case

**Gender**:
A noun's grammatical gender. A Czech noun's is worded as the source words it (`m. živ.`, `ž.`), and the sentence quizzes
decline the adjective or the pronoun by it. A German noun's is shown by its definite article.

**Definite article**:
German `der`, `die` or `das`, which shows a noun's gender. Czech has none.
_Avoid_: article (on its own; that is one of a source's grammar articles)

**Indefinite article**:
German `ein` or `eine`. It shows a noun's gender only in part, since `ein` is both masculine and neuter, so a noun is not
learned with it. Czech has none.
_Avoid_: article (on its own; that is one of a source's grammar articles)

**Dual form**:
A form left over from the old dual number, which a paired part of the body keeps in some plural cases, beside its
plain plural form or instead of it (`nohama`, `rukou`, `ramenou`). In the instrumental plural a word that agrees with a
dual form takes its own dual form, and one that agrees with a plain form its plain form, never mixed (`malýma nohama`,
`malými nohami`, `těma rukama`); in the other cases it agrees as with any plural (`malých nohou`). A personal pronoun
has no dual form.
_Avoid_: dual number (Czech no longer has one)

**Set phrase**:
A fixed combination of words in which a noun keeps a form it has nowhere else (`do roka`, `ze sna`, `ve snách`,
`velkou měrou`). Outside the phrase the noun takes its plain form; after the phrase's preposition both are right
(`ze sna`, `ze snu`).
_Avoid_: idiom, fixed phrase

**Non-syllabic preposition**:
`v`, `s`, `k` or `z`: a preposition with no vowel. The word after it decides whether a sentence writes it in its
syllabic form or its non-syllabic form (`ve vodě`, but `v domě`).
_Avoid_: vocalised preposition

**Syllabic form**:
A non-syllabic preposition with a vowel added: `ve`, `se`, `ke`, `ze`.
_Avoid_: version (that is a numeral's), vocalised form, long form

**Non-syllabic form**:
A non-syllabic preposition as it is, with no vowel: `v`, `s`, `k`, `z`.
_Avoid_: plain form, short form

**Syllabic preposition**:
`před`, `nad`, `pod`, `bez`, `od` or `přes`: a preposition with a vowel of its own that still takes an `e` before
some words (`ode dne`, `přede dveřmi`, but `před domem`). Other prepositions with a vowel (`o`, `na`, `do`, `proti`)
never change their form and are not called this.
_Avoid_: vowel-taking preposition

**Form with e**:
A syllabic preposition with an `e` added: `přede`, `nade`, `pode`, `beze`, `ode`, `přese`.
_Avoid_: syllabic form (that is a non-syllabic preposition's), vocalised form, long form

**Form without e**:
A syllabic preposition as it is: `před`, `nad`, `pod`, `bez`, `od`, `přes`.
_Avoid_: non-syllabic form (that is a non-syllabic preposition's), plain form, short form

**Preposition rule**:
A learned language's rules for which form a non-syllabic or syllabic preposition takes before a given word: one of
its two forms, or both, where either is right (`ve vodě`, `v domě`, `ode dne`, `od dveří` and `ode dveří`). Czech's
goes by the word's hits where SYN2020 has enough of them; otherwise a non-syllabic preposition goes by the word's first
letters, and a syllabic preposition keeps its form without e.
_Avoid_: vocalisation rule

**Hit**:
One occurrence, in SYN2020, of a word right after one form of a preposition: every `ode dne` in the corpus is a hit of
`dne` after `ode`. A form is right before a word when it has enough hits with it, both forms when both have.
_Avoid_: occurrence, count

**Syllabic r or l**:
An `r` or `l` that carries its syllable, as a vowel would: one with a consonant before it and a consonant or the
word's end after it (`prvním`, `slzách`, `vlk`). The preposition rule reads a consonant and then a syllabic r or l as
it reads a consonant and then a vowel (`s prvním`, `v slzách`).
_Avoid_: vocalic r or l, syllabic consonant

### Numerals

**Range**:
A numerals item: the smallest and largest number it can pick, and its spread.

**Spread**:
How a range picks its number: *uniform* (every number equally likely) or *log* (every order of magnitude equally
likely).

**Version**:
One accepted way of writing a number in words. A number usually has several.
_Avoid_: variant (that is a cell's)

**Numeral generator**:
A learned language's rules for writing any number in words. Numerals are not scraped: the generator decides every
version.

### Sentence quizzes

**Sentence quiz**:
A quiz type whose round is a sentence built around a governing verb: adjectives with nouns, demonstratives with nouns,
personal pronouns and possessives with nouns. They take their nouns from one list, the noun list, and share the
governing verbs. Adjectives with nouns takes its adjectives from a list of its own, the adjective list.

**Sentence**:
What a round of a sentence quiz shows: a governing verb's form, after its subject and with its preposition if it has
them, and blanks for what the learner types. In adjectives with nouns, demonstratives with nouns and possessives with
nouns the blanks follow the verb, one for the adjective, the demonstrative pronoun or the possessive pronoun and one for
the noun (`Mluvím o ___ ___.`, `To je ___ ___.`); a vocative sentence has no verb (`___ ___!`). In personal pronouns the
sentence is shown with its noun first (`Mluvím o advokátovi.`), then again with one blank for the personal pronoun in
the noun's place (`Mluvím o ___.`).

**Dual pair**:
A variant of a noun's cell together with a form of the word that agrees with it, in a sentence of two blanks: the word's
dual form beside a dual form, and its plain form beside a plain one (`malýma nohama`, `malými nohami`, `těma rukama`).
A sentence is right only with one of its dual pairs, never a mix (`malými nohama`, `malýma nohami`); where the word has
one form for both, that form makes a dual pair with each (`malých noh`, `malých nohou`).
_Avoid_: pair (on its own; `mé / moje` are a possessive pronoun's variants), match

**Position**:
Where the noun stands in a sentence of personal pronouns, which decides the pronoun's accepted forms: *after the verb*
(`Pomáhám mu.`), *after a preposition*, wherever the preposition stands (`Mluvím o něm.`, `O něm mluvím.`), or *at the
start*, with no preposition (`Jemu pomáhám.`, never `Mu pomáhám.`). A reflexive particle stays second in the sentence
(`Jeho se bojím.`).

**Governing verb**:
A verb, with at most one preposition, whose object is always in one case: `pomáhat` takes the dative, `mluvit o` the
locative. A verb whose object can be in more than one case is not a governing verb. A noun that could be read as the
verb's subject does not count (`Pomáhá babička`). The sentence quizzes share them. A governing verb may say which
categories it fits; one that says none fits every noun.
_Avoid_: valency verb

**Category**:
What kind of thing a noun names, as far as a sentence cares (a person, a building, an event). A noun has any number of
them, usually one or two, and may have none. A governing verb or an adjective *fits* a noun when it takes one of the
noun's categories; an adjective also fits a noun it names.
_Avoid_: tag, class, type, kind (that is an item's)

**Gap**:
The nouns a sentence quiz never asks in a case, because no governing verb of that case fits them; in personal pronouns
also the nouns it never asks in a position of a case, because no governing verb that fits them allows that position. A
gap is not a mistake: a governing verb is never made to fit a noun just to fill one. The build only warns about a gap.
_Avoid_: hole, missing verb, error

**Plural gender**:
The gender a noun's plural agrees in, where it differs from the noun's own: `dítě` is neuter, `děti` are feminine.

**Adjective declension generator**:
A learned language's rules for declining any adjective by case, number and gender. Adjective forms are not scraped:
the generator decides every one.

### Pronouns

**Demonstrative pronoun**:
`ten`, `ta`, `to`. It declines by case, number and gender, as an adjective does, and has no vocative.
_Avoid_: pointing pronoun

**Personal pronoun**:
A pronoun of the third person (`on`, `ona`, `ono`) that stands for a noun, in the noun's case, number and gender. It has
other forms after a preposition (`o něm`, `k ní`) than without one (`jemu`, `jí`), and some of its forms are unstressed
(`ho`, `mu`). It has no vocative. The first and second persons are not practised.
_Avoid_: base pronoun

**Possessive pronoun**:
`můj`, `tvůj` or `svůj`: a pronoun that says whose a noun is. It declines by that noun's case, number and gender, as an
adjective does, and `tvůj` and `svůj` decline as `můj` does. `svůj` is never in the nominative, since its possessor is
the sentence's subject (`To je můj advokát`, never `svůj`). Its vocative is not practised.

**Possessor**:
Whoever a possessive pronoun says the noun belongs to: the speaker for `můj`, the one spoken to for `tvůj`, the
sentence's subject for `svůj`.
_Avoid_: owner (that is the repository's maintainer)

### Word quizzes

**Word quiz**:
A quiz type whose round shows a clue and asks for the word: *words from definitions* or *words from sentences*. An item
is one spelling, whatever its parts of speech (`kout` is a noun and a verb). Capitals are part of the spelling, so German
`Essen` and `essen` are two items, though the matching rules take either for the other.
_Avoid_: vocabulary quiz, sentence quiz (that is built around a governing verb)

**Facts**:
What every word quiz knows of a word, whatever its clue is: its parts of speech, a German noun's genders, its forms, its
further forms, its synonyms and aspect partners, and the address of its entry. They are from the Wiktionary of the
learned language, but for the aspect partners, which are the English Wiktionary's, and the synonyms added by hand. A
German word has no aspect partners. A word's meanings and example sentences are not among them.
_Avoid_: word data, information

**Further forms**:
The forms of a word that its source lists but that are no usual form of it: a variant of its dictionary form (`veliký`
for `velký`), a form that is out of use, or one it has only as another part of speech. In a definition they are censored
as its other forms are; no near answer goes by them.
_Avoid_: variants (those are a cell's), other forms

**Clue**:
What a round of a word quiz shows in place of the word: its meanings, or three of its example sentences.
_Avoid_: hint, prompt

**Meaning**:
One numbered sense of a word in its source, with its part of speech and the text of its definition.
_Avoid_: sense, definition (that is the meaning's text)

**Reference**:
A number in brackets in a German meaning, which stands for another meaning of the same word: `[2]` in `Haus`. It is
the number that meaning has in the list on the page, not in the source. A raised number that belongs to a word of the
source's text (`Filme^([3])`) is none: it means a meaning of that word.
_Avoid_: footnote (that leads to an article), link

**Out of use**:
Said of a meaning or a form that its source marks as obsolete, archaic, dated, rare, dialectal or regional. The page shows
such a meaning with a mark that says which.

**Weak**:
Said of a meaning that has a blank and fewer than three words outside its blanks. One without a blank is never weak. Words
from definitions does not ask a word whose every meaning is.
_Avoid_: thin, short

**Example sentence**:
A sentence from Tatoeba that uses the word, shown with the word blanked. A separable verb whose separable prefix is split
off has two blanks (`Ich ___ dich ___.`). It has an author, the member who owns it there,
who is always credited.
_Avoid_: sentence (on its own; that is what a sentence quiz shows)

**Word family**:
The words that show the answer's root: its own forms, the words its source relates to it with their forms, and
words with the same stem (`zub`, `zuby` and `zubní` for `zubař`).
_Avoid_: related words, stem (that is only one of the tests)

**Censored**:
Replaced by a blank in a definition because it is a form of the answer. The rest of the word family stays readable. The
whole text shows once the round is checked.
_Avoid_: hidden, masked

**Near answer**:
An answer that is not the word but is close enough for the page to say how: a synonym, the verb's other aspect, a verb
without its reflexive particle, a separable verb without its separable prefix (`rufe` for `rufe an`), or a form of the
word that the round does not take. In words from definitions, so is a German noun without its definite article (`Haus`,
`ein Haus`), which words from sentences takes as right. A noun with a definite or indefinite article of a gender it does
not have (`der Haus`, `eine Haus`) is none: it is wrong. Words from sentences takes a synonym and the other aspect in any
form. It is not scored, and the learner tries again.
_Avoid_: almost correct, partial answer

**Aspect partner**:
The verb of the other aspect with the same meaning: `kupovat` for `koupit`.
_Avoid_: aspect pair (that is the two verbs together)

**Exclusion**:
A word or an example sentence that the owner keeps out of the word quizzes by hand. A word can be kept out of
all of them or of one.
_Avoid_: blacklist, filter

### Building the data

**List**:
The input that alone decides which words a dataset holds, for one language: the words a scrape fetches, by prompt; the
noun list, the nouns of the sentence quizzes, each with its categories, which the join of every sentence quiz takes;
or the adjective list, the adjectives of adjectives with nouns, each with the categories it fits, the nouns it names,
or both, which only the join of adjectives with nouns takes. The word quizzes take their words from the vocabulary. A
word removed from a scrape's list is removed from the
data at the next scrape; one removed from the noun list or the adjective list is gone from the sentence quizzes at
once.
_Avoid_: vocabulary, word bank

**Vocabulary**:
The words the owner has collected or chosen, one file per part of speech. A German particle of degree or focus (`sehr`,
`nur`, `sogar`) is among the adverbs. The word quizzes take their words from its nouns, verbs,
adjectives and adverbs; the rest is raw material that nothing reads.

**Export**:
A file in which a source publishes all its data at once. The join files of the word quizzes are made from exports, kept on
the owner's machine and never committed.
_Avoid_: dump, download

**Scraper**:
The build-time tool that fetches source pages and writes datasets. It is never shipped with the page.

**Adapter**:
The part of the scraper that produces one dataset from one source.
_Avoid_: scraper (the scraper runs adapters), plugin

**Target**:
One adapter, as a scrape selects it: one source, language and quiz type.

**Scrape**:
One run of the scraper over a target. It is incremental: it fetches only the words of the list that are missing from
the dataset, unless it is forced.

**Entry**:
The source site's page for one headword. A word is only accepted from its own entry, never from an unrelated page the
site returns for it.
_Avoid_: page (on its own), result

**Source material**:
Everything an entry says beyond the forms: its lines (syllabification, related words, examples, the entry's notes and
the like), its footnotes and the dictionary entries it quotes. It is kept beside a dataset for the owner, who writes
remarks and explanations from it, and is never shipped with the page.
_Avoid_: notes, metadata

**Side file**:
One of the files of source material kept next to a dataset, with the dataset's envelope: one holds each word's lines
and footnotes together with the articles they lead to, the other each word's dictionary entries. A side file only
names words that are items of its dataset. It is neither committed nor shipped.
_Avoid_: notes file, metadata file

**Footnote**:
A marker in an entry that leads to one of the source's grammar articles, by the article's global id: the same id is
the same article on every entry.
_Avoid_: reference (that is a meaning's), link

**Article**:
One of the source's grammar articles, which a footnote leads to. It is known by its global id, the same on every
entry, so a side file keeps each article once however many words lead to it.
_Avoid_: footnote (that is the marker), explanation (that is the owner's note on a noun)

**Contract**:
The exact shape a quiz type requires of an item, and what makes two items the same. A dataset holds only items that
satisfy it completely.
_Avoid_: schema

**Envelope**:
The language, source and quiz type a dataset states about itself; it must agree with where the dataset is kept.

**Delivery**:
How the page gets a dataset: *bundled* into the page as a file, or *joined* from bundled inputs when its quiz opens.
Nothing is fetched at run time.

**Registry**:
The written-out list of every language, source or quiz type (and the scraper's adapters). Nothing is discovered.

**Publish**:
Putting a build on the branch GitHub Pages serves. The owner does it by hand, after the last scrape and build.
_Avoid_: deploy, release
