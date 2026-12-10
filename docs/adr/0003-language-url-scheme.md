# English at the root, other languages under a prefix, with translated slugs

The site ships in the app's six languages. English keeps its URLs at the root (`/tools/plate-calculator`), so the pages already ranking keep their addresses and need no redirects. The other five get a path prefix on the same domain — `/uk/`, `/de/`, `/es/`, `/fr/`, `/pt/` (European Portuguese, `hreflang="pt-PT"`; `/pt/` leaves room for a later `/pt-br/`) — rather than subdomains, so every language shares the domain's authority. Slugs are translated (`/de/werkzeuge/hantelscheiben-rechner`), with Ukrainian ones transliterated into Latin script (KMU 2010) so links stay readable when pasted; every page therefore has a slug per language, and the language switcher and `hreflang` look the page up by its English path.

Only `/` redirects by browser language (`Accept-Language`), never search bots and never deep links, and a language picked in the switcher is remembered in a cookie that beats the redirect.

## Considered options

- **`/en/` for English too.** Symmetric, but every indexed URL would move behind a 301 for no gain to readers.
- **English slugs in every language.** One route tree and trivial mapping, but loses the local-language keyword in the URL.
- **Redirecting every English page by language.** A shared English link would open in another language for whoever clicks it.

## Consequences

Renaming a translated slug later means a 301 from the old one, as for any indexed URL. The homepage redirect means `/` can't be served as a plain static asset: the Worker runs first for that one path.
