<script lang="ts">
	import { seeMore } from '$lib/ui/see-more';
	import TermLinks from '$lib/glossary/TermLinks.svelte';
	import { fill, href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { TOOLS } from '$lib/tools';

	const t = $derived(m().tools);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			itemListElement: TOOLS.map((tool, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: t[tool.id].name,
				url: absolute(href(tool.path))
			}))
		}
	]);
</script>

<SearchPage
	title={t.title}
	description={t.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.crumb, path: href('/tools') }
	]}
	{jsonLd}
	placement="tools-hub"
>
	<h1 class="h-section">{t.heading}</h1>
	<p class="intro">{t.intro}</p>

	<ul class="tools" use:seeMore={{ items: '.main', label: m().common.seeMore }}>
		{#each TOOLS as tool (tool.path)}
			<li class="tile">
				<a class="main" href={href(tool.path)}>
					<h2>{t[tool.id].name}</h2>
					<p>{t[tool.id].summary}</p>
				</a>
				{#if tool.variants}
					<ul class="variants" aria-label={fill(t.byLift, { tool: t[tool.id].name })}>
						{#each tool.variants as v (v.path)}
							<li><a href={href(v.path)}>{m().lifts[v.slug as 'bench' | 'squat' | 'deadlift'].short}</a></li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ul>
	<TermLinks
		terms={[
			{ id: 'rpe', label: 'RPE' },
			{ id: 'rir', label: 'RIR' },
			{ id: 'wilks-score', label: 'Wilks' },
			{ id: 'dots-score', label: 'DOTS' },
			{ id: 'ipf-gl-points', label: 'IPF GL' }
		]}
	/>
</SearchPage>

<style>
	h1,
	.intro {
		max-width: var(--width-copy);
		margin-inline: auto;
		text-align: center;
	}

	h1 {
		margin-top: clamp(var(--space-32), 6vw, var(--space-80));
		margin-bottom: var(--space-16);
	}

	.tools {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
		gap: var(--space-16);
		max-width: 68rem;
		margin: var(--space-48) auto 0;
		padding: 0;
		list-style: none;
	}

	.tile {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.tile:has(.main:hover) {
		background: var(--fill-20);
	}

	.main {
		display: block;
		flex: 1;
		padding: var(--space-40) var(--space-40) var(--space-20);
		border-radius: inherit;
		color: var(--fg);
		text-decoration: none;
	}

	a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	.variants {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		margin: 0;
		padding: 0 var(--space-40) var(--space-40);
		list-style: none;
	}

	.variants a {
		display: inline-flex;
		align-items: center;
		height: 2rem;
		padding: 0 var(--space-16);
		border: 1px solid var(--hairline-strong);
		border-radius: var(--radius-round);
		color: var(--fg);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		text-decoration: none;
		transition:
			background-color var(--duration-hover),
			color var(--duration-hover);
	}

	.variants a:hover {
		border-color: var(--fg);
		background: var(--fg);
		color: #000;
	}

	h2 {
		margin: 0 0 var(--space-8);
		font-size: var(--type-tile);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
	}

	.main p {
		margin: 0;
		color: var(--fg-muted);
	}
</style>
