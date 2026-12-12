<script lang="ts">
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { guidePath } from '$lib/guides';
	import { fill, fit, href, m } from '$lib/i18n';
	import { resolveLink } from '$lib/links';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { termPath, type Term } from '.';

	/**
	 * A Term page (GLOSSARY.md): a short definition, how eassy uses the idea
	 * where it does, related terms, and the tools, Feature landings and
	 * Exercise pages it links to. DefinedTerm JSON-LD.
	 */
	let { term: t }: { term: Term } = $props();

	const g = $derived(m().glossary);
	const path = $derived(href(termPath(t.id)));

	const links = $derived(t.links.map(resolveLink));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'DefinedTerm',
			name: t.term,
			description: t.short,
			url: absolute(path),
			inDefinedTermSet: absolute(href('/glossary'))
		}
	]);
</script>

<SearchPage
	title={fill(g.meta.title, { term: t.term })}
	description={fit(g.meta.descriptions, { short: t.short }, 160)}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: g.hub.crumb, path: href('/glossary') },
		{ name: t.term, path }
	]}
	{jsonLd}
	reload
	placement="glossary-term"
>
	<article>
		<p class="eyebrow">{g.hub.crumb}</p>
		<h1 class="h-xl">{t.term}</h1>
		<p class="lead">{t.short}</p>
		{#each t.body as paragraph, i (i)}
			<p class="intro">{paragraph}</p>
		{/each}

		{#if t.guide}
			<p class="guide">
				<a class="link" href={href(guidePath(t.guide.id))}>{fill(g.guide, { title: t.guide.title })}</a>
			</p>
		{/if}

		{#if links.length}
			<h2 class="h-section">{g.seeAlso}</h2>
			<ul class="links">
				{#each links as l (l.path)}
					<li><a class="link" href={l.path}>{l.name}</a></li>
				{/each}
			</ul>
		{/if}

		{#if t.related.length}
			<h2 class="h-section">{g.related}</h2>
			<ul class="related">
				{#each t.related as r (r.id)}
					<li><a href={href(termPath(r.id))}>{r.term}</a></li>
				{/each}
			</ul>
		{/if}

		<p class="all"><a class="split sm" href={href('/glossary')}><span class="split-text"><Roll text={g.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a></p>
	</article>
</SearchPage>

<style>
	article {
		max-width: 44rem;
		margin: 0 auto;
	}

	h1 {
		margin: var(--space-12) 0 var(--space-24);
	}

	.lead {
		margin: 0 0 var(--space-32);
	}

	.intro {
		margin: 0 0 var(--space-20);
		line-height: 1.6;
		color: var(--fg-muted);
	}

	.guide {
		margin: var(--space-32) 0 0;
		font-size: var(--type-intro);
	}

	.h-section {
		margin: clamp(3rem, 6vw, 4.5rem) 0 var(--space-20);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.links,
	.related {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-12) var(--space-24);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.related a {
		display: block;
		padding: 0.625em 1em;
		border: 1px solid var(--hairline-strong);
		border-radius: var(--radius-round);
		color: var(--fg);
		font-weight: var(--weight-semibold);
		transition:
			background-color var(--duration-hover),
			border-color var(--duration-hover);
		text-decoration: none;
	}

	.related a:hover {
		border-color: var(--fill-20);
		background: var(--fill-20);
	}

	.all {
		margin: clamp(3rem, 6vw, 4.5rem) 0 0;
	}
</style>
