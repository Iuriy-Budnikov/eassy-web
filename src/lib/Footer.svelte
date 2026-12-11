<script lang="ts">
	import { page } from '$app/state';
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import mark from '$lib/assets/eassy-mark.svg';
	import { COMPARED, COMPETITOR_NAMES, ROUNDUP_IDS } from '$lib/compare/ids';
	import { reopenConsent } from '$lib/consent.svelte';
	import { FEATURES } from '$lib/features';
	import { LANGS, LANGUAGES, fill, has, href, lang, localise, lookup, m } from '$lib/i18n';
	import type { Crumb } from '$lib/search/site';
	import { TOOLS } from '$lib/tools';

	/**
	 * The footer, after Apple's: the page's breadcrumbs from the logo, the
	 * Footer directory (GLOSSARY.md), then the small print with the Language
	 * switcher: the current language, opening onto the same page in each of
	 * the others. The directory's columns fold into rows on a narrow screen.
	 *
	 * `crumbs` runs from the homepage to this page, as SearchPage has them;
	 * the other pages one level down are named here.
	 */
	let { crumbs }: { crumbs?: Crumb[] } = $props();

	const t = $derived(m().common.footer);
	const key = $derived(lookup(page.url.pathname)?.key ?? '/');
	/** The same page in a language, or its hub when it's English only (an unindexed exercise). */
	const target = (l: typeof LANGS[number]) =>
		localise(has(key, l) ? key : key.startsWith('/exercises/') ? '/exercises' : '/', l);

	/** Remembered so the homepage stops redirecting by browser language. */
	function choose(chosen: string) {
		document.cookie = `eassy_lang=${chosen}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
	}

	/** The crumbs after the logo: SearchPage's, or this page's own name. */
	const trail = $derived.by((): Crumb[] => {
		if (crumbs) return crumbs.slice(1);
		const names: Record<string, string> = {
			'/apple-watch': t.watch,
			'/free-workout-tracker': m().free.name,
			'/support': t.support,
			'/privacy-policy': t.privacy,
			'/terms-and-conditions': t.terms,
			...Object.fromEntries(FEATURES.map((f) => [f.path, m().features[f.id].name]))
		};
		return key in names ? [{ name: names[key], path: href(key) }] : [];
	});

	type Link = { name: string; path: string; reload?: boolean; store?: boolean };

	const columns = $derived.by((): { heading: string; links: Link[] }[] => {
		const c = m();
		return [
			{
				heading: 'eassy',
				links: [
					{ name: t.watch, path: href('/apple-watch') },
					...FEATURES.map((f) => ({ name: c.features[f.id].name, path: href(f.path) })),
					{ name: c.free.name, path: href('/free-workout-tracker') }
				]
			},
			{
				heading: t.training,
				// Hubs with a server load: a full page load (scripts/strip-page-data.mjs).
				links: [
					{ name: c.exercises.hub.crumb, path: href('/exercises'), reload: true },
					{ name: c.programs.hub.crumb, path: href('/programs'), reload: true },
					{ name: c.guides.hub.crumb, path: href('/guides'), reload: true },
					{ name: c.glossary.hub.crumb, path: href('/glossary'), reload: true }
				]
			},
			{
				heading: t.tools,
				links: TOOLS.map((tool) => ({ name: c.tools[tool.id].name, path: href(tool.path) }))
			},
			{
				heading: c.compare.hub.crumb,
				links: [
					{ name: c.compare.hub.heading.replace(/[.。]$/, ''), path: href('/compare') },
					...COMPARED.map((id) => ({
						name: fill(c.compare.hub.vs, { name: COMPETITOR_NAMES[id] }),
						path: href(`/compare/${id}`)
					})),
					...ROUNDUP_IDS.map((id) => ({ name: c.roundups.items[id].crumb, path: href(`/best/${id}`) }))
				]
			},
			{
				heading: t.support,
				links: [
					{ name: t.support, path: href('/support') },
					{ name: `${c.common.badge.kicker} ${c.common.badge.wordmark}`, path: APP_STORE_URL, store: true }
				]
			}
		];
	});

	/** Which columns are open, on a narrow screen. */
	let open = $state<Record<string, boolean>>({});
</script>

<footer>
	<div class="inner">
		<nav class="crumbs" aria-label={m().common.breadcrumb}>
			<ol>
				<li>
					<a class="logo" href={href('/')} aria-label={m().common.home}>
						<img src={mark} alt="" width="54" height="11" />
						<span>eassy</span>
					</a>
				</li>
				{#each trail as crumb, i (crumb.path)}
					<li>
						{#if i < trail.length - 1}
							<a href={crumb.path}>{crumb.name}</a>
						{:else}
							<span aria-current="page">{crumb.name}</span>
						{/if}
					</li>
				{/each}
			</ol>
		</nav>

		<nav class="directory" aria-label={t.label}>
			{#each columns as col, i (col.heading)}
				<div class="column">
					<h2>
						<button
							type="button"
							aria-expanded={!!open[i]}
							aria-controls="footer-column-{i}"
							onclick={() => (open[i] = !open[i])}
						>
							{col.heading}
							<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
								<path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" stroke-width="1.5" />
							</svg>
						</button>
					</h2>
					<ul id="footer-column-{i}" class:open={open[i]}>
						{#each col.links as link (link.path)}
							<li>
								{#if link.store}
									<a href={link.path} onclick={() => captureAppStoreClick('footer')}>{link.name}</a>
								{:else}
									<a href={link.path} data-sveltekit-reload={link.reload ? '' : undefined}>{link.name}</a>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</nav>

		<div class="legal">
			<p class="copyright">© 2026 eassy</p>
			<div class="row">
				<a href={href('/privacy-policy')}>{t.privacy}</a>
				<span aria-hidden="true">|</span>
				<a href={href('/terms-and-conditions')}>{t.terms}</a>
				<span aria-hidden="true">|</span>
				<!-- Withdrawing consent has to be as easy as granting it, so this
				     re-opens the banner rather than living behind a settings page. -->
				<button type="button" onclick={reopenConsent}>{t.cookies}</button>
			</div>

			<details class="languages">
				<summary aria-label="{m().common.switcher.label}: {LANGUAGES[lang()].name}">
					<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
						<circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" />
						<ellipse cx="8" cy="8" rx="2.8" ry="6.5" fill="none" stroke="currentColor" />
						<path d="M1.5 8h13M2.6 4.5h10.8M2.6 11.5h10.8" stroke="currentColor" fill="none" />
					</svg>
					{LANGUAGES[lang()].name}
				</summary>
				<ul>
					{#each LANGS as l (l)}
						<li>
							<a
								href={target(l)}
								hreflang={LANGUAGES[l].tag}
								lang={LANGUAGES[l].tag}
								aria-current={l === lang() ? 'true' : undefined}
								data-sveltekit-reload
								onclick={() => choose(l)}>{LANGUAGES[l].name}</a
							>
						</li>
					{/each}
				</ul>
			</details>
		</div>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--border);
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	.inner {
		max-width: var(--width-page);
		margin-inline: auto;
		padding: var(--space-24) var(--gutter) var(--space-40);
	}

	a,
	button {
		color: var(--fg-muted);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.15em;
		transition:
			color var(--duration-fast) var(--ease-out),
			text-decoration-color var(--duration-fast) var(--ease-out);
	}

	a:hover {
		color: var(--fg);
		text-decoration-color: currentColor;
	}

	button {
		padding: 0;
		background: none;
		border: 0;
		font: inherit;
		cursor: pointer;
	}

	button:focus-visible,
	a:focus-visible,
	summary:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	ul,
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* The breadcrumbs, from the logo, as on Apple's footer. */
	.crumbs {
		padding-bottom: var(--space-20);
		border-bottom: 1px solid var(--border);
	}

	.crumbs ol {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-8);
	}

	.crumbs li + li::before {
		content: '›';
		margin-inline-end: var(--space-8);
		color: var(--fg-3);
	}

	.crumbs [aria-current] {
		color: var(--fg);
	}

	/* On the baseline, as in SiteHeader: centres the eyes on the lowercase. */
	.logo {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-8);
		font-size: var(--font-size-150);
		font-weight: var(--weight-bold);
		letter-spacing: var(--tracking-300);
		color: var(--fg);
		text-decoration: none;
	}

	/* The eyes from the app icon, without its square (see SiteHeader). */
	.logo img {
		width: auto;
		height: 10px;
	}

	/* The Footer directory: a column per part of the site. */
	.directory {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: var(--space-24);
		padding-block: var(--space-24) var(--space-32);
	}

	h2 {
		margin: 0 0 var(--space-12);
		font-size: inherit;
		font-weight: var(--weight-semibold);
	}

	/* A plain heading on a wide screen; the toggle only folds on a narrow one. */
	h2 button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		color: var(--fg);
		text-align: start;
		text-decoration: none;
		cursor: default;
		pointer-events: none;
	}

	h2 svg {
		display: none;
		transition: transform var(--duration-fast) var(--ease-out);
	}

	.column li + li {
		margin-top: var(--space-8);
	}

	/* The small print: copyright, legal links, the Language switcher. */
	.legal {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-8) var(--space-24);
		padding-top: var(--space-16);
		border-top: 1px solid var(--border);
	}

	.copyright {
		margin: 0;
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-8);
		color: var(--border-strong);
	}

	/* The Language switcher: Apple's globe and language name, opening upward
	   onto the six. */
	.languages {
		position: relative;
		margin-inline-start: auto;
	}

	.languages summary {
		display: inline-flex;
		align-items: center;
		gap: var(--space-8);
		color: var(--fg-muted);
		cursor: pointer;
		list-style: none;
		transition: color var(--duration-fast) var(--ease-out);
	}

	.languages summary::-webkit-details-marker {
		display: none;
	}

	.languages summary:hover,
	.languages[open] summary {
		color: var(--fg);
	}

	.languages ul {
		position: absolute;
		bottom: calc(100% + var(--space-12));
		right: 0;
		z-index: 5;
		display: grid;
		gap: var(--space-4);
		min-width: 11rem;
		padding: var(--space-12);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-700);
		background: var(--p3);
		font-size: var(--font-size-150);
	}

	.languages a {
		display: block;
		padding: var(--space-8) var(--space-12);
		border-radius: var(--radius-500);
		text-decoration: none;
	}

	.languages a:hover {
		background: var(--border);
	}

	.languages a[aria-current='true'] {
		color: var(--lime-ink);
	}

	@media (max-width: 64rem) {
		.directory {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			row-gap: var(--space-32);
		}
	}

	/* Narrow: each column folds into a row that opens onto its links. */
	@media (max-width: 40rem) {
		.directory {
			display: block;
			padding-block: var(--space-8) var(--space-24);
		}

		.column {
			border-bottom: 1px solid var(--border);
		}

		h2 {
			margin: 0;
		}

		h2 button {
			padding-block: var(--space-12);
			cursor: pointer;
			pointer-events: auto;
		}

		h2 svg {
			display: block;
		}

		h2 button[aria-expanded='true'] svg {
			transform: rotate(180deg);
		}

		.column ul {
			display: none;
			padding: 0 0 var(--space-16) var(--space-12);
		}

		.column ul.open {
			display: block;
		}

		.legal {
			border-top: 0;
		}

		.languages {
			margin-inline-start: 0;
		}

		.languages ul {
			right: auto;
			left: 0;
		}
	}
</style>
