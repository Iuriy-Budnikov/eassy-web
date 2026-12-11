<script lang="ts">
	import { fill, href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	import ExerciseGrid from './ExerciseGrid.svelte';

	/**
	 * A Muscle or Equipment hub (GLOSSARY.md): a heading, its exercises as
	 * cards, most popular first, and in English the exercises that aren't
	 * indexed as a plain list, so every Exercise page is reachable from a hub.
	 */
	let {
		title,
		lead,
		more,
		key,
		placement,
		items: exercises,
		english,
		guide,
		parent,
		links = []
	}: {
		title: string;
		lead: string;
		more: string;
		/** The hub's English path. */
		key: string;
		placement: string;
		items: { slug: string; name: string }[];
		english: { slug: string; name: string }[];
		/** The "best <muscle> exercises" Guide, on a Muscle hub. */
		guide?: { slug: string; title: string };
		/** The hub above this one, for a muscle × equipment hub. */
		parent?: { name: string; key: string };
		/** Related hubs to list under a heading, by English path. */
		links?: { heading: string; items: { key: string; title: string }[] }[];
	} = $props();

	const t = $derived(m().exercises);
	const path = $derived(href(key));
	const items = $derived(exercises.map((e) => ({ ...e, path: href(`/exercises/${e.slug}`) })));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: title,
			numberOfItems: items.length,
			itemListElement: items.map((e, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: e.name,
				url: absolute(e.path)
			}))
		}
	]);
</script>

<SearchPage
	title={fill(t.muscle.meta.title, { title })}
	description={fill(t.muscle.meta.description, { title })}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/exercises') },
		...(parent ? [{ name: parent.name, path: href(parent.key) }] : []),
		{ name: title, path }
	]}
	{jsonLd}
	reload
	{placement}
>
	<header class="hero">
		<h1 class="h-xl">{title}</h1>
		<p class="lead">{lead}</p>
	</header>

	{#if guide}
		<p class="guide"><a class="link" href={href(`/guides/${guide.slug}`)}>{guide.title}</a></p>
	{/if}

	{#each links as group (group.heading)}
		{#if group.items.length}
			<nav class="related" aria-label={group.heading}>
				<h2 class="h-section">{group.heading}</h2>
				<ul>
					{#each group.items as l (l.key)}
						<li><a href={href(l.key)}>{l.title}</a></li>
					{/each}
				</ul>
			</nav>
		{/if}
	{/each}

	<ExerciseGrid {items} />

	{#if english.length}
		<section class="more" aria-labelledby="more-title">
			<h2 class="h-section" id="more-title">{more}</h2>
			<ul>
				{#each english as e (e.slug)}
					<li><a href={href(`/exercises/${e.slug}`)}>{e.name}</a></li>
				{/each}
			</ul>
		</section>
	{/if}

	<p class="all">
		<a class="link" href={href('/exercises')}>{t.all}</a>
	</p>
</SearchPage>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-20);
		max-width: var(--width-copy);
		margin: 0 auto clamp(2.5rem, 5vw, 4rem);
		text-align: center;
	}

	.lead {
		max-width: 40rem;
	}

	.related {
		max-width: 64rem;
		margin: 0 auto clamp(2.5rem, 5vw, 3.5rem);
	}

	.related .h-section {
		margin: 0 0 var(--space-16);
		font-size: clamp(1.25rem, 2vw, 1.5rem);
	}

	.related ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.related a {
		display: block;
		padding: 0.45em 1em;
		border-radius: var(--radius-round);
		background: var(--surface);
		color: var(--fg);
		text-decoration: none;
	}

	.related a:hover {
		background: var(--lime-ink);
		color: #000;
	}

	.guide {
		margin: calc(-1 * var(--space-24)) 0 clamp(2.5rem, 5vw, 4rem);
		text-align: center;
	}

	.more {
		max-width: 64rem;
		margin: clamp(4rem, 8vw, 6rem) auto 0;
	}

	.more .h-section {
		margin: 0 0 var(--space-24);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.more ul {
		columns: 3 14rem;
		gap: var(--space-24);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.more li {
		break-inside: avoid;
		padding: var(--space-4) 0;
	}

	.more a {
		color: var(--fg-muted);
		text-decoration: none;
	}

	.more a:hover {
		color: var(--fg);
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.all {
		margin: clamp(3.5rem, 7vw, 5.5rem) 0 0;
		text-align: center;
	}
</style>
