<script lang="ts">
	import { termPath } from '$lib/glossary';
	import { href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/* The /glossary/ hub: every Term page, alphabetical, with its definition. */
	let { data } = $props();

	const g = $derived(m().glossary);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'DefinedTermSet',
			name: g.hub.heading.replace(/[.。]$/, ''),
			url: absolute(href('/glossary')),
			hasDefinedTerm: data.terms.map((t) => ({
				'@type': 'DefinedTerm',
				name: t.term,
				description: t.short,
				url: absolute(href(termPath(t.id)))
			}))
		}
	]);
</script>

<SearchPage
	title={g.hub.title}
	description={g.hub.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: g.hub.crumb, path: href('/glossary') }
	]}
	{jsonLd}
	reload
	placement="glossary-hub"
>
	<header class="hero">
		<h1 class="h-xl">{g.hub.heading}</h1>
		<p class="lead">{g.hub.lead}</p>
	</header>

	<dl>
		{#each data.terms as t (t.id)}
			<div>
				<dt><a href={href(termPath(t.id))}>{t.term}</a></dt>
				<dd>{t.short}</dd>
			</div>
		{/each}
	</dl>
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

	dl {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
		gap: var(--space-24) var(--space-40);
		max-width: 64rem;
		margin: 0 auto;
	}

	dt a {
		font-family: var(--font-display);
		font-size: var(--font-size-200, 1.25rem);
		font-weight: var(--weight-bold);
		color: var(--fg);
		text-decoration: none;
	}

	dt a:hover {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	dd {
		margin: var(--space-8) 0 0;
		line-height: 1.5;
		color: var(--fg-muted);
	}
</style>
