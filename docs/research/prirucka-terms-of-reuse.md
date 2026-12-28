# Příručka: terms of reuse, and what this repo has to do

Research note, 2026-12-24. The owner asks what the legal terms of the
[Internetová jazyková příručka](https://prirucka.ujc.cas.cz/) (run by Ústav pro jazyk český AV ČR, ÚJČ) are and what the
project must do to comply. They suppose that correct Czech forms cannot be copyrighted, that keeping the source's remarks
in the repo is too much, and asks whether gitignoring them would do. It changes nothing else in the repo.

This is a lay reading, **not legal advice**. Three labels are used: **settled** is the text of a law, a ruling or a page;
**my reading** is an interpretation; **unverified** could not be confirmed. Translations are mine.

## Outcome

- **The site's terms: no copying without consent.** There is no open licence, and no exception for study or
  non-commercial use. (Settled that it says so. A notice cannot forbid what the law leaves free, so the law decides each
  kind of content.)
- **"The forms can't be copyrighted": right, but incomplete.** Single words are not protected by copyright. A separate
  *database right* can protect a collection of unprotected facts. Our forms cover 1,883 of over 112,000 entries (1.7%),
  so I read the risk as low, not zero.
- **"All the remarks is too much": right.** `source-material/` holds about 444,000 words of dictionary entries and 114 of
  the site's own articles (about 103,000 words). It is copied whole and public. I found no exception that covers it. It is
  the main problem.
- **Would gitignore be enough? No.** `.gitignore` does nothing to a tracked file. Even after `git rm --cached`, the files
  stay public in the old commits, on 11 other pushed branches besides `main`, and in pull request refs. "Less visible" is
  not a legal category: what counts is that anyone *can* open it (§ 18(2)). Untracking is step 1, not the fix.
- **The page itself bundles none of the source material**, so it can stay up while the repo is cleaned.
- **One thing nobody asked about:** the site's `robots.txt` disallows `/*slovo=`, the URL the scraper fetches.

### What to do, in order

| #   | Step                                                                                                                                                                                                            | When                | Confidence that it is right                      |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------ |
| 1   | Back up `source-material/` privately. Then `git rm -r --cached source-material`, add it to `.gitignore`, push. The build still passes: `check-data` accepts missing side files                                 | now                 | high                                             |
| 2   | Replace the four fixtures that hold dictionary entries and articles (`bratr`, `manzel`, `moct`, `noha`) with trimmed pages and invented entry text                                                            | now                 | high                                             |
| 3   | Stop scraping until ÚJČ has answered                                                                                                                                                                            | now                 | medium: robots.txt is a request, not a law       |
| 4   | Remove both from history on every branch, then from GitHub's pull request refs (_Git and GitHub_, below)                                                                                                       | now, after 1 and 2  | high that it is needed for a real removal        |
| 5   | Write to ÚJČ (draft below): permission for the forms, short quotes and automated access; and for the source material only if it should be public again                                                          | after 1 and 2       | high                                             |
| 6   | Credit the site in its own citation form in the `credits` in `src/sources/prirucka.ts`, which name and link it since #55 (leave `license` empty: there is none), and say in the README that the příručka's content is not covered by any licence the repo gets | with the next build | high for the credit; it does not replace consent |
| 7   | Keep the forms, the owner's remarks and explanations, and short attributed quotes                                                                                                                              | stays               | medium for the forms, high for the rest          |
| 8   | If ÚJČ refuses the forms, or never answers and the leftover risk is unwelcome, regenerate them from an open source (_Replacements_)                                                                            | later               | high that it works legally                       |

**Since then (2026-12-28): step 4 is not done.** GitHub doesn't let the owner remove the old pull requests, so a rewrite
would leave the files reachable through them. The owner accepts that the files stay in the history and tells ÚJČ about
it (step 5). See `docs/agents/domain.md`, decision 7.

Steps 1 and 4 go against two recorded decisions: `docs/agents/domain.md` (7: the scraped data is committed) and the README
(_How it works_: the side files are committed and are "the only copy"). Both texts, and the `git add … source-material`
line in _Everyday use_, need changing with step 1.

Steps 1 to 4 need no permission. Making the repo private is a quick stopgap for step 4, but on a GitHub Free account it
takes the live page down.

## What the site says

Every příručka page checked, including the
[home page](https://prirucka.ujc.cas.cz/) and [O příručce](https://prirucka.ujc.cas.cz/?id=_about), carries this notice (settled):

> Veškeré informace prezentované na tomto serveru jsou autorským dílem ve smyslu autorského zákona. Nositelem autorských
> práv k těmto stránkám je ÚJČ AV ČR, v. v. i. Jakékoliv kopírování informací zde uvedených je možné pouze se souhlasem
> autora.

"All information on this server is a work of authorship under the Copyright Act. The holder of the copyright in these
pages is ÚJČ. Any copying of the information given here is possible only with the author's consent."

- **Citation.** [Jak citovat](https://prirucka.ujc.cas.cz/?id=_cite) recommends "Internetová jazyková příručka [online]
  (2008–2026). Praha: Ústav pro jazyk český AV ČR, v. v. i. Cit. …", and asks for a LINDAT/CLARIAH-CZ dedication in
  scientific results. Neither grants reuse.
- **Automated access.** [robots.txt](https://prirucka.ujc.cas.cz/robots.txt) has, for every user agent, `Disallow:
  /?slovo=` and `Disallow: /*slovo=`. It allows `/?id=1` to `/?id=9…` (the articles). The scraper calls `?slovo=…`. The
  [standard](https://www.rfc-editor.org/rfc/rfc9309.txt) says that such rules "are not a form of access authorization",
  so ignoring them is discourteous and weakens the owner's position rather than being a breach in itself (my reading). No
  written limit on automated queries was found on the pages read.
- **The tables were machine-made, then checked.** O příručce says the tables exist "díky programu ajka", made at Masaryk
  University, and that "automaticky utvořené tvary a jejich varianty byly zrevidovány, popř. opraveny" (the automatically
  generated forms and variants were reviewed and corrected where needed). This matters below.
- **No open copy.** The site's [LINDAT record](https://lindat.mff.cuni.cz/repository/items/d102aa03-12d9-4124-b6ba-1e0b5da9a543)
  has no files and no licence. It names ÚJČ and Masaryk University's NLP Centre as publishers.
- **ÚJČ's own site** has the same rule in its [legal statement](https://ujc.cas.cz/cs/pravni-ujednani/).

### The dictionaries

| Dictionary                                        | What was found                                                                                                                                                                                                                           | Who can consent                                                         |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| SSJČ (1960s)                                      | [Its site](https://ssjc.ujc.cas.cz/) says "© Ústav pro jazyk český, v. v. i. 2011" and gives no reuse terms. Copyright lasts 70 years after the last co-author's death (§ 27), so it is still protected                              | ÚJČ, most likely                                                        |
| SSČ                                               | Published by Academia, on CD-ROM by LEDA ([ÚJČ book page](https://ujc.cas.cz/cs/publikace/knizni-publikace/slovnik-spisovne-cestiny-pro-skolu-a-verejnost/)). No reuse terms found                                                    | ÚJČ; whether Academia or LEDA hold rights too is **unverified**         |
| SCS (our key; presumably the site's _Akademický slovník cizích slov_) | O příručce names it as linked to the site's data. No reuse terms found                                                                                                                                                                 | **unverified**                                                          |

An employer exercises the economic rights in works its employees make (§ 58), which is why ÚJČ is the right first address.
Ask it to say who else has to agree.

## What the law says

The Czech text is [Act 121/2000 Sb.](https://www.zakonyprolidi.cz/cs/2000-121), in the version in force since 1 July 2025.

**If the owner lives outside Czechia** (unconfirmed), little changes. The law that applies is that of the country for
which protection is claimed ([Rome II](http://publications.europa.eu/resource/celex/32007R0864), Article 8(1)), the page
is aimed at no one country, and the database right and the main copyright rules come from EU directives. The exact
exceptions differ by country; Polish law was not checked.

### Copyright

- **What is protected** (settled): a work that is "jedinečným výsledkem tvůrčí činnosti autora" (the unique result of the
  author's creative activity), "bez ohledu na jeho rozsah" (whatever its length), § 2(1); its parts too, § 2(3).
- **What is not** (settled): "námět díla sám o sobě, denní zpráva nebo jiný údaj sám o sobě, myšlenka…" (a theme, news or
  other fact as such, an idea), § 2(6). The EU Court says it for words: "Words as such do not, therefore, constitute
  elements covered by the protection", but an 11-word extract can be protected if it shows the author's own creation
  ([Infopaq, C-5/08](http://publications.europa.eu/resource/celex/62008CJ0005), 45 to 48).
- **A table of forms** could be a protected collection only if its selection or arrangement is original (§ 2(2)). Labour
  and skill do not count ([Football Dataco, C-604/10](http://publications.europa.eu/resource/celex/62010CJ0604)). The
  selection of words here is the owner's; the case-by-number grid is standard.
- **Quotation, § 31(1)** (settled): allowed "v odůvodněné míře" (to a justified extent) as extracts *in one's own work*,
  or for criticism and scholarly work, naming author, title and source. This fits the research notes. It does not fit a
  bare archive of whole entries.
- **Teaching and research, § 31(1)(c)** covers non-commercial illustration in teaching, or scientific research, and only
  to the extent the purpose needs. § 31a is for schools. A public repo with everything fits neither (my reading).
- **Personal use, § 30** (settled): a natural person's non-commercial personal copy is not a "use". It does not cover
  electronic databases (§ 30(3)) and never covers publishing. So a private local copy of the source material is much safer
  than a public one, though not beyond question.
- **Text and data mining, §§ 39c and 39d** (settled): one may *make a copy* for automated analysis, and keep it "pouze po
  dobu nezbytnou" (only as long as necessary) for it, unless the author reserved the right, online by machine-readable
  means. § 39d is for research organisations and heritage institutions. Neither allows publishing the copies.

### The database right

- **Who has it** (settled): the maker, if "pořízení, ověření nebo předvedení" (obtaining, verifying or presenting) the
  content took a substantial investment, § 88a, whether or not the content is protected. It covers copying or publishing the
  whole or a substantial part, § 90(1) and (2).
- **Small parts** (settled): a lawful user may use insubstantial parts for any purpose, § 91, but not "systematicky či
  opakovaně" (systematically or repeatedly); see also § 90(4). The EU Court reads the ban narrowly: it is aimed at acts
  whose "cumulative effect" is to rebuild the whole or a substantial part
  ([BHB v William Hill, C-203/02](http://publications.europa.eu/resource/celex/62002CJ0203), 87 to 95).
- **What "substantial" means** (settled, same ruling, 69 to 73): by quantity, the share of the whole database; by quality,
  the investment behind the part taken.
- **Creating data does not count** (settled, same ruling, 31 to 34): only investment in collecting or checking existing
  material does, not in creating it, nor in checks made while creating it.
- **The method does not matter** (settled): even transfer after reading on screen and judging each item can be extraction,
  if a substantial part is taken ([Directmedia, C-304/07](http://publications.europa.eu/resource/celex/62007CJ0304)). So
  choosing the words ourselves is no defence by itself.
- **Harm matters** (settled): a maker can object where the act is a risk to recouping the investment
  ([CV-Online Latvia, C-762/19](http://publications.europa.eu/resource/celex/62019CJ0762), 44 to 47).
  [Innoweb, C-202/12](http://publications.europa.eu/resource/celex/62012CJ0202) concerned a service that searched the whole
  database live; we do nothing like it.
- **Term** (settled): 15 years from first being made available, § 93; a substantial new investment starts a new term,
  § 88a(2). The site dates from 2008, so its first term has run out. It grew from "more than 60 000" entries (LINDAT
  record) to over 112,000, so a newer term is likely (my reading).
- **Exceptions, § 92** (settled): personal use, and non-commercial science or teaching with the source named, "v rozsahu
  odůvodněném" (to the extent justified). The quotation rule of § 31 is not among the rules § 94 extends to databases.
- **Contract terms** (settled): if a database has *no* protection, its author may limit use by contract, under national
  law ([Ryanair, C-30/14](http://publications.europa.eu/resource/celex/62014CJ0030)). Whether a footer notice that nobody
  accepts makes a contract in Czech law is **unverified**; I doubt it.

### Applied to the forms

My reading, for "low risk":

1. There is no copyright in the forms, and the choice of words is the owner's, not the site's.
2. The share is small: 1.7% of entries. Nothing suggests it could rebuild the příručka.
3. Much of the investment in the tables was in *generating* forms, which BHB leaves out.
4. A quiz does not compete with a reference site.

Against: the forms were checked by hand, the site has been extended for years, and 1,883 scripted lookups are "systematic"
in plain words. Czech § 90(4) and § 91 can be read more strictly than BHB. A growing word list weakens point 2. No
Czech ruling on this was looked for.

### Applied to the source material

Copyright alone settles it. Articles, definitions, notes and most entries are written text. Whole items were copied and
made available to anyone, which is "sdělování díla veřejnosti" (communication to the public) under § 18(2). The database
right points the same way: the 114 articles are more than half of the 202 article ids the home page links to. The
right holder can ask for the infringement to stop, for copies to be removed and for compensation (§ 40).

## Git and GitHub

All settled, from the docs, unless marked.

- **`.gitignore`:** "Files already tracked by Git are not affected" ([git](https://git-scm.com/docs/gitignore)). They have
  to be untracked first ([GitHub](https://docs.github.com/en/get-started/git-basics/ignoring-files)). Neither touches
  history or other branches.
- **Rewriting and force-pushing is not enough either.** The commits "may still be accessible" in clones and forks,
  "directly via their commit hashes in cached views on GitHub" and "through any pull requests that reference them"
  ([GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)).
  `refs/pull/*` is read-only, so a push cannot change it.
- **GitHub Support** has to do the rest: "for eligible requests" it removes the pull requests' internal references. It "won't remove non-sensitive data", and helps where
  the risk "can't be mitigated by rotating affected credentials". The same page names "intellectual property" as a good
  reason to rewrite history. Whether Support accepts this case is **unverified**.
- **Private repo:** on GitHub Free "any published GitHub Pages site will be automatically unpublished"
  ([GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)).
  Pages from a private repo needs a paid plan
  ([GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)).

### Removing it for good

With no forks and one owner this is as easy as it gets. In a fresh clone, with `git-filter-repo` 2.47 or later, after
steps 1 and 2 are merged:

```sh
git-filter-repo --sensitive-data-removal --invert-paths \
  --path source-material/ \
  --path scraper/sources/prirucka/fixtures/bratr.html \
  --path scraper/sources/prirucka/fixtures/manzel.html \
  --path scraper/sources/prirucka/fixtures/moct.html \
  --path scraper/sources/prirucka/fixtures/noha.html
git push --force --mirror origin
```

This also deletes the *new* fixtures, so put the trimmed ones back in a commit afterwards. Then send Support the repo
name, the number of affected pull requests and the "First Changed Commit" the tool prints. Old local clones must be
deleted, not pulled. Commit hashes change, so hashes quoted in issues, in notes and in the `gh-pages` messages stop
resolving.

If Support refuses, the alternative is a new repository from the cleaned history, with the old one deleted. That loses
the issues and the 22 pull requests, unless they are exported first. Copies made by others (search engines, code archives)
are out of reach; whether any exist was not checked.

## By kind of content

| Content                                                                    | Where                                                         | Risk                             | Action                                                                                            |
| -------------------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------- |
| Inflected forms, gender                                                    | `data/cs/prirucka/`, the page                                 | low (database right only)        | keep, credit the source, ask; replace if refused                                                  |
| Remark labels (`archaic`, `bookish`…)                                      | same                                                          | very low: facts in our own codes | keep                                                                                              |
| Explanations                                                               | same, 8 nouns                                                 | very low: the owner's own words  | keep. Checked against the source: no shared run longer than 5 words                               |
| Entry lines: hyphenation, other forms                                      | `source-material/cs/prirucka/*.json`                          | low                              | remove with the file                                                                              |
| Entry lines: meanings, example sentences, notes                            | same                                                          | medium to high                   | untrack, remove from history                                                                      |
| 114 articles, whole                                                        | same, `footnotes`                                             | **high**                         | untrack, remove from history                                                                      |
| SSČ, SSJČ, SCS entries, whole                                              | `*.dictionaries.json`                                         | **high**, several right holders  | untrack, remove from history                                                                      |
| Fixtures with dictionary entries or articles: `bratr`, `manzel`, `moct`, `noha` | `scraper/sources/prirucka/fixtures/`                          | medium: few, but whole           | replace, remove from history                                                                      |
| The other 16 fixtures                                                      | same                                                          | low: 1 to 3 kB each              | keep                                                                                              |
| Quotes in research notes                                                   | mainly `new-nouns-categories-and-remarks.md`, `restricted-variants.md` | low: quotation, § 31             | keep; name the source at each. The longest run shared with the source is 30 words, about 1,400 words in all runs of 8 or more |

The last row's action stands if the notes argue about what they quote, which they do. Five closed or open issues (#3, #19,
#41, #46, #47) also mention SSČ or SSJČ; how much they quote was not checked.

Outside this question, but found on the way: `data/cs/handouts/translation-from-polish.json`, made from a teacher's
handout, was removed from `main` but is still in history and on several pushed `spec/*` branches. If a rewrite is done
anyway, decide on it at the same time.

## Replacements for the forms

| Source                                                              | Licence                                                                                                                                                                                                                               | Fit                                                                                                                                                                                             |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [MorfFlex CZ 2.1](https://hdl.handle.net/11234/1-5833)              | CC BY-NC-SA 4.0; commercial licence on request ([ÚFAL](https://ufal.mff.cuni.cz/morfflex))                                                                                                                                           | Best candidate: 126.9 million lemma, tag and form triples. Our coverage not measured. Non-commercial and share-alike                                                                            |
| [MorphoDiTa](https://ufal.mff.cuni.cz/morphodita)                   | software MPL 2.0, models CC BY-NC-SA                                                                                                                                                                                                 | Generates the same forms                                                                                                                                                                        |
| Czech Wiktionary, through [kaikki.org](https://kaikki.org/cswiktionary/) | CC BY-SA ([4.0](https://cs.wiktionary.org/w/api.php?action=query&meta=siteinfo&siprop=rightsinfo&format=json)) and GFDL                                                                                                              | Commercial use allowed. Coverage of our forms not measured                                                                                                                                      |
| [UniMorph Czech](https://github.com/unimorph/ces)                   | `ces` (from Wiktionary) CC BY-SA 3.0; `ces.xz` (from MorfFlex) CC BY-NC-SA 4.0                                                                                                                                                      | Measured, `ces` only: it has at least one of our forms for every cell of 684 of 1,312 nouns and 121 of 571 verbs. Not enough alone                                                            |

None of them carries the příručka's authority on variants. The owner would still judge the variants, and the remarks
survive a change of source. Share-alike would then apply to that data file, so keep it apart from the code's licence.

## The permission e-mail

To **ujc@ujc.cas.cz**, the director's secretariat ([contacts](https://ujc.cas.cz/cs/kontakty/)), copy to
**poradna@ujc.cas.cz**, the address the příručka gives for comments. It says that the texts are removed from the
current version, that their removal from history is under way, that scraping has stopped and that the page is free,
non-commercial and without advertising: send it only when all of that is true. Keep the answer in writing.

> **Předmět: Žádost o souhlas s užitím dat z Internetové jazykové příručky**
>
> Dobrý den,
>
> jmenuji se [JMÉNO] a ve volném čase vytvářím bezplatnou nekomerční webovou stránku bez reklam pro procvičování českého
> skloňování a časování: [ADRESA STRÁNKY]. Její zdrojový kód je veřejný: [ADRESA REPOZITÁŘE].
>
> Stránka používá tvary z tabulek Internetové jazykové příručky, zatím pro 1 312 podstatných jmen a 571 sloves. Tvary jsem
> získal automatizovaně, po jednom dotazu s přestávkami. Kopírování je ale podmíněno Vaším souhlasem a robots.txt takové
> dotazy vylučuje; měl jsem se Vás zeptat předem a omlouvám se. Další stahování jsem zastavil. V repozitáři byly
> veřejně uloženy i texty hesel, výkladových článků a slovníků (SSČ, SSJČ a slovníku cizích slov); z aktuální verze jsem
> je odstranil a odstraňuji je i z její historie.
>
> Rád bych Vás požádal o souhlas s tím, abych mohl:
>
> 1. zveřejnit a dále používat tvary z tabulek pro uvedená slova, případně pro další slova v rozsahu nejvýše [POČET] hesel,
>    na stránce i ve veřejném repozitáři, s uvedením zdroje;
> 2. uvádět v poznámkách k projektu krátké citace z příručky a slovníků s uvedením zdroje;
> 3. získávat tvary dalších slov automatizovaně, za podmínek, které určíte (například rozestup dotazů nebo denní doba),
>    nebo jiným způsobem, který Vám vyhovuje.
>
> Pokud práva k některé části náleží i někomu jinému (například Masarykově univerzitě nebo nakladatelství Academia), budu
> vděčný za informaci, na koho se obrátit. Pokud s užitím tvarů nesouhlasíte, dejte mi prosím vědět a odstraním je.
>
> Zdroj uvádím takto: Internetová jazyková příručka [online] (2008–2026). Praha: Ústav pro jazyk český AV ČR, v. v. i.
> Pokud si přejete jiné znění, rád je upravím.
>
> Děkuji za odpověď i za příručku samotnou.
>
> S pozdravem
> [JMÉNO]
> [KONTAKT]

English:

> **Subject: Request for consent to use data from the Internetová jazyková příručka**
>
> Hello,
>
> my name is [NAME] and in my free time I make a free, non-commercial web page without advertising for practising Czech
> declension and conjugation: [PAGE ADDRESS]. Its source code is public: [REPOSITORY ADDRESS].
>
> The page uses forms from the příručka's tables, so far for 1,312 nouns and 571 verbs. I obtained them automatically, one
> request at a time with pauses. Copying, however, depends on your consent, and robots.txt excludes such requests; I
> should have asked you first, and I apologise. I have stopped further downloads. The repository also publicly held the
> texts of entries, explanatory articles and dictionaries (SSČ, SSJČ and the dictionary of foreign words); I have removed
> them from the current version and am removing them from its history.
>
> I would like to ask for your consent to:
>
> 1. publish and keep using the table forms of these words, and possibly of more words up to at most [NUMBER] entries, on
>    the page and in the public repository, naming the source;
> 2. give short quotations from the příručka and the dictionaries in the project's notes, naming the source;
> 3. obtain the forms of further words automatically, on conditions you set (such as the interval between requests or the
>    time of day), or in another way that suits you.
>
> If the rights in some part also belong to someone else (such as Masaryk University or the publisher Academia), I would be
> grateful to know whom to contact. If you do not agree to the use of the forms, please tell me and I will remove them.
>
> I name the source like this: [the citation above]. If you prefer another wording, I will gladly change it.
>
> Thank you for your answer, and for the příručka itself.
>
> Kind regards, [NAME], [CONTACT]

## Unverified

- Who holds the rights in SSČ and SCS besides ÚJČ, and whether Masaryk University has a claim in the generated tables.
- Whether ÚJČ has a database right in force today, and how a Czech court would weigh 1.7%.
- Whether GitHub Support will clear the pull request refs for this kind of content.
- Whether anyone has cloned the repo or an archive has copied it.
- Polish law, and where the owner lives.
- The rulings and directives were read in the EU Publications Office's English text; no commentary or Czech case law was
  consulted.
