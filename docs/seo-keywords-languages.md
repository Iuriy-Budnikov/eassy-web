# Search terms by language

Ahrefs Keywords Explorer, pulled 2026-12-10, monthly Google volume in the
language's main country (KD in brackets where it isn't ~0). These decide the
translated slugs in `src/lib/i18n/pages.ts` and the titles in each language's
messages. Re-check before writing a new page in a language.

## One rep max calculator

| Country | Head term | Also searched |
|---|---|---|
| DE | 1rm rechner 2.5K | maximalkraftrechner 1.9K (own topic), one rep max rechner 350, kraftrechner 200, bankdrücken rechner 100 |
| ES | calculadora rm 1.2K | calcular rm 700, calculadora 1rm 250, calculadora press banca 250, calculadora rm press banca 250 |
| FR | calcul 1rm 350 | calcul rm 250, calculateur 1rm 200, rm musculation 200, calcul max développé couché 60 |
| PT | calculadora rm 30 | calculadora 1rm is Brazilian demand (1K global, 0–10 in PT) |
| UA | калькулятор жима лежа 1.9K (ru) | калькулятор жиму лежачи 150, калькулятор пм 100, калькулятор разового максимума 100 (ru), калькулятор 1пм 60 |

In Ukraine the bench press variant, not the main calculator, carries the demand.
Squat and deadlift variants have no measurable demand outside English.

## Plate calculator

No language searches for a plate calculator by name. The demand is the bar's
weight, which the page's questions answer:

| Country | Term |
|---|---|
| DE | hantelstange gewicht 150, gewicht langhantel 50 (hantelscheiben 1.3K is shopping) |
| ES | peso barra olimpica 200, cuanto pesa la barra olimpica 150 |
| FR | poids barre olympique 250 |
| PT | peso barra olimpica 40 |
| UA | скільки важить гриф 100, вес грифа 70 (ru), вага грифа 40 |

## Homepage

| Country | Terms |
|---|---|
| DE | trainingsplan app 600, gym app 300 (12), trainingstagebuch app 250, krafttraining app 150 |
| ES | app gimnasio 150, app entrenamiento 100 |
| FR | application musculation 350, appli musculation 80 |
| PT | app ginasio 10, app treino 10 |
| UA | щоденник тренувань 50, дневник тренировок 50 (ru) |

## Apple Watch Feature landing

English targets "apple watch weightlifting app". The other slugs are built on
each language's homepage term above plus "apple watch", and were picked
without a fresh Ahrefs pull: check them before the page is promoted.

| Language | Slug | Built on |
|---|---|---|
| de | /krafttraining-app-apple-watch | krafttraining app |
| es | /app-gimnasio-apple-watch | app gimnasio |
| fr | /application-musculation-apple-watch | application musculation |
| pt | /app-ginasio-apple-watch | app ginasio |
| uk | /dodatok-dlia-trenuvan-apple-watch | додаток для тренувань |

## Feature landings

English targets: Training Readiness → "recovery score", "HRV training";
Smart Progression → "progressive overload app"; Training Balance → "acute
chronic workload ratio", "training load". Training Balance is the app's
acute:chronic workload ratio, not a balance of volume between muscles, so it
does not target "muscle volume balance". Slugs in the other languages are a
translated `/features` plus the feature's name as the site already writes it
(de-home.ts and the rest), picked without an Ahrefs pull.

## Free workout tracker

English targets "free workout tracker" and "gym log app". The other slugs
were picked without an Ahrefs pull: de /kostenloser-trainingstracker, es
/registro-de-entrenamiento-gratis, fr /carnet-entrainement-gratuit, pt
/registo-de-treino-gratis, uk /bezkoshtovnyi-shchodennyk-trenuvan. The page
states only today's facts on price (no subscription, in-app purchases, ads or
account), never a promise that it stays free.
