# Language trainer

A small, backendless website for practising the words of a foreign language and how they inflect. Today it has nine quizzes
for Czech, and two of them, words from definitions and words from sentences, for German too. Two have data from the [Internetová jazyková
příručka](https://prirucka.ujc.cas.cz/): present-tense verb conjugation and noun declension; each round shows one random
word, you type its forms and check them cell by cell (or all at once). Five follow the site's own rules (an *unverified*
source, and the page says so): numerals asks you to write a random number in words and accepts every version those rules
allow; adjectives with nouns shows a sentence such as `Pomáháme ___ ___.` with an adjective and a noun in their base forms,
which you type together in the case the verb asks for; demonstratives with nouns does the same with the demonstrative pronoun
(`ten`, `ta`, `to`) in the adjective's place (`Mluvím o tom advokátovi.`); personal pronouns shows a sentence with a noun,
`Pomáhám advokátovi.`, then the same sentence with a field in the noun's place, `Pomáhám ___.`, for the personal pronoun that
replaces it (`mu`); and possessives with nouns does what demonstratives with nouns does with a possessive pronoun (`můj`,
`tvůj` or `svůj`) in the demonstrative's place (`Mluvím o svém advokátovi.`). The last two ask for the word itself: words
from definitions shows the meanings of a word, taken from Wikislovník (the Czech Wiktionary, *unverified* too), or for German
from the Deutsches Wiktionary (*unverified* as well), with whatever would give the word away blanked, and words from
sentences shows three sentences from Tatoeba (*unverified* again) with the word blanked. You type the word; a German noun
needs its definite article (`das Haus`) in words from definitions, and may have one in words from sentences. The scores are kept in your browser.

It is built to be hosted as a GitHub Pages project page from the `gh-pages` branch of
<https://github.com/5ZYSZ3K/language-trainer> (default URL: <https://5zysz3k.github.io/language-trainer/>). The
architecture lets other quiz types, other learned languages and other data sources be added without touching
what exists (see *Adding things later*). The page's menu offers whatever there is a choice of: today the nine quizzes
in their quiz groups, and the two learned languages.

## Words used in this repository

The words this README and the code use for the domain (language, UI language, source, quiz type, dataset, pool, item,
cell, adapter and the rest) are defined in [GLOSSARY.md](GLOSSARY.md). The ids behind them: languages `cs`, `de`; UI
languages `en`, `cs`, `de`; sources `prirucka` (trusted), `language-trainer`, the site's own rules (unverified), `wiktionary`,
Wikislovník (unverified, CC BY-SA 4.0), `dewiktionary`, the Deutsches Wiktionary (the same), and `tatoeba`, Tatoeba
(unverified, CC BY 2.0 FR); quiz types `verb-present-tense`, `noun-declension`, `numerals`, `adjective-noun-declension`,
`demonstrative-noun-declension`, `personal-pronoun-declension`, `possessive-noun-declension`, `word-from-definitions`,
`word-from-sentences`. A quiz type's id is permanent: it is part of the score key, and the data file name where its dataset
has a file, and a removed quiz type's id is never used again. A removed source's id is never used again either. A dataset is
one JSON file, unless it is joined ([ADR 1](docs/adr/0001-joined-datasets-have-no-file.md)); a join file is data that only
joins read ([ADR 2](docs/adr/0002-join-files.md)), and what a source says is in one of them once, however many quizzes need
it ([ADR 3](docs/adr/0003-data-by-source.md)); an adapter is build-time code in `scraper/`, and a join is part of the page,
in `src/`.

## How it works

There is no server, no runtime scraping and no CI: scraping, building and publishing are three steps the owner runs by
hand.

1. **Scrape.** `npm run scrape:cs:verbs` reads
   [`lists/cs/verb-present-tense.txt`](lists/cs/verb-present-tense.txt), fetches each verb from
   <https://prirucka.ujc.cas.cz/>, parses the present-tense table and saves
   [`data/cs/prirucka/verb-present-tense.json`](data/cs/prirucka/verb-present-tense.json) after every verb.
   `npm run scrape:cs:nouns` does the same for the nouns of
   [`lists/cs/noun-declension.txt`](lists/cs/noun-declension.txt) (the declension table of each) into
   `data/cs/prirucka/noun-declension.json`. Beside each dataset, the scrape keeps the rest of every entry (its
   lines, footnotes and dictionary entries) in `source-material/cs/prirucka/`, for writing remarks and
   explanations from; the page never ships it. Those files are **not committed**: they are the source's own texts,
   which may not be republished ([`docs/research/prirucka-terms-of-reuse.md`](docs/research/prirucka-terms-of-reuse.md)).
   Git ignores them and the owner's machine has the only copy, so back them up outside the repo after a scrape. The
   copies committed before 2026-12-24 stay in the Git history on purpose: the old pull requests keep them reachable on
   GitHub whatever a rewrite does, so the owner tells ÚJČ instead.
2. **Build.** `npm run build` type-checks, runs `scripts/check-data.ts` (it fails the build on an invalid dataset,
   when no dataset holds any item, or when a join cannot use one of its inputs; what it only warns about is printed and
   fails nothing), then Vite builds the page into `dist/`. Each dataset with a file is bundled into the
   page as its own JavaScript chunk, and so is each list a join reads; the page fetches no data file and never calls
   the source site.
3. **Publish.** `npm run publish-pages` commits `dist/` to the local `gh-pages` branch; you push that branch yourself.

The data of the word quizzes is not scraped: `npm run make:cs:word-quizzes` and `npm run make:de:word-quizzes` make it from
published exports (see *The exports*), and it is committed like the rest. It is four join files for Czech and five for German,
of which the page makes the dataset of each word quiz when that quiz opens.

The datasets of the four sentence quizzes have no file and no step of their own: the page makes each one when its quiz
opens, from the noun dataset, the verb dataset, the noun list
[`lists/cs/sentence-nouns.json`](lists/cs/sentence-nouns.json), the governing verbs and, for adjectives with nouns,
the adjective list [`lists/cs/sentence-adjectives.json`](lists/cs/sentence-adjectives.json). So after an edit of any
of those, or a scrape, there is no command to run to update them; the build checks that they can still be made. `npm
run report:cs:sentences` is not a step either: it prints what the two lists and the governing verbs give those four
quizzes, for choosing the categories of an adjective or a governing verb (see *Data*), and writes nothing unless it is
asked to prune the adjective list.

## Everyday use

```sh
npm ci
npm run dev               # http://localhost:5173
npm test                  # unit tests (parser tests run against saved HTML fixtures)
npm run typecheck
npm run check-data        # validate data/ and the inputs of the joins and the word quizzes (also the second step of build)
npm run build             # typecheck + data check + production build into dist/
npm run preview           # serve dist/ (the build uses a relative base, so it works from a sub-path)
npm run scrape:cs:verbs   # fetch the Czech verbs that are not scraped yet (see "The scraper" below)
npm run scrape:cs:nouns   # the same for the Czech nouns
npm run make:cs:word-quizzes   # make the data of the Czech word quizzes from the exports and the vocabulary (see "The exports")
npm run make:de:word-quizzes   # the same for the German one
npm run report:cs:sentences   # what the noun list, the adjective list and the governing verbs give (see "Data" below)
npm run report:cs:sentences -- --prune   # drop from the adjective list the nouns an adjective's categories already fit
```

To put a new version on the site:

```sh
npm run scrape:cs:verbs               # only if a list changed or words are missing
npm run scrape:cs:nouns               # (one per list)
npm run build                         # before committing: it checks the data
git add lists data && git commit      # the lists and the datasets live in the repo; source-material/ does not
npm run publish-pages                 # commits dist/ to the local gh-pages branch
git push origin gh-pages
```

`npm run dev` does not run `check-data`: a wrong entry of a list shows there as a sentence quiz that fails to open or
misbehaves. Run `npm run check-data` after editing a list or the governing verbs; it says what is wrong.

### Adding verbs and nouns

Add verbs to [`lists/cs/verb-present-tense.txt`](lists/cs/verb-present-tense.txt) (comma-separated infinitives;
reflexives are written like `bát se`, `dát si`; whitespace is collapsed and empty or repeated entries are ignored).
Add nouns to [`lists/cs/noun-declension.txt`](lists/cs/noun-declension.txt) the same way, as plain dictionary forms
(`pán`, `dveře`). Those files are the single source of truth for the scraper: a word that is removed from one is also
removed from the data when the next scrape starts. The next scrape only fetches the new words. Those two lists are
read by the scraper alone, and the page picks words from the dataset. The noun list and the adjective list (below) are
read by the page too: they are inputs of the sentence quizzes' joins.

A new noun's variants get their remarks by hand, in the noun dataset, the way *Data* describes: from a research pass
over the příručka, SSČ, SSJČ and SYN2020, before the noun joins the noun list.

The nouns of the sentence quizzes (adjectives with nouns, demonstratives with nouns, personal pronouns and possessives
with nouns) are in the noun list, [`lists/cs/sentence-nouns.json`](lists/cs/sentence-nouns.json) (see *Data*), each
with its gender and its `categories`. A new noun needs its `categories`: the ids of the table in *Data* that say what
it names, or an empty list if it fits none (the key is always there). Every noun there must be an item of the noun
dataset, so add it to `lists/cs/noun-declension.txt` and scrape it first. Nothing has to be run to put it in the
quizzes: `npm run check-data` says whether they can use it.

The adjectives of adjectives with nouns are in the adjective list,
[`lists/cs/sentence-adjectives.json`](lists/cs/sentence-adjectives.json) (see *Data*), each with the `categories` it
fits, the `nouns` it names, or both. A new noun needs an adjective that fits it, or `check-data` refuses it: an
adjective whose `categories` hold one of the noun's fits it already; otherwise add the noun to the `nouns` of the
adjectives that go with it. A new adjective is one more entry there, with at least one of the two keys.

To choose the `categories` of an adjective or of a governing verb, run `npm run report:cs:sentences` first (see
*Data*): it prints, for each adjective, how the nouns it names spread over the categories, then every gap in full,
then the nouns that the fewest adjectives fit. Once an adjective has `categories`, it no longer needs to name the
nouns they fit: `check-data` warns about those, and `npm run report:cs:sentences -- --prune` removes them from the
adjective list. Commit the list after it.

### Adding words to the word quizzes

The word quizzes take their words from the vocabulary: `nouns.txt`, `verbs.txt`, `adjectives.txt` and `adverbs.txt` in
[`lists/cs/vocabulary/`](lists/cs/vocabulary/) for Czech and [`lists/de/vocabulary/`](lists/de/vocabulary/) for German
(comma-separated, as the scraper's lists; the other Czech files there are raw material that nothing reads). **Each of these
files is in order of use**, the most used word first. A quiz takes a word's commonness from its place there (see *Data*), and
draws common or rare words more often by it if the learner wants that. So add a word to the file of its part of speech where you
judge that it belongs: at the end of the file it counts as the rarest word there. Then run `npm run make:cs:word-quizzes` or `npm run make:de:word-quizzes`, and commit the list and
the data. A German reflexive verb is written without its pronoun (`freuen`), and a particle that the quizzes shall ask as an
adverb (`sehr`) goes among the adverbs. The scraper's lists are separate: a word added to one is
not added to the other.

What the owner changes by hand is in
[`lists/cs/vocabulary/word-quiz-changes.json`](lists/cs/vocabulary/word-quiz-changes.json) and
[`lists/de/vocabulary/word-quiz-changes.json`](lists/de/vocabulary/word-quiz-changes.json) (see *Words from definitions* and
*Words from sentences* under *Data*). So a German word that is made wrongly is excluded there. After any edit of one, run the
language's command: `check-data` fails until you do.

## Data

- **File:** `data/<language>/<source>/<quiz type>.json`, e.g. `data/cs/prirucka/verb-present-tense.json`. A joined
  dataset has none (see *Adjectives with nouns*, below).
- **Shape:** `{ "language": "cs", "source": "prirucka", "quizType": "verb-present-tense", "items": [ ... ] }`.
  The three fields must match the file's location. A `verb-present-tense` item is
  `{ "prompt": "bát se", "cells": [ { "id": "1sg", "acceptedForms": [{ "value": "bojím se" }] }, ...6 cells... ] }`
  with the cell ids `1sg 2sg 3sg 1pl 2pl 3pl` in that order. A `noun-declension` item has the same shape,
  `{ "prompt": "pán", "cells": [ { "id": "nom-sg", "acceptedForms": [{ "value": "pán" }] }, ... ] }`, with cell ids
  named after case and number, `nom gen dat acc voc loc ins` (the Czech 1st to 7th case) each as `-sg` and `-pl`,
  singular first: up to 14 cells, of **only the forms that exist** (*dveře* has just the plural ones). The first cell,
  the nominative singular (the nominative plural when there is no singular), is the form the page shows locked as
  given, and at least one more cell must follow it. Cell ids are neutral: the quiz's texts map them to the labels
  the page shows, so data never mentions UI texts (and the cases are not numbered in data, because the number of a
  case differs between languages). The one exception, on purpose, is a noun's `explanation` (below).
- **Variants.** Each entry of a cell's `acceptedForms` is a variant, an object whose `value` is the accepted form:
  non-empty text, matched by the matching rules. A cell has at least one, in the order the source lists them
  (*pán*'s `dat-sg` is `[{ "value": "pánovi" }, { "value": "pánu" }]`). A verb variant may not have `remarks`.
- **Noun remarks and explanations.** A noun variant may have `remarks`: a non-empty list of codes, each once, from
  `NOUN_REMARK_CODES` in `src/quizzes/noun-declension/remarks.ts`: `dual` (a dual form, *nohama*), `non-final` (the
  form for a noun before another one, *panu doktoru Novákovi*), `meaning` (another meaning, *manželové* next to
  *manželé*), `set-phrase` (a form a source ties to a set phrase, see the glossary), the style labels `bookish`,
  `colloquial`, `expressive` and `archaic`, and `less-commonly-used` (*less common*, as for pronouns and numerals).
  Unlike numerals' remarks, a code has no `part:` in front. `set-phrase` alone may have something after it, the
  phrase's preposition, lowercase and in its base form, as the governing verbs write theirs: `{ "value": "sna",
  "remarks": ["set-phrase:z"] }` (*ze sna*); without one, the phrase has no preposition (*velkou měrou*). Its label,
  its explanation and every rule here are those of `set-phrase`.
  A noun may have an `explanation`, `{ "en": "…", "cs": "…", … }`: its own note on its special variants, as HTML, with a
  non-empty text for every UI language. `{ "prompt": "manžel", "explanation": { … }, "cells": [ …, { "id": "nom-pl",
  "acceptedForms": [{ "value": "manželé" }, { "value": "manželové", "remarks": ["meaning"] }] } ] }`. An explanation
  is the one place where data holds UI texts, and on purpose: it is the owner's hand-written note on one noun, which
  no text of the quiz could say (so a new UI language has to be written into it, see *Adding things later*). The noun
  contract refuses a code it does not know; a `meaning` or a `set-phrase` remark on a noun without an explanation
  (only the noun can say which meaning or which phrase: they are the two codes without a shared explanation); an
  explanation on a noun with no remark outside the given cell (nothing in the noun quiz could open it); and an
  explanation without a non-empty text for every UI language. A remark may sit on the given cell: the noun quiz still
  shows only that cell's first value, with no chip, but the sentence quizzes ask the nominative and show it (*rámě* in
  `nom-sg`).
  Remarks and explanations are written by hand in the dataset, by the owner. How a variant gets its remark (#41, and
  `docs/research/restricted-variants.md`): the příručka's own note on the entry or its article comes first, then SSČ,
  then SSJČ, and the first of them that lists the form decides its label. kniž. is `bookish`, hovor. or ob.
  `colloquial`, expr. `expressive`, zast. `archaic`, and řidč., zř. or the příručka's *řidší*, *řídký* or *méně
  frekventované* `less-commonly-used`, as is a form only the příručka's table gives; a form listed with no label gets
  no label-based remark. Then the corpus rule: a variant with no label-based remark gets `less-commonly-used` when
  SYN2020 has it under 1% of its cell, or under 10 times, while the rest of the cell has at least 50. A locative is
  counted by its hits right after `v`, `ve`, `na`, `o`, `při` or `po`, every other cell by the tokens tagged with that
  case and number, and a vocative with the same form as its nominative gets the nominative's remark. `non-final` goes
  on the `-u` of a `pán`-pattern noun of a person that the příručka's article 224 leads to, `člověk` aside, and never
  on an animal's: the dictionaries use an animal's `-u` at the end of a phrase too (*jet na slonu*; #4, and
  `docs/research/new-nouns-categories-and-remarks.md`).
  Adding a code is one more code in `NOUN_REMARK_CODES` plus its texts: a label (`remark.<code>`), in the noun quiz's
  texts and in those of the sentence quizzes of two fields, and, unless the code is marked as having none, a shared
  explanation (`remark-explanation.<code>`) in the noun quiz's; a missing text is a compile error.
- **Source material.** Everything an entry says beyond the forms is kept beside its dataset, in two side files under
  `source-material/<language>/<source>/` (outside `data/`, so the page's glob never bundles them and `data/` holds
  only what the page ships). They are neither committed nor shipped, and the scraper writes them like the dataset
  (laid out by Prettier, replaced in one step). Both have the dataset's envelope.
  - `<quiz type>.json`: `items`, one per word, `{ "prompt": "manžel", "lines": [ { "label": "dělení", "html":
    "man-žel<sup>…</sup>", "footnotes": ["135"] }, { "label": "rod", "html": "m. živ.", "footnotes": [] }, … ],
    "cellFootnotes": { "nom-sg": ["220"], "dat-sg": ["224"], … } }`, and `footnotes`, every article the items
    lead to, once, by id, as HTML: `{ "135": "<h1>Dělení slov na konci řádku</h1>…", … }`. `lines` holds every
    line of the entry under the source's own label, with its HTML as the source has it and the ids of the articles
    its markers lead to; there are no fixed field names. `cellFootnotes` holds the article ids of each cell that has
    markers, by cell id, the given cell included, and so does a cell with no form (a noun's "—"), though the item has
    no such cell.
  - `<quiz type>.dictionaries.json`: `items`, one per word, `{ "prompt": "noha", "entries": { "ssc": "<html>",
    "ssjc": "<html>" } }`, keyed by the source's id of the dictionary.

  A word has entries in the side files only if it is an item of the dataset. Words that were scraped before source
  material was kept have none until a forced scrape.
- **Numerals** (`data/cs/language-trainer/numerals.json`, hand-written, `manual: true`): an item is a range of numbers,
  `{ "id": "0-100", "min": 0, "max": 100, "spread": "uniform" }`, with whole numbers 0 ≤ min ≤ max < 10¹² and a
  `spread` of `uniform` (every number equally likely) or `log` (every order of magnitude equally likely; needs min ≥ 1).
  Each round picks a range, all equally likely, then a number in it. The four ranges are 0–100 (uniform), 101–2 000,
  2 001–1 000 000 and 1 000 001–999 999 999 999 (log). The accepted versions of a number are not data: the
  language's numeral generator writes them (`src/quizzes/numerals/cs.ts` for Czech).
- **Categories** (`CATEGORIES` in `src/quizzes/sentence/categories.ts`): what kind of thing a noun of
  a sentence quiz names (see the glossary). A category is an id only: the page never shows it, it has no UI text, and
  it is not per learned language. [`docs/sentence-categories.md`](docs/sentence-categories.md) describes each one and
  says how to choose a noun's.

  | Category | Holds | Examples |
  |---|---|---|
  | `person` | people and human-like beings | `advokát`, `babička`, `čert` |
  | `role` | people named by a job, an office or the part they play | `lékař`, `ministr`, `host` |
  | `animal` | animals | `pes`, `motýl`, `mládě` |
  | `group` | people acting as one: organisations, institutions | `policie`, `mafie`, `banka` |
  | `plant` | plants and fungi | `bříza`, `květina`, `hřib` |
  | `tree` | trees | `bříza`, `borovice`, `jedle` |
  | `body-part` | parts of a body | `nos`, `krk`, `chvost` |
  | `thing` | objects one can hold or move | `nůž`, `kufr`, `okno` |
  | `container` | things made to hold or carry other things | `láhev`, `hrnec`, `kufr` |
  | `vehicle` | what one travels in or on | `auto`, `loď`, `metro` |
  | `clothing` | what one wears | `čepice`, `kožich`, `plášť` |
  | `food` | things eaten | `chléb`, `guláš`, `jablko` |
  | `dish` | dishes and meals as they come to the table | `polévka`, `guláš`, `oběd` |
  | `drink` | things drunk | `čaj`, `pivo`, `mléko` |
  | `substance` | materials and masses | `dřevo`, `písek`, `nafta` |
  | `building` | buildings and rooms one is in (`v`, `do`) | `dům`, `kino`, `kuchyně` |
  | `area` | areas one is in (`v`, `do`) | `les`, `město`, `Evropa` |
  | `site` | places one is on (`na`), built or not | `pošta`, `nádraží`, `náměstí`, `ostrov` |
  | `water` | bodies of water | `moře`, `jezero`, `potok` |
  | `event` | occasions one takes part in and comes back from | `koncert`, `oslava`, `mše` |
  | `time` | days, seasons, periods | `pondělí`, `léto`, `hodina` |
  | `day` | days and parts of a day | `pondělí`, `den`, `odpoledne` |
  | `work` | something written, said, drawn, composed or filmed | `kniha`, `film`, `otázka` |
  | `artwork` | works made to be read, watched or listened to for themselves | `kniha`, `film`, `píseň` |
  | `language` | languages | `čeština`, `polština` |
  | `field` | fields of study, arts, sports and movements | `biologie`, `hudba`, `hokej` |
  | `term` | grammar terms | `dativ`, `koncovka`, `hláska` |
  | `idea` | what is laid down or held and can be agreed with: rules, goals, views | `pravidlo`, `cíl`, `pohled` |
  | `trouble` | bad things one fights and can beat: problems, ills, dangers | `problém`, `hlad`, `dluh` |
  | `measure` | units, money, numbers | `litr`, `koruna`, `milion` |
  | `phenomenon` | what is seen in the sky or the weather, and fire | `mlha`, `duha`, `oheň` |
  | `sound` | what is heard: sounds, voices, music and works performed to be heard | `hlas`, `hudba`, `píseň` |

  A noun has any number of them, usually one or two, and may have none: its `categories` is then an empty list. The
  same module holds the **fit rule** (`verbFitsNoun`, `adjectiveFitsNoun`), pure and tested. **A governing verb fits a
  noun** when it has no `categories`, or when its `categories` and the noun's share at least one. **An adjective fits a
  noun** when it names the noun, or when its `categories` and the noun's share at least one. So a noun with no category
  is fitted only by a governing verb without `categories` and by an adjective that names it. There is no hierarchy, no
  exclusion list and no weighting: no category implies another, and a noun lists every category it has (`jedle` is
  `plant` and `tree`). The list, the table above and each noun's categories are the owner's (#30; `sound` came with
  the governing verbs' categories, #32, and `role`, `tree`, `container`, `dish`, `day` and `artwork` with the
  adjectives', #35).
- **Adjectives with nouns** (`cs/language-trainer/adjective-noun-declension`, `manual: true` because no adapter
  makes it): a **joined dataset**. It has no file: its join (`src/quizzes/sentence/`) makes it from its inputs when
  the quiz opens, and `check-data` runs the same join to check it. The four sentence quizzes share the code of their
  joins, one set of nouns and one set of verbs. Its inputs, all committed and all bundled into the page:
  - **The noun list**, [`lists/cs/sentence-nouns.json`](lists/cs/sentence-nouns.json), the list that alone decides
    which nouns the dataset holds: `[{ "noun": "dítě", "gender": "s.", "plural-gender": "ž.", "categories": ["person"]
    }, …]`, with each noun's categories. `plural-gender` is there only where the plural agrees in another gender than
    the noun (`dítě`, `dóže`). `categories` is always there: a list of category ids, each once, and an empty list for
    a noun with no category (`zdraví`). The joins of all four sentence quizzes read it, and so do `check-data` and the
    report (below).
  - **The adjective list**, [`lists/cs/sentence-adjectives.json`](lists/cs/sentence-adjectives.json), the list that
    alone decides which adjectives the dataset holds: `[{ "adjective": "hodný", "categories": ["person", "animal"],
    "nouns": ["pes"] }, …]`. An adjective has `categories` (the ids of the categories it fits, each once), `nouns`
    (the nouns of the noun list it names, each once) or both, and never neither; a key with nothing to hold is left
    out, not left empty. It fits the nouns it names and the nouns one of whose categories it fits (the fit rule,
    above). Only this join, `check-data` and the report read it. It was converted from the adjectives that each noun
    of the noun list used to carry, so at first every adjective named the nouns picked for it by hand and none had
    `categories`. The adjectives got their categories in #35: 248 of the 426 have some. The others name their nouns
    alone, on purpose: fixed collocations (`přídavný` names `jméno`), nouns with no category, and adjectives that no
    whole category fits. It is in Czech alphabetical order, and each adjective names its nouns in noun list order.
  - **`cs/prirucka/noun-declension`**: the cells and gender of each noun of the noun list;
    **`cs/prirucka/verb-present-tense`**: the forms of the governing verbs.
  - **The governing verbs**, `src/quizzes/sentence/governing-verbs.cs.ts` (one module per learned
    language): each a verb of the verb dataset, the case it is always followed by (`nom`, `gen`, `dat`, `acc`, `loc`
    or `ins`) and at most one preposition: a non-syllabic preposition (`v`, `s`, `k`, `z`) or a syllabic preposition
    (`před`, `nad`, `pod`, `bez`, `od`, `přes`; see the glossary), whose form the page picks for each sentence (see
    *Page behaviour in short*), or one that never changes its form. A verb is there only if, with its preposition, its
    object is always in that case (not `mávat`, which also takes the dative in `mávat někomu`); a noun that could be
    read as the verb's subject does not count (`Pomáhá babička`). An entry may put a subject before the verb, which is
    then always in the third person (`být` has `to`, because `Jsem dobrým advokátem` takes the instrumental but `To
    je` only the nominative), and may name the variant to show for a person where the verb dataset's first one is the
    wrong one (`být` shows `je`, not `jest`). Each verb, or verb with its preposition, is there once. The dative has
    `bojovat proti` and `plakat kvůli` among them (`proti` and `kvůli` take only the dative and never change their
    form), so that personal pronouns can ask it after a preposition. With a non-syllabic preposition there are `jít z`
    and `vrátit se z` (genitive), `jít k` and `přijít k` (dative), `bydlet v` and `pracovat v` (locative), and `mluvit
    s`, `souhlasit s` and `počítat s` (instrumental), each judged by the owner to take that case and no other; so
    personal pronouns ask the instrumental after a preposition too (`s ním`, `s ní`, `s nimi`). With a syllabic
    preposition there are `žít bez` and `vrátit se od` (genitive), `jít přes` (accusative), and `stát před`, `zvítězit
    nad` and `ležet pod` (instrumental), judged the same way. `před`, `nad` and `pod` also take the accusative of
    direction (`před dům`), so they are there only with verbs that can't express direction: not `jít před`, `jít pod`,
    `utíkat před`, `sednout si pod`, `skočit pod`, `letět nad` or `pracovat pod` (`pod vedením`, `pod cenu`), which
    take both cases. An entry may also name the categories it fits (`categories`, a non-empty list of category ids,
    each once); an entry without `categories` fits every noun, a noun with no category too. The Czech module has 55
    verbs, and their categories are the owner's (#32): 35 name some (`pomáhat` fits `person`, `animal` and `group`,
    `jíst` fits `food`), and 20 fit every noun (`mít`, `mluvit o`). A pair that is only poetic or unusual is kept
    (`Bydlím v divadle`, `Miluji paniku`); only a whole category that would be absurd is left out. `time` never goes
    to `bydlet v` or `pracovat v`: with a day, `v` takes the accusative (`pracuji v pondělí`). In every case, some
    verb without `categories` allows each position of personal pronouns that the case has (in the instrumental,
    `zabývat se` and `počítat s`), so no noun is left out of a case or a position: there is no gap (below). The joins,
    `check-data` and the report read it.

  Its items are the nouns, in noun list order, then the adjectives, in adjective list order, then the verbs, in module
  order: `{ "kind": "noun", "prompt": "dítě", "gender": "s.", "pluralGender": "ž.", "categories": ["person"], "cells":
  [ { "id": "nom-sg", "acceptedForms": [{ "value": "dítě" }] }, … ] }`, `{ "kind": "adjective", "adjective": "hodný",
  "categories": ["person", "animal"], "nouns": ["pes"] }` and `{ "kind": "verb", "verb": "mluvit", "preposition": "o",
  "case": "loc", "forms": { "1sg": "mluvím", "2sg": "mluvíš", "3sg": "mluví", "1pl": "mluvíme", "2pl": "mluvíte",
  "3pl": "mluví" } }`; a verb with a subject has it too (`"subject": "to"`), a non-syllabic preposition is kept in its
  non-syllabic form (`"preposition": "s"`) and a syllabic preposition in its form without e (`"preposition": "před"`).
  A noun's gender is the noun dataset's, `pluralGender` is the noun list's `plural-gender` (only when it is given),
  its `categories` are the noun list's, in its order (an empty list for a noun with no category), and its `cells` are
  its noun dataset cells, every case included, without the variants that are right in none of its sentences: those
  marked `non-final` (the noun ends the phrase, so *advokát*'s `dat-sg` is just `advokátovi`) and those marked
  `set-phrase` with no preposition (no sentence is the phrase). Each other variant keeps its place and its remarks:
  `dual`, `meaning`, `set-phrase:<preposition>`, `bookish`, `colloquial`, `expressive`, `archaic` and
  `less-commonly-used` (`{ "id": "ins-pl", "acceptedForms": [{ "value": "nohama", "remarks": ["dual"] }, { "value":
  "nohami" }] }`; a word that agrees with a dual form has its own dual form in the instrumental plural, *malýma
  nohama*). A noun also keeps its `explanation`, before its `cells`, when it keeps a variant with `meaning` or
  `set-phrase:<preposition>`, and only then. A noun has no adjectives of its own: an adjective is an item, with
  whichever of `categories` and `nouns` its entry of the adjective list has, as the entry has them, and the page draws
  a round's adjective among the adjective items that fit the round's noun. A verb's `forms` hold one form per person:
  the verb dataset's first variant, unless the entry names another. A verb has `categories`, between its `case` and
  its `forms`, only when its governing verb names some: `{ "kind": "verb", "verb": "pomáhat", "case": "dat",
  "categories": ["person", "animal", "group"], "forms": { … } }`. The contract checks the three shapes (a noun's
  `categories` must be a list of category ids, none twice; a noun's variant may have only the remarks above, each
  once, so `non-final`, a `set-phrase` with no preposition or an empty list of remarks is refused; its `explanation`,
  where it has one, must have a text in every UI language and a variant with `meaning` or `set-phrase:<preposition>`;
  a verb's `categories`, where it has them, the same as a noun's and not empty; an adjective must have `categories`,
  `nouns` or both, its `categories` as a verb's, its `nouns` a list of text that is not empty and holds none twice),
  and keeps a noun's key (`noun:<prompt>`), an adjective's (`adjective:<base form>`) and a verb's (`verb:<verb>`, plus
  `+<preposition>`) apart. A contract sees one item at a time, so what takes both lists is for `check-data` to check:
  that an adjective's nouns are nouns of the noun list, and that some adjective fits every noun. The adjective forms
  are not data: the language's adjective declension generator decides them
  (`src/quizzes/adjective-noun-declension/declension-of-adjectives_with_nouns.ts`, the owner's, for Czech), and for a
  form that agrees with a dual form of the noun its `dual` argument gives the dual form of the instrumental plural,
  `-ýma` for a hard or a possessive adjective and `-íma` for a soft one (`malýma`, `otcovýma`, `zvláštníma`); in the
  other cases that form is the plain one (`malých nohou`).

  The page trusts the join's inputs: `check-data` checks them on every build, then the items the join makes of them.
  It refuses the dataset, listing every problem, if a noun of the noun list is not a noun of the noun dataset, has no
  gender there or another gender there; a noun's `categories` is missing, is not a list, holds an id that is not a
  category (the problem names the id and the categories there are) or holds one twice (an empty list stops nothing: it
  is a noun with no category); a `plural-gender` is not one of `m. živ.`, `m. neživ.`, `ž.`, `s.`; a governing verb is
  not a verb of the verb dataset, or names a variant the verb does not have; a governing verb's `categories` is empty,
  holds an id that is not a category or holds one twice; a case other than the vocative has no governing verb; or a
  cell of a noun is left with no variant that every sentence takes (`noun "sen": no variant of its gen-sg is left:
  each is right only before another noun or in a set phrase`: a `set-phrase:<preposition>` alone is not enough). It
  also refuses a noun list that is not a list of nouns or names a noun twice, an input dataset item that breaks its
  own contract, and any item made that breaks this quiz's contract or repeats the key of an earlier one (a governing
  verb that is there twice).

  About the adjectives, it refuses the dataset the same way if the adjective list is not a list, an entry is not an
  object or has no `adjective`, or an adjective is there twice; an adjective has neither `categories` nor `nouns`; a
  `categories` or a `nouns` is empty, is not a list of text or holds a value twice; a category id is not a category;
  an adjective names a noun that is not in the noun list; an adjective cannot be declined (the generator throws, or
  gives no form) in some form of a noun it fits; or no adjective fits a noun (`noun "dítě" has no adjective that fits
  it`). An adjective is declined once in each distinct form of the nouns it fits, a case, a number, a gender, a plural
  gender and whether it agrees with a dual form, not once per noun. A cell gives its plain form, and its dual one too
  where it has a dual form: one of each for a cell with both kinds of variant (*noha*'s `nohama / nohami`), and for
  one of dual forms only (*ruka*'s `rukama`), since the page declines the adjective in its plain form there too, to
  see where the dual changes it (`malýma`, but `malých`). So a generator with no dual form, or no plain one, is
  refused. One that fails is listed once, with the first such form and the first noun that has it (`adjective "rychle"
  cannot be declined in nom-sg of the noun "advokát": Not an adjective`; a dual form is named after its cell, `ins-pl
  (dual) of the noun "noha"`). Every problem of an adjective is listed: one whose `categories` or `nouns` have a
  problem is still checked against the nouns, by what can be read of them.

  `check-data` **only warns** about a **gap**: for each case a governing verb can be followed by, the nouns that have
  a form in that case but no governing verb of the case that fits them, so that no sentence ever asks them in it. A
  gap is not a mistake: the owner decided that a verb must never be made to fit a noun just to fill one. So the build
  goes on, and `check-data` lists what it warns about after its `Data OK` line (`<n> warning(s):`, then one line
  each): one line per case, with the count and the first five nouns, in noun list order, as `181 nouns are never asked
  in ins: no governing verb fits them (čepice, kalhotky, kožich, minisukně, oděv and 176 more)`. A warning does not
  name the dataset, because the four quizzes have the same ones about verbs. A dataset with a problem gives no
  warning. Today there is no gap and no warning: every case has a governing verb without `categories`, which fits
  every noun.

  After the gaps, and in the same way, it warns about two things about its adjectives that are no mistake either, one
  line each: first every adjective that **fits no noun**, so that no round ever draws it (`adjective "mořský" fits no
  noun: it names none, and no noun has a category it fits (water)`), then every adjective that **names nouns its
  `categories` already fit**, with how many they are and the command that removes them (`adjective "hodný" names 28
  nouns that its categories already fit. Run: npm run report:cs:sentences -- --prune`; see *The report*, below). Each
  kind is in adjective list order.
- **Demonstratives with nouns** (`cs/language-trainer/demonstrative-noun-declension`, `manual: true`): a joined
  dataset too, made from the inputs of adjectives with nouns that the sentence quizzes share: the noun list,
  `cs/prirucka/noun-declension`, `cs/prirucka/verb-present-tense` and the same governing verbs module, unchanged. It
  does not read the adjective list.

  Its items are the nouns, in noun list order, then the verbs, in module order. A noun is `{ "kind": "noun", "prompt":
  "dítě", "gender": "s.", "pluralGender": "ž.", "categories": ["person"], "cells": [ … ] }`: exactly the noun of
  adjectives with nouns, its vocative cells (`voc-sg`, `voc-pl`) too, which this quiz never asks: the cases a quiz
  offers decide what it asks, not the cells its nouns have. A verb is exactly the verb item of adjectives with nouns.
  The contract checks both shapes as there and keeps a noun's key apart from a verb's, as there. The pronoun's forms
  are not data: the language's demonstrative pronoun table decides them
  (`src/quizzes/demonstrative-noun-declension/pointing-pronouns.ts`, the owner's, used as it is, for Czech). Like the
  adjective declension generator, it has a dual instrumental plural entry and a `dual` argument, for a form that
  agrees with a dual form of the noun: `těma`, in every gender, and the plain forms in the other cases.

  `check-data` refuses it on the grounds of adjectives with nouns that are not about adjectives: a noun of the noun
  list that is not a noun of the noun dataset, has no gender there or another gender there; a noun's `categories` that
  is missing, is not a list, holds an id that is not a category or holds one twice; a `plural-gender` that is not one
  of `m. živ.`, `m. neživ.`, `ž.`, `s.`; a cell left with no variant that every sentence takes; a governing verb that
  is not a verb of the verb dataset, or names a variant the verb does not have; a governing verb's `categories` that
  is empty, holds an id that is not a category or holds one twice; a case other than the vocative with no governing
  verb; a noun list that is not a list of nouns or names a noun twice; an input dataset item that breaks its own
  contract; and any item made that breaks this quiz's contract or repeats the key of an earlier one. It also refuses a
  noun one of whose cells the table gives no form for: its plain form, and its dual one where the cell has a dual form
  (`noun "noha": the demonstrative pronoun has no form in ins-pl (dual)`), the plain one even in a cell of dual forms
  only (*ruka*'s `rukama`), since the page declines the pronoun in it there too, as in adjectives with nouns. So a
  table with no dual form is refused. It only warns about the gaps adjectives with nouns warns about, in the same
  words.
- **Personal pronouns** (`cs/language-trainer/personal-pronoun-declension`, `manual: true`): a joined dataset too,
  made from the same inputs as demonstratives with nouns.

  Its items are the nouns, in noun list order, then the verbs, in module order. Both are exactly those of the other
  sentence quizzes; this quiz never asks a noun's vocative cells. The page shows neither the remarks nor the
  explanation (the learner does not type the noun), but the remarks decide which variant its sentence is written with.
  A reflexive verb, one whose prompt's last word is `se` or `si`, has that particle at the end of its forms (`bojím
  se`), and the page splits it off when it writes a sentence, to put it second (`Advokáta se bojím.`). So the contract
  also refuses a reflexive verb with a form that does not end with its particle; it checks the rest, and keeps a
  noun's key apart from a verb's, as there. The pronoun's forms are not data: the language's personal pronoun table
  decides them (`src/quizzes/personal-pronoun-declension/base-pronouns.ts`, the owner's, used as it is, for Czech). It
  has no dual form: for a form that agrees with a dual form of the noun it gives the plain ones (`jimi`, `nimi`;
  `jima` and `nima` are colloquial, and used for any plural).

  `check-data` refuses it on the grounds of demonstratives with nouns, with the personal pronoun's table in the
  demonstrative pronoun's: a noun one of whose cells the table gives no form for, in any position (at the start, the
  unstressed forms do not count). A reflexive verb whose form, for any person, does not end with its particle breaks
  the contract.

  Besides the gaps it warns about for every sentence quiz, it warns here about the gaps of a position: for each case
  and each position that some governing verb of the case allows, the nouns that have a form in the case and a
  governing verb of the case that fits them, but none that allows the position. One line per case and position, after
  the lines of the cases and worded the same way: `181 nouns are never asked in ins after the verb: no governing verb
  that fits them allows the position (čepice, kalhotky, kožich, minisukně, oděv and 176 more)`. A noun that no verb of
  the case fits is in the case's gap only.
- **Possessives with nouns** (`cs/language-trainer/possessive-noun-declension`, `manual: true`): a joined dataset too,
  made from the same inputs as demonstratives with nouns.

  Its items are exactly those of demonstratives with nouns: the nouns, in noun list order, then the verbs, in module
  order. The contract checks both shapes as there (a noun with a remark no sentence quiz keeps is refused) and keeps a
  noun's key apart from a verb's. The pronoun's forms and their remarks (`mí`, *less common*) are not data: the
  language's possessive pronoun table decides them (`src/quizzes/possessive-noun-declension/possessive-pronouns.ts`,
  the owner's, used as it is, for Czech). Like the demonstrative pronoun table, it has a dual instrumental plural
  entry and a `dual` argument: `ýma` after the stem (`mýma`, `tvýma`, `svýma`), one variant each, in every gender, and
  the plain forms in the other cases.

  `check-data` refuses it on the grounds of demonstratives with nouns, with the possessive pronoun table in the
  demonstrative pronoun's: a noun one of whose cells the table gives no form for, plain or dual, for any of its three
  pronouns (`svůj` in the nominative too, though no sentence asks it). It only warns about the gaps adjectives with
  nouns warns about. The checks of the four quizzes share their code (`scripts/joins/sentence.ts`, and
  `scripts/joins/gaps.ts` for the gaps).
- **The report** (`npm run report:cs:sentences`, `scripts/report-sentences.ts`): what the noun list, the adjective
  list, the noun dataset and the governing verbs give the four sentence quizzes, printed for the owner, who chooses
  the categories of the adjectives (#35) and of the governing verbs (#32) from it. It reads those four and not the verb
  dataset, so it also reports on a governing verb that is not scraped yet. It writes nothing. Its three parts, each
  under a heading:
  - **For each adjective**, in adjective list order, how many nouns it names and how they spread over the categories,
    each against how many nouns of the noun list the category has: `hodný (31 named): person 28 of 100, animal 3 of
    40`. The categories it names most nouns of come first, the others in the order of the table above. A noun with two
    categories counts in both, and the nouns with no category come last (`no category 3 of 38`). An adjective that has
    `categories` also says which, and which of the nouns it names they do not cover: `hodný, fits person (31 named):
    person 28 of 100, animal 3 of 40; its categories do not cover kočka, kůň, pes`, or `its categories cover them
    all`. One that names no noun reads `lidský, fits person (none named)`.
  - **Every gap in full**, where `check-data`'s warning names five nouns: one line per case with a gap (`in ins (181):
    čepice, kalhotky, …`), then, for personal pronouns, one per case and position with one (`personal pronouns, in ins
    after the verb (12): …`). `none` while there is no gap.
  - **The nouns that the fewest adjectives fit**, fewest first and then in noun list order, each with how many fit it
    and which: `kvasnice: 1 (čerstvý)`. It names the 20 nouns with the fewest, and every noun with as few as the last
    of them, then counts the rest: `and 597 more nouns, with 3 or more each`.

  With `--prune` (`npm run report:cs:sentences -- --prune`) it prints no report and **rewrites the adjective list**
  instead: it removes from each adjective's `nouns` the nouns that its `categories` already fit, and the `nouns` key
  when none is left. That changes no round: those nouns are fitted all the same. The list is laid out by Prettier and
  replaced in one step, like a scraped dataset; nothing else in it changes (an entry keeps its other keys, each in its
  place), and when there is nothing to remove, the file is not written at all. It says what it removed, `Pruned
  lists/cs/sentence-adjectives.json: removed 19 noun(s) from 2 adjective(s).`, then each adjective with its number,
  then `Run: npm run check-data`, which checks the pruned list.

  The report prints and writes nothing, lists every problem and exits 1 if a file it reads is missing or is not valid
  JSON, a list is not a list, the noun dataset has no item list, or it cannot read an entry of a list (`adjective
  "hodný" cannot be read (npm run check-data says why)`): a noun without a name, with the name of an earlier one,
  whose `categories` are not a list of categories or that is not a noun of the noun dataset, and an adjective without
  a name, with the name of an earlier one, whose `categories` or `nouns` are not what an adjective may have, or that
  names a noun that is not in the noun list. `check-data` refuses every such entry too, and says what is wrong with
  it.
- **The data of the word quizzes** is kept by source, in join files that one command for each learned language makes together:
  four for Czech (`npm run make:cs:word-quizzes`) and five for German (`npm run make:de:word-quizzes`). Both quizzes are joined
  datasets:

  | File | Holds | Read by |
  | --- | --- | --- |
  | `data/cs/wiktionary/word-facts.json` | the facts of each word that a word quiz may ask, once | both |
  | `data/cs/wiktionary/definitions.json` | the `prompt` and the `meanings`, every one Wikislovník has, of each word that words from definitions may ask | words from definitions |
  | `data/cs/wiktionary/other-forms.json` | the `prompt` and the `forms` of the synonyms and aspect partners that words from sentences needs, only of words that are not in `word-facts` | words from sentences |
  | `data/cs/tatoeba/example-sentences.json` | the `prompt` and the `sentences` of each word that words from sentences asks | words from sentences |
  | `data/de/dewiktionary/word-facts.json` | the facts of each German word that a word quiz may ask, once | both |
  | `data/de/dewiktionary/definitions.json` | the `prompt` and the `meanings`, every one the Deutsches Wiktionary has, of each word that words from definitions may ask | words from definitions |
  | `data/de/dewiktionary/other-forms.json` | as the Czech one, of the synonyms | words from sentences |
  | `data/de/dewiktionary/inflection.json` | what words from sentences needs to know of the forms of its words and their synonyms (see *Inflection*, below) | words from sentences |
  | `data/de/tatoeba/example-sentences.json` | as the Czech one | words from sentences |

  - **What a source says is kept once, in a file named after its contents. A quiz that needs it joins that file and never
    copies it** ([ADR 3](docs/adr/0003-data-by-source.md)). The příručka's `noun-declension.json` and
    `verb-present-tense.json` are an exception, not the pattern: they are datasets, named after their quizzes, since
    nothing in them is repeated and renaming them reaches into the scraper.
  - **A word's facts** are the fields that every word quiz needs of it (`src/quizzes/word/word-facts.ts`): `{ "prompt":
    "kout", "sourceUrl": "https://cs.wiktionary.org/wiki/kout", "partsOfSpeech": ["noun", "verb"], "forms": ["kouty", …],
    "furtherForms": [], "synonyms": ["roh", …], "aspectPartners": ["vykout"] }`. `partsOfSpeech` has every one that the word
    has an entry of. A Czech reflexive verb's `forms` have no particle, and its bare infinitive is not among them.
    `furtherForms` has, written the same way, the forms that the source lists and `forms` leaves out: variants of the
    dictionary form (`veliký` for `velký`), forms that are out of use, and those of an entry as another part of speech (`tu`
    as a pronoun). German words have no `aspectPartners`: their list is empty. A German noun has one field more, `nouns`
    (see *Genders*, below), which no Czech word has. Only the blanks of words from definitions go
    by them, never a near answer or words from sentences.
  - **A word's commonness** is its place among the words of its file of the vocabulary that the quiz asks, from 0 for the
    first, the most used, to 1 for the last. The other words of the file do not count, so a word may have another commonness in
    each quiz: words from sentences asks few rare words, and by the whole file the lean would not mean there what the page says
    it does, and would change how often each part of speech comes up. A word in several files (`kout` is a noun and a verb)
    has one, the smallest. No data file repeats it: the joins read the four files of the vocabulary and
    give each item its `commonness` (`src/quizzes/word/commonness.ts`). It is never compared across parts of speech.
  - **Each quiz has its own words**, those of `definitions` and those of `example-sentences`, so an exclusion from one does
    not touch the other. The words are in the order of the vocabulary, those of `other-forms` in the order they are needed.
  - **`check-data`** checks the files through the joins: no word is twice in one of them, or in both `word-facts` and
    `other-forms`; each word with definitions or sentences has facts, and is in one of the four files of the vocabulary; `other-forms` has no word that is not needed; and every
    item is as the contract wants it, and each of its sentences has a form of the word to blank. It also fails if `word-facts` has a word with neither definitions nor sentences.
- **Words from definitions** (pools `cs/wiktionary/word-from-definitions` and `de/dewiktionary/word-from-definitions`,
  `manual: true` because no adapter makes them) is a joined dataset for each language, made of `word-facts` and
  `definitions`. An item is one spelling with the meanings of all its parts of speech:
  `{ "prompt": "kout", "sourceUrl": "https://cs.wiktionary.org/wiki/kout", "partsOfSpeech": ["noun", "verb"], "forms": ["kouty", …], "furtherForms": [], "synonyms": ["roh", …], "aspectPartners": ["vykout"], "meanings": [{ "partOfSpeech": "noun", "text": "místo v rohu místnosti" }, …] }`.
  All the fields but `meanings` are the word's facts, but `partsOfSpeech` has only those of the meanings that the quiz shows. A
  meaning's `text` is the whole definition; `note` is the grammar note that led it, brackets included; `outOfUse`, only on a
  meaning that is out of use, lists what it is: `obsolete`, `archaic`, `dated`, `rare`, `dialectal` or `regional`, in that
  order. What follows is the same for both languages where it does not name one; *What is German's own* comes after it.
  - **Three more things a meaning may have**, today only a German one. `genders`, on a noun's meaning alone, has the genders
    of its entry, the main one first, and is there only if the word's entries have different ones (`Band`). `reflexive`, on a verb's meaning alone, is `only` if the
    verb is always reflexive in it and `optional` if it may be either (`waschen`); Czech has the particle in the prompt instead.
    `[2]` in a `text` is a reference to the word's second meaning, counted in the file's own list. The join leaves some
    meanings out, so it numbers the references anew, and removes one to a meaning it leaves out. The contract refuses a
    reference to a meaning the word does not have, any reference in a `note`, another value of `reflexive`, one on a
    meaning that is no verb's, and `genders` that none of the word's `nouns` has.
  - **Words.** A word needs a noun, verb, adjective or adverb entry of its own in the export: a Czech reflexive verb
    is not given the plain verb's. One that the export lacks is left out, and the command names it. That is no error.
  - **Meanings.** `definitions` has every one, in the source's order: in Czech also a short one (`centrum`: "středisko"), one
    that only says which form of another word this is (`brk`: "genitiv plurálu substantiva brko") and one that is out of use,
    by a tag or a label of the export or a label in brackets at the start (`(staročesky)`, which stays in the text). Nothing
    is left out but a sense without a definition. Numbers that refer to other meanings of a Czech page (`samec psa (1)`) are
    taken out. Brackets at the start go into the `note` if they hold a `+`, a form of the word or a term of grammar, or only
    words such as `něco`, all of them if there are several; others (`(o rybách)`) stay in the text.
  - **Censoring.** No file says what to blank: the page finds it when it shows a round (`blanksIn`, `items.ts` of the quiz), with the
    code that both word quizzes share (`formsInText`, `src/quizzes/word/blank.ts`). Only the forms of the answer are
    censored (`koš určený pro odpadky`), `forms` and `furtherForms` alike. A word with a hyphen is censored whole if it is a form (`e-mailem`), and otherwise part by part.
    The rest of the word family stays readable (`příslušník finského národa` for `Fin`): a test with blind guessers found
    that many a clue cannot be solved without it (`docs/research/censoring-and-guessing.md`). The word family
    (`wordFamily` in `scripts/words/word-family.cs.ts`, by the stems of `stems.cs.ts`) is what words from sentences passes over a sentence by.
  - **What the quiz leaves out** is the join's to say (`meaningsToShow`), not the data's. A meaning that is nothing but
    blanks or references is not shown (`taky`: "také"). A word is not asked if every meaning it has left is **weak**: with a
    blank, and fewer than three words outside its blanks, words of any kind (`dědečkův`: "patřící ___"). A meaning without a
    blank is never weak, not even one of a single word (`máma`: "matka"). Such a word stays in the vocabulary and the files,
    and words from sentences may ask it. The command counts it among those left out.
  - **Synonyms** are the source's and those written by hand, and the variants of the dictionary form that the source lists
    (`veliký` for `velký`, `říci` for `říct`): such a variant is a dictionary form itself, so it is not among the `forms`,
    but among the `furtherForms`. The export breaks some phrases in the synonyms into words (`neříkat pravdu`). A piece is
    dropped if a verb has it and the export knows it, but not as a verb; the others can't be told from synonyms and stay
    (`krychlový` for `litr`). **Aspect partners** come from the English Wiktionary only,
    which keeps a reflexive verb under the plain one, so `dívat se` gets the partner of `dívat` with its particle.
  - **What is German's own** (`scripts/words/wiktionary.de.ts` and `definitions.de.ts`):
    - **An item is one spelling, capitals included**: `Essen` and `essen` are two, each with its own meanings. An entry that
      only names a form of another word (`Haus`, the genitive of `Hau`) is no entry of the word, and neither its meanings nor
      its part of speech count. A particle that the list has among the adverbs (`sehr`) counts as an adverb (`particles`,
      scripts/words/language.ts).
    - **The forms** are the listed ones without the words around them (`freut` from `er/sie/es freut sich`, `Erwachsene` from
      `der Erwachsene`). Not forms of the word are diminutives (`Häuschen`), the other gender's noun (`Lehrer` for `Lehrerin`),
      Swiss spellings (`gross`), abbreviations, the auxiliary verb, notes, forms of several words (`habe gefreut`,
      `rufe an`) and those of a surname (`Junge`). The export lists no declined participle, so those that a verb's own
      definitions use (`schneidendes`) are added, and blanked there. Those of every verb would make the data a tenth larger.
    - **Genders.** `nouns` in the facts lists what the word is as a noun, one object for each way in which its entries differ,
      in the source's order: `[{ "genders": ["masculine", "neuter"] }]` for `Monat`. The ids are neutral (`masculine`,
      `feminine`, `neuter`), and the page turns them into definite articles.
      - An entry's genders are those of its tags, which are in alphabetical order. The main one comes first: the first definite
        article in the entry's table of inflection.
      - A noun with no gender and only plurals in its table has no singular: `{ "genders": [], "noSingular": true }` (`Eltern`).
      - An adjective used as a noun has its form after the definite article, with the genders of that form:
        `{ "genders": ["masculine"], "afterDefiniteArticle": { "form": "Erwachsene", "genders": ["masculine", "feminine"] } }`.
        The feminine is there only if the entry lists it with the same form, in use: not for `Inneres`, nor for `Beamter`, whose
        `Beamte` for a woman is rare. A noun whose form does not change (`die Linke`) has no such field, and neither has a
        language, which is used in both ways (`das Deutsch`, `das Deutsche`).
      - A noun entry with neither a gender nor "no singular" is a problem, also beside others that have one: the command
        writes nothing, names the word and exits 1, until the word is given a gender by hand or excluded.
    - **References.** A number in the sentence (`eines unter [2] beschriebenen Gebäudes`) is found by the number that
      the source gives a meaning (`sense_index`) and kept as a reference. A raised number that belongs to a word often
      means a meaning of that other word, so it is removed, and so is a number that names no other meaning of the entry.
      It belongs to the word it is written on (`Filme^([3])`, `Körper¹`), and after a space to the noun before it, if
      that is a form of the entry's word (`um einen Tisch ^([1]) versammelte`) or the phrase ends there (`mehrerer
      Bauelemente ^([1])`). Any other stands for a noun or says which one is meant, and is a reference: `der ^([1])
      betreibt`, `ein Werk der Gattung ^([1])`, where the noun has the definite article. The raised digit of a unit, a
      number or a formula (`m²`, `10⁵`) stays.
    - **A meaning that the source divides** (`3a`, `3b`) has the definition of the whole and then its own:
      `etwas der Struktur von [1] Nachgebildetes: kreisfreier, zusammenhängender Graph`. A line that only heads others
      (`mit Plural:`) is no meaning.
    - **Reflexive** is a meaning by the export's tag, by a label that says so, or by one that shows the verb with its
      pronoun (`sich bei jemandem melden`, `etwas entscheidet sich`), but not with a preposition (`in sich begreifen`)
      or for another verb (`es sich gutgehen lassen`). A verb of which no meaning says so is reflexive in all of them if
      its tables have it with the pronoun alone (`schämen`). It is `optional` if a label says `auch`, `oder` or
      `transitiv`, has the pronoun as one object of several (`sich/etwas/jemanden versichern`) or as an addition
      (`beschleunigen + sich`), or if the tag `transitive` stands beside it and no label shows the verb with its
      pronoun. Otherwise it is `only`.
    - **Out of use.** A meaning of a part of the German-speaking world (Austrian, Swiss, northern, `meißnisch` and so
      on) is `regional`, unless Germany is named with it (`bundesdeutsch`). A region together with a word for rare or
      outdated gives no mark at all: `Januar` is labelled "Austrian, rare", which means rare in Austria. `veraltend` is
      `dated`. Other labels (`umgangssprachlich`, `Musik`) are not kept.
    - **Synonyms.** `sich beeilen` counts as `beeilen` too, and among a noun's synonyms an adjective used as a noun has
      its form after the definite article beside it (`Vorgesetzter` and `Vorgesetzte` for `Herr`), by its own entry in
      the export. A verb's synonyms that the export broke out of a phrase (`Schmutz`, `entfernen` under `waschen`) are
      dropped. A word that an entry of the word lists as its diminutive or as the other gender's noun is no synonym,
      though the source may have it as one too (`Kätzchen` for `Katze`).
  - **The changes written by hand** are in `lists/<language>/vocabulary/word-quiz-changes.json`, which every run keeps to.
    All its keys are always there, with an empty list if there is nothing to say:

    ```json
    {
      "excludedWords": ["být"],
      "excludedFromDefinitions": ["přání"],
      "excludedFromSentences": ["kout"],
      "excludedSentences": [338163],
      "synonyms": [{ "word": "maminka", "add": ["matka"] }],
      "genders": [{ "word": "Türkisch", "gender": "neuter" }]
    }
    ```

    `excludedWords` are kept out of every word quiz, the next two lists out of one of them only: `přání` cannot be found from
    its definitions, but its sentences are fine. A word excluded from words from definitions is not in `definitions` at all; a single meaning
    cannot be excluded, nor its blanks corrected. `excludedSentences` holds the Tatoeba ids of sentences that no word may be asked by.
    `synonyms` are for both quizzes, and for the one word they are given to: `Gebäude` for `Haus` is not `Haus` for `Gebäude`. For a language without words from sentences, the two keys about sentences must stay empty.
    `genders` gives a noun its gender (`masculine`, `feminine` or `neuter`) for those of its entries that have none in the export:
    `Türkisch`, and `Schwarz` for one of its two. It must stay empty for a language without a definite article, such as Czech.
  - **A change that matches nothing** is reported in two places. The command holds the changes against the exports: if
    one names a word the vocabulary lacks, synonyms or a gender are given to a word that neither quiz has, a gender to a word of
    which no entry lacks one, or no word would have an excluded sentence, it
    lists them all, writes nothing and exits 1. `check-data` has no exports, so it reports what the committed files show: a
    file it cannot read, a change that names a word the vocabulary lacks, and items that don't follow the changes. For the
    rest each of the language's files keeps a mark of the changes it was made with (`changes`, beside `items`): if any of
    them has changed since, whichever quiz it is for, `check-data` fails and says to run the command, which can tell.
  - **Licence.** [`data/cs/wiktionary/LICENSE.md`](data/cs/wiktionary/LICENSE.md) and
    [`data/de/dewiktionary/LICENSE.md`](data/de/dewiktionary/LICENSE.md) say where the text comes from, that it was
    changed, and that it is under CC BY-SA 4.0. `check-data` wants such a notice beside the data of every source with a
    `license`. The page does not bundle it: its footer has the pool's credits, with the licence named and linked.
- **Words from sentences** (pools `cs/tatoeba/word-from-sentences` and `de/tatoeba/word-from-sentences`) is a joined dataset too,
  made of `word-facts`, `other-forms` and `example-sentences`, and for German of `inflection`. An item is a word's facts
  with `synonymAndPartnerForms` and its `sentences`.
  - `example-sentences` has Tatoeba's text alone, which is in no file with a Wiktionary's, so that each licence stays with its
    own data ([ADR 2](docs/adr/0002-join-files.md)): `{ "prompt": "vůz", "sentences": [{ "id": 1234,
    "author": "jana", "text": "…" }, …] }`, 3 to 12 sentences a word, each with its id, the member who owns it on Tatoeba and
    its unchanged text. The page finds the forms to blank.
  - `synonymAndPartnerForms` has the other forms of the word's synonyms and aspect partners by word, from their own
    Wikislovník entries (`{ "auto": ["auta", …] }`). The join looks each one up in `word-facts`, then in `other-forms`. One
    without known forms is not in it, and counts in its dictionary form only.
  - **Words.** Those of the vocabulary with an entry of their own, as in words from definitions; a definition is not
    needed.
  - **Sentences** (`scripts/words/sentences.ts`). One is used for a Czech word if all of this holds; what German has instead is
    under *What is German's own*:
    1. it has 4 to 12 words (a number or a word with a hyphen is one), and its owner declares Czech at native level (5);
    2. it has no word of `lists/cs/vocabulary/word-quiz-crude-words.txt`, a comma-separated list of crude and grim words;
       `zabi*` stands for every word that starts so, and a word counts in the negative too (`nezabil`). An answer that is
       on it (`vražda`) loses all its sentences;
    3. it has a form of the word that no other word of the Wikislovník export has: never `praví` for `pravý`, since `pravit`
       has it too. Another spelling is another word, so `učit se` and `učit` share theirs, and so do a word and its variant
       with an entry (`říct`, `říci`). Two parts of speech of one spelling are one word. An entry that only says which form of
       which word it is makes no word, but its spelling is a form of the word it names, also when that one has no entry:
       never `bílí` for `bílý`, since the export says that it is a form of `bílit`. Case counts (a surname `Hora` does not
       take `hora` away), but a form written with a capital letter, which may only begin the sentence, must be free both
       ways;
    4. for a reflexive verb, its own particle is in it;
    5. it has no other word of the word family, nor a form of the word that is out of use, which the page would not blank;
    6. it is not in `excludedSentences`.
  - **Which twelve, and in which order.** By their ids, first each sentence with a form that none before it has, then the
    others. A word with fewer than three is left out, and the command counts it under the first rule that left it so few.
  - **What is German's own** (`src/quizzes/word-from-sentences/sentence-rules.de.ts`, which the page goes by too, and
    `scripts/words/sentences.de.ts`). The owner declares German at native level, and the crude and grim words are those of
    `lists/de/vocabulary/word-quiz-crude-words.txt`, by which a split verb counts too (`Ich bringe dich um`). Rule 4 does not
    apply: a reflexive verb's pronoun need not be there. The others are:
    - **Capitals count** (rule 3). `Arbeit` within a sentence is never a form of `arbeiten`. Only a word that begins a sentence, the
      first one or the first after `.`, `!`, `?`, `:` or `…`, is looked up both ways. The point of an ordinal of one or two digits (`am 3. Mai`) begins
      none. The page blanks by the same rule.
    - **Only some words can claim a form** (rule 3): those of the vocabulary, and those that are no noun, verb, adjective or
      adverb (function words, names). So `heute` is not lost to the rare `heuen`. A phrase claims nothing: `Himmel, Arsch und Zwirn` does not take
      `Himmel` away.
    - **Separable verbs.** A sentence that splits the verb has one blank of two parts: a finite form, with the separable prefix as the last word
      of its clause, which ends at punctuation (but not at a quotation mark) or at `und`, `oder`, `aber`, `denn`, `sondern`, `als` or `wie`. A
      prefix that begins a pair (`ab und zu`, `hin und wieder`) is none. A point, comma or colon within a number (`um 6.30 Uhr`) ends no clause.
      Both parts belong to the separable verb, so such a sentence is never given to the plain verb, nor to a word spelled as the prefix is: `Das
      Hotel brannte ab` is not one for `brennen`, nor `Er nahm am Rennen teil` for `teilen`. That goes by every separable verb of the export, and there the prefix may
      also come after one of those words, or before `zu` (`Er sieht wie ein Arzt aus`, `Sie zieht es vor zu gehen`).
    - **Short imperatives.** An imperative that is the infinitive without its ending (`mal`, `teil`) counts only at the start of its clause, or after a
      word such as `bitte` or `dann`. Elsewhere it is mostly another word: `Fang noch mal an` is not one for `anmalen`. An infinitive after
      `zu` is no finite form either.
    - **Old spelling.** A sentence is passed over if the dictionary knows one of its words only once `ß` and `ss` are swapped:
      `daß`, `muß`, and Swiss `gross`. An entry that only says that it is such a spelling does not count, nor does a form out of
      use. If a word is known both ways, the one of the vocabulary counts: `Strasse` is taken for `Straße`, not for a form of `Strass`. This goes by sentence, never by member.
    - **The word family** (rule 5) goes by spelling, with `ä`, `ö` and `ü` as `a`, `o` and `u`, since the export relates hardly any
      words. Another word is of the family if it has the answer's stem, of 4 letters or more (`Wörterbuch` for `Buch`), if the answer
      has its stem, of 5 or more (`Erfolg` for `Misserfolg`), or if the export relates it. A function word never is (`seine` for `sein`).
  - **Inflection** (`inflection`, only German). `{ "prompt": "anrufen", "reflexive": true, "separable": { "prefix": "an", "forms": ["rufe",
    "ruf", …] } }` or `{ "prompt": "Haus", "pluralOnly": ["Häuser", "Häusern"] }`, each property only where it holds:
    whether any meaning of a verb is reflexive, the finite forms of a separable verb as a sentence splits them, from the export's
    tables, and the forms of a noun that are never a singular. Of a synonym that has no sentences here it has `separable` alone. They are not among a
    word's facts, so that words from definitions does not load them. The join adds the split forms of the synonyms to
    `synonymAndPartnerForms` (`ruft an`).
  - **Licence.** [`data/cs/tatoeba/LICENSE.md`](data/cs/tatoeba/LICENSE.md) and
    [`data/de/tatoeba/LICENSE.md`](data/de/tatoeba/LICENSE.md) are Tatoeba's (CC BY 2.0 FR). The `author` is the
    owner's name, and a member may adopt a sentence that somebody else wrote; crediting the owner is accepted.
- **Layout:** valid JSON formatted with [Prettier](https://prettier.io/) (the repository's Prettier config, if
  there is one, otherwise Prettier's defaults). The scraper formats the file as it saves it, so saving it from
  an editor that formats on save changes nothing.
- **Content rule:** the file only holds items that satisfy the quiz type's contract completely. A failed item is
  never written.
- **Missing or foreign file:** a missing file, or one whose language, source or quiz type differs from the
  target, counts as "nothing scraped yet". A file that is not valid JSON is a fatal error for the scraper (it
  would otherwise start over and send the whole list to the site again).
- **Build-time check** (`npm run check-data`, also run by `npm run build`): fails, listing every problem, if a dataset
  a source provides with `bundled` delivery has no file, one provided with `joined` delivery has a file, a dataset's
  quiz type is not registered, a file under `data/` is neither provided by a source nor a join file, a file's envelope does not match
  its location, an item violates its quiz type's contract, two items of one file have the same key (the contract's
  `keyOf`), a source with a `license` has no `LICENSE.md` beside its datasets and join files, or no dataset holds any item. A dataset with zero items is valid; its pool shows the "nothing to practise
  yet" status. It also fails if a pool has no credits, or none in a UI language, or if they do not link (with a text) a source that has
  a `license`, or do not name and link that licence; for a joined dataset, that goes for the sources of the datasets and
  the join files its join reads too. A source without a `license` may have a `NOTICE.md` there that says so. A second step checks `source-material/`: a missing side file is fine (a fresh clone has
  none), but a file there that is not a side file of a scraped dataset, or a side file whose envelope does not match
  its location, that has a word which is not an item of its dataset, or (the source-material file) a line or a cell
  leading to an article id that is not a key of its `footnotes`, fails the build like a dataset does. A third step
  checks every joined dataset (the list `JOIN_CHECKS` in `scripts/joins/index.ts`, one check per join): it reports
  each input that is missing or cannot be read, each problem with the inputs and each problem with the items the join
  makes of them, as `<language>/<source>/<quiz type> cannot be joined: <problem>`. So a re-scrape or an edit of an
  input that a sentence quiz cannot use never reaches the site. A fourth step checks the changes to the word quizzes
  written by hand, and that each word with facts has definitions or sentences (`WORD_CHECKS`, `scripts/words/check.ts`; see *Words from definitions*, above). It prints `Data OK: <n> items in <n> dataset file(s),
  <n> items in <n> joined dataset(s), <n> source-material file(s).` What it only warns about (a gap, or one of the two
  things about an adjective, above) is no problem: after that line, or after the problems of a check that fails, it
  lists each distinct warning once (`<n> warning(s):`, then one line each), since the four quizzes have the same ones
  about verbs, and a warning never changes the exit code. With nothing else wrong it still says `Data OK` and exits 0.
- **Join files.** `data/<language>/<source>/<name>.json`, data that only joins read, one or several: no pool has it, and
  it is named after its contents, never as a quiz type's id. It lies under the source its data comes from, whose licence
  it is under, not always the joined dataset's. Its envelope has `file`, its name, in place of `quizType`: `{
  "language": "cs", "source": "tatoeba", "file": "example-sentences", "items": [ ... ] }`. The join names the files it
  reads (`files`), and its check checks their items.
- **Delivery.** How the page gets a dataset (`provides[].delivery`, `src/sources/source.ts`). `bundled`: its file is
  in the page's bundle. `joined`: its join (`JOINS`, `src/datasets/joins.ts`) makes it from bundled inputs, other
  datasets, join files and lists, when its quiz opens; those of the four sentence quizzes and of the two word
  quizzes are joined. The page trusts those inputs, which
  `check-data` has checked. A noun of the noun list or a governing verb that its dataset lacks is never skipped: the
  quiz does not open, and says that the data could not be loaded. A `github` delivery is typed but has no loader:
  `loadDataset` rejects it with a clear error, and no source uses it.

## The exports

```
npm run make:cs:word-quizzes [-- [--download] [--review <file>]]
npm run make:de:word-quizzes [-- [--download] [--review <file>]]
```

The word quizzes are not scraped. Their data is made from exports, files that a source publishes for download, kept in
`exports/` in the repo root, which Git ignores:

| File in `exports/` | From | For |
| --- | --- | --- |
| `dewiktionary-raw-wiktextract-data.jsonl.gz` (314 MB) | <https://kaikki.org/dewiktionary/raw-wiktextract-data.jsonl.gz> | everything German but the sentences |
| `raw-wiktextract-data.jsonl.gz` (38 MB) | <https://kaikki.org/cswiktionary/raw-wiktextract-data.jsonl.gz> | everything Czech but aspect partners and sentences |
| `kaikki.org-dictionary-Czech.jsonl` (235 MB) | <https://kaikki.org/dictionary/Czech/kaikki.org-dictionary-Czech.jsonl> | aspect partners |
| `ces_sentences_detailed.tsv.bz2` (2 MB) | <https://downloads.tatoeba.org/exports/per_language/ces/ces_sentences_detailed.tsv.bz2> | the Czech sentences, with their ids and owners |
| `deu_sentences_detailed.tsv.bz2` (18 MB) | <https://downloads.tatoeba.org/exports/per_language/deu/deu_sentences_detailed.tsv.bz2> | the German sentences |
| `user_languages.tar.bz2` (1 MB) | <https://downloads.tatoeba.org/exports/user_languages.tar.bz2> | who declares Czech or German as a native language |

Each command reads those of its language once and makes all the files of its word quizzes, or none if there is a problem. The
last three are unpacked by the system's `bzip2` and `tar`, since Node has no bzip2. The German export has the same published name
as the Czech one, so it is kept under another. It has over a million German entries: it is read as a stream, and of each entry
only what the quizzes need is kept. The German command takes one to two minutes and about 2 GB of memory.

- **Look before downloading.** They may already be on the machine. The command uses an export that is in the folder and
  says so, with the file's date, and downloads only a missing one. `--download` downloads all of the language's again; use it
  only for a reason, such as wanting newer data. A new git worktree has no `exports/`: link the main checkout's folder there
  instead of downloading.
- **A broken download is never taken for an export.** A file has the ending `.part` until it is complete.
- **The same exports, vocabulary and changes give the same files**, byte for byte.
- **What it prints:** how many words each quiz keeps, and leaves out for each reason, and the words the export has no
  entry of. `--review <file>` also writes those counts as Markdown with 50 random items of each quiz, drawn with a fixed
  seed: each word with its meanings as shown and in full, or with three of its sentences, and for German 50 random split
  sentences with the verb each was given to, for the pull request.
- **Exit codes.** `0` the data is written; `1` nothing was written, because a list is missing, a change written by hand
  cannot be read or matches nothing, a German noun has neither a gender nor "no singular", an item breaks the contract or a
  download failed; `2` bad usage.

## The scraper

```
npm run scrape:cs:verbs | npm run scrape:cs:nouns [-- --force] [--delay-ms <ms>] [--fail-cooldown <duration>]
tsx scraper/cli.ts [--source <id>] [--language <id>] [--quiz <id>] [--force] [--delay-ms <ms>] [--fail-cooldown <duration>]
```

The two scripts in `package.json` (Czech verbs, Czech nouns) are the second form with `--language cs` and
`--quiz verb-present-tense` / `--quiz noun-declension` already given; anything after `--` is added to it. The rest of this section writes the flags once and applies to both.

- **Targets.** A target is one adapter: one source, language and quiz type. `--source`, `--language` and
  `--quiz` narrow the registered adapters. With no filter and exactly one adapter registered, that one runs. With
  no filter and several, the command lists them and exits 2, so it never scrapes everything by accident: today
  there are two (`verb-present-tense` and `noun-declension`), so `tsx scraper/cli.ts` with no filter lists them,
  which is why the scripts fix `--language` and `--quiz`. A filter that matches nothing exits 2 too, e.g.
  `npm run scrape:cs:verbs -- --source nope`. Several
  matching targets run one after another. A header line per target is printed, e.g.
  `== prirucka / cs / verb-present-tense ==`.
- **Incremental.** Only items missing from the target's data file are fetched, in list order.
  `npm run scrape:cs:verbs -- --force` (or `scrape:cs:nouns`) re-fetches everything (see below).
- **Saved as it goes.** After every item that was fetched, parsed and validated, the whole data file is
  rewritten (to `.scrape-data.tmp` in the repo root, then renamed over the data file, so it is never
  half-written), in the order of the list. Failures are never written. Items that are no longer in the list are
  pruned from the file when the scrape starts. Each line of progress is numbered: `ok     bavit (3/120)`, where
  the total is the number of items this run will try. Anything the adapter or the carry-over (below) warns about
  comes just before it, as `warn   manžel (3/120): <what>`; a warning never stops the item from being saved. A word
  that fails logs only its `FAILED` line: what was warned about concerns the fresh item, which is not saved.
- **Side files.** An adapter that keeps source material (see *Data*) hands the harness, for each word, its item, its
  source-material entry, its dictionary entry and the articles it leads to; the harness writes the dataset and both
  side files together, each the same way. On every run, not only with `--force`, the side files follow the list
  exactly as the dataset does: at the start, unlisted words are dropped and the rest re-ordered; a fetched word
  gets new entries (with `--force`, every fetched word's entries are replaced); a word that fails keeps its
  previous entries; and articles that no word of the file leads to any more are dropped. The three files are each
  replaced in one step but not together, so they are written in the order that never leaves a side file with a
  word its dataset lacks if the run stops in between. That is all that is guaranteed: with `--force`, the side
  files are written first, so a run that stops in between can leave a word's new entries beside its old item.

  _This contradicts the rule that adding a source changes nothing existing, the scraper harness included (see
  *Adding things later*)._ The harness knows the shape of prirucka's source material (lines, cell footnotes,
  articles, dictionary entries), because #3 asked for that shape, so a second source whose entries say something
  else would need the harness changed. It is not redesigned yet.
- **Interrupting is safe.** Ctrl-C (or SIGTERM) prints `Stopped: N of M items saved in <file>`, removes the
  lock and exits 130 (143 for SIGTERM). Run the scrape again and it carries on with the items that are
  missing. Nothing is lost, so stopping early when the site misbehaves is always fine.
- **One scrape at a time.** `.scrape.lock` (in the repo root, git-ignored) holds the PID of the running
  scrape. A second scrape is refused with exit code 2 while that process is alive; a lock left behind by a
  crashed run is ignored. The lock is global: two scrapes never run at once, whatever the sources.
- **`--force` is not resumable.** It replaces items one by one as they succeed, and a failed refresh keeps the
  old item, but a second `--force` starts again from the first entry. To refresh just a few verbs, delete
  their items from the data file and run the plain script again (for a noun, that also drops what was written
  on it by hand, which only `--force` carries over).
- **Keeping what was written by hand.** A forced scrape makes each item again from its page, which has none of the
  owner's remarks and explanations. So a quiz type whose items hold something written by hand gives its contract a
  `carryOver` hook, and the harness calls it for every fetched word that already had an item, before checking the
  fresh one. The noun hook puts each variant's remarks back onto the variant with the same value in the same cell, and
  the noun's explanation back onto the noun; everything else (forms, their order, the gender) is the page's. A remark
  whose variant is no longer on the page is dropped with a warning naming the word, the cell and the value: `warn
  manžel (1/9): cell loc-pl no longer has the variant "manželách", so its remarks (dual) were dropped`. If what is
  carried over breaks the contract (an explanation left with no remark to open it), the word fails and keeps its
  previous item, so nothing written by hand is lost; the log then says only why it failed, not which remarks would
  have been dropped. Verbs have no hook: nothing in a verb item is written by hand. The hook can only keep what is in
  the dataset the scrape starts from, so run a forced scrape on an up-to-date `main`, and read the diff of what it
  wrote before committing it: no check says that something written by hand was lost.
- **Exit codes.** `0` everything requested is in the data; `1` some items failed or were not attempted, or a
  fatal error such as a failed save; `2` bad usage, an unknown target, or another scrape is running; `130` /
  `143` interrupted.
- **Failures.** An item that cannot be fetched or parsed is logged and left out of the data (so it is not on the
  site). The run ends with a summary and a **non-zero exit code**; the items that worked are already saved.
  There is no overrides file for now. Two safety rules: a failed `--force` refresh keeps the item's previous
  data instead of deleting it, and after 5 fetch failures in a row the run stops asking the site and reports the
  remaining items as "not attempted". A fetch failure is a timeout, "busy", an HTTP error or any other unexpected
  error while a word's entry is fetched; finding the entry is part of fetching it. Finding no single entry for the
  word, or anything that goes wrong once its entry is fetched (it fails to parse, its item breaks the contract, or
  the adapter's parser or the carry-over throws), is not a fetch failure: that word fails on its own. By default
  there is no cool-down: wait, then run it again, or use `--fail-cooldown` (next point).
- **`--fail-cooldown <duration>`.** When an item cannot be fetched (after the request-level retries described
  under *Politeness*), the scrape stops for that long and then tries the same item again instead of moving on,
  e.g. `npm run scrape:cs:nouns -- --fail-cooldown 10m`. The duration needs a unit: `500ms`, `90s`, `10m`, `1h` (a bare
  number is rejected, so it cannot be mistaken for the milliseconds of `--delay-ms`). Only fetch failures
  (previous point) trigger it. A word that fails on its own is logged `FAILED <item> (n/total): <reason>` at once,
  with no cool-down and no second fetch, because the site is fine and waiting will not change its entry. Each fetch
  failure still counts towards the 5-in-a-row limit, so a site that stays down is given up on after 5 attempts at
  the same item (4 cool-downs), not waited for forever. The progress log shows
  `retry  <item> (n/total): <reason>; cooling down for N s first`. Off by default; Ctrl-C works during a cool-down
  like at any other time.
- **Validation.** Every item is checked against its quiz type's contract before it is saved. For
  `verb-present-tense` that means six cells in the fixed order, each with at least one non-empty form; an item
  that falls short fails with `no form found for <id>` and is not written. For `noun-declension` it means cells in
  display order starting with the nominative, each with a form, and at least one cell besides the first.

### The prirucka adapter

[`scraper/sources/prirucka/`](scraper/sources/prirucka/) holds the source's request policy, its two adapters, the
parsers of the verb and the noun pages, and `page.ts`, what every page has in common (the source-material parser
among it).

- **A page is only accepted if it is that verb's own entry.** The site answers some searches with an
  unrelated page (e.g. `dát si` returns the noun *pusa*, `nechtít se` returns the entry for *chtít*), so the
  entry heading must match the requested verb. Words with several entries (e.g. `stát`) are resolved by
  following the "sloveso" link.
- **Reflexives.** Where the site has an entry for the reflexive verb (`bát se`) its forms are used as they
  are. Where it only has the plain verb (`myslet si` is listed as *myslet*), `si` / `se` is added to every
  accepted form, because the particle is part of what the learner types. If the search for a reflexive
  verb finds no matching entry at all (`dát si` returns the noun *pusa*, `hnát se` is not a headword), the
  plain verb (`dát`, `hnát`) is searched instead and the particle added the same way.
- **Variants.** Forms listed with several variants (`mohu, můžu`) all count as correct. A parenthesised part
  is optional, as on the site itself (`bání (se)`): `bojí (se)` accepts both `bojí se` and `bojí`. Suffix-only
  clitics such as the `-s` in `jsi, -s` are dropped, since they are not words one can type alone.
- **Nouns.** The parser reads the `rod:` line (`m. živ.`, `m. neživ.`, `ž.`, `s.`) and the table of seven cases
  × singular / plural. The gender is saved with the item as `gender`, worded as the site words it; the quiz does not
  use it yet. It is optional in the data: nouns scraped before it was kept have none, and are not fetched again
  for it (only `--force` re-fetches a noun that is already saved). An empty cell (no plural, no singular) is simply not a cell of the item, and a cell that
  holds only a dash is ignored. Variants (`pánovi, pánu`) all count as correct, as for verbs. A word that has
  several entries is resolved by following the one entry whose label is a noun gender (`stát, m. neživ.`, not
  `stát, sloveso`). If there is none, or **more than one** (`vedoucí` is a man, a woman and an adjective), that word
  fails on its own with a clear message and is left out: the run goes on, like for any word that fails to parse,
  and ends with the usual summary and exit code 1. There is no way yet to say which entry is meant; see *Words known
  to fail*. A page whose entry names no gender (a verb, an adjective) is refused the same way.
- **Source material.** The shared parser in `page.ts` reads it for both adapters, from the entry's own body (its
  heading up to the next one).
  - **Lines** are the entry's `p.polozky` lines (`dělení`, `rod`, `příbuzná slova`, `příklady`, `poznámky k heslu`,
    `lze i`, …), split at the first colon into label and HTML. The table's rows that are not cells of the quiz are
    lines too, in their place: on a verb page *rozkazovací způsob*, *příčestí činné / trpné*, the *přechodník* rows
    and *verbální substantivum* are table rows, not `p.polozky` lines. Such a line is labelled with the row's header
    and holds the HTML of its value cells (`<td …>`, spans kept), so moct's article 590, which only its *přechodník
    přítomný, m.* leads to, stays referenced.
  - **Footnotes** are read only from those lines and from the table's cells, never from the rest of the page: the
    list of links at the bottom of the page repeats every marker. A marker
    (`bref_baleni("bref4", "226")`) names its block on this page and the article's global id; the article is the
    block's HTML, which the page already holds (no request), tidied so that one id reads the same from every word:
    without its `.screen` "Skrýt" links and its `div.print` rule, with `nadpis<n>_` heading ids turned into
    `nadpis_`, trimmed. A marker whose block is missing from the page is left out of its line or cell, with a
    warning in the scrape log naming the word and the article id; the word is still saved. A marker in a noun's
    case row but in no cell of it (a column past the plural) is left out the same way, with a warning naming the
    row.
  - **Dictionary entries** are the hidden `dict_ssc` and `dict_ssjc` blocks, without their title; a dictionary the
    page does not quote has none.
  - **Tests** read it from the pages of `moct`, `noha`, `manžel` and `bratr` (`fixtures/`), which have the site's markup
    and forms but invented examples, notes, dictionary entries and articles: the site's own texts may not be
    republished. The other saved pages are trimmed to the entry, with invented examples and notes too, so their
    markers lead to articles they do not hold, and only warn.
- **Politeness.** One request at a time, 30 s timeout, up to 4 retries (the wait before retry n is at least n × 15 s), and
  a pause of 1.5 s by default between one request finishing (answer, error or timeout) and the next one
  starting, so a slow answer never leaves two requests in flight. The requests carry the User-Agent
  `language-trainer-scraper (+https://github.com/5ZYSZ3K/language-trainer)`. Change the pause with
  `npm run scrape:cs:nouns -- --delay-ms 5000` or the `SCRAPE_DELAY_MS` environment variable (the flag wins); the retry
  waits are never shorter than it. The site keeps an address "busy" while it thinks an earlier query from it is
  still being evaluated, and answers HTTP 200 with a "server is overloaded" page (the scraper recognises it
  and retries after a pause; it never uses the page's "nechci čekat" override). During development this state
  set in after a burst of overlapping and timed-out requests from one address and then lasted tens of
  minutes, so: **never run two scrapes at once, and do not keep re-running a scrape that is failing**. The
  scraper itself stops after 5 fetch failures in a row for the same reason.

#### Words known to fail

`nechtít se` (a verb) cannot be scraped: the site only has *chtít*, and the impersonal *nechce se mi* is a
different construction, so it would be rejected and appear in the failure summary on every run. It is not on the
verb list; leave it off unless an overrides mechanism is added. Nouns with more than one noun entry on the site
(`vedoucí`, and probably some homonyms such as *zámek*) fail on every run until there is a way to name the entry.
Any other word that fails is listed by the run itself.

## Deployment

`npm run publish-pages` ([`scripts/publish-pages.ts`](scripts/publish-pages.ts)) puts the contents of
`dist/` on the `gh-pages` branch:

- It commits `dist/` on top of the **local** `gh-pages` branch (creating it as an orphan branch the first
  time), using a temporary git worktree, so your working tree, index, current branch and `HEAD` are left
  exactly as they were. The commit message is `Publish build of <short sha of main>`, plus
  ` (uncommitted changes)` when the working tree is dirty. It uses your own git identity.
- It only runs from `main`, and refuses to publish without `dist/index.html`. It reads no data or lists: the
  data is inside the bundle, and `npm run build` refuses to build a site without items. If `dist/` is
  identical to `gh-pages` it says so and makes no commit.
- It **does not build** (run `npm run build` first, after your last scrape) and **does not push**: it prints
  `git push origin gh-pages` for you to run. History on `gh-pages` therefore accumulates, and a normal
  `git push` is enough (no force-push).

The tests run the same logic against a temporary git repository; they never touch this one.

### Repository settings (the owner's, in GitHub)

- **Settings → Pages → Build and deployment:** Source = *Deploy from a branch*, Branch = `gh-pages`, folder
  `/ (root)`. No workflow is involved.
- The repository is named `language-trainer`. A clone whose `origin` still has the old repository name is pointed
  at the new one with `git remote set-url origin https://github.com/5ZYSZ3K/language-trainer.git`.
- The project is named `language-trainer` in `package.json`, and the repository coordinates (owner, name and the
  branch the data is committed to) are in [`src/config.ts`](src/config.ts); a test checks that the two names
  agree. The scraper's User-Agent is built from the same constants.

## Code layout

```
index.html, licences.html             the HTML of the site's two pages: the quizzes and the licences
vite.config.ts, tsconfig.json         the Vite / Vitest and the TypeScript configuration
LICENSE                               the MIT licence, which the Licences page shows (see "Licence")
lists/<language>/<quiz type>.txt      scraper input (comma-separated entries)
lists/<language>/sentence-nouns.json  a join's input: the noun list, the nouns of the sentence quizzes with their
                                      categories, which the joins of every sentence quiz read, and so do check-data
                                      and the report
lists/<language>/sentence-adjectives.json   a join's input: the adjective list, the adjectives of adjectives with
                                      nouns with the categories they fit and the nouns they name, which its join,
                                      check-data and the report read, and the report's `--prune` rewrites; both are
                                      bundled into the page, as inputs of its joins
lists/<language>/vocabulary/*.txt     the vocabulary. nouns.txt, verbs.txt, adjectives.txt and adverbs.txt are read by the
                                      command that makes the word quizzes' data, and are bundled into the page, so that joins
                                      can read them; no other list there is
lists/<language>/vocabulary/word-quiz-changes.json   the changes to the word quizzes written by hand, which the
                                      page does not have
lists/<language>/vocabulary/word-quiz-crude-words.txt   the crude and grim words that no example sentence may have
data/<language>/<source>/<quiz type>.json   the committed datasets; a joined dataset has no file
data/<language>/<source>/<name>.json  a join file, which only joins read, named after its contents
data/<language>/<source>/LICENSE.md   the notice of a source with a licence
data/cs/prirucka/NOTICE.md            the notice that příručka's data has none; the scraper's fixtures have one too
exports/                              the exports the word quizzes are made from, ignored by Git (see "The exports")
source-material/<language>/<source>/<quiz type>.json, <quiz type>.dictionaries.json
                                      each dataset's side files: source material, ignored by Git and never shipped
public/                               .nojekyll only
src/
  core/        pure, tested logic: matching, typing shortcuts, Round, Scores, Settings (what a quiz remembers per
               pool), random pick, the word-list reader (word-list.ts), comparing sets, the record guard; knows nothing about languages, sources, quiz types or
               texts
  languages/   the languages that can be learned: characters, typing shortcuts, names (registry in index.ts)
  sources/     the data sources, the terms of each, which datasets each provides and their credits (registry in index.ts)
  quizzes/     one folder per quiz type: contract, score meters, texts, mount (the quiz's DOM)
               (registry in index.ts), and the quiz groups (groups.ts); noun-declension also holds its filter (pure, tested; the sentence quizzes
               use it too) and the filter dialog, its remark codes with what a checked cell's answer line and the
               explanation dialog show (pure, tested) and the explanation dialog with the ⓘ that opens it (the
               sentence quizzes of two fields use both too), and its contract's carry-over hook (pure, tested);
               numerals holds its ranges and picking, the version list rules and the numeral generator of each learned
               language (cs.ts), all pure and tested, and the dialog of a number's versions (versions-dialog.ts);
               adjective-noun-declension is a sentence quiz (what the sentence quizzes share is in sentence,
               below): it holds its contract (items.ts: a noun, an adjective or a governing verb), the owner's Czech
               adjective declension generator
               (declension-of-adjectives_with_nouns.ts, used as it is), its adapter to the quiz's ids (cs.ts) and the
               generators by language (generators.ts), what fills its first blank, an adjective of the dataset that fits
               the round's noun (draw.ts, page.ts), and its mount (mount.ts); demonstrative-noun-declension is a
               sentence quiz too: its contract (items.ts), the owner's Czech demonstrative pronoun table
               (pointing-pronouns.ts, used as it is), its adapter to the quiz's ids (cs.ts) and the tables by language
               (tables.ts), what fills its first blank (page.ts), all pure and tested, and its mount (mount.ts);
               personal-pronoun-declension is a sentence quiz of one field: its contract (items.ts, with the reflexive
               particle), the owner's Czech personal pronoun table (base-pronouns.ts, used as it is), its adapter to the
               quiz's ids (cs.ts) and the tables by language (tables.ts), the positions and the accepted forms in each
               (positions.ts), its draw (draw.ts), the word order of its sentence (word-order.ts) and its page without
               the DOM (page.ts), all pure and tested, and its mount with its view of the round (mount.ts);
               possessive-noun-declension is a sentence quiz of two fields, like demonstrative-noun-declension: its
               contract (items.ts), the owner's Czech possessive pronoun table (possessive-pronouns.ts, used as it is),
               its adapter to the quiz's ids (cs.ts) and the tables by language (tables.ts, with the remarks a form may
               have and the pronouns a sentence in each case may ask), what fills its first blank, the pronoun drawn
               among those for the round's case (page.ts), all pure and tested, and its mount (mount.ts); sentence is
               not a quiz type: it holds the join of the sentence quizzes (join.ts) and the Czech one of each
               (joins.cs.ts), pure and tested, and what every sentence quiz shares, each part taking the cases the quiz
               offers, its texts and its meters: the items and their contract checks (sentence-items.ts), the categories
               of the nouns, with the fit rule, which says whether a governing verb or an adjective fits a noun, and the
               checks of a list of categories (categories.ts), the governing verbs of each learned language
               (governing-verbs.<id>.ts, read by the joins, check-data and the report), the keys that every Czech
               adapter looks a form up by in the owner's files (grammar-keys.cs.ts), the preposition rule of each
               learned language, which picks the form of a non-syllabic or syllabic preposition for each sentence
               (prepositions.ts; Czech's is prepositions.cs.ts, with its table of SYN2020 counts in
               prepositions.cs.corpus.ts), the draw of a round and its steps, the noun, the case and number and the
               verb's person (sentence-draw.ts), the filter dialog's ticks while it is open (filter.ts, over the noun
               quiz's filter) and the page without its DOM (sentence-page.ts: SentenceRoundPage, the page of any
               sentence quiz whatever its round holds, TwoFieldSentencePage, the page of a quiz of two fields that makes
               dual pairs of what fills the first blank and the noun, agreementOf and agreementsOf, the form of the word
               that agrees with a noun (AgreementForm), with its plain forms or with its dual forms, and those that
               agree with a noun's cell, one for its plain forms and one for its dual forms, as it has them,
               answerLineOf, a wrong field's answer line of forms and remark chips, each form with its ⓘ if the quiz
               gives it one (a quiz of two fields does; a right field shows the chips of the form typed), variantOf, the
               quiz's variant of one as an owner's table writes it (TableVariant), and SentencePageHost, what either
               takes from the shell and the learned language, its preposition rule), all pure and tested, the texts
               every sentence quiz has, and those of a noun's remarks that a quiz of two fields has too
               (sentence-texts.ts), and the DOM that draws the page (sentence-mount.ts: mountSentenceRounds, the page
               around the quiz's own view of its round, mountTwoFieldSentenceQuiz, the page with the view of two fields,
               twoFieldView, with the noun quiz's explanation dialog, answerLineNodes, which draws what a checked field
               shows for that view and for personal pronouns', and formExplainButton, the ⓘ after a form's chips;
               filter-dialog.ts); word-from-definitions is a word quiz: its contract, what it blanks and which meanings it
               shows (items.ts), the references between its meanings (references.ts), the join of any learned language
               (join.ts), the Czech one (join.cs.ts) and the German one (join.de.ts), its page without the DOM, which makes
               the clue of the word's meanings (page.ts), all pure and tested, and its mount with its view
               of the clue and the result (mount.ts); word-from-sentences is a word quiz too: its contract (items.ts), its joins (join.ts, join.cs.ts and join.de.ts), how a learned language
               finds the blanks of a sentence (sentence-rules.ts; plain-sentence-rules.ts, the plain rule, which is Czech's; sentence-rules.de.ts, with a noun's
               articles as its sentences have them, articles.de.ts), which also says what is right and what is a near answer there, what
               its rules need to know of a word's forms (inflection.ts), its page without the DOM, with the draw of
               the sentences (page.ts), all pure and tested, and its mount
               (mount.ts); word is not a quiz type: it holds what the word quizzes share:
               the facts of a word and their checks (word-facts.ts), the join file that those of each learned language take them from
               (word-facts.cs.ts, word-facts.de.ts), a word's commonness and the word lists it is read from (commonness.ts), the near answers (near-answers.ts), a noun's genders, how its typed
               definite or indefinite article is read and the line that shows the word (nouns.ts), the rules of each learned language, its
               reflexive particles or its reflexive pronoun and its definite and indefinite articles (word-rules.ts, which scripts/words uses too; word-rules.cs.ts and
               word-rules.de.ts), the filter of parts of speech
               and the settings, it and the lean, with how they are saved and read back (filter.ts: WordSettings), the lean, with what it makes of a word's commonness in the
               draw and the line that says what it means (lean.ts), the blanks in a clue and the forms of the word to put them in place of (blank.ts, which
               scripts/words uses too) and the page without its DOM (word-page.ts: WordRoundPage,
               the round with its one try, the filter, the lean, and `rightAnswers` and `nearAnswer`, which a quiz overrides to
               take more than the dictionary form, or to recognise more near answers), all pure and tested, the texts both have (texts.ts, joined with the
               quiz's own), and the DOM that draws the page around the quiz's own view (word-mount.ts,
               filter-dialog.ts), and the ways a meaning or a form can be out of use (out-of-use.ts)
  datasets/    the pool (language, source, quiz type), the dataset file's envelope, what a join and a join file are (join.ts), the
               joins (registry in joins.ts) and the loader, which imports a dataset's file or runs its join (load.ts)
  registry.ts  findById(): how anything looks up an entry of a registry by its id
  selection.ts what there is to choose from (language, source, quiz type) and `choose`: the pool to open for a saved
               choice, falling back level by level for whatever is no longer there (pure rules)
  i18n/        the UI languages, createT() and the shell's own dictionaries, one per UI language (a quiz type's and ui/'s
               texts live with them)
  ui/          shared DOM building blocks: the layout of a round and its row of buttons (round-layout.ts), which every
               quiz type's mount fills with its own prompt and fields, the line of accepted forms under a field
               (answer-line.ts), letter tiles, typing shortcuts on inputs, the line to go to a word, the
               click outside a dialog that closes it, the guard against stray double-clicks (double-click.ts), the
               element look-up and the link to another site (dom.ts)
  app/         shell.ts: header, menu, what the header's buttons open (the notice, the info, the scores), status line,
               the footer with the credits (thin DOM, not unit tested, as are popover.ts, which places those and returns the focus, and icons.ts);
               menu.ts: what the menu offers (pure, tested); pool-choice.ts: the saved choice of pool; storage.ts:
               localStorage, or memory where there is none; licences-page.ts: the Licences page (thin DOM)
  config.ts    repository coordinates
  main.ts      wiring: storage, UI language, the registries, mount; licences.ts is the same for the Licences page
  style.css    the page's styles; fonts/ holds the bundled font files (Comic Relief, OFL)
scraper/       build-time only, never shipped
  cli.ts, cli-options.ts   entry point; arguments and environment
  harness/     lock, atomic data file, the side files (source-material.ts: their format, reading and writing),
               polite requests, run context, target selection, adapter registry
  list-driven.ts   the loop over a word list: fetch, parse, carry over, validate, save after every item
  sources/prirucka/   request policy, adapters, the verb and noun parsers and what they share (page.ts);
                      fixtures/ holds pages from prirucka.ujc.cas.cz that the parser tests run against: moct,
                      noha, manzel and bratr with invented texts in place of the site's, the others trimmed to the
                      entry (so their footnote markers lead to articles that are not in them)
scripts/       check-data.ts: validates data/ and source-material/ before every build, and checks the
               credits of every pool, the inputs of every join and the items it makes; publish-pages.ts: commits dist/ to the local gh-pages branch
               (tested against a temporary repo); registry.test.ts: checks the registries and the scraper's adapters against
               each other; report-sentences.ts: the report of the sentence quizzes (`npm run report:cs:sentences`), its three
               parts and what `--prune` makes of the adjective list (pure, tested), and the command, which with
               `--prune` rewrites that list (tested against a temporary repo)
  make-word-quizzes.ts   the command that makes the files of the word quizzes of a learned language (Czech's four:
               `npm run make:cs:word-quizzes`, German's five: `npm run make:de:word-quizzes`), tested against a temporary repo
               with exports of a few lines
  words/       what the data of the word quizzes is made with. For every learned language: what goes into each file
               (word-data.ts), the exports, looked for before they are downloaded, and their reading (exports.ts), what
               their entries say (wiktionary.ts), how a text is read as words (words-in.ts), some of an object's
               properties (pick.ts), adding to a map of sets (add-to.ts), the facts of a word (facts.ts), the words of each quiz with their meanings (definitions.ts)
               or their sentences (sentences.ts),
               the file written by hand (changes.ts), what check-data checks of it and of the data made with it
               (check.ts) and the report for the review (review.ts). What a learned language brings to them is a
               `WordLanguage` (language.ts), and languages.ts is their registry. Czech's is cs.ts, with its exports and
               its lists, how it reads the entries and aspect partners (wiktionary.cs.ts) and the definitions
               (definitions.cs.ts), its word family (word-family.cs.ts) and its stems, alternating sounds and grammatical
               words (stems.cs.ts); German's is de.ts, with its exports and its lists, how it reads the entries and forms
               (wiktionary.de.ts) and the definitions, their labels and references (definitions.de.ts), and
               its rules for the sentences: other words' uses, old spellings, the word family and the inflection (sentences.de.ts); all tested, and a
               made-up second language too (second-language.test.ts)
  joins/       what check-data checks of the joins (index.ts: `JOIN_CHECKS`, one check per join): what a check is, and
               how it reads the files of its join (check.ts), what the checks of the sentence quizzes share (sentence.ts),
               how they and the report walk the entries of the noun list and the adjective list (list-entries.ts), the
               gaps they only warn about (gaps.ts: every noun of each gap), and what each quiz adds:
               adjective-noun-declension.ts, the check of the adjective list, which also warns about an adjective that
               fits no noun or names nouns its categories already fit (which nouns those are, the report's `--prune`
               takes from it), demonstrative-noun-declension.ts, personal-pronoun-declension.ts, with the gaps of a
               position, and possessive-noun-declension.ts; and the checks of the word quizzes
               (word-from-definitions.ts and word-from-sentences.ts, with what they share in word-facts.ts), which share
               nothing with them (pure, tested)
```

Rules the layout keeps: `src/` never imports from `scraper/` or `scripts/`, nor refers to `source-material/` (a
unit test scans for both), and `scraper/` and `scripts/` may import types, registries and contracts from `src/`.
The page never calls a source, and no parser or HTML library is in its bundle.

Tests sit next to the code (`*.test.ts`) and run with `npm test`. The `test-support.ts` files hold the little
helpers that several tests share (a run context, saved pages of the site, made-up registry entries); in `src/quizzes/sentence/` they are the
inputs of the joins, and `test-support-items.ts` holds the items that the tests of more than one
sentence quiz use.

## Adding things later

None of these should require changing the shell, the scores, the selection rules, the scraper harness or the
other quiz types. If one does, the architecture needs fixing first. Languages, sources and quiz types are plain
typed lists; nothing is discovered dynamically.

**Before a new quiz or dataset adds a data file, look at what is there.** What a source says is kept once, in a file named
after its contents, and a quiz that needs it joins that file and never copies it
([ADR 3](docs/adr/0003-data-by-source.md)). Add a file only for what none has yet, and name it after what it holds. The
příručka's two datasets, named after their quizzes, are an exception and not the pattern.

- **A quiz type.** Create `src/quizzes/<id>/` with its item type, `Contract` (`validateItem`, `keyOf`), quiz group
  (one of `src/quizzes/groups.ts`), meters and which of them is the main meter, texts (typed dictionaries, one per UI language,
  including `name`, its label in the menu, and `intro`, for the info), the notes it adds to the typing shortcuts, if any
  (`shortcutNotes`, keys of its texts), those it adds to its intro for some learned languages (`introNotes`, from
  what a language brings, never from its id) and `mount`, and add it to `src/quizzes/index.ts`. Its mount puts its
  round in the layout every quiz has (`roundLayout` and `attachRoundActions`, in `src/ui/`). It may reuse the other
  type-in blocks in `src/ui/` and `src/core/` or bring a different interaction. A quiz that wants to remember something between visits (a filter, say) saves it through
  `host.settings`, which the shell keeps per pool. If its items hold something written by hand, its contract gets a
  `carryOver` hook, so that a forced scrape keeps it. Its id is permanent. The menu, the info and the scores
  pick it up by themselves.
- **A sentence quiz** (see the glossary) is such a quiz type built from what the sentence quizzes share, in
  `src/quizzes/sentence/`, never from another sentence quiz's folder. Its noun item is a `SentenceNounItem`
  (sentence-items.ts, with the checks its contract is made of). A quiz of two fields, a word and the noun after the verb
  form, is a `TwoFieldSentencePage` (sentence-page.ts) made of its rules (`TwoFieldSentenceRules`: what fills the first
  blank, with its base form for a noun in a case and its variants in a case and number, each an accepted form with
  optional remarks, and the cases the quiz offers) and its meters; its texts have every `SentenceTextKey` of its cases
  (sentence-texts.ts), `field.<kind>`, the first field's label, `field.noun`, for each remark its variants may have,
  `remark.<code>`, the chip that follows a form with that remark once its field is checked, and the texts of a noun's
  remarks, `NounRemarkTextKey`: `remark.<code>` for each remark a noun keeps in a sentence quiz, `explanation.open` and
  `explanation.close`, worded as the noun quiz's (the compiler asks for all of them); its mount builds the page with
  what it takes from the shell and the learned language (`sentencePageHost`, the preposition rule from
  `PREPOSITION_RULES`, prepositions.ts), and hands it and its translator to `mountTwoFieldSentenceQuiz`
  (sentence-mount.ts). Any other sentence quiz extends `SentenceRoundPage` with its own draw (made of the steps in
  sentence-draw.ts) and the cells its round asks, and hands the page, its translator and its own view of the round to
  `mountSentenceRounds`. Its dataset is a joined dataset (below), with the same nouns and verbs as the others: a Czech
  one is a `SentenceJoin` (join.ts) in `src/quizzes/sentence/joins.cs.ts`, over `joinSentenceItems`. A quiz whose
  dataset also holds the words of its first blank, as adjectives with nouns holds its adjectives, has its join read a
  list of its own, and its contract and its page take the third kind of item. Its check (`czechSentenceCheck`,
  `scripts/joins/sentence.ts`) gives `checkSentenceJoin` its contract, the genders its table or generator knows and what
  only it can say: `nounProblems`, the cells its first blank's word has no form in (`pronounProblems` for a quiz without
  the vocative, by the lookups of its word in a form, one per pronoun or position), `adjectives`, the check of its
  adjective list, and `warnings`, what it warns about beyond the gaps of the cases (the gaps of the positions of
  personal pronouns, the adjectives that fit no noun or name one for nothing).
- **A word quiz** (see the glossary) is such a quiz type built from what the word quizzes share, in
  `src/quizzes/word/`, never from another word quiz's folder. Its item extends `QuizWord` and its contract starts with
  `quizWordProblems` (commonness.ts): the word's facts and its commonness. Its page extends `WordRoundPage` with its clue and, if it takes more than the
  dictionary form, `rightAnswers`, or if more is a near answer, `nearAnswer`; its texts are `wordTexts` joined with its own, which have `near.other-form`, the reply
  to a form it does not take; and its mount hands the page, its translator and its view (the clue, and the result shown
  after the check) to `mountWordRounds`. Its dataset is a joined dataset (below): the facts of its words come from
  the language's `word-facts` (word-facts.<id>.ts), never from a file of its own, their commonness from the vocabulary
  (`vocabularyListsOf`, `withCommonness`), and only its words, with what no other quiz
  has of them, are in a new join file. Its join is made for any learned language (join.ts), with each language's beside it
  (join.<id>.ts). The command that makes the data has no registry of the word quizzes: each is written out in these places,
  all in `scripts/`, and the new one goes beside the others in each:
  - `words/language.ts`: what the quiz needs of a learned language (`WordLanguage`), left out for one without the quiz, and
    any further list (`listsOf`);
  - `words/word-data.ts`: `makeWordData` makes the new file's items and gives facts to their words, `filesOf` lists the file,
    and `quizzesOf` makes the quiz's items through the check of its join;
  - `words/review.ts`: `MadeQuizzes`, the counts (`countsByQuiz`) and the quiz's part of the report (`reviewOf`);
  - `make-word-quizzes.ts`: any further export the quiz needs, and the words that the export has no entry of;
  - `words/check.ts`: the files with the mark of the changes, the words that a quiz has a clue for, and whether the items follow
    the changes;
  - `words/changes.ts`, if the quiz has exclusions or other changes of its own: `WordChanges`, what an entry must be
    (`ENTRIES`), the mark (`changesMark`) and the list of the quiz's own exclusions (`ChangedQuiz`, `EXCLUDED_ALONE`).
- **A category** (see the glossary). Add its id to `CATEGORIES` (`src/quizzes/sentence/categories.ts`) and its row to
  the table in *Data*: a test compares the two. No other code and no test changes: the contracts and `check-data` then
  accept the id in a noun's `categories`, a governing verb's and an adjective's, the tests read the categories from
  `CATEGORIES`, and it has no UI text. Describe it in `docs/sentence-categories.md` (its row, its section, its test if
  it has one, and the count of categories), give it to the nouns it holds in the noun list and to the governing verbs
  (`governing-verbs.<id>.ts`) or the adjectives (the adjective list) that fit it, since a category that none of them
  names changes no sentence.
- **A source.** (Its quizzes show up in the menu; a tile names its source only where two provide the same quiz type.)
  Add `src/sources/<id>.ts` (name, url, trust, `license` if it has one, `terms`, `provides`) and register it
  in `src/sources/index.ts`. Add `scraper/sources/<id>/` with a request policy and one adapter per provided
  dataset, and register it in `scraper/harness/registry.ts`. An adapter may use `list-driven` or its own loop;
  it only has to write items that satisfy the contract. Keeping source material is up to the adapter: one that
  hands none over writes no side files. One whose source material has another shape than prirucka's needs the
  harness changed first (see *Side files* under *The scraper*).
  Its **terms** say on the Licences page, in each UI language, under what licence its data may be reused, or that there is
  none. They link the source, and name and link its licence (a test checks that). If its data is not under the repo's MIT
  licence, add it to the list in *Licence* too, and put a notice beside the data (`LICENSE.md`, or `NOTICE.md` if it
  has none).
  Every `provides` entry has its **credits**, which the page's footer shows: in each UI language, a text in pieces, some
  of them links. They say what was taken from which source as it was (*taken from*, not *checked against*) and what was
  changed, and link each source. If the source has a `license`, they link its `url` and name and link the licence, or
  `check-data` fails. Another source whose data is used, like the English Wiktionary, is credited there the same way, and so
  is SYN2020 (`src/sources/syn2020.ts`), which the sentence quizzes' prepositions and the order of the Czech word quizzes'
  words follow, but `check-data` knows only the registered ones. Credit for a single item is the quiz's to show. What gives the answer away,
  such as a link to the item's page, waits for the check.
- **A dataset** (a source covering another language or quiz type): add the `provides` entry with its credits (see *A source*)
  and the adapter, run
  the scrape, and commit the file in `data/<language>/<source>/`. `npm run build` and the registry test
  (`scripts/registry.test.ts`) tell you what is missing.
- **A learned language.** (It shows up in the menu once a source provides something for it.) Add
  `src/languages/<id>.ts` (characters, shortcuts, names) and register it in `src/languages/index.ts`. The table of shortcuts
  lists a capital only where it cannot be derived from the small letter (`S'` gives `ẞ`). Quiz types are unaffected; datasets
  for it live under `data/<id>/`, lists under `lists/<id>/`.
- **The word quizzes of another learned language.** Nothing Czech changes, and of the shared code only the registries,
  for a language that differs in what these cover: particles written after the verb or a pronoun before it, a definite
  article that a noun is typed with, its exports, lists and join files, which part of speech an entry counts as and
  which listed forms are the word's, how its definitions and labels are read, and its word family. Anything else is not
  covered and needs a design first. A language may have words from definitions alone. It brings:
  - its rules on the page, a `WordRules` in `src/quizzes/word/word-rules.<id>.ts`, in `WORD_RULES` (word-rules.ts; a
    test asks for them for every provided pool): the particles that end a reflexive verb's dictionary form, if it has
    any, or the pronoun that stands before it (`pronoun`), if the word's meanings say whether they are reflexive; and
    its definite and indefinite articles (`articles`), if a noun is to be typed with a definite one. Then each noun
    entry needs a `noun` from `adapt` (`EntryRules`, below); the quizzes take the typing, the shown line and the note in
    the info from the rules. The joins take the rules from there;
  - its joins, `definitionsJoin` and, if it has the quiz, `sentencesJoin` (`join.ts` of each quiz) with its join files, in
    `JOINS`, and their checks, `definitionsCheck` and `sentencesCheck`, in `JOIN_CHECKS` (see *A joined dataset*);
  - for words from sentences, if blanking every form whatever its capitals does not do, its `SentenceRules` in
    `sentence-rules.<id>.ts` of that quiz, in `SENTENCE_RULES`, and if these need more of a word's forms, an `inflection` file
    among the join's parts and `wordInflectionOf`. What else it may change in the choice of the sentences, such as the parts of a
    split word (`splitParts`), is in `SentenceChoiceRules` of
    `scripts/words/language.ts`;
  - what the command and `check-data` need, a `WordLanguage` in `scripts/words/<id>.ts` (language.ts says what each part
    is), in `WORD_LANGUAGES` (languages.ts): its npm script, lists and exports, the list whose particles count as adverbs
    (`particles`), how its entries, definitions and labels are read (`EntryRules`, wiktionary.ts, over the same rules:
    `wordRulesOf`), and its joins. One without aspect partners leaves out `aspectPartners`, and its words have an empty list
    of them; one with only words from definitions leaves out `sentences`;
  - the npm script it names, `tsx scripts/make-word-quizzes.ts <id>`, and its lists: the vocabulary, that is `nouns.txt`,
    `verbs.txt`, `adjectives.txt` and `adverbs.txt` in `lists/<id>/vocabulary/`, each in order of use and there even if it is
    empty, the changes written by hand with all their keys and, for sentences, the crude and grim words.
- **Data made from exports.** It is kept in join files, each named after its contents, which a joined dataset (below) reads.
  Write the command that makes them in `scripts/`, with an npm script; the word quizzes have theirs already
  (`scripts/make-word-quizzes.ts`), for every learned language. `scripts/words/exports.ts` has the looking before downloading;
  an export of another source is one more `Export`. If the source has a `license`, write its `LICENSE.md` beside the
  files.
- **A hand-written dataset.** Add the `provides` entry with `manual: true` and commit the file; no adapter is
  needed. The build validates it like any other.
- **A joined dataset.** Add the `provides` entry with `joined` delivery and `manual: true` (no adapter makes it),
  write its join in `src/` (a `Join`, `src/datasets/join.ts`: the pool it makes, the datasets, join files and lists it
  reads, all bundled: of the lists, the JSON files directly below `lists/<language>/` and the four word lists of the
  vocabulary that `src/datasets/load.ts` names; and a `make` that turns those inputs into items, trusting them) and add it to `JOINS` in
  `src/datasets/joins.ts`. Then write its check in `scripts/joins/` (a `JoinCheck`: the join, and a `check` that runs
  it and lists every problem of its inputs and its items, without throwing; it also gives its `warnings`, what the
  owner should know that is not a mistake and stops nothing, an empty list if there is none) and add it to
  `JOIN_CHECKS` in `scripts/joins/index.ts`; the registry test asks for a join and a check for every such entry. There
  is no file to commit and no command to run, unless it needs a join file that is not there yet: a command makes that from
  exports (above), and it is committed under its own source with that source's `LICENSE.md`. Several joins may read one. A joined dataset for another learned language is one more `Join` and
  `JoinCheck` the same way; for adjectives with nouns it also needs that language's governing verbs
  (`governing-verbs.<id>.ts`), its adjective list (`lists/<id>/sentence-adjectives.json`), its adjective declension
  generator in `ADJECTIVE_DECLENSION_GENERATORS` and, for the report and its `--prune`, which `check-data`'s warning
  names, an entry in `SENTENCE_REPORTS` (`scripts/report-sentences.ts`) with its npm script (`tsx
  scripts/report-sentences.ts <id>`), for demonstratives with nouns the same governing verbs and its demonstrative
  pronoun table in `DEMONSTRATIVE_TABLES`, for personal pronouns the same governing verbs and its personal pronoun
  table in `PERSONAL_PRONOUN_TABLES`, and for possessives with nouns the same governing verbs and its possessive
  pronoun table in `POSSESSIVE_TABLES`, with the pronouns whose possessor is the sentence's subject, which the
  nominative never asks; and each of the four that language's preposition rule in `PREPOSITION_RULES` (a test asks for
  a generator or a table, and for a preposition rule, for every provided pool).
- **A UI language.** List it in `UI_LANGUAGES` (`src/i18n/index.ts`) and write the file the compiler then asks
  for in each set of texts (the shell's, `src/ui/`'s, each quiz type's, each learned language's), and each quiz
  group's name (`src/quizzes/groups.ts`) and each source's terms and each pool's credits (`src/sources/`); a missing key is a compile error. Then write it into every noun's `explanation` in the data too: the compiler does not see
  those, but `check-data` (and so `npm run build`) refuses an explanation without a text in every UI language.
- **The `github` delivery.** Add the loader, change a dataset's `delivery`, extend the test; the data files do
  not move.

Other tenses are not designed, nor are other parts of speech and sources than those above: the inflection quizzes have
only verbs and nouns, and the word quizzes only nouns, verbs, adjectives and adverbs. Nor are a whole number of a noun
that a source restricts (*volno* has no plural; #45) and a set phrase with no preposition (*velkou měrou*) in the sentence quizzes (#47).
prirucka's terms of reuse were reviewed in
[`docs/research/prirucka-terms-of-reuse.md`](docs/research/prirucka-terms-of-reuse.md), which lists what is still to do.

## Page behaviour in short

- **Header.** One row at every width, in line with the page's one column (800 px of content at most): the menu's button
  on the left; on the right the place of the warning, the info and the main meter. The place of the warning is kept when
  it is empty. No title is shown: the quiz type's `title` is the document's, and a heading for screen readers only.
  A word quiz's names no learned language (*Word trainer: definitions*, *Trénink slov: definice*), since a quiz type is not
  tied to one; the other quizzes' titles still name Czech.
- **Menu.** A panel that slides in from the left over the page, and back out when it closes (at once where the system
  asks for less motion), as wide as the screen on a narrow one. From the top: *Language to
  learn*, Czech or German (only once there are two), the quizzes of that language as tiles under the headings of their quiz
  groups, and *Page language*, the EN / CZ / DE switch. A tile of an unverified source has a small warning icon, the current one a
  thicker frame, a ✓ and bold type, and where two sources provide the same quiz type, their tiles name the source. Choosing a
  tile opens the quiz and closes the menu (the current one only closes it, and the round goes on); choosing a language, of
  either kind, leaves it open. A learned language opens on its first source's first quiz. The choice is remembered in
  `localStorage` under `pool`; a remembered choice that no longer exists falls back to the default (the first language, its
  first source, a trusted one before the others, that source's first quiz).
- **Info.** The quiz's name, what to do, and the typing shortcuts, with the notes the quiz adds to them (verbs: the
  reflexive particle; numerals: every accepted version counts).
- **Unverified sources.** While a quiz of an unverified source is open, the header has a warning icon. It opens a notice
  that says that its answers have not been checked against an authoritative reference, and links to the source.
- **Scores.** The header shows the main meter of the quiz on the page (`11/17`): the forms, numbers, pronouns or words
  correct, or, in a sentence quiz of two fields, the sentences fully correct. It opens all its meters, and *Reset all
  scores*. Scores are kept per pool.
- **Closing.** The notice, the info and the scores open under their buttons, one at a time. Esc, the button again or a
  click outside closes them; Esc, the menu's close button or a click outside closes the menu. The focus goes back to the
  button that opened it, unless the click outside landed on a field or another button, which then has it.

- **Footer.** At the bottom of the page, in line with the column, every quiz has its pool's credits: where its data comes
  from, how it was used and under which licence, with links to the sources and the licences. They depend on the pool
  alone, so they show while the data loads and if it fails to load too, and a check does not change them. What credits a
  single item is part of the quiz: the author's name beside an example sentence, there from the start. A link that would
  give the answer away waits for the check: that name's link to the sentence, and a word's to its dictionary entry.
  On a line of its own under the credits is the link to the Licences page, the same in every quiz. It opens in a new tab,
  so that the round stays.
- **Licences page.** `licences.html`, a page of its own: the MIT licence of the site, the terms of every source's data, and
  the licence of the font, which has to go with every copy of it. It is in the UI language chosen last, else the browser's,
  but the texts of the licences stay in English. It has a link back to the quizzes, and no switch of its own.

### The layout of a round

Every quiz type has the same one, and each section below says what it puts in it.

- **Order.** The prompt or clue, the field or fields, the letter tiles (the buttons for the special characters), the
  row of buttons, and for verbs and nouns *Go to* below it. A round shorter than the space under the header is in the
  middle of it, and a longer one starts at the top and the page scrolls. The lines that say that a quiz is loading,
  could not be loaded or has nothing to practise show in the same place, and so does a round whose filters leave
  nothing to ask for.
- **Buttons.** "Filters" on the left, where the quiz has it; "Skip" (another round, this one left unfinished) and then
  "Check all", or "Check" in a quiz of one field, on the right. Once everything is checked, or when there is nothing to
  ask, both are gone, and "Next …" is at the right edge in their place. "Check" / "Check all" and "Next …" are the
  highlighted ones. On a phone narrower than about 370 px the row may wrap.
- **Nothing moves after a check.** Every line that a check can fill is there from the start, empty and one line high.
  If its text wraps, the page moves by that much; nothing is measured, on purpose. No answer is in the page before the
  check.
- **Double-clicks.** A button that takes another's place under the pointer ("Next …" that of "Check", and back) ignores
  the rest of a double-click, and so does a dialog of versions that has just opened: the result stays in view.
- **Letter tiles** take two rows on a phone and one on a wide screen. They insert into the field last typed in.
- **Two fields** (adjectives, demonstratives and possessives with nouns) and the full stop are never split: where the
  sentence does not fit on one line, they move together to the next, right under its start, and share its width. A
  field is 176 px wide where there is room, 170 px on a phone 390 px wide and 135 px on one of 320 px; a longer word
  scrolls in it. The answer lines are under the fields.

### Verbs

- A random verb each round, never the same one twice in a row (unless there is only one).
- All six forms are always shown, singular first, then plural: singular on the left and plural on the right on a
  wide screen, one after the other on a narrow one. Enter checks the field and moves to the next open form in that order; once every form is checked, Enter starts
  the next verb. Reflexive particles (`se`, `si`) are typed as part of the answer.
- Each cell has its own Check button, plus "Check all". Checking locks a cell for the round: correct turns it
  green, wrong turns it red and shows all accepted variants joined by ` / `. A single check on an empty cell is
  ignored; "Check all" counts empty cells as wrong. Once every cell is checked, "Next verb" takes the place of "Skip"
  and "Check all".
- **Going to a verb.** Under the buttons, *Go to verb:* opens one particular verb: type its infinitive as the prompt
  shows it, reflexive particle included (`bát se`; `bát` finds nothing), and press Go or Enter. Case and spaces are
  forgiven as in answers, diacritics are not, and nothing is suggested. The verb opens as if it had come up at random
  (and is scored the same); Next then goes back to random verbs. A word that is not in the list gets *No verb "…" in
  this list.* and stays in the field, to be corrected. The letter tiles and the typing shortcuts work
  in that field too.
- Matching ignores case and surrounding / repeated whitespace; nothing else is forgiven, diacritics included.
- Typing shortcuts: `'` after a vowel → `á é í ó ú ý`, `^` after a letter → `č ď ě ň ř š ť ž`, `u@` → `ů`;
  only plain typing triggers them, not deleting or pasting. The letter tiles insert the special characters.
- Scores (forms correct / checked, verbs fully correct / completed) are kept per pool in `localStorage` under
  the key `scores`; "Reset all scores" asks for confirmation and clears the scores of every pool, not only the one
  on the page.
### Nouns

- A random noun each round, never the same one twice in a row. The dictionary form is shown as the prompt and also
  put in the table, locked and marked "given" (the nominative singular, or the nominative plural for a noun
  without a singular such as *dveře*). It is never checked or scored. Everything else is a cell to fill in: seven
  cases (the Czech 1st to 7th, vocative included) for the singular and the plural, in two columns on a wide screen
  (singular left) and one after the other on a narrow one. A noun without a singular or a plural has no column for it.
- Checking, "Check all", "Skip" / "Next noun", Enter and the matching rules work as for verbs.
- **Remarks.** Nothing about them shows until a cell is checked. Then, in that cell's answer line, each variant with
  remarks is followed by a chip per remark, labelled in the UI language and styled like the numerals' remarks
  (*dual*, *before another noun*, *other meaning*, *set phrase*, whatever its preposition, *bookish*, *colloquial*,
  *expressive*, *archaic*, *less common*), and an ⓘ. Plain variants get neither, and there is no legend. The ⓘ is
  outside the Tab order, so Enter and Tab keep moving between the fields; a click or tap opens a dialog, in the UI
  language, with the variant and its chips, then the shared explanation of each remark that has one (every remark but
  `meaning` and `set-phrase`), then the noun's own explanation if it has one (`meaning` and `set-phrase` show only
  that). Close, Esc or a click outside closes it, and the focus goes back to the field it was in. The given cell still
  shows only its first value, with no chip, even if a variant there has a remark.
- **Filters.** The Filters button opens a dialog with a grid of all 14 forms (7 cases × singular / plural), each a
  checkbox. A row heading or a column heading switches the whole row or column; "Select all" and "Clear all" do
  what they say. Closing the dialog (Done, Esc, a click outside) applies the choice, if anything changed, and starts
  the same noun again with empty fields. A cell is shown, and asked, only if its own box is ticked, the given one
  included; a random noun is only picked if at least one cell of it is asked, so a noun with no plural never comes
  up with only plural boxes ticked. A noun with nothing to ask for is still shown in the prompt, with *The current
  filters leave nothing to ask for.* instead of the fields; it counts as done (only "Next noun" is left beside
  "Filters", nothing scored). That is what you get after a filter change that leaves the noun nothing, for a noun
  opened with *Go to noun:* that the filters leave nothing, and, for a random noun, when no noun has anything to ask
  (everything cleared, or only the given cell ticked). The choice is remembered per pool in `localStorage` under
  `settings`.
- **Going to a noun** works as for verbs, by the dictionary form the prompt shows (`dveře`, `Čech`), whatever the
  filters say.
- Scores: forms correct / checked, nouns fully correct / completed (over the forms that were asked), per pool.

### Numerals

- A random number each round (never the same one twice in a row), shown with Czech digit grouping (`2137`,
  `21 375`). Type it in words in one field; the letter tiles and the typing shortcuts work as for verbs.
- Enter or Check checks it once; an empty field counts as wrong (it is the way to see the answers). Every version
  the generator accepts is correct, the less common ones included; the matching rules are those of the other quizzes.
  After the check, Enter again or "Next number" gives the next number.
- After a check the field turns green or red, and the line under it shows one version with its remarks: yours if it
  was right, otherwise the first one. On its right, *All versions (8)* opens a dialog with every version (there may be
  several hundred, so it scrolls); with a single version there is no button. Versions without remarks come first, then
  by number of remarks. Remarks are tags in the UI language (*less common*, *inverted order*, *mixed order*,
  *masculine*, …), with the part of the number they are about in brackets (*inverted order (tisíc)*), and a legend at
  the end of the dialog explains them. Its Close button, Esc or a click outside closes it, and the focus goes to the
  field, so that Enter then goes on to the next number.
- Scores: numbers correct / checked, per pool.

### Adjectives with nouns

- Each round draws, each uniformly and in this order: a noun (never the same one twice in a row, unless there is only
  one), a case, a number, an adjective that fits the noun, a governing verb of that case that fits the noun, and a
  person and number for the verb.
  A case is left to ask for a noun when the filter ticks a form the noun has in it and, unless it is the vocative, some
  governing verb of that case **fits the noun** (the fit rule, see *Data*); the number is one the filter ticks in that
  case and the noun has (`dveře` is always plural, `zdraví` always singular). So with the genitive singular and plural
  and the instrumental singular ticked, half the sentences are in the instrumental. A noun is drawn only if it has a
  case left to ask: a noun with no fitting verb in the instrumental is simply never asked in the instrumental, and if
  the filter ticks only such forms, it is not drawn. In the nominative the sentence is `To je ___ ___.` or `To jsou ___
  ___.`: `být` after `to` is in the third person and its number follows the noun's (`To je dobrý advokát`, `To jsou
  dobří advokáti`), so nothing about the verb is drawn. The vocative has no verb.
- **A noun's adjectives** are the adjectives that fit it: the round's adjective is drawn among them. The page gets
  them from the dataset's adjective items: those that name the noun, and those that fit one of its categories (the fit
  rule, in *Data*), each as likely as another; one that does both counts once. `check-data` guarantees every noun has
  one.
- Above the sentence: the adjective and the noun in their base forms, then the case and number in the UI language, e.g.
  `dobrý · advokát — 3. dative, singular`, with the cases named and numbered as in the noun quiz. The gender is not
  shown: knowing it is part of the drill. The sentence is the verb form, after its subject and with its preposition,
  capitalised (`To je`, `Mluvím o`), then a field for the adjective and one for the noun, then a full stop: `Pomáháme
  ___ ___.`, `Mluvím o ___ ___.`, `Dívám se na ___ ___.`, and in the vocative `___ ___!`. There is no personal pronoun.
  On a narrow screen the fields move to the next line together. A sentence is as sensible as the categories
  given to its verb and adjective, and a verb with none fits every noun (`Bojím se zajímavé aktivity`): it is a grammar
  drill.
- **A non-syllabic or syllabic preposition** (`v`, `s`, `k`, `z`; `před`, `nad`, `pod`, `bez`, `od`, `přes`) is written
  in the form the word right after it needs, in the sentence as it should read: here the adjective, in its first
  accepted form. So the preposition before the fields takes the form the round's adjective form needs: `Mluvím se ___
  ___.` for `strašný`, `Mluvím s ___ ___.` for `dobrý`, `Bydlím ve ___ ___.` for `starý`, `Bydlím v(e) ___ ___.` for
  `druhý` in the singular. With a noun that has a dual form and a plain one, the first accepted form is the one that
  makes a dual pair with the noun's first variant (below), the dual one for `noha` (`malýma`), and a checked field never
  changes it. With today's words the adjective's dual and plain forms take the same preposition (`s malýma`, `s malými`,
  `se zvláštníma`, `se zvláštními`), and none of them has a SYN2020 row. The adjective's base form is already shown
  above the sentence, so this gives nothing away. The page never shows a form it isn't sure is right; where both forms
  are right, it writes the preposition as it is (its non-syllabic form, or its form without e), then `(e)`, with no
  spaces: `v(e) tvém`, `k(e) tvému`, `před(e) dveřmi`. When the preposition starts the sentence (personal pronouns),
  only its first letter is capitalised: `K dceři jdu.`, `K(e) hvězdám jdu.`, `Před(e) dveřmi stojím.`. The learner never
  types the preposition, and the page does not explain the parentheses.

  **A non-syllabic preposition** (#27). Its form comes from SYN2020, as a syllabic preposition's does (below, with what
  a *hit* is and the two thresholds): from a table of rows first, and from letter steps before any other word.
  - **A word with a row** takes the form its hits give, exactly as before a syllabic preposition: both forms if both
    pass the thresholds (at least 5 hits and at least 10% of the word's hits), otherwise the one that does. A row
    decides before any step. The rows are the word forms whose hits give them another form than the steps do (1,415
    rows: `v` 476, `s` 231, `k` 289, `z` 419): `ve hře` (2 | 1,946, where step 6 gives `v`), `ve městě` (189 | 6,212),
    `ve třech` (5 | 1,916, where `tř` gives both), `ze dřeva` (22 | 699), `se psem` (1 | 490), `k dceři` (87 | 2),
    `v(e) tvém` (189 | 172, where `tv` gives `v`), `v(e) mlýně` (10 | 32), `k(e) tvému` (86 | 10).
  - **Any other word** goes by its letters, whatever their case. `ch` and `dž` each count as one letter, the vowels are
    `a á e é ě i í o ó u ú ů y ý` and every other letter is a consonant. A *syllabic r or l* is an `r` or `l` with a
    consonant before it and a consonant or the end of the word after it (`prvním`, `slzách`, `vlk`). The first step that
    matches decides:
    1. The same or a similar consonant first (`v` before `v`, `f` or `w`; `s` and `z` before `s`, `z`, `š` or `ž`; `k`
       before `k` or `g`): the syllabic form. `ve formě`, `ve vodě`, `se svým`, `se sýrem`, `ke konci`, `ke galerii`,
       `ze svého`, `ze školy`.
    2. A vowel first, or a consonant and then a vowel or a syllabic r or l: the non-syllabic form. `v době`,
       `v obchodě`, `s dětmi`, `s chatou`, `k jídlu`, `z pohledu`, `v zrcadle`, `v slzách`, `k srdci`, `s prvním`.
    3. `s`, `z`, `š` or `ž` first and then a consonant, or `čt`: the syllabic form. `ve svém`, `ve škole`, `ke stolu`,
       `ke svému`, `ke slibu`, `se čtyřmi`, `ze čtyř`.
    4. For `s`, `z` and `k`, `v` and then `s`, `z`, `š` or `ž`: the syllabic form. `se všemi`, `se vstupem`,
       `ke vzniku`, `ze všech`.
    5. `tř`: `s` takes its non-syllabic form (`s třásněmi`); `v`, `k` and `z` take both forms (`v(e) třicátých`,
       `k(e) třetímu`, `z(e) třídy`).
    6. A consonant and then `r`, `ř` or `l`: the non-syllabic form. `v práci`, `s vlastním`, `s bratrem`, `k práci`,
       `z hlavních`, `z Prahy`.
    7. Any other two consonants, by the word's first two letters:
       - `v`: `chv` and `dv` give `ve` (`ve chvíli`, `ve dveřích`); `hn`, `kn`, `kv`, `mn`, `ps`, `th` and `tv` give `v`
         (`v knize`, `v kvalitě`, `v květnu`, `v tvrdé`); any other group gives both forms (`v(e) hmotě`).
       - `s`: the non-syllabic form, whatever the group (`s dcerou`, `s knihou`, `s tvým`, `s tvrdým`).
       - `k`: `mn`, `ps` and `tv` give `k` (`k mnoha`, `k tvrdému`); any other group gives both forms (`k(e) hvězdám`).
       - `z`: `hn`, `kn`, `kt`, `kv`, `th`, `tv` and `vn` give `z` (`z knihy`, `z tvrdého`, `z vnitřní`); any other
         group gives both forms (`z(e) jmen`).

  How the steps were chosen: a step gives one form only where that form is right, by the thresholds, for at least 90%
  of the SYN2020 word forms that reach it; otherwise it gives both forms. A group of two consonants got its own rule
  only where at least 10 word forms back it. The shares of the word forms reaching each step whose hits make its form
  right:

  | Step | `v` | `s` | `k` | `z` |
  |---|---:|---:|---:|---:|
  | 1. Same or similar consonant | 99.7% of 1,732 | 97.9% of 2,975 | 98.5% of 662 | 97.9% of 2,175 |
  | 2. Vowel, or syllabic r or l, after at most one consonant | 100% of 16,596 | 100% of 14,228 | 99.8% of 7,400 | 99.9% of 10,433 |
  | 3. `s`, `z`, `š`, `ž` or `čt`, then a consonant | 98.3% of 1,901 | 100% of 32 | 98.8% of 928 | 100% of 24 |
  | 4. `v`, then `s`, `z`, `š` or `ž` | (step 1) | 94.7% of 95 | 91.8% of 49 | 95.8% of 71 |
  | 5. `tř` | both | 96.4% of 56 | both | both |
  | 6. A consonant, then `r`, `ř` or `l` | 99.6% of 2,657 | 100% of 2,564 | 98.1% of 1,113 | 99.6% of 1,920 |
  | 7. Groups with their own rule | 98.0% of 293 | — | 96.4% of 55 | 99.2% of 130 |
  | 7. Any other group | both | 91.8% of 466 | both | both |

  The rows were chosen against exactly these steps and thresholds, so changing a step or a threshold means querying
  SYN2020 again. With the rows, every pair of a non-syllabic preposition and a word form that the four sentence quizzes
  can show, and that SYN2020 has enough hits to judge (4,915 of 9,452), shows the form SYN2020 gives; the other 4,537
  go by the steps. There is no step for a dropped vowel (`ze dne`, `se psem`): telling one apart needs the word's
  dictionary form as well as the word (`dne` from `den`, but `dna` from `dno`), and the rows already cover those words.

  The source of the steps and the rows is SYN2020, cited with its method in the paragraph on a syllabic preposition
  (below) and in the table's header. The rows for `v`, `s`, `k` and `z` were queried the same day as those, 2026-12-03,
  with one query for each of the eight forms, `ve` for example: `[lc="ve" & tag="R.*"]`, then the frequency of the next
  word (attribute `lc`, node +1), every page of it; the tag keeps out the reflexive `se`. Left out are the word forms
  that are not all letters, and those with no vowel and no syllabic r or l, abbreviations such as `tzv` and `dph`, which
  no quiz shows. The sources of the earlier steps stay as background: the owner's teacher's handout (Handout 5, p. 4),
  which gives the same or a similar consonant and a vowel, and the IJP's
  [Vokalizace předložek](https://prirucka.ujc.cas.cz/?id=770), which agrees and adds the second consonant `r`, `ř` or
  `l`, as steps 1, 2 and 6 do.

  **A syllabic preposition** (#19). Its form with e (`přede`, `nade`, `pode`, `beze`, `ode`, `přese`) comes before
  some words only, and which ones depends on the word, not on its letters, so instead of letter steps the rule reads
  counts from SYN2020, about 100 million words of published Czech. A *hit* is one occurrence of the two words together:
  `ode dveří` has 345 hits and `od dveří` 181. The table (one for all ten prepositions) has a row, for each syllabic
  preposition, for every word form that follows its form with e in SYN2020 at least 5 times, with that word's hits
  without e and with e (95 rows):
  - Before a word with a row, a form is right if it has at least **5 hits** and at least **10%** of that word's hits.
    If both forms pass, the page shows both; otherwise the one that does. `ode dne` (7 | 587), `od(e) dveří`
    (181 | 345), `před(e) dveřmi` (142 | 492), `před(e) dnem` (26 | 41), `nade dnem` (4 | 25: the form without e has
    fewer than 5 hits), `přede mnou` (7 | 2,280), but `před dvěma` (2,803 | 223: the form with e has only 7%).
  - Before any other word, the form without e: `od stolu`, `před domem`, `přes dveře`, `bez starého`, `od svého`. In
    SYN2020 the form with e never or almost never comes before such a word.

  The word is read whatever its case. No adjective has a syllabic preposition's row, so here the preposition always
  takes its form without e: `Žiji bez ___ ___.`, `Stojím před ___ ___.` (SYN2020 agrees: `od svého` 3,799 | 0,
  `před svým` 1,375 | 0, `bez starého` 12 | 0). With today's data the form with e appears only in personal pronouns,
  in the sentence with the noun (`dveře`, `jméno`).

  The sources are the IJP's [Vokalizace předložek](https://prirucka.ujc.cas.cz/?id=770), section "Předložky slabičné"
  ("Ve valné většině se slabičné předložky nevokalizují", and vocalisation "není jev ustálený"); the IJP's dictionary
  entries, which include the SSJČ and SSČ text (the SSJČ gives the form with e "jen před někt. slovy"):
  [od](https://prirucka.ujc.cas.cz/?slovo=od), [bez](https://prirucka.ujc.cas.cz/?slovo=beze),
  [nad](https://prirucka.ujc.cas.cz/?slovo=nad), [pod](https://prirucka.ujc.cas.cz/?slovo=pod),
  [před](https://prirucka.ujc.cas.cz/?slovo=p%C5%99ed), [přes](https://prirucka.ujc.cas.cz/?slovo=p%C5%99es); and
  SYN2020: Křen, M. et al.: *SYN2020: reprezentativní korpus psané češtiny*. Ústav Českého národního korpusu FF UK,
  Praha 2020. Available at www.korpus.cz. The counts were queried once, on 2026-12-03, through
  [KonText](https://www.korpus.cz/kontext/query?corpname=syn2020) without an account, with two queries for each
  preposition, `před` for example: `[lc="přede"]`, then the frequency of the next word (attribute `lc`, node +1),
  which gives every word that ever follows the form with e; then `[lc="před|přede"][lc="<those words>"]`, then the
  frequency of the two words together (`lc`), which gives both counts. Left out are the words with fewer than 5 hits
  with e, which could never pass, and `přede a`, where `přede` is the verb `příst`. The table is written once, from
  those counts and the non-syllabic prepositions' (above), in
  `src/quizzes/sentence/prepositions.cs.corpus.ts`, whose header states its source; the two
  thresholds are named constants of the rule (`MIN_HITS`, `MIN_SHARE`), so changing one needs no new query for the
  syllabic prepositions, though it does for the non-syllabic ones. Nothing reads the corpus at scrape, build or run
  time.

  The preposition rule is the learned language's (`PREPOSITION_RULES`; Czech's is
  `src/quizzes/sentence/prepositions.cs.ts`), shared by the four sentence quizzes; the data keeps a
  non-syllabic preposition in its non-syllabic form and a syllabic preposition in its form without e.
- The adjective's accepted forms come from the language's adjective declension generator (the round's case and number,
  the noun's gender, and its plural gender in the plural); the noun's are its cell's, whatever their remarks, but for
  a form of a set phrase. The matching rules are the usual ones. The letter tiles and the typing
  shortcuts work in both fields.
- **Set phrases.** A noun's form with a `set-phrase:<preposition>` remark is accepted only in a sentence whose
  governing verb has that preposition (in its base form, so `z` covers `ze`), and the cell's other variants are right
  there too: with a verb with `z`, `sen` in the genitive would take `sna` and `snu`. After any other preposition,
  after none and in the vocative it is wrong, and it is not in the answer line. No governing verb has such a sentence
  today.
- **Dual pairs.** A noun's dual form (see the glossary) takes the adjective's dual form in the instrumental plural, from
  the same generator (`malýma nohama`), and its plain form the plain one (`malými nohami`). A noun variant with the
  adjective form that agrees with it is a *dual pair* (see the glossary), and a sentence is right only with one of its
  dual pairs, never a mix: `malými nohama` and `malýma nohami` are wrong. The sentence does not say which sense its noun
  has, so `noha`, whose instrumental plural is `nohama / nohami`, takes either dual pair, and `ruka`, which has only
  `rukama`, only `malýma rukama`. The first of the two fields to be checked decides: if it is right, the other field
  accepts only a form that makes a dual pair with it; if it is wrong, it decides nothing, and the other field accepts
  any of its forms. With `noha` in the instrumental plural: `malými` ✓, then `nohama` ✗ (answer line `nohami`); `nohama`
  ✓ checked first, then `malými` ✗ (`malýma`); `malých` ✗ (`malýma / malými`), then `nohama` ✓ or `nohami` ✓; "Check
  all" on `malýma nohami` checks the fields in their order, the adjective ✓, then the noun ✗ (`nohama`). Where the
  adjective has one form for both, nothing is paired: in the genitive and the locative plural `malých` goes with `noh`
  and with `nohou`, `malých` with `nohách` and with `nohou`. The meters do not change: a field that breaks a dual pair
  counts as wrong, and the sentence is not fully correct.
- Enter checks the field it is in and moves to the next open field (an empty field is not checked: Enter only moves
  on); when both are checked, Enter starts the next sentence. There is no Check button per field: "Check all" counts
  empty fields as wrong. A checked field turns green with a ✓ and the chips of the form typed, if it has remarks
  (below), or red with ✗ and its answer line: the forms that make a dual pair with the form the other field held, if
  that field decided, or every form if it decided nothing, in the order of the noun's variants (the dual first for
  `noha`), joined by ` / `.
- **Remarks.** In an answer line, each form with remarks is followed by a chip per remark, in the UI language and
  styled like the noun quiz's, then one ⓘ; after the ✓ of a right field come the chips and the ⓘ of the form typed,
  and nothing if it has no remark, whatever the other forms have. With `dobrý` and `člověk` in `To jsou ___ ___.`,
  `dobří lidi` gives ✓ and ✓ *colloquial* ⓘ, and `dobří lid` gives ✓ and ✗ with `lidé / lidi` *colloquial* ⓘ. The
  chips are the noun's remarks, in any cell, the nominative included (`To je dobré rámě.` gives ✓ *bookish* ⓘ), and
  the adjective's *dual* where the dual changes it (`malýma` *dual*, but `malých` has none). The ⓘ is outside the Tab
  order, so Enter and Tab keep moving between the fields; a click or tap opens the noun quiz's explanation dialog, in
  the UI language, with the form and its chips as the title, then the shared explanation of each remark that has one,
  then, for the noun's form, the noun's own explanation, if the dataset has it. Close, Esc or a click outside closes
  it, and the focus goes back to the field it was in.
- **Filters.** The Filters button opens a dialog like the noun quiz's: a grid of all 14 forms (7 cases × singular /
  plural), each a checkbox named by its case and number (*3. dative, singular*). A row heading or a column heading
  switches the whole row or column; "Select all" and "Clear all" do what they say. All forms are ticked at first.
  Closing it (Done, Esc, a click outside) applies the choice and, if anything changed, starts a new sentence. The
  choice is remembered per pool in `localStorage` under `settings`, saved as the noun quiz saves its own, and checked
  when it is read back (anything else, such as an older build's filter of cases, ticks every form). When the filter
  leaves no noun a form to ask (nothing ticked, or only forms no noun has, such as the plural of nouns that have none,
  or only forms in cases where no governing verb fits the noun), the round shows *The current filters leave nothing to
  ask for.* instead of the sentence: only "Next sentence" is left beside "Filters", and nothing is scored.
- Scores, per pool: adjective forms correct / checked, noun forms correct / checked, sentences fully correct /
  completed. A skipped sentence counts only the fields it checked, and is not completed.
- The source is the site's own rules (the adjective forms are its generator's), so the unverified warning is shown, as
  for numerals.

### Demonstratives with nouns

- It is adjectives with nouns (above), with the demonstrative pronoun (`ten`, `ta`, `to`) in the adjective's place and
  no vocative. Each round draws a noun, a case, a number, a governing verb and a person and number for the verb, as
  there; the case is never the vocative, which the pronoun does not have.
- Above the sentence: `ten` and the noun in their base forms, then the case and number in the UI language, e.g.
  `ten · advokát — 3. dative, singular`. It is `ten` whatever the noun, and the gender is not shown: knowing it is part
  of the drill. The sentence is the verb form, after its subject and with its preposition, capitalised, then a field for
  the pronoun and one for the noun, then a full stop: `Pomáháme ___ ___.`, `Mluvím o ___ ___.`, and in the nominative
  `To je ___ ___.` / `To jsou ___ ___.`. The noun never starts the sentence. A non-syllabic or syllabic preposition
  takes the form the pronoun after it needs, by the preposition rule, as in adjectives with nouns (above); every form
  of `ten` starts with `t` and a vowel, and none that a sentence puts after a non-syllabic preposition has a row (only
  `z to` has, and `z` takes the genitive here), so a non-syllabic preposition always takes its non-syllabic form:
  `s tím`, `v tom`, `k tomu`, `z toho`, `s těma`; and no form of `ten` has a syllabic preposition's row, so a syllabic
  preposition always takes its form without e: `bez toho`, `od té`, `přes ten`, `před tím`, `nad těmi`.
- The pronoun's accepted form comes from the language's demonstrative pronoun table: the round's case and number, and
  the noun's gender, or its plural gender in the plural (`To jsou ty děti`, not `ta děti`). With a noun's dual form it
  is `těma` in the instrumental plural, in every gender, paired as in adjectives with nouns: `těma nohama`,
  `těmi nohami`, `těma rukama`. The noun's accepted forms are its cell's.
- Enter, "Check all", "Skip" / "Next sentence", the set phrases, the dual pairs, the chips and the ⓘ in the answer
  lines and after a right field (`těma` *dual*, `lidi` *colloquial*) and the explanation dialog, the matching rules,
  the letter tiles and the typing shortcuts work as in adjectives with nouns.
- **Filters.** The dialog is that of adjectives with nouns with the 12 forms of every case but the vocative (6 cases ×
  singular / plural), all ticked at first; a column heading switches its six. It is applied, remembered per pool and
  checked when read back the same way (of what is read back, only these 12 forms count), and a filter that leaves no
  noun a form to ask gives the same *The current filters leave nothing to ask for.*
- Scores, per pool: pronoun forms correct / checked, noun forms correct / checked, sentences fully correct /
  completed. A skipped sentence counts only the fields it checked, and is not completed.
- The source is the site's own rules (the pronoun forms are its table's), so the unverified warning is shown.

### Personal pronouns

- Each sentence replaces a noun with its personal pronoun of the third person. Each round draws, each uniformly: a noun
  (never the same one twice in a row, unless there is only one), a case left to ask for the noun, as in adjectives with
  nouns (the filter ticks a form the noun has in it and some governing verb of that case fits the noun), never the
  vocative, a number the filter ticks in that case and the noun has, the noun's **position** (see the glossary) among
  those that some governing verb of the case **that fits the noun** allows, a verb among the fitting verbs that allow
  it, after a preposition whether the preposition starts the sentence (½ each), and a person and number for the verb,
  as in adjectives with nouns (the third person after a subject, and in the nominative the noun's number). A verb
  allows a position when it has no preposition (*after the verb*), has one (*after a preposition*), or has neither a
  preposition nor a subject (*at the start*). So the nominative is always after the verb (`To je on.`), the locative
  always after a preposition, and the genitive, the dative, the accusative and the instrumental take all three (`S ním
  mluvím.`), each only for a noun that a verb allowing it fits. The position is drawn before the verb, which keeps
  sentences after a preposition common. A verb with a subject never has its preposition first, since the subject comes
  first (no verb has both today).
- Above the sentence: the noun and the case and number in the UI language, e.g. `advokát — 3. dative, singular`. The
  gender is not shown (knowing it is part of the drill); the number is, because the noun's form does not always tell
  it (`Ptám se paní` can be `jí` or `jich`). Then the sentence with the noun, in the first variant of its cell with no
  remark but `dual` (`pánovi`, not `pánu`; `Řekové`, not the archaic `Řeci`; `nohama`), or in the first of all if each
  has another remark, with no chip, and below it the same sentence with one field in the noun's place. When the noun
  follows the verb, the words are the subject, the verb form, the reflexive particle, the preposition, the noun: `To
  je advokát.`, `Bojím se advokáta.`, `Dívám se na advokáta.`. When the noun or its preposition starts the sentence,
  they are the preposition, the noun, the reflexive particle, which is always second, the verb form: `Advokáta se
  bojím.`, `Na advokáta se dívám.`, `O advokátovi mluvím.`. The first word is capitalised and a full stop ends the
  sentence. The page does not name the position: the sentence shows it, and there is no filter of positions. A
  sentence is as sensible as the categories given to its verb, and a verb with none fits every noun.
- Each of the two sentences writes a non-syllabic or syllabic preposition in its own form, by the preposition rule, as
  in adjectives with nouns (above): the sentence with the noun takes it from the noun, and the one with the field from
  the pronoun, in its first accepted form. Every form of the pronoun after a preposition starts with `n` and a vowel,
  and none has a row in the ten prepositions' table, so the one with the field always takes the non-syllabic form or the
  form without e: `Jdu ke klíči.` above `Jdu k ___.` (`němu`), `Ke klíči jdu.` above `K ___ jdu.`, `Bydlím ve městě.`
  above `Bydlím v ___.` (`něm`), `Žiji bez(e) jména.` above `Žiji bez ___.` (`něho`), `Stojím před(e) dveřmi.` above
  `Stojím před ___.` (`nimi`). With today's data the sentence with the noun is the only place a form with e appears:
  before `dveře` (`Stojím před(e) dveřmi.`, `Ležím pod(e) dveřmi.`, but `Žiji bez dveří.`) and `jméno` (`Žiji bez(e)
  jména.`, `Žiji beze jmen.`); every other noun takes the form without e. `den` would take it after `od`, `před`, `nad`
  and `pod` (`ode dne`), but no verb with one of them fits a `time`. When the preposition starts the sentence, only its
  first letter is capitalised: `Ve městě bydlím.`, `K dceři jdu.`, `Ke klíči jdu.`, `V(e) hvozdě bydlím.`, `K(e)
  hvězdám jdu.`, `Pod(e) dveřmi ležím.`, `Před(e) dveřmi stojím.`.
- The pronoun's accepted forms come from the language's personal pronoun table, for the round's case and number and the
  noun's gender, or its plural gender in the plural (`To jsou ony`, for `děti`), and depend on the position: after the
  verb, the forms without a preposition (`Pomáhám jemu / mu.`); after a preposition, only the forms after one (`Mluvím o
  něm.`, `O něm mluvím.`); at the start, the forms without a preposition but those marked unstressed (`Jemu pomáhám.`,
  never `Mu pomáhám.`). That last rule is the quiz's, read from the table's *unstressed* remark; the table leaves every
  case, number and gender at least one form at the start. The matching rules are the usual ones. The letter
  tiles and the typing shortcuts work in the field.
- Enter in the empty field does nothing; in a filled one it checks it, and once it is checked Enter starts the next
  sentence. "Check" counts an empty field as wrong. A checked field turns green with a ✓ and the chips of the form
  typed, if it has remarks, or red with ✗ and every accepted form joined by ` / `, in the table's order. In that
  answer line each form with remarks is followed by a chip per remark. The chips are in the UI language and styled
  like the noun quiz's: *less common*, *unstressed* (only ever after the verb, because of the rule above), *IJP:
  animate only*. There is no ⓘ, no dialog and no legend.
- **Filters.** The dialog, the 12 forms and the *The current filters leave nothing to ask for.* line are those of
  demonstratives with nouns, remembered per pool.
- Scores, per pool: pronouns correct / checked. A skipped sentence counts nothing.
- The source is the site's own rules (the pronoun forms are its table's), so the unverified warning is shown.

### Possessives with nouns

- It is demonstratives with nouns (above), with a possessive pronoun (`můj`, `tvůj` or `svůj`) in the demonstrative
  pronoun's place. Each round draws a noun, a case, a number, a governing verb and a person and number for the verb, as
  there, never the vocative, which the pronoun's table does not have; and after the case and number, the pronoun,
  uniformly: one of the three, but in the nominative (`To je ___ ___.`, `To jsou ___ ___.`) only `můj` or `tvůj`, ½
  each, because `svůj`'s possessor is the sentence's subject, here `to`, and `To je svůj advokát` is wrong. There is no
  filter of pronouns.
- Above the sentence: the round's pronoun in `ten`'s place, e.g. `svůj · advokát — 3. dative, singular`. The gender is
  not shown. Any person goes with any pronoun: `Pomáhám tvému advokátovi.` and `Pomáháš svému advokátovi.` are both
  grammatical (Czech often prefers `svůj` in the first and second person, but `můj` and `tvůj` are right too), and the
  meaning is not part of the drill.
- The pronoun's accepted forms come from the language's possessive pronoun table: the round's pronoun, case and number,
  and the noun's gender, or its plural gender in the plural (`To jsou mé / moje děti`): `mé` and `moje` are both
  right. With a noun's dual form the instrumental plural is `mýma`, `tvýma` or `svýma`, one variant each, paired as in
  adjectives with nouns: `mýma nohama`, `mými nohami`. The noun's accepted forms are its cell's.
- A checked field turns green with a ✓ and the chips of the form typed, or red with ✗ and its answer line, as in
  adjectives with nouns: the forms that make a dual pair with the form the other field held, if it decided, or every
  form, in the order of the noun's variants and then the table's, joined by ` / `. A pronoun's form with remarks is
  followed by a chip per remark, in the UI language and styled like personal pronouns' (and the noun quiz's), in both:
  `mí` gives ✓ *less common*, and the answer line is `mí` *less common* `/ moji`, and the same for `tví` and `sví`
  (`sví` only in the table: no sentence asks `svůj` in the nominative). The pronoun's dual forms (`mýma`, `tvýma` and
  `svýma`) and the noun's forms with remarks have their chips and an ⓘ, as in adjectives with nouns. The pronoun's
  *less common* has no ⓘ; the noun's has.
- A non-syllabic or syllabic preposition takes the form the pronoun after it needs, in its first accepted form, by the
  preposition rule, as in adjectives with nouns (above): `s mým`, `se svým`, `s tvým`, `ve svém`, `v(e) tvém`,
  `k mému`, `k(e) tvému`, `ze svého`, `z tvého`, and before a dual form `s mýma`, `s tvýma`, `se svýma`. No form of
  `můj`, `tvůj` or `svůj` has a syllabic preposition's row, so a syllabic one always takes its form without e:
  `bez mého`, `od svého`, `před tvým`.
- Enter, "Check all", "Skip" / "Next sentence", the matching rules, the filter dialog with its 12 forms (all ticked at
  first), the *The current filters leave nothing to ask for.* line, the letter tiles and the typing
  shortcuts work as in demonstratives with nouns.
- Scores, per pool: pronoun forms correct / checked, noun forms correct / checked, sentences fully correct /
  completed. A skipped sentence counts only the fields it checked, and is not completed.
- The source is the site's own rules (the pronoun forms are its table's), so the unverified warning is shown.

### Words from definitions

For Czech and for German, each a pool with scores, a filter and a lean of its own. What only one of them has is said where it matters.

- A random word each round, never the same one twice in a row (unless there is only one), each as likely as another unless the
  slider under *Filters* (below) leans to common or rare ones. In place of the word the page
  shows its clue: its meanings, numbered, in the source's order, with the censored parts as `___`. The first five are
  shown, the rest behind "Show all". One that is out of use has a small mark after it, before the check too, that says
  what it is, in the UI language (*archaic*, *archaické*). Nothing else is said about the word: no part of speech, gender, aspect, first
  letter or length, and the grammar note some meanings begin with is left out.
- **References.** `[2]` in a German meaning is the number that the meaning it refers to has in the list on the page, also after
  the filter, "Show all" or the check has changed the list. One to a meaning that is behind "Show all" has the number it has
  there. A reference is left out if its meaning is not in the list at all, or if another meaning on the page has its number.
- Type the word in one field; the matching rules, the letter tiles and the typing shortcuts work as for
  verbs. Capitals are ignored, so `Essen` is right for `essen` too, and the page shows the correct spelling after the check. A
  Czech reflexive verb is typed with its particle (`bát se`). A German one is asked by its plain infinitive: `freuen` is right,
  and so is `sich freuen` if any of the word's meanings is reflexive, ticked or not. Enter or Check checks it.
- **A German noun is typed with its definite article**: `das Haus`. The info says so for the German quiz, and nothing says so
  in a round. There is still one try and one meter. Capitals are ignored in the definite article too.

  | Typed | Result |
  | --- | --- |
  | `das Haus` | right |
  | `Haus`, `ein Haus` | near answer: right word, but type it with its definite article |
  | `der Haus`, `eine Haus` | wrong: a definite or indefinite article of a gender the noun does not have |
  | `die Teller` for `Teller`, though its plural looks like its singular | wrong |
  | `die Häuser`, `Häuser` | near answer: the dictionary form is wanted |
  | `Gebäude`, `das Gebäude`, `ein Gebäude`, a synonym | near answer: another word is meant. Its article, definite or indefinite, is not judged |
  | `der Vorgesetzte`, `Vorgesetzter` for `Herr`, a synonym that is an adjective used as a noun | the same |
  | `das Essen` for the verb `essen` | wrong |

  - **Several genders:** any that the source gives is right, a secondary one too (`das Monat`), so `ein Band` and `eine Band`
    are both near answers.
  - **No singular** (`Eltern`): `die Eltern` is right, `Eltern` is a near answer, `ein Eltern` and `eine Eltern` are wrong.
  - **An adjective used as a noun** (`Erwachsener`) is typed as it is after the definite article: `der Erwachsene` and
    `die Erwachsene` are right; `Erwachsener`, `Erwachsene`, `ein Erwachsener` and `eine Erwachsene` lack the definite
    article, a near answer; `der Erwachsener` or `ein Erwachsene` is wrong. `die` is right only where the source has
    that feminine (`Inneres`: only `das Innere`; `Beamter`: only `der Beamte`), also if a meaning is about a man
    (`Geliebter`).
  - **Another form** is a near answer with no article, with `die`, or with the definite article of the noun's own gender
    (`das Hauses`); with any other (`der Häuser`) it is wrong.
- **German letters:** the tiles are `ä ö ü ß`, and `'` after `a`, `o`, `u` or `s` gives `ä`, `ö`, `ü` or `ß` (`S'` gives `ẞ`).
  `ae` and `ss` are wrong.
- **Near answers** are not scored and leave the round open, as many times as needed. The field turns amber and a line
  under it says what is close, with the word typed. A word that is several of these gets the first reply that fits, in
  this order, and the right word is right whatever else it is:
  1. a Czech reflexive verb without its particle (`bát`): right verb, but the particle is missing;
  2. a German noun without its definite article: right word, but type it with `der`, `die` or `das`. The reply does not say which;
  3. a Czech verb's aspect partner: right verb, other aspect;
  4. another form of the word (`myši`, `die Häuser` for `Haus`), a Czech reflexive verb's with or without its particle
     (`bojím se`, `bojím`): right word, but the dictionary form is wanted;
  5. a synonym: it fits too, but another word is meant.

  A German diminutive (`Häuschen`), the other gender's noun (`Lehrer` for `Lehrerin`) and a Swiss spelling (`gross`) are no
  forms of the word, so they are wrong, with no reply.
- **There is one try.** Any other answer is wrong at once, and so is an empty field, which is the way to see the answer.
  After the check, right or wrong, the word is shown under the field, with a link to its entry on the right of the
  line. The meanings stay where they are, above the field: their blanks are filled in and their grammar notes added.
  A German meaning that is only reflexive then has the mark `sich`, and one that may be either `(sich)`; before the check it
  would say that the word is a verb. For the same reason the definite article is shown only after the check:
  - one gender: `das Haus`, on the line under the field;
  - one entry with several: `der Monat (auch das)`, the main one first;
  - entries of different genders: `das / der / die Band`, in the source's order, and each meaning has its own definite article
    as a mark, `der` or `der (auch das)`. The meanings of other nouns have none;
  - an adjective used as a noun: `Erwachsener (der / die Erwachsene)`, `Inneres (das Innere)`. If another entry is a plain
    noun, both are shown: `Alter (der / die Alte), das Alter`;
  - no singular: `die Eltern`, with a mark in the UI language (*plural only*, *jen množné číslo*).

  Those that were not on the page (after the fifth, or of a part of speech not ticked) are
  behind "Show all", so that the field keeps its place, but for a line that a note or a filled-in blank may add; the line of
  "Show all" is there without it too. Before the check neither the word nor the link is anywhere in the page.
- "Skip" gives another word, this one unanswered and not scored. After the check, Enter gives the next word, as "Next
  word" does, wherever in the exercise the focus is, except on the link.
- **Filters.** The Filters button opens a dialog, *Filters*, with four checkboxes under *Parts of speech to practise*: nouns,
  verbs, adjectives and adverbs, all ticked at first. A word is drawn if one of its parts of speech is ticked, and the clue has only the meanings of the ticked
  ones: with only nouns ticked, `kout` shows the corner and not the forging, which is behind "Show all" after the check.
  Closing the dialog (Done, Esc, a click outside) applies the choice, if anything changed: if the word on the page is
  left out, another one is drawn; otherwise the round goes on, with its clue brought up to date. A changed slider alone leaves
  the word on the page, and counts from the next one. With nothing ticked the
  page says *The current filters leave nothing to ask for.* The choice is remembered per pool in `localStorage` under
  `settings`, the slider with it, as `{ "partsOfSpeech": ["noun", "verb"], "lean": 4 }`. Settings without a `lean`, as older
  builds saved them, or with one that is not a whole number from -8 to 8, stand for the middle, and their parts of speech are
  kept.
- **Common and rare words.** Under the checkboxes a slider goes from *rarer words* to *more common words* in 17 steps, the
  lean `k` from -8 to 8. It starts in the middle, 0. A word's chance to be drawn is in proportion to `e^(-k·x)`, where `x` is its
  commonness (see *Data*): 0 for the most used of the quiz's words of its part of speech, 1 for the least used. So in the middle all words
  are equally likely, and the two sides mirror each other. There is one draw, over all the words that the checkboxes let
  through: each part of speech keeps about its share of the rounds, and no word is ever left out. The line under the slider
  says what it is set to: *All words come up equally often*, or *Half the words come from the most common 17%* (*the rarest 17%* on the other
  side), by `-ln(1 - (1 - e^(-|k|)) / 2) / |k|`, which takes the quiz's words to be spread evenly, as they are but for the few that are in several files:

  | `k` | Half the words come from the most common | Rounds from the rarest tenth |
  | --- | --- | --- |
  | 0 | 50% | 10% |
  | 2 | 28% | 3.5% |
  | 4 | 17% | 0.9% |
  | 6 | 12% | 0.2% |
  | 8 | 9% | 0.04% |

- There is no *Go to*: it would mean typing the answer.
- Switching the UI language keeps the round, and what is typed.
- Scores: words correct / checked, per pool.

### Words from sentences

For Czech and for German. Works as words from definitions, but for this:

- **The clue** is three of the word's example sentences, drawn at random each round, with every form of the word as `___`. A
  reflexive verb's particle or pronoun stays in view, and so does a German article. A sentence is not sorted by part of speech:
  with only nouns ticked, a word such as `večer` may be shown used as an adverb. A near answer, switching the UI language and a
  filter change that keeps the word all keep the same three.
- **German blanks go by capitals**: `beim Beobachten` stays readable for `beobachten`, except where the word begins a sentence
  (also after `.`, `!`, `?`, `:` or `…`).
- **A split German separable verb has two blanks**: `Ich ___ dich morgen ___.` It is found by a finite form with the separable
  prefix as the last word of the same clause. A number (`um 6.30 Uhr`) ends no clause, and a short imperative (`mal`) counts only where it
  begins its clause.
- **The author** is named beside each sentence from the start. After the check, the name is the link to the sentence on
  Tatoeba, in its version in the UI language. Before that no link is in the page: it gives the answer away.
- **Right** is the dictionary form, or any form that fills one of the three sentences' blanks, a Czech reflexive verb's with or
  without its particle (`bát`, `bát se`, `bál`, `bál se`). So the reply for a missing particle does not come up. For a German verb
  that any meaning has as reflexive `sich freuen` is as right as `freuen`.
- **A German separable verb** is typed whole or as it is split, both parts together. For `Ich ___ dich morgen ___.`:

  | Typed | Result |
  | --- | --- |
  | `anrufen`, `rufe an` | right |
  | `rufe`, or another finite form without its separable prefix | near answer: part of the verb is missing |
  | `rufst an`, which no sentence on the page has | near answer: another form |
  | `an` | wrong |

- **A German noun does not need its article**, and the info says so. For `Junge`:

  | Typed | Result |
  | --- | --- |
  | `Junge`, `der Junge`, `ein Junge` | right |
  | `dem Jungen`, `dem Junge`, if a sentence on the page has `dem ___` for `dem Jungen` | right |
  | `dem Junge`, if no sentence on the page has `dem` with this noun | wrong |
  | `das Junge` | wrong |

  - **Any other article**, definite or indefinite, counts only if a sentence on the page uses it with this noun, also with
    adjectives between them (`dem kleinen ___`): with the form there and with the dictionary form. The page tells by the noun's
    genders and the ending of the adjectives whether the article can be the noun's own.
    An adjective with a capital, as names have them (`den Atlantischen ___`, `dem Zweiten ___`), counts by its ending (`-isch`, `-lich`,
    `-jährig`) or if it is a common one; any other word with a capital is taken for a noun, and the article is not used.
  - **With a plural** it counts only with that plural: `der Häuser` on the page does not make `der Haus` right. An article and a
    form that could be either (`den Jungen`) are read as a singular.
  - **No singular:** `Eltern` and `die Eltern` are right.
  - **An adjective used as a noun:** `Erwachsener`, `ein Erwachsener`, `der Erwachsene` and `die Erwachsene` are right,
    `der Erwachsener` is wrong.
- **Near answers:** any other form of the word: right word, but none of the sentences has it in this form (a German noun's with no
  article, `die`, or the definite article of its own gender); the aspect partner and a synonym, both in any of their forms (`auta` for
  `vozu`), since the blanks ask for inflected forms. A German synonym may be split too, and have any article.
- **After the check** the sentences stay in their place, in full, with the word coloured and underlined, both parts of a split
  verb; under the field are the dictionary form, a German noun's with its definite article as in words from definitions, and the
  link to the word's entry. Nothing moves, but for a line that a filled-in blank may add.

### All quizzes

- The UI language follows the browser (Czech if its language starts with `cs`, German if it starts with `de`, otherwise
  English); a choice in the menu's *Page language* is remembered in `localStorage` under `language`, and wins.

## Licence

The code and everything the owner wrote for this repo (the docs, the remarks and explanations, the categories, the lists)
are under the [MIT licence](LICENSE), **except** what is other people's:

| Part | Whose it is | Licence |
| --- | --- | --- |
| [`data/cs/wiktionary/`](data/cs/wiktionary/LICENSE.md) | the authors of Wikislovník and the English Wiktionary | CC BY-SA 4.0, also for the data as changed here |
| [`data/de/dewiktionary/`](data/de/dewiktionary/LICENSE.md) | the authors of the Deutsches Wiktionary | CC BY-SA 4.0, likewise |
| [`data/cs/tatoeba/`](data/cs/tatoeba/LICENSE.md) and [`data/de/tatoeba/`](data/de/tatoeba/LICENSE.md) | the members of Tatoeba, each named with the sentence | CC BY 2.0 FR |
| the forms and genders in [`data/cs/prirucka/`](data/cs/prirucka/NOTICE.md) | taken from the Internetová jazyková příručka of ÚJČ AV ČR | **none**: ÚJČ has granted no licence, and this repo grants none for them |
| [`scraper/sources/prirucka/fixtures/`](scraper/sources/prirucka/fixtures/NOTICE.md) | the same | **none**, likewise |
| the font Comic Relief in `src/fonts/` | the Comic Relief Project Authors | [SIL Open Font License 1.1](src/fonts/Comic-Relief-OFL.txt) |
| quotations in `docs/research/` | the sources named there | none given here |

The lists in `lists/cs/vocabulary/` hold single words in their base forms, partly gathered from course material, none of
whose text is here. The nouns, verbs, adjectives and adverbs are in the order of their counts in the corpus SYN2020, taken on
2026-12-27 ([how](docs/research/czech-vocabulary-order.md)); the counts are not here.
Those in `lists/de/vocabulary/` were chosen by our own count of the words in Tatoeba's sentences, none of
which is here either. The MIT licence covers the owner's own rights in them, and says nothing about anybody else's.

The built site has parts of all of these, so it has a Licences page that says the same (see *Page behaviour in short*).
