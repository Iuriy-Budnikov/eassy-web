<script lang="ts">
	import ExerciseGrid from '$lib/exercises/ExerciseGrid.svelte';
	import { musclePath } from '$lib/exercises';
	import { fill, href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/*
	 * A Muscle hub (GLOSSARY.md): the exercises whose main muscle this is,
	 * most popular first. The English one also lists the exercises that
	 * aren't indexed, so every Exercise page is reachable from a hub.
	 */
	let { data } = $props();

	const t = $derived(m().exercises);
	const title = $derived(t.muscle.titles[data.muscle as keyof typeof t.muscle.titles]);
	const path = $derived(href(musclePath(data.muscle)));
	const items = $derived(data.items.map((e) => ({ ...e, path: href(`/exercises/${e.slug}`) })));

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

{#key data.muscle}
	<SearchPage
		title={fill(t.muscle.meta.title, { title })}
		description={fill(t.muscle.meta.description, { title })}
		crumbs={[
			{ name: m().common.home, path: href('/') },
			{ name: t.hub.crumb, path: href('/exercises') },
			{ name: title, path }
		]}
		{jsonLd}
		placement="exercises-muscle"
	>
		<header class="hero">
			<h1 class="h-xl">{title}</h1>
			<p class="lead">{t.muscle.lead}</p>
		</header>

		<ExerciseGrid {items} />

		{#if data.english.length}
			<section class="more" aria-labelledby="more-title">
				<h2 class="h-section" id="more-title">{t.muscle.more}</h2>
				<ul>
					{#each data.english as e (e.slug)}
						<li><a href={href(`/exercises/${e.slug}`)}>{e.name}</a></li>
					{/each}
				</ul>
			</section>
		{/if}

		<p class="all">
			<a class="link" href={href('/exercises')}>{t.all}</a>
		</p>
	</SearchPage>
{/key}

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
