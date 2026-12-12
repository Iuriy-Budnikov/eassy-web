<script lang="ts">
	import type { PageDates } from '$lib/server/dates';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { termPath } from '$lib/glossary';
	import { fill, href, lang, LANGUAGES, m } from '$lib/i18n';
	import { resolveLink } from '$lib/links';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { guidePath, type Guide } from '.';

	/**
	 * A Guide (GLOSSARY.md): an idea explained in depth, in sections, with
	 * questions, its sources, the terms it covers and the tools, Feature
	 * landings and Exercise pages it relates to. Article and FAQPage JSON-LD.
	 */
	let { guide: g, dates = {} }: { guide: Guide; dates?: PageDates } = $props();

	const t = $derived(m().guides);
	const path = $derived(href(guidePath(g.id)));
	const links = $derived(g.links.map(resolveLink));
	const plain = (html: string) => html.replace(/<[^>]+>/g, '');

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Article',
			...dates,
			headline: g.title,
			description: g.description,
			inLanguage: LANGUAGES[lang()].tag,
			url: absolute(path),
			author: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) },
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) },
			citation: g.sources.map(plain)
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: g.faq.map((f) => ({
				'@type': 'Question',
				name: f.q,
				acceptedAnswer: { '@type': 'Answer', text: f.a }
			}))
		}
	]);
</script>

<SearchPage
	title={fill(t.meta.title, { title: g.title })}
	description={g.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/guides') },
		{ name: g.title, path }
	]}
	{jsonLd}
	reload
	placement="guide"
>
	<article>
		<p class="eyebrow">{t.eyebrow}</p>
		<h1 class="h-xl">{g.title}</h1>
		<p class="lead">{g.lead}</p>

		{#each g.sections as s, i (i)}
			<section>
				<h2 class="h-section">{s.heading}</h2>
				{#each s.paragraphs as p, j (j)}
					<p class="intro">{p}</p>
				{/each}
				{#if s.list}
					<ul>
						{#each s.list as item, j (j)}
							<li>{item}</li>
						{/each}
					</ul>
				{/if}
			</section>
		{/each}

		{#if links.length}
			<h2 class="h-section">{m().glossary.seeAlso}</h2>
			<ul class="links">
				{#each links as l (l.path)}
					<li><a class="link" href={l.path}>{l.name}</a></li>
				{/each}
			</ul>
		{/if}
	</article>

	<div class="faq">
		<Questions items={g.faq} />
	</div>

	<article class="after">
		{#if g.terms.length}
			<h2 class="h-section">{t.terms}</h2>
			<ul class="terms">
				{#each g.terms as term (term.id)}
					<li><a href={href(termPath(term.id))}>{term.term}</a></li>
				{/each}
			</ul>
		{/if}

		{#if g.sources.length}
			<h2 class="h-section">{t.sources}</h2>
			<ol class="sources">
				{#each g.sources as source, i (i)}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<li>{@html source}</li>
				{/each}
			</ol>
		{/if}

		<p class="all"><a class="split sm" href={href('/guides')}><span class="split-text"><Roll text={t.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a></p>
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
		margin: 0;
	}

	section .h-section,
	article > .h-section {
		margin: clamp(3rem, 6vw, 4.5rem) 0 var(--space-20);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.intro {
		margin: 0 0 var(--space-20);
		line-height: 1.6;
		color: var(--fg-muted);
	}

	section ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		margin: 0 0 var(--space-20);
		padding: 0 0 0 1.2em;
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.links,
	.terms {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-12) var(--space-24);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.terms a {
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

	.terms a:hover {
		border-color: var(--fill-20);
		background: var(--fill-20);
	}

	/* The page column's full width: Questions sets its heading beside the
	   questions when there's room. */
	.faq {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}

	.sources {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		margin: 0;
		padding: 0 0 0 1.4em;
		font-size: var(--font-size-150);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.all {
		margin: clamp(3rem, 6vw, 4.5rem) 0 0;
	}
</style>
