<script lang="ts">
	import { href, m } from '$lib/i18n';
	import { LIFTS, ONE_REP_MAX_PATH, type Lift } from './lifts';

	/**
	 * The "By lift" row that links the One rep max calculator and its Lift
	 * variants to each other, with the page the reader is on selected.
	 */
	let { current }: { current?: Lift['slug'] } = $props();

	const links = $derived([
		{ slug: undefined, short: m().oneRepMax.allLifts, path: href(ONE_REP_MAX_PATH) },
		...LIFTS.map((l) => ({ slug: l.slug, short: m().lifts[l.slug].short, path: href(l.path) }))
	]);
</script>

<nav class="by-lift" aria-labelledby="by-lift-label">
	<span class="label" id="by-lift-label">{m().oneRepMax.byLift}</span>
	<ul>
		{#each links as link (link.path)}
			<li>
				<a href={link.path} aria-current={link.slug === current ? 'page' : undefined}>{link.short}</a
				>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.by-lift {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: var(--space-12) var(--space-16);
		margin-top: var(--space-32);
	}

	.label {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-8);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: inline-flex;
		align-items: center;
		height: 2.5rem;
		padding: 0 var(--space-20);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-round);
		color: var(--fg);
		font-size: var(--font-size-150);
		text-decoration: none;
		transition:
			border-color var(--duration-fast) var(--ease-out),
			background-color var(--duration-fast) var(--ease-out);
	}

	a:hover {
		border-color: var(--fg-muted);
	}

	a[aria-current='page'] {
		border-color: var(--lime-ink);
		box-shadow: inset 0 0 0 1px var(--lime-ink);
		background: var(--lime-soft);
	}

	a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}
</style>
