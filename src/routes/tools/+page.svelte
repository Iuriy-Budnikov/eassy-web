<script lang="ts">
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { TOOLS } from '$lib/tools';

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			itemListElement: TOOLS.map((t, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: t.name,
				url: absolute(t.path)
			}))
		}
	];
</script>

<SearchPage
	title="Free strength training calculators — eassy"
	description="Free calculators for lifters: estimate your one rep max and plan your training weights. No sign-up."
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Tools', path: '/tools' }
	]}
	{jsonLd}
	placement="tools-hub"
>
	<h1 class="h-section">Tools for lifters.</h1>
	<p class="intro">Free calculators for planning your training. No sign-up, nothing to install.</p>

	<ul class="tools">
		{#each TOOLS as tool (tool.path)}
			<li>
				<a class="tile" href={tool.path}>
					<h2>{tool.name}</h2>
					<p>{tool.summary}</p>
				</a>
			</li>
		{/each}
	</ul>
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
		display: block;
		height: 100%;
		padding: var(--space-32);
		color: var(--fg);
		text-decoration: none;
		transition: background-color var(--duration-fast) var(--ease-out);
	}

	.tile:hover {
		background: var(--border);
	}

	.tile:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	h2 {
		margin: 0 0 var(--space-8);
		font-size: var(--type-tile);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
	}

	.tile p {
		margin: 0;
		color: var(--fg-muted);
	}
</style>
