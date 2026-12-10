# Translating the site

How the English copy becomes the other five Site languages (`GLOSSARY.md`).
The URL scheme is in `docs/adr/0003-language-url-scheme.md`.

The bar: each Language version reads as if a native copywriter for Apple's
site in that country wrote it from scratch. A reader should never be able to
tell it was translated, and never be able to tell a model was involved.

## Voice

Address the reader the way the app does, so the site and the app sound like
one product:

| Language | Address | Notes |
|----------|---------|-------|
| uk | **ви** (lower-case) | as the app's onboarding: «Ваші тренування — лише ваші» |
| de | **du** | lower-case `du`/`dein` mid-sentence |
| es | **tú** | Spain-neutral, no voseo, no Latin-American-only words |
| fr | **tu** | |
| pt-PT | **tu** | European Portuguese: «treino», «ecrã», «telemóvel», never Brazilian «tela», «celular», «você» |

Feature names and UI labels come from the app's `sentiff/eassy/Localizable.xcstrings`
(Smart Progression → «Розумна прогресія», Training Balance → «Trainingsbalance»…).
If the app leaves a name in English (German keeps «Smart Progression»), the site does too.

## No AI slop

Write the meaning, not the words. Re-cut sentences: Apple's two-line claims
(«Know your max. Skip the test.») are written fresh in each language, not
mirrored word for word.

Never use:

- **Stock model phrases.** uk «поринь у», «відкрий для себе», «безшовний»,
  «неймовірний», «у світі …», «справжній game changer»; de «Tauche ein»,
  «Entdecke», «nahtlos», «revolutionär», «die Welt des …»; es «Descubre»,
  «sumérgete», «sin esfuerzo», «lleva tu … al siguiente nivel»; fr «Plongez»,
  «Découvrez», «révolutionnez», «sans effort», «l’univers de»; pt «Descobre»,
  «mergulha», «sem esforço», «leva o teu … a outro nível».
- **English punctuation habits.** No em-dash chains. Typographic quotes per
  language: uk «…», de „…“, fr « … » with spaces, es/pt «…».
  No Title Case Headings outside English.
- **Calques.** uk: no Russianisms or anglicisms («являється», «приймати участь»,
  «на протязі», «співпадати», «робить сенс», «в якості»); de: no «Sinn machen»,
  no English word order in subordinate clauses; fr/es/pt: no «-ing» nouns where
  a native verb exists.
- **Padding.** No added adjectives, exclamation marks or emoji the English
  doesn't have. If a translation runs longer than the English by more than about
  a quarter, cut it.

## Numbers and units

Numbers follow the language: `2,5 kg`, `1 000` / `1.000` thousands as the
language writes them, a non-breaking space between number and unit. Units stay
kg and lb. Lifting vocabulary is what lifters in that country say (de
«Wiederholungen», «Hantelscheiben»; uk «повторення», «млинці»; fr «répétitions»,
«disques»), checked against how local gyms and forums write it, not a dictionary.

## Slugs

Translated slugs are short, lower-case and use the words people search for
(`/de/werkzeuge/hantelscheiben-rechner`). Ukrainian slugs are transliterated
with the official KMU 2010 table (`kalkuliator-mlyntsiv`).

## Process

1. Translate a whole page at a time, from the English source, with the app's
   strings at hand.
2. Review in a separate pass that sees only the translated text, not the
   English, and flags anything a native reader would find odd: the list above,
   stiff phrasing, wrong register, words a lifter wouldn't use.
3. Fix, then hand to the owner. Legal pages (privacy, terms) say at the top
   that the English version is the binding one.
