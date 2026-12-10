<script lang="ts">
	import { ALTERNATIVES, app, COMPARED, ROUNDUP_IDS, type CompetitorId } from '$lib/compare';
	import { fill, href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/*
	 * The /compare/ hub: every Comparison page that exists, as tiles, in the
	 * order of the competitor dataset, then the Alternatives pages and the
	 * Roundups.
	 */
	const t = $derived(m().compare);
	const items = $derived(
		COMPARED.map((id) => ({
			path: href(`/compare/${id}`),
			title: fill(t.hub.vs, { name: app(id).name })
		}))
	);

	const switching = $derived(
		(Object.keys(ALTERNATIVES) as CompetitorId[]).map((id) => ({
			path: href(`/alternatives/${id}`),
			title: fill(t.hub.alternativesTo, { name: app(id).name })
		}))
	);

	const best = $derived(
		ROUNDUP_IDS.map((id) => ({ path: href(`/best/${id}`), title: m().roundups.items[id].crumb }))
	);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			itemListElement: items.map((item, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: item.title,
				url: absolute(item.path)
			}))
		}
	]);
</script>

<SearchPage
	title={t.hub.title}
	description={t.hub.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/compare') }
	]}
	{jsonLd}
	placement="compare-hub"
>
	<header class="hero">
		<h1 class="h-xl">{t.hub.heading}</h1>
		<p class="lead">{t.hub.intro}</p>
	</header>

	<ul class="tiles">
		{#each items as item (item.path)}
			<li class="tile">
				<a href={item.path}>{item.title}<span aria-hidden="true"> ›</span></a>
			</li>
		{/each}
	</ul>

	<h2 class="h-section switch">{t.hub.alternatives}</h2>
	<ul class="tiles">
		{#each switching as item (item.path)}
			<li class="tile">
				<a href={item.path}>{item.title}<span aria-hidden="true"> ›</span></a>
			</li>
		{/each}
	</ul>

	<h2 class="h-section switch">{m().roundups.hub}</h2>
	<ul class="tiles">
		{#each best as item (item.path)}
			<li class="tile">
				<a href={item.path}>{item.title}<span aria-hidden="true"> ›</span></a>
			</li>
		{/each}
	</ul>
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

	.switch {
		margin: var(--section-gap) 0 clamp(2rem, 4vw, 3rem);
		text-align: center;
	}

	.tiles {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
		gap: var(--space-20);
		max-width: 64rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	.tiles a {
		display: block;
		padding: clamp(1.5rem, 3vw, 2.25rem);
		font-family: var(--font-display);
		font-size: clamp(1.375rem, 2.2vw, 1.75rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	.tiles a span {
		color: var(--lime-ink);
	}

	.tiles a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>
