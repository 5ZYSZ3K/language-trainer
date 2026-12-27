# The German vocabulary: a review of the draft for #83

Review note, 2026-12-27. `lists/de/vocabulary/` starts from the trial list of 6,000 spellings in [Lists of the most used
German words](german-frequency-lists.md). A language model flagged the suspects and proposed what to do with each, and
the owner decided on 2026-12-27. The files hold the result.

| File | Trial | Taken out | Added | Now |
| ---- | ----- | --------- | ----- | --- |
| `nouns.txt` | 3,044 | 95 | 20 | 2,969 |
| `verbs.txt` | 1,803 | 45 | 13 | 1,771 |
| `adjectives.txt` | 829 | 16 | 46 | 859 |
| `adverbs.txt` | 341 | 18 | 13 | 336 |

That is 5,935 entries and 5,916 spellings. 39 more nouns only changed to the `-er` form.

## 1. Decided by the owner (2026-12-27)

1. **The common words that the trial had lost** (section 2), such as `Zeit`, `Frau` and `sein`, are in. `nächst` is spelled as
   its Wiktionary entry is.
2. **Adjectives that are also participles**, such as `verheiratet`, are in: all 37 of section 2.
3. **`doch` and `mal` are out**, although both also have an entry as an adverb.
4. **Tatoeba's own habits are out:** `Tatarisch`, `Berberisch`, `Lojban`, `Klingonisch`, `Baskisch`, `Esperantist`, `Schlumpf`, `Sitzungszimmer`, `Schwabe`, `tatarisch`, `algerisch`.
5. **Of two forms of one word, only the first stays**, at the place of the more frequent one: `Tür` / `Türe`; `Delfin` / `Delphin`; `Fantasie` / `Phantasie`; `Albtraum` / `Alptraum`; `Ellbogen` / `Ellenbogen`; `Zeh` / `Zehe`; `Club` / `Klub`; `Muslim` / `Moslem`; `Fakt` / `Faktum`; `Glaube` / `Glauben`; `Schreck` / `Schrecken`; `Fels` / `Felsen`; `gern` / `gerne`; `allein` / `alleine`; `vorn` / `vorne`; `gerade` / `grad`; `heute` / `heut`; `darum` / `drum`; `nochmal` / `nochmals`; `benutzen` / `benützen`.
6. **Crude words and words for people stay:** `Arsch`, `Arschloch`, `Scheiße`, `Blödmann`, `Vollidiot`, `Sau`, `Weib`, `Indianer`, `Schwarzer`, `Weißer`, `beschissen`, `besoffen`, `pinkeln`.
7. **Verbs used as nouns stay**, as in the Czech vocabulary: `Rauchen`, `Lesen`, `Stehen` and others.
8. **Borderline adjectives used as nouns stay:** `Inneres`, `Äußeres`, `Anwesender`, `Linke`, `Irre`. `Deutsche` became
   `Deutscher`, as `Deutsch` is the language.
9. **No more particles:** `gar`, `bloß`, `keineswegs` and `zu` ("zu groß") are not in.
10. **The cut-off falls inside a tie, and stays there.** The trial took the words counted 18 times in alphabetical order until it
    had 6,000 spellings, so `Kompetenz` is in and `Niere`, `Sarg`, `Rekord` are not. What is missed is added by hand.

## 2. Added

**Lost by a filter.** The trial dropped every word that is also spelled like a preposition, a pronoun or a number word, whatever
its capitals: `Zeit` because of `zeit`, `Kraft` because of `kraft`, `sein` because of the pronoun.

- Nouns: `Zeit`, `Mensch`, `Frau`, `Kraft`, `Mal`, `Dank`, `Paar`, `Bitte`, `Ehe`, `Viertel`, `Bar`, `Null`, `Schwarz`, `Seide`, `Laut`, `Silvester`, `SMS`
- Verb: `sein`
- Adjectives: `nächst`, `gleich`, `voll`, `laut`, `fern`, `westlich`, `südlich`
- Adverbs: `mehr`, `anders`, `gleich`, `zunächst`, `außerhalb`

**Lost to another word** that shares a form: `Westen` (to `Weste`), `Kasten` (to `Kaste`), `Kohle` (to `Kohl`). `Gas` was in,
but far too low, because of `Ga`. `egal` moves from the adverbs to the adjectives, and `buchen` and `unterlaufen` from the
adjectives to the verbs.

**Lost as participles.** The trial counted `verheiratet` as a verb form, or `verhaftet` as an adjective only.

- Adjectives: `interessiert`, `überrascht`, `verheiratet`, `verliebt`, `entfernt`, `erfahren`, `besorgt`, `beeindruckt`, `gewohnt`, `erfreut`, `vertraut`, `aufgeregt`, `bedeckt`, `verletzt`, `verwandt`, `begeistert`, `erleichtert`, `verspätet`, `erwachsen`, `verzweifelt`, `beleidigt`, `verkehrt`, `verschlossen`, `entschlossen`, `gerecht`, `deprimiert`, `motiviert`, `gelangweilt`, `überfüllt`, `bewaffnet`, `begrenzt`, `gespannt`, `frustriert`, `umgekehrt`, `geschieden`, `beängstigend`, `detailliert`
- Verbs: `beschäftigen` and `enttäuschen`, as decided in #83, and `verärgern`, `verhaften`, `betrinken`, `abschneiden`, `sperren`, `verschlafen`, `gebären`, `verführen`

**Particles of degree or focus**, picked by hand: `sehr`, `nur`, `selbst`, `ziemlich`, `sogar`, `äußerst`, `weitaus`, `ganz`. The export has them as particles.

`feige` replaces `feig`.

## 3. Taken out

Besides the words of decisions 4 and 5.

### Nouns

| Words | Why |
| ----- | --- |
| `Ga`, `Mach`, `Real` | named in the issue |
| `Neues`, `Gutes`, `Ganzes`, `Dummer`, `Kurzer` | decided: adjective used as a noun, no person or thing in its own right |
| `Böses`, `Besonderes`, `Schönes`, `Süßes`, `Dunkles`, `Bestes`, `Richtiger`, `Schwacher`, `Falscher`, `Glücklicher`, `Große`, `Kleine`, `Letzte`, `Schönste`, `Beste`, `Jüngste`, `Älteste`, `Einzelne`, `Freie`, `Internationale` | same rule, by analogy |
| `Alte` | `Alter` is in the list: old man, and age |
| `Ist`, `Hast`, `Ach`, `Lache`, `Lese`, `Sage`, `Schau`, `Spreche`, `Schreibe`, `Hau`, `Habe`, `Soll`, `Warte`, `Dreh` | counted from verb forms or an interjection at the start of a sentence |
| `Esse`, `Haben`, `Trage` | counted from the verb used as a noun (`Essen`, `Tragen`), or only a bookkeeping term (`Haben`) |
| `Kate`, `Ken`, `Bob`, `Taro`, `Han`, `Holm` | a person: Kate, Ken, Bob, Taro, Hans, Sherlock Holmes |
| `Fuji`, `Picasso`, `Windows`, `Zeus`, `Mars`, `Jupiter`, `Venus`, `Pluto` | a name, though it has a noun entry |
| `Äpfel`, `Namen`, `Gedanken`, `Franzosen`, `Bäre`, `Alpe`, `Jean`, `Kaste`, `Schade` | counted from the forms of another word: `Apfel`, `Name`, `Gedanke`, `Franzose`, `Bär`, the Alps, `Jeans`, `Kasten`, `Schaden` |
| `Alt`, `Früh`, `West`, `Voraus`, `Friede` | the noun has another meaning than the sentences (`im Voraus` is not the inheritance), or a fuller word is in the list (`Westen`, `Frieden`) |

### Verbs

| Words | Why |
| ----- | --- |
| `hattest`, `wären`, `wärt`, `wäret`, `habest`, `seiest`, `seiet`, `vermisst` | a form of `haben`, `sein` or `vermissen` |
| `berühmen`, `begaben`, `schwären`, `rechen`, `nachten`, `detaillieren`, `berechtigen`, `beängstigen`, `erwachsen` | counted from another word: `berühmt`, `begabt` and `begeben`, `schwören`, `recht`, `heute Nacht`, `detailliert`, `berechtigt`, `beängstigend`, `erwachsen` |
| `faulen`, `weiten`, `grünen`, `bangen`, `kräftigen`, `bleichen`, `trüben`, `heiligen` | counted from the adjective: `faul`, `weit`, `grün`, `bange`, `kräftig`, `bleich`, `trüb`, `heilig` |
| `ausbitten`, `abbitten`, `wegbitten` | `bitte … aus`, `ab` or `weg` read as a split verb |
| `ausbessern`, `ausgleichen`, `angleichen`, `ausmalen`, `ausblassen`, `fahrenlassen`, `guthaben`, `wahrsagen`, `vorsagen`, `ansagen`, `dahaben`, `dazusagen`, `anlangen`, `wegsehen`, `zuhalten`, `abkommen` | two separate words read as a split verb: `besser aus`, `gleich aus`, `mal aus`, `lass … fahren`, `sagt … wahr` |

### Adjectives

| Words | Why |
| ----- | --- |
| `lass`, `leck`, `buchen`, `wurst`, `not` | counted from another word: `lassen`, `lecker`, the verb `buchen`, `Wurst`, `Not` |
| `gewusst`, `geschrieben`, `gestohlen`, `abgeschnitten`, `verhaftet`, `verschlafen`, `unterlaufen` | in the sentences it is the verb's participle |
| `feig` | `feige` is the usual form |

### Adverbs

| Words | Why |
| ----- | --- |
| `als`, `alle`, `aber`, `nein`, `indem`, `ehe`, `egal`, `denn`, `heilig`, `anstelle` | the entry as an adverb has another, rare or regional meaning, or is a preposition |
| `doch`, `mal` | decided: modal particle |

## 4. Now in the `-er` form

`Erwachsener`, `Verwandter`, `Jugendlicher`, `Gefangener`, `Toter`, `Heiliger`, `Angestellter`, `Bekannter`, `Freiwilliger`, `Vorsitzender`, `Schwarzer`, `Gelehrter`, `Deutscher`, `Reisender`, `Kranker`, `Blinder`, `Angeklagter`, `Verdächtiger`, `Überlebender`, `Verlobter`, `Verrückter`, `Krimineller`, `Geliebter`, `Vorgesetzter`, `Reicher`, `Verletzter`, `Obdachloser`, `Weißer`, `Beamter`, `Unbekannter`, `Betrunkener`, `Armer`, `Angehöriger`, `Unschuldiger`, `Studierender`, `Abgeordneter`, `Verantwortlicher`, `Verbündeter`, `Fremder`

## 5. In neither dlexDB nor the subtitles

Of these 129 words, 17 are taken out in section 3 and 7 by decision 4. The others look like good words, too modern or too
everyday for those lists, and stay:

- Nouns: `Französischlehrer`, `Kanadierin`, `Schwimmbecken`, `Muttersprachler`, `Klausur`, `Französischlehrerin`, `Finnisch`, `Postleitzahl`, `Kirschbaum`, `Klimawandel`, `Niederländisch`, `Amtssprache`, `Baseballspiel`, `Pessimist`, `Französischunterricht`, `Tennisspieler`, `Übersetzen`, `Warteschlange`, `Mindestlohn`, `Nachthimmel`, `Rechtschreibfehler`, `Orkan`, `Klassenarbeit`, `Beispielsatz`, `Fußballspieler`, `Gebrauchtwagen`, `Englischlehrer`, `Koala`, `Coronavirus`, `Fußballmannschaft`, `Ruderboot`, `Briefumschlag`, `E-Mail-Adresse`, `Englischlehrerin`, `Profilbild`, `Regenzeit`, `Schachspiel`, `Arbeitssuche`, `Japanerin`, `Smartphone`, `Unterrichtsstunde`, `Bindestrich`, `Kimono`, `Rolltreppe`, `Tennisspiel`, `Zeichentrickfilm`, `Elektroauto`, `Parkbank`, `Steckenpferd`, `Weltreise`, `Radfahren`, `Großbuchstabe`, `Internetverbindung`, `Kirschblüte`, `Quadratwurzel`, `Tippfehler`, `Wettervorhersage`, `Bergsteigen`, `Fernsehgerät`, `Fernsehprogramm`, `Gutenachtgeschichte`, `Musikerin`, `Osterei`, `Anführungszeichen`, `Apfelsinensaft`, `Computerspiel`, `Goldmedaille`, `Kardiologe`, `Kartoffelchip`, `Lieblingsfach`, `Personalausweis`, `Primzahl`, `Stadtleben`, `Taschenrechner`, `Anorak`, `Arbeitslosenquote`, `Exoplanet`, `Halsschmerz`, `Kohlendioxid`
- Verbs: `bessergehen`, `gernhaben`, `aufhaben`, `daraufkommen`, `falschliegen`, `satthaben`, `ähnlichsehen`, `wissenlassen`, `ausschimpfen`, `anbellen`, `wegwollen`, `zurückwollen`, `zuzwinkern`, `umhinkönnen`, `dortbleiben`, `schäkern`
- Adjectives: `gesperrt`, `regnerisch`, `übergewichtig`, `verstopft`, `unbeeindruckt`, `redselig`, `schneebedeckt`, `lesenswert`, `angesagt`, `bevölkerungsreich`

## 6. How it was checked

- All 6,017 entries were read, as words. Dictionary meanings and sentences were looked up for the suspects only,
  so a word that looks normal but is counted from something else may remain.
- By script: words whose count comes mostly from forms shared with another word, from the start of sentences, or from split verbs;
  words with only a form as their entry; names; and words in neither of the two other lists.
- The four files have no word twice, and each word has an entry of its part of speech in the export; the particles have a particle's.
- **The order is by count and is rough** for the added words. A participle's uses were split between verb and adjective by whether the
  sentence has a form of `haben` or `werden`. Words that stayed keep the trial's count, which is too high for some
  (`fällen` shares `gefällt`, `reichen` shares `reich`).
- The judgments are a language model's, not a German speaker's.
