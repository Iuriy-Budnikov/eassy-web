# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev          # Vite dev server (npm run dev -- --open to open a browser)
npm run check        # svelte-check — the only correctness gate in this repo
npm run check:watch  # same, in watch mode
npm run build        # production build → .svelte-kit/cloudflare/
npm run preview      # build, then serve via `wrangler dev` (real Workers runtime)
npm run deploy       # build, then `wrangler deploy` (uses local wrangler credentials)
npm run cf-typegen   # regenerate worker-configuration.d.ts from wrangler.jsonc
```

There is no test runner, linter, or formatter installed — `npm run check` is the
only automated check. Do not assume `npm test` exists.

`.npmrc` sets `engine-strict=true`.

## Git conventions

Commit messages are a single sentence — no body, no bullet list.

Do not add a `Co-Authored-By:` trailer (or any other trailer) to commits.

## Architecture

Minimal SvelteKit app (Svelte 5, SvelteKit 2, Vite 8, TypeScript) scaffolded with
the `sv` CLI, targeting Cloudflare Workers.

**There is no `svelte.config.js`.** This version of `@sveltejs/vite-plugin-svelte`
takes the Svelte and SvelteKit config inline in `vite.config.ts`, via the
`sveltekit({ ... })` plugin call. Adapter and compiler options live there — look
there before creating a config file that the toolchain will ignore.

`vite.config.ts` forces **runes mode** on for every file outside `node_modules`.
Write Svelte 5 runes (`$props()`, `$state()`, …); legacy `export let` and
reactive `$:` statements will not work in this project's own components.

### Cloudflare Workers

`@sveltejs/adapter-cloudflare` builds to `.svelte-kit/cloudflare/`, producing
`_worker.js` plus static assets. The deployed Worker is `worker/index.ts`, a
thin front that imports `_worker.js` and handles one thing itself: redirecting
`/` by browser language (`run_worker_first: ["/"]`). The adapter writes its
Worker to the `main` of the config it reads, so it reads
`wrangler.adapter.jsonc` (main `_worker.js`), while `wrangler.jsonc` (main
`worker/index.ts`) is what deploys. **`wrangler deploy` only works after a
build** — `worker/index.ts` imports the built `_worker.js`.

`nodejs_compat` is enabled and `compatibility_date` is pinned in both configs;
changing either means rerunning `npm run cf-typegen`, which rewrites the generated
`worker-configuration.d.ts` (committed). `src/app.d.ts` wires that generated
`Env` into `App.Platform`, so `event.platform.env` is typed inside load
functions and endpoints.

### Languages

The site is in the app's six languages (`GLOSSARY.md`: Site language,
Language version). English is at the root; the others under `/uk/ /de/ /es/
/fr/ /pt/` with translated slugs (`docs/adr/0003-language-url-scheme.md`).

- Routes live under `src/routes/[[lang=lang]]/` with English paths.
  `src/lib/i18n/pages.ts` maps each page's English path to its path in every
  language; `reroute` in `src/hooks.ts` turns a translated URL into the
  internal route. **Add every new page there** — it drives prerendering,
  `hreflang`, the Language switcher and `sitemap.xml`.
- Copy lives in `src/lib/i18n/messages/<lang>.ts` (typed by `en.ts`); components
  read it with `m()`, link with `href(englishPath)`, and format numbers with
  `num()`/`pct()`. Long-form pages (support, privacy, terms) are whole
  components per language in `src/lib/content/<page>/<lang>.svelte`.
- Real screens go through `screen(path)`, which serves `/media/<lang>/…` for
  the languages listed in `CAPTURED`.
- Translations follow `docs/translation.md`: no AI slop, the app's own terms.

### Homepage and media

The homepage follows Apple's Watch Ultra product page, and the whole site is
black (`docs/adr/0001-black-only-site.md`). Page vocabulary (Hero device,
Highlights, Closer look, Real screen, Atmosphere shot/break) is in
`GLOSSARY.md`.

The 3D watch, Highlights, Closer look and the Atmosphere breaks keep Apple's
structure; the other homepage sections (Hero headline, Readiness, Progress,
Stat grid, Privacy, FAQ, the giant close) and every interface detail follow
flatstudio.co
(`docs/adr/0004-apple-structure-flatstudio-details.md`): 40px cards
(`--radius-card`), rounded-rectangle buttons (`.btn`, the split `.split`),
`.link` with an arrow, `.badge` pills, `.card-grid` with its staggered middle
column, the `.faq` accordion, and dotted rules (`--dots`), all in
`src/app.css`. Hover effects live in `src/lib/ui/`: `Roll.svelte` (text that
rolls), `highlight.ts` (one plate sliding along a list) and `see-more.ts` (the
bubble over large linked cards). They run only with a fine pointer. Reuse
them rather than inventing a new hover; don't add scroll animations, an
animation library or magnetic hover. The header's menu button opens the Site
menu (`SiteMenu.svelte`), which shares its columns with the Footer directory
through `src/lib/directory.ts`.

Device screens in `static/media/iphone/` are real
captures of the app's demo persona, framed in Apple Design Resources bezels by
the app repo (`sentiff`, `docs/web/`): `capture-watch.sh` for the watch,
`frame-iphone.py` for the iPhone. They are re-encoded to WebP here. The Hero
clip (`static/media/hero/`) is a recording of the same persona, made by
`capture-hero-clip.sh` there and encoded here to AV1 + H.264 with WebP start
and end frames. Do not
replace them with mockups or generated device imagery. The exceptions are
the Hero's watch, the devices on the device Highlights tiles, the
watch in Closer look, and the phones in Readiness and Progress: royalty-free 3D
models rendered live with three.js, with real recordings on their screens
(`docs/adr/0002-hero-watch-is-a-live-3d-model.md`). Atmosphere shots are
generated and mood only; prompts and delivery specs are in
`docs/atmosphere-shots.md`.

### Deployment

Deploys run through **Cloudflare Workers Builds** — the repo is connected in the
Cloudflare dashboard and builds on push to `main`. There is no CI in the repo; a
GitHub Actions workflow existed briefly and was removed in favour of this. The
dashboard is configured with build command `npm run build` and deploy command
`npx wrangler deploy`.

<!-- code-review-graph MCP tools -->
## MCP Tools: code-review-graph

**IMPORTANT: This project has a knowledge graph. ALWAYS use the
code-review-graph MCP tools BEFORE using Grep/Glob/Read to explore
the codebase.** The graph is faster, cheaper (fewer tokens), and gives
you structural context (callers, dependents, test coverage) that file
scanning cannot.

### When to use graph tools FIRST

- **Exploring code**: `semantic_search_nodes` or `query_graph` instead of Grep
- **Understanding impact**: `get_impact_radius` instead of manually tracing imports
- **Code review**: `detect_changes` + `get_review_context` instead of reading entire files
- **Finding relationships**: `query_graph` with callers_of/callees_of/imports_of/tests_for
- **Architecture questions**: `get_architecture_overview` + `list_communities`

Fall back to Grep/Glob/Read **only** when the graph doesn't cover what you need.

### Key Tools

| Tool | Use when |
|------|----------|
| `detect_changes` | Reviewing code changes — gives risk-scored analysis |
| `get_review_context` | Need source snippets for review — token-efficient |
| `get_impact_radius` | Understanding blast radius of a change |
| `get_affected_flows` | Finding which execution paths are impacted |
| `query_graph` | Tracing callers, callees, imports, tests, dependencies |
| `semantic_search_nodes` | Finding functions/classes by name or keyword |
| `get_architecture_overview` | Understanding high-level codebase structure |
| `refactor_tool` | Planning renames, finding dead code |

### Workflow

1. The graph auto-updates on file changes (via hooks).
2. Use `detect_changes` for code review.
3. Use `get_affected_flows` to understand impact.
4. Use `query_graph` pattern="tests_for" to check coverage.
