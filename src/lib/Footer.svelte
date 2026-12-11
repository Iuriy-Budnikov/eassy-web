<script lang="ts">
	import { page } from '$app/state';
	import mark from '$lib/assets/eassy-mark.svg';
	import { reopenConsent } from '$lib/consent.svelte';
	import { FEATURES } from '$lib/features';
	import { LANGS, LANGUAGES, has, href, lang, localise, lookup, m } from '$lib/i18n';

	/**
	 * The footer, with the Language switcher (GLOSSARY.md) after Apple's: the
	 * current language, opening onto the same page in each of the others.
	 */

	const t = $derived(m().common.footer);
	const key = $derived(lookup(page.url.pathname)?.key ?? '/');
	/** The same page in a language, or its hub when it's English only (an unindexed exercise). */
	const target = (l: typeof LANGS[number]) =>
		localise(has(key, l) ? key : key.startsWith('/exercises/') ? '/exercises' : '/', l);

	/** Remembered so the homepage stops redirecting by browser language. */
	function choose(chosen: string) {
		document.cookie = `eassy_lang=${chosen}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
	}
</script>

<footer>
	<div class="inner">
		<a class="logo" href={href('/')}>
			<img src={mark} alt="" width="54" height="11" />
			<span>eassy</span>
		</a>

		<nav aria-label={t.label}>
			<!-- What eassy does, then the small print. -->
			<div class="row">
				<a href={href('/apple-watch')}>{t.watch}</a>
				{#each FEATURES as f (f.id)}
					<span aria-hidden="true">·</span>
					<a href={href(f.path)}>{m().features[f.id].name}</a>
				{/each}
				<span aria-hidden="true">·</span>
				<a href={href('/free-workout-tracker')}>{m().free.name}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/tools')}>{t.tools}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/exercises')} data-sveltekit-reload>{m().exercises.hub.crumb}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/programs')} data-sveltekit-reload>{m().programs.hub.crumb}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/guides')} data-sveltekit-reload>{m().guides.hub.crumb}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/glossary')} data-sveltekit-reload>{m().glossary.hub.crumb}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/compare')}>{m().compare.hub.crumb}</a>
			</div>
			<div class="row">
				<a href={href('/privacy-policy')}>{t.privacy}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/terms-and-conditions')}>{t.terms}</a>
				<span aria-hidden="true">·</span>
				<a href={href('/support')}>{t.support}</a>
				<span aria-hidden="true">·</span>
				<!-- Withdrawing consent has to be as easy as granting it, so this
				     re-opens the banner rather than living behind a settings page. -->
				<button type="button" onclick={reopenConsent}>{t.cookies}</button>
			</div>
		</nav>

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

		<p class="copyright">© 2026 eassy</p>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--border);
	}

	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
		max-width: var(--width-page);
		margin-inline: auto;
		padding: var(--space-40) var(--gutter);
	}

	/* On the baseline, as in SiteHeader: centres the eyes on the lowercase. */
	.logo {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-8);
		font-size: var(--font-size-200);
		font-weight: var(--weight-bold);
		letter-spacing: var(--tracking-300);
		color: var(--fg);
		text-decoration: none;
	}

	/* The eyes from the app icon, without its square (see SiteHeader). */
	.logo img {
		width: auto;
		height: 11px;
	}

	nav {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-8);
		color: var(--border-strong);
		font-size: var(--font-size-150);
	}

	nav a,
	nav button {
		color: var(--fg-muted);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.15em;
		transition:
			color var(--duration-fast) var(--ease-out),
			text-decoration-color var(--duration-fast) var(--ease-out);
	}

	/* The cookie control is an action, not a destination, so it is a button —
	   stripped back to match the links it sits beside. */
	nav button {
		padding: 0;
		background: none;
		border: 0;
		font: inherit;
		cursor: pointer;
	}

	nav a:hover,
	nav button:hover {
		color: var(--fg);
		text-decoration-color: currentColor;
	}

	/* The Language switcher: Apple's globe and language name, opening upward
	   onto the six. */
	.languages {
		position: relative;
		font-size: var(--font-size-150);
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

	.languages summary:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	.languages ul {
		position: absolute;
		bottom: calc(100% + var(--space-12));
		left: 0;
		z-index: 5;
		display: grid;
		gap: var(--space-4);
		min-width: 11rem;
		margin: 0;
		padding: var(--space-12);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-700);
		background: var(--p3);
		list-style: none;
	}

	.languages a {
		display: block;
		padding: var(--space-8) var(--space-12);
		border-radius: var(--radius-500);
		color: var(--fg-muted);
		text-decoration: none;
	}

	.languages a:hover {
		background: var(--border);
		color: var(--fg);
	}

	.languages a[aria-current='true'] {
		color: var(--lime-ink);
	}

	.copyright {
		margin: 0;
		color: var(--fg-muted);
		font-size: var(--font-size-100);
	}

	@media (max-width: 40rem) {
		.inner {
			flex-direction: column;
			align-items: flex-start;
			gap: var(--space-16);
		}
	}
</style>
