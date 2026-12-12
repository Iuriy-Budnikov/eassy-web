<script lang="ts">
	import { fill, fit, href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	import { LIBRARY_PAGE, LIBRARY_PAGES, libraryPath } from '.';
	import ExerciseGrid from './ExerciseGrid.svelte';
	import ExercisesHead from './ExercisesHead.svelte';
	import type { ExerciseFilter } from './filter';

	/**
	 * A page of the Exercise library (GLOSSARY.md), after Flatstudio's cases
	 * page: the head with the muscle and equipment filters, then LIBRARY_PAGE
	 * exercises, most popular first, each a card with its main muscle. The
	 * library is split into pages, each its own URL (`/exercises`, then
	 * `/exercises/page/2`…): scrolling loads the next ones and moves the
	 * address along. For search engines every page has its own title,
	 * canonical, prev/next and list of exercises, and links to the others.
	 */
	let {
		n,
		items: all,
		filters
	}: {
		/** This page's number, from 1. */
		n: number;
		/** Every exercise in the library, most popular first. */
		items: { slug: string; name: string; muscle: string }[];
		filters: ExerciseFilter[];
	} = $props();

	const t = $derived(m().exercises);
	const items = $derived(
		all.map((e) => ({ slug: e.slug, name: e.name, badge: e.muscle, path: href(`/exercises/${e.slug}`) }))
	);
	const own = $derived(items.slice((n - 1) * LIBRARY_PAGE, n * LIBRARY_PAGE));
	const label = $derived(fill(t.hub.page, { n }));
	const pageHref = (k: number) => href(libraryPath(k));

	const title = $derived(n > 1 ? fill(t.hub.pageTitle, { n }) : t.hub.title);
	const description = $derived(
		fit(t.hub.descriptions.map((d) => (n > 1 ? `${label}. ${d}` : d)), {}, 160)
	);

	const crumbs = $derived([
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/exercises') },
		...(n > 1 ? [{ name: label, path: pageHref(n) }] : [])
	]);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: n > 1 ? title.replace(/ — eassy$/, '') : t.hub.title.split(':')[0].trim(),
			numberOfItems: own.length,
			itemListOrder: 'https://schema.org/ItemListOrderDescending',
			itemListElement: own.map((e, i) => ({
				'@type': 'ListItem',
				position: (n - 1) * LIBRARY_PAGE + i + 1,
				name: e.name,
				url: absolute(e.path)
			}))
		}
	]);
</script>

<svelte:head>
	{#if n > 1}<link rel="prev" href={absolute(pageHref(n - 1))} />{/if}
	{#if n < LIBRARY_PAGES}<link rel="next" href={absolute(pageHref(n + 1))} />{/if}
</svelte:head>

<SearchPage {title} {description} {crumbs} {jsonLd} reload placement="exercises-hub">
	<ExercisesHead title={t.hub.heading} lead={t.hub.lead} {filters} amp={n === 1} />

	{#if n > 1}
		<p class="previous">
			<a class="link back" href={pageHref(n - 1)} rel="prev">{t.hub.previous}</a>
		</p>
	{/if}

	<ExerciseGrid {items} perPage={LIBRARY_PAGE} first={n} pages={LIBRARY_PAGES} path={pageHref} next={t.hub.next} />

	<!-- Every page, for search engines and for anyone who reaches the end. -->
	<nav class="pages" aria-label={t.hub.crumb}>
		<ol>
			{#each { length: LIBRARY_PAGES } as _, i (i)}
				<li>
					<a href={pageHref(i + 1)} aria-current={i + 1 === n ? 'page' : undefined} aria-label={fill(t.hub.page, { n: i + 1 })}
						>{i + 1}</a
					>
				</li>
			{/each}
		</ol>
	</nav>
</SearchPage>

<style>
	.previous {
		margin: calc(-1 * var(--space-24)) 0 var(--space-40);
	}

	/* The arrow points back up the list. */
	.back::after {
		rotate: -90deg;
	}

	.pages {
		margin: clamp(3rem, 6vw, 4.5rem) 0 0;
		padding-top: var(--space-32);
		background: var(--dots);
		background-position: 0 0;
	}

	.pages ol {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.pages a {
		display: grid;
		place-items: center;
		min-width: 2.75rem;
		height: 2.75rem;
		padding: 0 0.5rem;
		box-sizing: border-box;
		border: 1px solid var(--hairline-strong);
		border-radius: var(--radius-plate);
		color: var(--fg-muted);
		font-weight: var(--weight-semibold);
		font-variant-numeric: tabular-nums;
		text-decoration: none;
		transition:
			background-color var(--duration-hover),
			border-color var(--duration-hover),
			color var(--duration-hover);
	}

	.pages a:hover {
		border-color: var(--fill-20);
		background: var(--fill-20);
		color: var(--fg);
	}

	.pages a[aria-current] {
		border-color: var(--lime-ink);
		color: var(--lime-ink);
	}

	.pages a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}
</style>
