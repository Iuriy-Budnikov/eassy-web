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
	description="Free calculators for lifters: estimate your one rep max, plan your training weights and work out the plates to load. No sign-up."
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
			<li class="tile">
				<a class="main" href={tool.path}>
					<h2>{tool.name}</h2>
					<p>{tool.summary}</p>
				</a>
				{#if tool.variants}
					<ul class="variants" aria-label="{tool.name} by lift">
						{#each tool.variants as v (v.path)}
							<li><a href={v.path}>{v.name}</a></li>
						{/each}
					</ul>
				{/if}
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
		display: flex;
		flex-direction: column;
		height: 100%;
		transition: background-color var(--duration-fast) var(--ease-out);
	}

	.tile:has(.main:hover) {
		background: var(--border);
	}

	.main {
		display: block;
		flex: 1;
		padding: var(--space-32) var(--space-32) var(--space-20);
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
		padding: 0 var(--space-32) var(--space-32);
		list-style: none;
	}

	.variants a {
		display: inline-flex;
		align-items: center;
		height: 2rem;
		padding: 0 var(--space-16);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-round);
		color: var(--fg);
		font-size: var(--font-size-150);
		text-decoration: none;
	}

	.variants a:hover {
		border-color: var(--fg-muted);
	}

	h2 {
		margin: 0 0 var(--space-8);
		font-size: var(--type-tile);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
	}

	.main p {
		margin: 0;
		color: var(--fg-muted);
	}
</style>
