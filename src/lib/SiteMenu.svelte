<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import mark from '$lib/assets/eassy-mark.svg';
	import { chooseLanguage, directory, languageHref } from '$lib/directory';
	import { LANGS, LANGUAGES, href, lang, m } from '$lib/i18n';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { highlight } from '$lib/ui/highlight';

	/**
	 * The Site menu (GLOSSARY.md): the panel the header's menu button opens over
	 * the page, with the Footer directory's columns, the download button and the
	 * Language switcher. A native popover: Escape and a click outside close it,
	 * and it works before the page's scripts load.
	 */
	let menu: HTMLElement | undefined = $state();

	const columns = $derived(directory());

	// A link to another page closes it; the header stays on screen.
	afterNavigate(() => menu?.hidePopover());

	/** Each link's place in the menu, for the stagger as it opens. */
	const offsets = $derived(
		columns.reduce<number[]>((acc, col, i) => [...acc, (acc[i - 1] ?? 0) + (columns[i - 1]?.links.length ?? 0)], [])
	);
</script>

<div class="site-menu" id="site-menu" popover bind:this={menu} aria-label={m().common.menu.open}>
	<div class="top">
		<a class="wordmark" href={href('/')}>
			<img src={mark} alt="" width="59" height="12" />
			<span>eassy</span>
		</a>
		<a class="btn btn-primary btn-xs" href={APP_STORE_URL} onclick={() => captureAppStoreClick('menu')}
			><Roll text={m().common.download} /></a
		>
		<button
			type="button"
			class="toggle"
			popovertarget="site-menu"
			popovertargetaction="hide"
			aria-label={m().common.menu.close}
		>
			<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
				<path d="M3 3l10 10M13 3 3 13" stroke="currentColor" stroke-width="1.6" fill="none" />
			</svg>
		</button>
	</div>

	<nav class="columns" aria-label={m().common.menu.open}>
		{#each columns as col, i (col.heading)}
			<div class="column">
				<h2>{col.heading}</h2>
				<ul use:highlight={'a'}>
					{#each col.links as link, j (link.path)}
						<li style:--i={offsets[i] + j}>
							<a
								href={link.path}
								data-sveltekit-reload={link.reload ? '' : undefined}
								onclick={link.store ? () => captureAppStoreClick('menu') : undefined}
							>
								<Roll text={link.name} />
								<span class="plate"><Arrow size={14} /></span>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</nav>

	<ul class="languages" aria-label={m().common.switcher.label}>
		{#each LANGS as l (l)}
			<li>
				<a
					class="badge"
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
</div>

<style>
	/* The page under it isn't locked: locking it reflows the page, which
	   shifts and flickers as the menu opens and closes. The menu keeps its
	   own scroll (overscroll-behavior), and the backdrop covers the page. */
	.site-menu {
		position: fixed;
		/* Exactly over the header's bar, so its row lands on the bar's. */
		inset: var(--space-16) var(--gutter) auto;
		box-sizing: border-box;
		width: auto;
		max-width: calc(var(--width-page) - 2 * var(--gutter));
		max-height: calc(100svh - var(--space-16) - var(--space-8));
		margin: 0 auto;
		padding: 0 var(--space-8) var(--space-32);
		overflow-y: auto;
		overscroll-behavior: contain;
		/* A scrollbar would take width and pull the row off the header's. */
		scrollbar-width: none;
		border: 1px solid var(--hairline);
		border-radius: var(--radius-card);
		background: var(--bg);
		color: var(--fg);
		box-shadow: 0 4px 40px rgb(0 0 0 / 80%);
		opacity: 0;
		translate: 0 -1rem;
		transition:
			opacity 0.3s var(--ease-out),
			translate 0.5s var(--ease-out),
			display 0.5s allow-discrete,
			overlay 0.5s allow-discrete;
	}

	.site-menu:popover-open {
		opacity: 1;
		translate: none;
	}

	@starting-style {
		.site-menu:popover-open {
			opacity: 0;
			translate: 0 -1rem;
		}
	}

	/* The blur is fixed and only its opacity animates: animating the blur
	   radius over the whole page repaints every frame and flickers. */
	.site-menu::backdrop {
		background: rgb(0 0 0 / 50%);
		backdrop-filter: blur(20px);
		opacity: 0;
		transition:
			opacity 0.3s,
			display 0.3s allow-discrete,
			overlay 0.3s allow-discrete;
	}

	.site-menu:popover-open::backdrop {
		opacity: 1;
	}

	@starting-style {
		.site-menu:popover-open::backdrop {
			opacity: 0;
		}
	}

	/* The header's row again, with the close button where the menu button was. */
	.top {
		display: flex;
		align-items: center;
		gap: var(--space-8);
		/* The bar's height inside its border. */
		height: calc(3.5rem - 2px);
		padding-inline: var(--space-12) 0;
	}

	.wordmark {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-8);
		margin-inline-end: auto;
		font-size: 1.3125rem;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	.wordmark img {
		width: auto;
		height: 12px;
	}

	/* The buttons keep their size, as in the header. */
	.top .btn,
	.toggle {
		flex: none;
	}

	.toggle {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-plate);
		background: var(--fill-20);
		color: var(--fg);
		cursor: pointer;
		transition:
			background-color var(--duration-hover),
			color var(--duration-hover);
	}

	.toggle:hover {
		background: var(--fg);
		color: #000;
	}

	.columns {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: var(--space-24) var(--space-8);
		padding: var(--space-32) var(--space-12) var(--space-24);
	}

	h2 {
		margin: 0 0 var(--space-8);
		padding-inline: var(--space-12);
		color: var(--fg-3);
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.column a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-8);
		padding: 0.375rem var(--space-12);
		border-radius: 0.875rem;
		color: var(--fg);
		font-size: var(--font-size-200);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.01em;
		line-height: 1.25;
		text-decoration: none;
	}

	/* The arrow plate fades in and slides over on hover. */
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

	.column a:focus-visible,
	.toggle:focus-visible,
	.wordmark:focus-visible,
	.languages a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.languages {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		padding: 0 var(--space-24);
	}

	/* A dotted rule over the languages. */
	.languages::before {
		content: '';
		flex-basis: 100%;
		height: 4px;
		margin-bottom: var(--space-16);
		background: var(--dots);
	}

	.languages a {
		color: var(--fg-muted);
	}

	.languages a[aria-current='true'] {
		border-color: var(--fg);
		color: var(--fg);
	}

	/* The links follow the panel in, one after another. */
	@media (prefers-reduced-motion: no-preference) {
		.column li {
			opacity: 0;
			translate: 0 1.25rem;
			filter: blur(6px);
			transition:
				opacity 0.45s var(--ease-out),
				translate 0.45s var(--ease-out),
				filter 0.45s var(--ease-out);
			transition-delay: calc(var(--i) * 15ms + 60ms);
		}

		.site-menu:popover-open .column li {
			opacity: 1;
			translate: none;
			filter: none;
		}

		@starting-style {
			.site-menu:popover-open .column li {
				opacity: 0;
				translate: 0 1.25rem;
				filter: blur(6px);
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.site-menu,
		.site-menu::backdrop {
			transition: none;
		}
	}

	@media (max-width: 64rem) {
		.columns {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	/* The header's small-phone row: the logo further left, a narrower button. */
	@media (max-width: 26rem) {
		.top {
			padding-inline-start: var(--space-4);
		}

		.top .btn {
			padding-inline: 0.625rem;
		}
	}

	@media (max-width: 40rem) {
		.columns {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-24);
			padding-top: var(--space-16);
		}

		.column a {
			font-size: var(--font-size-350);
		}
	}
</style>
