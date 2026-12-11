<script lang="ts">
	import { featurePath, type FeatureId } from '$lib/features';
	import { fill, href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { termPath, type Term, type TermLink } from '.';

	/**
	 * A Term page (GLOSSARY.md): a short definition, how eassy uses the idea
	 * where it does, related terms, and the tools, Feature landings and
	 * Exercise pages it links to. DefinedTerm JSON-LD.
	 */
	let { term: t }: { term: Term } = $props();

	const g = $derived(m().glossary);
	const path = $derived(href(termPath(t.id)));

	const TOOL_PATHS: Record<string, string> = {
		oneRepMax: '/tools/one-rep-max-calculator',
		plates: '/tools/plate-calculator',
		warmUp: '/tools/warm-up-calculator',
		rpe: '/tools/rpe-chart',
		wilks: '/tools/wilks-calculator',
		dots: '/tools/dots-calculator',
		ipfGl: '/tools/ipf-gl-calculator'
	};

	/** A link's path and its name in the current language. */
	function resolve(l: TermLink): { path: string; name: string } {
		if (l.kind === 'tool') {
			const tools = m().tools as unknown as Record<string, { name: string }>;
			return { path: href(TOOL_PATHS[l.key]), name: tools[l.key].name };
		}
		if (l.kind === 'feature') {
			return { path: href(featurePath(l.key as FeatureId)), name: m().features[l.key as FeatureId].name };
		}
		if (l.kind === 'exercise') return { path: href(`/exercises/${l.key}`), name: l.name };
		return { path: href(l.key), name: m().exercises.hub.crumb };
	}

	const links = $derived(t.links.map(resolve));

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
	description={t.short}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: g.hub.crumb, path: href('/glossary') },
		{ name: t.term, path }
	]}
	{jsonLd}
	placement="glossary-term"
>
	<article>
		<p class="eyebrow">{g.hub.crumb}</p>
		<h1 class="h-xl">{t.term}</h1>
		<p class="lead">{t.short}</p>
		{#each t.body as paragraph, i (i)}
			<p class="intro">{paragraph}</p>
		{/each}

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

		<p class="all"><a class="link" href={href('/glossary')}>{g.all}</a></p>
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

	.all {
		margin: clamp(3rem, 6vw, 4.5rem) 0 0;
	}
</style>
