<script lang="ts">
	import ExerciseGrid from '$lib/exercises/ExerciseGrid.svelte';
	import { MUSCLES, musclePath } from '$lib/exercises';
	import { GROUPS, groupPath } from '$lib/exercises/equipment';
	import { href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/*
	 * The /exercises/ hub: the Muscle and Equipment hubs, then every indexed Exercise page,
	 * most popular first, as a card with the app's image, the exercise's
	 * name and its main muscle.
	 */
	let { data } = $props();

	const t = $derived(m().exercises);
	const items = $derived(data.items.map((e) => ({ ...e, path: href(`/exercises/${e.slug}`) })));
	const muscles = $derived(
		MUSCLES.map((muscle) => ({ path: href(musclePath(muscle)), title: t.muscle.titles[muscle] }))
	);

	const groups = $derived(
		GROUPS.map((g) => ({ path: href(groupPath(g)), title: t.equipment.titles[g] }))
	);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: t.hub.heading.replace(/[.。]$/, ''),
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
	title={t.hub.title}
	description={t.hub.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/exercises') }
	]}
	{jsonLd}
	reload
	placement="exercises-hub"
>
	<header class="hero">
		<h1 class="h-xl">{t.hub.heading}</h1>
		<p class="lead">{t.hub.lead}</p>
	</header>

	<nav class="muscles" aria-labelledby="muscles-title">
		<h2 class="h-section" id="muscles-title">{t.muscle.by}</h2>
		<ul>
			{#each muscles as muscle (muscle.path)}
				<li><a href={muscle.path}>{muscle.title}</a></li>
			{/each}
		</ul>
	</nav>

	<nav class="muscles" aria-labelledby="equipment-title">
		<h2 class="h-section" id="equipment-title">{t.equipment.by}</h2>
		<ul>
			{#each groups as group (group.path)}
				<li><a href={group.path}>{group.title}</a></li>
			{/each}
		</ul>
	</nav>

	<ExerciseGrid {items} />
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

	.muscles {
		max-width: 64rem;
		margin: 0 auto clamp(3rem, 6vw, 4.5rem);
	}

	.muscles .h-section {
		margin: 0 0 var(--space-20);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.muscles ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.muscles a {
		display: block;
		padding: 0.625em 1em;
		border: 1px solid var(--hairline-strong);
		border-radius: var(--radius-round);
		color: var(--fg);
		font-weight: var(--weight-semibold);
		transition:
			background-color var(--duration-hover),
			border-color var(--duration-hover);
		font-size: var(--font-size-150);
		text-decoration: none;
	}

	.muscles a:hover {
		border-color: var(--fill-20);
		background: var(--fill-20);
	}
</style>
