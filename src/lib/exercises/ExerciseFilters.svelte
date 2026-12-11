<script lang="ts">
	import { captureFilterUsed } from '$lib/analytics';
	import { lookup } from '$lib/i18n';
	import { highlight } from '$lib/ui/highlight';

	import type { ExerciseFilter } from './filter';

	/**
	 * The muscle and equipment filters, as Flatstudio's "Categories — Everything"
	 * on its cases: a grey label, then a pill naming the choice that opens a
	 * menu of links to the hubs. Native disclosures, so they work without
	 * JavaScript; with it, a click outside or Escape closes them.
	 */
	let { filters }: { filters: ExerciseFilter[] } = $props();

	let root: HTMLElement;

	function close(except?: Element) {
		for (const d of root.querySelectorAll('details[open]')) if (d !== except) d.removeAttribute('open');
	}

	/** Reports the hub a filter's link leads to, by its English path. */
	const picked = (filter: string, path: string) => () => captureFilterUsed(filter, lookup(path)?.key ?? path);

	function outside(event: MouseEvent) {
		if (!root.contains(event.target as Node)) close();
	}

	function escape(event: KeyboardEvent) {
		if (event.key !== 'Escape') return;
		const open = root.querySelector<HTMLDetailsElement>('details[open]');
		if (!open) return;
		open.removeAttribute('open');
		open.querySelector('summary')?.focus();
	}
</script>

<svelte:document onclick={outside} onkeydown={escape} />

<div class="filters" bind:this={root}>
	{#each filters as f (f.id)}
		{#if f.options.length}
			{@const current = f.options.find((o) => o.current)}
			<details class="filter" ontoggle={(e) => e.currentTarget.open && close(e.currentTarget)}>
				<!-- No focus on a click, so no ring: only the keyboard shows it. -->
				<summary onmousedown={(e) => e.preventDefault()}>
					<span class="label">{f.label} —</span>
					<span class="value"
						>{current?.name ?? f.any.name}<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"
							><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg
						></span
					>
				</summary>
				<ul class="menu" class:wide={f.options.length > 8} use:highlight={'a'}>
					<li style:--i={0}><a href={f.any.path} onclick={picked(f.id, f.any.path)} aria-current={current ? undefined : 'page'}>{f.any.name}</a></li>
					{#each f.options as o, i (o.path)}
						<li style:--i={i + 1}><a href={o.path} onclick={picked(f.id, o.path)} aria-current={o.current ? 'page' : undefined}>{o.name}</a></li>
					{/each}
				</ul>
			</details>
		{/if}
	{/each}
</div>

<style>
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-12) var(--space-24);
	}

	.filter {
		position: relative;
	}

	summary {
		display: inline-flex;
		align-items: center;
		gap: var(--space-8);
		list-style: none;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:focus-visible {
		outline: none;
	}

	summary:focus-visible .value {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.label {
		color: var(--fg-muted);
		font-size: var(--font-size-150);
		font-weight: var(--weight-medium);
	}

	.value {
		display: inline-flex;
		align-items: center;
		gap: var(--space-8);
		padding: 0.625rem 0.875rem 0.625rem 1rem;
		border-radius: var(--radius-plate);
		background: var(--fill-10);
		color: var(--fg);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		line-height: 1.1;
		transition: background-color var(--duration-hover);
	}

	summary:hover .value,
	.filter[open] .value {
		background: var(--fill-20);
	}

	.value svg {
		transition: transform 0.3s var(--ease-out);
	}

	.filter[open] .value svg {
		transform: rotate(180deg);
	}

	.menu {
		--hl-bg: var(--fill-20);
		position: absolute;
		top: calc(100% + var(--space-8));
		left: 0;
		z-index: 30;
		display: grid;
		gap: 0.125rem;
		box-sizing: border-box;
		width: max-content;
		max-width: calc(100vw - 2 * var(--gutter));
		max-height: min(70vh, 34rem);
		margin: 0;
		padding: var(--space-8);
		overflow: auto;
		overscroll-behavior: contain;
		scrollbar-width: none;
		border: 1px solid var(--hairline-strong);
		border-radius: 1.5rem;
		background: var(--p2);
		box-shadow: 0 1.5rem 3rem rgb(0 0 0 / 60%);
		list-style: none;
		/* Closed: shrunk a little toward the pill it drops from, and clear. */
		opacity: 0;
		transform: translateY(-0.5rem) scale(0.96);
		transform-origin: 1.5rem 0;
		transition:
			opacity 0.18s var(--ease-out),
			transform 0.25s var(--ease-out);
	}

	/* Keeps the menu laid out while it animates shut (as the FAQ does). */
	.filter::details-content {
		transition: content-visibility 0.25s allow-discrete;
	}

	.filter[open] .menu {
		opacity: 1;
		transform: none;
		transition:
			opacity 0.2s var(--ease-out),
			transform 0.45s var(--ease-out);
	}

	@starting-style {
		.filter[open] .menu {
			opacity: 0;
			transform: translateY(-0.5rem) scale(0.96);
		}
	}

	/* The items follow the menu in, one after another, and leave together. */
	.menu li {
		opacity: 0;
		transform: translateY(0.375rem);
		transition:
			opacity 0.15s var(--ease-out),
			transform 0.2s var(--ease-out);
	}

	.filter[open] .menu li {
		opacity: 1;
		transform: none;
		transition:
			opacity 0.3s var(--ease-out),
			transform 0.45s var(--ease-out);
		transition-delay: calc(0.04s + var(--i) * 0.018s);
	}

	@starting-style {
		.filter[open] .menu li {
			opacity: 0;
			transform: translateY(0.375rem);
		}
	}

	@media (min-width: 48rem) {
		.menu.wide {
			grid-template-columns: repeat(2, minmax(11rem, auto));
		}
	}

	/* A phone: the menu spans the row of filters, two columns when long. */
	@media (max-width: 47.9375rem) {
		.filters {
			position: relative;
		}

		.filter {
			position: static;
		}

		.menu {
			right: 0;
			width: auto;
			max-width: none;
			max-height: min(60dvh, 34rem);
			transform-origin: 2rem 0;
		}

		.menu.wide {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.menu a {
			padding: 0.625rem 0.75rem;
		}
	}


	.menu a {
		display: block;
		padding: 0.625rem 0.875rem;
		border-radius: var(--radius-plate);
		color: var(--fg-muted);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		text-decoration: none;
		transition: color var(--duration-hover);
	}

	.menu a:hover,
	.menu a:focus-visible {
		color: var(--fg);
	}

	.menu a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: -2px;
	}

	.menu a[aria-current] {
		color: var(--lime-ink);
	}

	@media (prefers-reduced-motion: reduce) {
		.menu,
		.menu li,
		.filter[open] .menu,
		.filter[open] .menu li,
		.filter::details-content {
			transition: none;
		}
	}
</style>
