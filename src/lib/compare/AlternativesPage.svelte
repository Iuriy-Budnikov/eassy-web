<script lang="ts">
	import { fill, href, lang, LANGUAGES, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import AppCard from './AppCard.svelte';
	import {
		ALTERNATIVES,
		datedDescription,
		app,
		lastChecked,
		listKey,
		longDate,
		say,
		sourceLink,
		type App,
		type CompetitorId,
		type Fact,
		type FactKey
	} from '.';

	/**
	 * An Alternatives page (GLOSSARY.md), for "<app> alternative" searches:
	 * why people switch from the app, each reason sourced, then four apps to
	 * try instead — eassy first, said plainly to be ours, and three others from
	 * the competitor dataset — with a few facts each and a link to the matching
	 * Comparison page. ItemList JSON-LD lists the four.
	 */
	let { id }: { id: CompetitorId } = $props();

	/** The facts on each card, as rows of the comparison table. */
	const SHOWN: FactKey[] = ['price', 'freePlan', 'appleWatch'];

	const t = $derived(m().alternatives);
	const tc = $derived(m().compare);
	const leaving = $derived(app(id));
	const options = $derived<App[]>([app('eassy'), ...ALTERNATIVES[id]!.map((o) => app(o))]);
	const path = $derived(href(`/alternatives/${id}`));
	const checkedIso = $derived(lastChecked(leaving, ...options));
	const date = $derived(longDate(checkedIso, LANGUAGES[lang()].tag));
	const name = $derived(leaving.name);

	const known = (f: Fact) => f.value !== 'Unknown' && f.source !== '';

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: fill(t.heading, { name }).replace(/[.。]$/, ''),
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: options.length,
			itemListElement: options.map((o, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: o.name,
				url: o.id === 'eassy' ? absolute(href('/')) : o.website
			}))
		}
	]);
</script>

<SearchPage
	dates={{ dateModified: checkedIso }}
	title={fill(t.meta.title, { name })}
	description={datedDescription(t.meta.description, { name, date })}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: tc.hub.crumb, path: href('/compare') },
		{ name: fill(t.crumb, { name }), path }
	]}
	{jsonLd}
	placement="alternatives-{id}"
>
	<header class="hero">
		<h1 class="h-xl">{fill(t.heading, { name })}</h1>
		<p class="lead">{fill(t.lead, { name })}</p>
		<p class="checked">{fill(tc.checked, { date })}</p>
	</header>

	<section class="why" aria-labelledby="why-title">
		<h2 class="h-section" id="why-title">{fill(t.why, { name })}</h2>
		<ul>
			{#each leaving.painPoints as f, i (f.value)}
				{#if known(f)}
					<li class="intro">
						{say(lang(), listKey(id, 'painPoints', i), f)}
						<a class="source" {...sourceLink(f.source)}>{tc.source}</a>
					</li>
				{/if}
			{/each}
		</ul>
	</section>

	<section class="options" aria-labelledby="options-title">
		<h2 class="h-section" id="options-title">{t.options}</h2>
		<p class="intro disclosure">{t.disclosure}</p>
		<ol>
			{#each options as o, n (o.id)}
				<AppCard app={o} rank={n + 1} facts={SHOWN} />
			{/each}
		</ol>
	</section>

	<p class="intro back">
		<a class="link" href={href(`/compare/${id}`)}>{fill(t.back, { name })}</a>
	</p>

	<section class="method" aria-labelledby="method-title">
		<h2 class="h-section" id="method-title">{tc.method.title}</h2>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p class="intro">{@html tc.method.body}</p>
	</section>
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
		max-width: 44rem;
	}

	.checked {
		margin: 0;
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	.why,
	.method {
		max-width: 44rem;
		margin-inline: auto;
	}

	.h-section {
		margin-bottom: var(--space-24);
		font-size: clamp(1.75rem, 3vw, 2.5rem);
	}

	.why ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		margin: 0;
		padding: 0 0 0 1.1em;
	}

	.options {
		max-width: 64rem;
		margin: var(--section-gap) auto 0;
	}

	.options .h-section,
	.disclosure {
		text-align: center;
	}

	.disclosure {
		max-width: 40rem;
		margin: 0 auto clamp(2rem, 4vw, 3rem);
	}

	ol {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-20);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.source {
		margin-inline-start: var(--space-4);
		font-size: var(--font-size-100);
		color: var(--fg-3);
		text-decoration: underline;
		text-underline-offset: 0.15em;
		white-space: nowrap;
	}

	.back {
		margin: var(--section-gap) 0 0;
		text-align: center;
	}

	.method {
		margin-top: var(--section-gap);
	}

	@media (max-width: 48rem) {
		ol {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
