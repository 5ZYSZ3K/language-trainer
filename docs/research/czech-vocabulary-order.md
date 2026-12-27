# The order of the Czech vocabulary

Research note, 2026-12-27, for #80. `nouns.txt`, `verbs.txt`, `adjectives.txt` and `adverbs.txt` in
`lists/cs/vocabulary/` are in the order of their words' counts in SYN2020, most used first. This note says how the words were
counted, and which were placed by hand. No word was added or taken out. The counts and the script are not kept.

| File | Words | First | Last |
| ---- | ----- | ----- | ---- |
| `nouns.txt` | 1,404 | `rok` (365,266) | `dývídý` (0) |
| `verbs.txt` | 582 | `být` (4,006,429) | `považit` (0) |
| `adjectives.txt` | 413 | `velký` (190,865) | `partitivní` (2) |
| `adverbs.txt` | 167 | `jako` (427,921) | `posedmnácté` (19) |

Words with the same count are in the order the files had before. That includes the zeros.

## 1. How a word is counted

1. **By lemma and part of speech**, in all its forms. Spellings that SYN2020 puts under one lemma count together
   (`diskuse` with `diskuze`).
2. **A reflexive verb** counts by the particles `se` or `si` that belong to it (`p_lemma`), and the plain verb, where it is
   listed too, by the rest: `dát` 59,237, `dát se` 39,837, `dát si` 11,814. `se` also marks passives (`dá se`), and the
   parser that joined the particles to verbs makes mistakes, so this is approximate.
3. **A listed word that is only a sublemma in SYN2020** counts by the sublemma, and the word that has the lemma, where it is
   listed too, by the rest. SYN2020 puts there comparatives (`víc` under `hodně`), negatives (`nepříjemný` under
   `příjemný`) and colloquial variants (`taky` under `také`).
4. **A negative is a word of its own**, also when it is not listed: `známý` does not count `neznámý`, nor `dávno`
   `nedávno`. A comparative that is not listed stays with its positive (`lepší` with `dobrý`). Negated verb forms stay with
   their verb.
5. **An adverb counts under every tag that SYN2020 gives its spelling, except noun and adjective**: it tags many of them as
   particles, conjunctions, numerals or prepositions (`asi`, `jako`, `dvakrát`, `nedaleko`). `večer`, `ráno` and `odpoledne`
   are nouns too, and each file has its own count.

Homonyms of one part of speech are not told apart (`mat`, `kout`, `house`), and `být` counts as an auxiliary too.

## 2. Looked at by hand

Every word with fewer than 130 hits was looked up again by its spelling, with no part of speech, to find the lemma it is
under; and every noun and verb (but the eight most used verbs), by its sublemma. The rest of the low words are simply rare.

### Found under another lemma or tag

The count follows from SYN2020, once the right lemma is known.

- **Another spelling of the infinitive:** `moct` (`moci`, 411,117), `říct` (`říci`, 171,042 without `říct si`), `říct si`
  (6,583), `pomoct` (`pomoci`, 33,688), `utéct` (`utéci`, 7,318), `péct` (`péci`, 3,022).
- **Comparatives:** `víc` (130,987, with `více`) and `hodně` (34,425); `dřív` (43,864, with `dříve`) and `brzy` (16,298);
  `později` (35,306), `nejpozději` (1,599) and `pozdě` (5,792); `raději` (16,154, with `radši`) and `nejraději` (4,020).
- **Colloquial variants:** `vždycky` (28,684) and `vždy` (32,709); `taky` (40,813) and `také` (154,007); `dneska` (8,607) and
  `dnes` (58,517); `brzo` (2,246).
- **Negatives:** `nebezpečný` (9,301), `nepříjemný` (6,218), `nešťastný` (3,425), `nepravděpodobný` (1,142), `nepravidelný`
  (1,012), `nedokončený` (583), `nevysvětlitelný` (411), `nekomplikovaný` (176), `nevychovaný` (125), `neperlivý` (49),
  `neživotný` (44), `neporovnatelný` (26), `nenapsaný` (25), `neznělý` (23), `nedokonavý` (20).
- **Numerals:** the nouns `tisíc` (41,396), `milion` (37,481), `miliarda` (17,076); the adverbs `poprvé` (20,153), `dvakrát`
  (9,390), `posedmnácté` (19), and part of `jednou` and `tolik`.
- **Another part of speech:** `žádný`, a pronoun there (73,622); `grogy`, an adverb (26).
- **`pan`** is a sublemma of `pán`: `pan` 33,710, `pán` 13,084.

### Placed by judgment

These rest on a choice, not on SYN2020 alone.

- **A spelling variant counts as the word**, with every spelling: `dizertace` (`disertace`, 167), `pódium` (`podium`, 2,949),
  `vitamín` (`vitamin`, 3,392), `tématika` (`tematika`, 963), `umývadlo` (`umyvadlo`, 1,555), `štrůdl` (`štrúdl`, 208),
  `žampión` (`žampion`, 442), `džez` (with `jazz`, 799; the spelling `džez` alone has 23), `kiosk` (with `kiosek`, 261; alone
  11), `katamaran` (with `katamarán`, 28), `e-mail` (with `email`, 4,885), `Cikán` (with `cikán`, 608), `Viking` (with
  `viking`, 338), `baskervillský` (`baskervilský`, 21), `obdělavatelný` (`obdělávatelný`, 7). Where both spellings are
  listed, each has its own: `horor` 922, `horror` 42.
- **A plural listed as a word** counts by the plural forms, and its singular, where it is listed too, by the singular ones:
  `volby` 12,842 and `volba` 8,688; `holínky` 485 and `holínka` 96; `velehory` 97 and `velehora` 16; `šachy` (plural of
  `šach`) 480; `hranolky` (with the plural of `hranolek`) 550. `skripta` counts all of `skriptum` (263). `hodiny` is the
  exception: SYN2020 has a lemma for the clock (1,176) apart from `hodina` (58,763), and that is kept.
- **`rád` and `nerad`** are in both the adjectives and the adverbs, and SYN2020 splits `rád` between the two tags and has
  `nerad` as an adjective alone. Each has its whole count in both files (50,040 and 2,631).
- **`přednášející`**, the noun, has the count of the adjective (449), and **`průvodčí`**, the adjective, that of the noun
  (377), as SYN2020 has only the one.
- **`šik`**, the adjective, is mostly tagged as the noun (`šik`, a rank of soldiers): 9 hits as an adjective, 188 of its base
  form as a noun. In a random 60 of those about three in four were the adjective, so it is placed at 150.
- **`kibic`** has no noun tag: its 17 hits in lower case, all forms together, are tagged as unknown words. So is the one of
  `cafourek`.
- **Not found at all, so last in their files:** `Noř`, `puse`, `západojihozápad`, `dývídý`; `pochrapovat`, `přepepřit`,
  `raftovat`, `považit`. `puse` has 559 hits, but all are tagged as the dative or locative of `pusa`.

## 3. Sources

**Český národní korpus, SYN2020**

- Křen, M. et al.: SYN2020: reprezentativní korpus psané češtiny. Ústav Českého národního korpusu FF UK, Praha 2020.
  Available at www.korpus.cz. About 100 million words of published Czech.
- Queried on 2026-12-27 through KonText without an account: `POST https://www.korpus.cz/kontext/query_submit?format=json`,
  then `GET https://www.korpus.cz/kontext/freqs` (frequency list by `fcrit`, with `flimit=1`, `freq_sort=freq`,
  `fpagesize=5000`). 92 requests, one at a time and at least 6 s apart, later 10 s. None was refused, but the server closed the
  connection on three frequency lists of very large queries (many lemmas, or very common ones); smaller queries got through.
- The queries, with `N` standing for `|`-joined words, at most 250 at a time:

  ```
  [lemma="N"]                                             lemma/e 0~0>0 pos/e 0~0>0                    nouns, verbs
  [lemma="N" | sublemma="N"]                              lemma/e 0~0>0 sublemma/e 0~0>0 pos/e 0~0>0   adjectives, adverbs
  [tag="P7.*" & lc="s[ei]" & p_lemma="N"]                 p_lemma/e 0~0>0 lc/e 0~0>0                   reflexive verbs
  [sublemma="N" & lemma!="N"]                             lemma/e 0~0>0 sublemma/e 0~0>0 pos/e 0~0>0   nouns, verbs
  [lc="N"]                                                lc/e 0~0>0 lemma/e 0~0>0 pos/e 0~0>0         the low words
  [lemma="N"]                                             lemma/e 0~0>0 lc/e 0~0>0 tag/e 0~0>0         variants and plurals
  [lemma="rád|pozdě" & tag="[AD].*"]                      lemma/e 0~0>0 lc/e 0~0>0 pos/e 0~0>0         their comparatives
  [lc="šik" & tag="N.*" & lemma="šik"]                    the first 60 lines, shuffled (`view`)
  ```

- A token with two lemmas (`dáls`: `dát|být`) counts for both.
