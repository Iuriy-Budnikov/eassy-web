<script lang="ts">
	import { guidePath } from '$lib/guides';
	import { href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/* The /guides/ hub: every Guide, with its description. */
	let { data } = $props();

	const t = $derived(m().guides);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: t.hub.heading.replace(/[.。]$/, ''),
			numberOfItems: data.guides.length,
			itemListElement: data.guides.map((g, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: g.title,
				url: absolute(href(guidePath(g.id)))
			}))
		}
	]);
</script>

<SearchPage
	title={t.hub.title}
	description={t.hub.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/guides') }
	]}
	{jsonLd}
	reload
	placement="guides-hub"
>
	<header class="hero">
		<h1 class="h-xl">{t.hub.heading}</h1>
		<p class="lead">{t.hub.lead}</p>
	</header>

	<ul class="guides">
		{#each data.guides as g (g.id)}
			<li class="tile">
				<a href={href(guidePath(g.id))}>
					<h2>{g.title}</h2>
					<p>{g.description}</p>
				</a>
			</li>
		{/each}
	</ul>

	<h2 class="h-section by">{t.byMuscle}</h2>
	<ul class="muscles">
		{#each data.muscles as g (g.slug)}
			<li><a href={href(`/guides/${g.slug}`)}>{g.title}</a></li>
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

	.guides {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
		gap: var(--space-20);
		max-width: 64rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	.guides a {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		height: 100%;
		padding: clamp(1.5rem, 3vw, 2.25rem);
		color: var(--fg);
		text-decoration: none;
	}

	h2 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 2vw, 1.5rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.01em;
	}

	.guides a:hover h2 {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.by {
		max-width: 64rem;
		margin: var(--section-gap) auto var(--space-24);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.muscles {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		max-width: 64rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	.muscles a {
		display: block;
		padding: 0.45em 1em;
		border-radius: var(--radius-round);
		background: var(--surface);
		color: var(--fg);
		text-decoration: none;
	}

	.muscles a:hover {
		background: var(--lime-ink);
		color: #000;
	}

	p {
		margin: 0;
		line-height: 1.5;
		color: var(--fg-muted);
	}
</style>
