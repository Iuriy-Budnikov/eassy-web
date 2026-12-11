<script lang="ts">
	import { page } from '$app/state';
	import { captureAppStoreClick } from '$lib/analytics';
	import mark from '$lib/assets/eassy-mark.svg';
	import { reopenConsent } from '$lib/consent.svelte';
	import { chooseLanguage, directory, languageHref } from '$lib/directory';
	import { FEATURES } from '$lib/features';
	import { LANGS, LANGUAGES, href, lang, lookup, m } from '$lib/i18n';
	import type { Crumb } from '$lib/search/site';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { highlight } from '$lib/ui/highlight';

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

	const columns = $derived(directory());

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
					<ul id="footer-column-{i}" class:open={open[i]} use:highlight={'a'}>
						{#each col.links as link (link.path)}
							<li>
								{#if link.store}
									<a href={link.path} onclick={() => captureAppStoreClick('footer')}
										><Roll text={link.name} /><span class="plate"><Arrow size={14} /></span></a
									>
								{:else}
									<a href={link.path} data-sveltekit-reload={link.reload ? '' : undefined}
										><Roll text={link.name} /><span class="plate"><Arrow size={14} /></span></a
									>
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
				<ul use:highlight={'a'}>
					{#each LANGS as l (l)}
						<li>
							<a
								href={languageHref(page.url.pathname, l)}
								hreflang={LANGUAGES[l].tag}
								lang={LANGUAGES[l].tag}
								aria-current={l === lang() ? 'true' : undefined}
								data-sveltekit-reload
								onclick={() => chooseLanguage(l)}>{LANGUAGES[l].name}</a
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
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	/* Dotted rules between the crumbs, the directory and the small print. */
	footer::before,
	.crumbs::after,
	.legal::before {
		content: '';
		display: block;
		height: 4px;
		background: var(--dots);
	}

	footer::before {
		max-width: calc(var(--width-page) - 2 * var(--gutter));
		margin-inline: auto;
		width: calc(100% - 2 * var(--gutter));
	}

	/* Border-box: the padding comes out of the page width, so the footer's
	   content lines up with the header's panel and the sections above. */
	.inner {
		box-sizing: border-box;
		max-width: var(--width-page);
		margin-inline: auto;
		padding: var(--space-32) var(--gutter) var(--space-40);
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
	.crumbs ol {
		padding-bottom: var(--space-24);
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-8);
	}

	/* Flatstudio's slash path: eassy / Exercises / Squat. */
	.crumbs ol {
		font-size: var(--font-size-300);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.01em;
	}

	.crumbs li + li::before {
		content: '/';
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
		font-size: var(--font-size-350);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	/* The eyes from the app icon, without its square (see SiteHeader). */
	.logo img {
		width: auto;
		height: 11px;
	}

	/* The Footer directory: a column per part of the site. */
	.directory {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: var(--space-24);
		padding-block: var(--space-40) var(--space-48);
	}

	/* Grey headings over white links set large, as Flatstudio's columns. */
	h2 {
		margin: 0 0 var(--space-16);
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
	}

	/* A plain heading on a wide screen; the toggle only folds on a narrow one. */
	h2 button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		color: var(--fg-3);
		text-align: start;
		text-decoration: none;
		cursor: default;
		pointer-events: none;
	}

	h2 svg {
		display: none;
		transition: transform var(--duration-fast) var(--ease-out);
	}

	/* As in the Site menu: a plate slides to the link under the pointer and
	   an arrow fades in at its end. The padding is pulled back out, so the
	   text still lines up with the heading. */
	.column a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-8);
		margin-inline: calc(-1 * var(--space-12));
		padding: var(--space-8) var(--space-12);
		border-radius: 1rem;
		color: var(--fg);
		font-size: var(--font-size-200);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.01em;
		line-height: 1.25;
		text-decoration: none;
	}

	.plate {
		display: grid;
		flex: none;
		place-items: center;
		width: 1.75rem;
		height: 1.75rem;
		border-radius: 0.625rem;
		background: var(--fg);
		color: #000;
		opacity: 0;
		translate: -0.625rem 0;
		transition:
			opacity var(--duration-hover),
			translate var(--duration-hover) var(--ease-out);
	}

	.column a:hover .plate {
		opacity: 1;
		translate: none;
	}

	.column li + li {
		margin-top: var(--space-4);
	}

	/* The small print: copyright, legal links, the Language switcher. */
	.legal {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-8) var(--space-24);
	}

	.legal::before {
		flex-basis: 100%;
		margin-bottom: var(--space-12);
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
		padding: var(--space-8);
		border: 1px solid var(--hairline);
		border-radius: 1.5rem;
		background: var(--bg);
		box-shadow: 0 4px 40px rgb(0 0 0 / 80%);
		font-size: var(--font-size-150);
	}

	.languages a {
		display: block;
		padding: var(--space-12) var(--space-16);
		border-radius: 1rem;
		text-decoration: none;
	}

	.languages a:hover {
		color: var(--fg);
	}

	/* Without the sliding highlight (touch), the item lights on its own. */
	.languages ul:not(:global(.has-hl)) a:hover {
		background: var(--fill-10);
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

		.column::after {
			content: '';
			display: block;
			height: 4px;
			background: var(--dots);
		}

		h2 {
			margin: 0;
		}

		h2 button {
			padding-block: var(--space-16);
			color: var(--fg);
			font-size: var(--font-size-200);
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

		.languages {
			margin-inline-start: 0;
		}

		.languages ul {
			right: auto;
			left: 0;
		}
	}
</style>
