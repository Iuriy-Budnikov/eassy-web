<script lang="ts">
	import mark from '$lib/assets/eassy-mark.svg';
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import { page } from '$app/state';
	import { trail } from '$lib/directory';
	import { href, m } from '$lib/i18n';
	import type { Crumb } from '$lib/search/site';
	import SiteMenu from '$lib/SiteMenu.svelte';
	import Roll from '$lib/ui/Roll.svelte';

	/**
	 * The site header, after Flatstudio's: a floating rounded panel with the
	 * product name on the left with the page's breadcrumbs after it as a grey
	 * path (/Programs /5×5), and the download button and the menu button that
	 * opens the Site menu on the right. Under it the page fades and blurs
	 * progressively, rather than stopping at a hard edge.
	 *
	 * `crumbs` is SearchPage's, from the homepage to this page; the logo
	 * stands for the homepage.
	 */
	let { crumbs }: { crumbs?: Crumb[] } = $props();

	const path = $derived(trail(page.url.pathname, crumbs));
</script>

<header class="topbar">
	<div class="fade" aria-hidden="true">
		<i></i><i></i><i></i><i></i>
	</div>
	<div class="topbar-inner">
		<a class="wordmark" href={href('/')}>
			<img src={mark} alt="" width="59" height="12" />
			<span>eassy</span>
		</a>

		{#if path.length}
			<nav class="crumbs" aria-label={m().common.breadcrumb}>
				<ol>
					{#each path as crumb, i (crumb.path)}
						<li class:current={i === path.length - 1}>
							{#if i < path.length - 1}
								<a href={crumb.path}>/{crumb.name}</a>
							{:else}
								<span aria-current="page">/{crumb.name}</span>
							{/if}
						</li>
					{/each}
				</ol>
			</nav>
		{/if}

		<a class="btn btn-primary btn-xs cta" href={APP_STORE_URL} onclick={() => captureAppStoreClick('header')}
			><Roll text={m().common.download} /></a
		>
		<button
			type="button"
			class="menu"
			popovertarget="site-menu"
			aria-label={m().common.menu.open}
		>
			<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
				<path d="M2 5.5h12M2 10.5h12" stroke="currentColor" stroke-width="1.6" fill="none" />
			</svg>
		</button>
	</div>
</header>

<!-- On a phone the path leaves the bar for a row of its own under it, whole. -->
{#if path.length}
	<nav class="crumbs-row" aria-label={m().common.breadcrumb}>
		<ol>
			{#each path as crumb, i (crumb.path)}
				<li>
					{#if i < path.length - 1}
						<a href={crumb.path}>/{crumb.name}</a>
					{:else}
						<span aria-current="page">/{crumb.name}</span>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>
{/if}

<SiteMenu />

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 20;
		box-sizing: border-box;
		height: var(--header-h);
		padding: var(--space-16) var(--gutter) var(--space-8);
	}

	/*
	 * The progressive blur: four layers, each blurring more and masked to a
	 * shorter band from the top, over a black fade, so the page under the
	 * header goes soft and dark gradually.
	 */
	.fade {
		position: absolute;
		inset: 0 0 -1.5rem;
		pointer-events: none;
		background: linear-gradient(
			to bottom,
			rgb(0 0 0 / 90%),
			rgb(0 0 0 / 70%) 45%,
			rgb(0 0 0 / 30%) 75%,
			transparent
		);
	}

	.fade i {
		position: absolute;
		inset: 0;
	}

	.fade i:nth-child(1) {
		backdrop-filter: blur(1px);
		mask-image: linear-gradient(to bottom, #000 70%, transparent 100%);
	}

	.fade i:nth-child(2) {
		backdrop-filter: blur(3px);
		mask-image: linear-gradient(to bottom, #000 55%, transparent 85%);
	}

	.fade i:nth-child(3) {
		backdrop-filter: blur(8px);
		mask-image: linear-gradient(to bottom, #000 40%, transparent 70%);
	}

	.fade i:nth-child(4) {
		backdrop-filter: blur(16px);
		mask-image: linear-gradient(to bottom, #000 25%, transparent 55%);
	}

	.topbar-inner {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-8);
		box-sizing: border-box;
		height: 100%;
		max-width: calc(var(--width-page) - 2 * var(--gutter));
		margin-inline: auto;
		padding-inline: var(--space-20) var(--space-8);
		border: 1px solid var(--hairline);
		border-radius: var(--radius-btn);
		background: rgb(22 22 23 / 72%);
		backdrop-filter: blur(20px) saturate(1.8);
		-webkit-backdrop-filter: blur(20px) saturate(1.8);
	}

	/* The eyes sit on the text's baseline: 12px tall, that centres them on
	   the lowercase letters (x-height ~11px at 21px), where centring in the
	   line box would leave them high. */
	.wordmark {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-8);
		flex: none;
		font-size: 1.3125rem;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	/* The eyes from the app icon, without its square: at this size the
	   square version reads as four dots. */
	.wordmark img {
		width: auto;
		height: 12px;
	}

	/* Flatstudio's path after the logo: grey, a link lighting up on hover,
	   the current page last and cut short when it's long. */
	.crumbs {
		flex: 1;
		min-width: 0;
		margin-inline-end: var(--space-8);
	}

	.crumbs ol {
		display: flex;
		align-items: baseline;
		gap: var(--space-8);
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 1.3125rem;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg-muted);
		white-space: nowrap;
	}

	.crumbs li {
		flex: none;
	}

	.crumbs li.current {
		flex: 0 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.crumbs a {
		color: inherit;
		text-decoration: none;
		transition: color var(--duration-hover);
	}

	.crumbs a:hover {
		color: var(--fg);
	}

	.crumbs a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	/* No crumbs: the logo still pushes the buttons to the right. */
	.wordmark:not(:has(+ .crumbs)) {
		margin-inline-end: auto;
	}

	.crumbs-row {
		display: none;
	}

	/* A phone: the bar keeps the logo and the buttons, and the whole path
	   moves to a row under it that scrolls away with the page. */
	@media (max-width: 47.9375rem) {
		.crumbs {
			display: none;
		}

		.wordmark {
			margin-inline-end: auto;
		}

		.crumbs-row {
			display: block;
			padding: var(--space-4) var(--gutter) 0;
		}

		.crumbs-row ol {
			display: flex;
			flex-wrap: wrap;
			gap: var(--space-4) var(--space-8);
			margin: 0;
			padding: 0;
			list-style: none;
			font-size: var(--font-size-150);
			font-weight: var(--weight-semibold);
			letter-spacing: -0.01em;
			line-height: 1.3;
			color: var(--fg-muted);
		}

		.crumbs-row a {
			color: inherit;
			text-decoration: none;
		}

		.crumbs-row span {
			color: var(--fg-muted);
		}

		.crumbs-row a:focus-visible {
			outline: 2px solid var(--lime-ink);
			outline-offset: 2px;
		}
	}

	@media (max-width: 26rem) {
		.topbar-inner {
			padding-inline-start: var(--space-12);
		}

		.cta {
			padding-inline: 0.625rem;
		}
	}

	/* The buttons keep their size; the crumbs give way first. */
	.cta,
	.menu {
		flex: none;
	}

	.menu {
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

	.menu:hover {
		background: var(--fg);
		color: #000;
	}

	.wordmark:focus-visible,
	.menu:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}
</style>
