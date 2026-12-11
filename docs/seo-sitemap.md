# SEO sitemap

The pages eassy.app builds to earn organic traffic, in launch order. Page types
are defined in `GLOSSARY.md` under "Search pages".

## Evidence

Ahrefs Site Explorer → Top pages, all locations, 2026-12-10, for the competitors
tracked in the Ahrefs project (liftin.app returned no data):

| Domain | DR | Organic pages | Traffic/mo |
|---|---|---|---|
| fitbod.me | 70 | 2,000 | 104.9K |
| hevyapp.com | 71 | 481 | 103.5K |
| jefit.com | 68 | 2,045 | 30.5K |
| stronglifts.com | 67 | 60 | 12.6K |
| motra.com | 45 | 932 | 9.9K |
| strong.app | 64 | 3 | 6.3K |
| alphaprogression.com | 46 | 319 | 3.2K |
| setgraph.app | 29 | 180 | 3.1K |

Share of the ~274K visits/mo by page type:

| Page type | Share | Who | Strongest examples |
|---|---|---|---|
| Exercise library + hubs | ~38% | fitbod, hevy, jefit, motra | fitbod /exercises/lat-pulldown ("lat pulldown" 130K, #8); fitbod /exercises/forearms ("forearm workouts" 37K, #7); jefit dumbbell-lateral-raise ("lateral raises" 165K, #4) |
| Splits, programs, routines | ~20% | hevy, jefit, stronglifts | hevy 3-day split guide 6.7K; stronglifts /stronglifts-5x5/ 6.3K ("5x5" #2) |
| Listicles + concept articles | ~20% | hevy, fitbod | "best side delt exercises", "leg press alternative" (8.6K vol) |
| Homepage / brand | ~19% | all | hevy ranks #5 for "best workout apps" (39K) |
| Calculators | ~1% | alphaprogression | its 1RM calculators are its top two pages; no strong English 1RM or plate calculator among competitors |
| Best-of / vs pages | ~1% | setgraph, alpha | high intent, nobody covers alternatives or vs systematically |
| Glossary | <1% | alphaprogression | 77 pages, ~770 visits/mo |

Machine and cable exercises rank well for every competitor.

## Decisions

- English only, aimed at US/UK/CA/AU, until Phase 5 adds the app's other five languages.
- Claude drafts the copy and the owner edits it.
- Content is stored in this repo (exercise data as JSON, articles as Markdown) and
  prerendered. No CMS.
- Comparison pages name competitors and stay factual, with no competitor logos.
- Exercise pages reuse the app's exercise data and images (`sentiff`:
  `scripts/exercises.json`, `fitness/images/<id>/`).
- An Exercise page is indexed if its popularityScore is ≥ 7 **or** its name or
  an alias has search volume in Ahrefs Keywords Explorer (one-off export), and
  only these are translated. Every other Exercise page is in English only; since
  2026-12-11 those are indexed and in `sitemap.xml` too. The Ahrefs rule uses the
  US monthly volume of each exercise's English name, 100 or more
  (`src/lib/exercises/data/search-volume.json`, checked 2026-12-11).
- Phase 4 pages are built from the app's data with templated copy, so they need
  no per-page translation. Alternatives pages exist for exercises whose
  "<exercise> alternative" search has 100+ US monthly searches
  (`data/alternatives.json`); muscle × equipment hubs for combinations with
  100+ searches and at least four indexed exercises (`data/combo-searches.json`,
  filtered into `data/combos.json` by the sync).
- Where the app gives two exercises the same name in a language, the site's
  translation names each one itself, and the slug follows that name. A
  published exercise slug never changes (scripts/sync-exercises.mjs keeps them).
- Exercise images are the app's own, on white; they sit in a white card on the
  black page rather than being cut out.
- Exercise names, muscles and equipment use the app's own terms in each
  language. The exercise text is translated in this repo from the app's
  English (`src/lib/exercises/i18n/`), since the app has some fields in English
  only and its translated steps are uneven.
- Program pages link to the App Store. "Open in eassy" waits for a universal
  link in the app that imports a template (separate task in `sentiff`).
- Strength scores come from published formulas only (Wilks, DOTS, IPF GL). There
  are no strength-standard tables until we have a sourced dataset.
- A Term page is a short definition that links to the Guide covering the
  concept in depth. Term pages never target the Guide's keyword.
- No celebrity or trend routines.

## Map

```
/                                         Homepage (exists)
/support · /privacy-policy · /terms-and-conditions   (exist)

Phase 1: intent and links
/apple-watch                              Feature landing: Apple Watch strength / weightlifting app
/free-workout-tracker                     Feature landing: free workout tracker / log
/features/training-readiness              Feature landing
/features/smart-progression               Feature landing
/features/training-balance                Feature landing
/compare/                                 Hub
/compare/<competitor>                     Comparison page: hevy, strong, fitbod, jefit, stronglifts, alpha-progression
/alternatives/<competitor>                Alternatives page: hevy, strong, fitbod, jefit, stronglifts
/best/<topic>                             Roundup: apple-watch-weightlifting-app, free-workout-tracker, gym-app-iphone
/tools/                                   Hub
/tools/one-rep-max-calculator             Tool, plus /bench, /squat, /deadlift variants
/tools/plate-calculator                   Tool (kg / lb)
/tools/warm-up-calculator                 Tool
/tools/rpe-chart                          Tool (RPE / RIR → %1RM)
/tools/wilks-calculator · /tools/dots-calculator · /tools/ipf-gl-calculator

Phase 2: exercise library
/exercises/                               Hub
/exercises/muscle/<muscle>                Muscle hub: 17 muscles
/exercises/equipment/<group>              Equipment hub: ~12 groups (dumbbell, barbell,
                                          kettlebell, cable, machine, bands, bodyweight,
                                          smith machine, suspension trainer, ez bar, …)
/exercises/<slug>                         Exercise page

Phase 3: programs, guides, terms
/programs/                                Hub
/programs/<slug>                          Program page, ~15: ppl, upper-lower, pplul,
                                          full-body-3-day, bro-split, 5x5, 5-3-1, nsuns,
                                          gzclp, 3/4/5/6-day splits, …
/guides/                                  Hub
/guides/<slug>                            Guide, ~30 at launch: "best <muscle> exercises"
                                          lists and concepts tied to app features
                                          (progressive overload → Smart Progression,
                                          deload / HRV → Training Readiness,
                                          training load / acute:chronic workload ratio → Training Balance, RPE / RIR)
/glossary/                                Hub
/glossary/<term>                          Term page

Phase 4: long tail
/exercises/<slug>/alternatives            Exercise swaps for the ~50 exercises with real demand
/exercises/muscle/<muscle>/<group>        Muscle × equipment ("dumbbell chest exercises")

Phase 5: languages
The site in the app's six languages. English stays at the root; the others are
/uk/ /de/ /es/ /fr/ /pt/ with translated slugs (docs/adr/0003-language-url-scheme.md).
Every page ships in all six at once, with Real screens recaptured per language;
uk waits for the app's own Ukrainian translation. Copy rules: docs/translation.md.
```

## Linking

- Every Exercise page links up to its Muscle hub and Equipment hub, across to
  similar exercises, and to the 1RM calculator when the exercise is a barbell lift.
- Program pages link to the Exercise pages for every lift they use.
- Guides link to Exercise pages, Program pages and the Feature landing they relate to.
- Every page ends with the App Store call to download.
- `sitemap.xml` lists indexed pages only.
