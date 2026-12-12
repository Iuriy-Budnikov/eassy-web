<script lang="ts">
	import { fill, href, lang, LANGUAGES, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import AppCard from './AppCard.svelte';
	import { app, datedDescription, lastChecked, longDate, ROUNDUPS, type RoundupId } from '.';

	/**
	 * A Roundup (GLOSSARY.md): the apps for one need, ranked from the
	 * competitor dataset (./roundups.ts says why in that order), with the
	 * criteria they were judged on, when the facts were checked, eassy marked
	 * as ours, links to each Comparison page and to the matching Feature
	 * landing. ItemList JSON-LD lists the ranking.
	 */
	let { id }: { id: RoundupId } = $props();

	const t = $derived(m().roundups);
	const tc = $derived(m().compare);
	const item = $derived(t.items[id]);
	const roundup = $derived(ROUNDUPS[id]);
	const apps = $derived(roundup.apps.map((a) => app(a)));
	const path = $derived(href(`/best/${id}`));
	const checkedIso = $derived(lastChecked(...apps));
	const date = $derived(longDate(checkedIso, LANGUAGES[lang()].tag));
	const count = $derived(apps.length);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: item.heading.replace(/[.。]$/, ''),
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: count,
			itemListElement: apps.map((a, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: a.name,
				url: a.id === 'eassy' ? absolute(href('/')) : a.website
			}))
		}
	]);
</script>

<SearchPage
	dates={{ dateModified: checkedIso }}
	title={item.meta.title}
	description={datedDescription(item.meta.description, { date })}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: tc.hub.crumb, path: href('/compare') },
		{ name: item.crumb, path }
	]}
	{jsonLd}
	placement="best-{id}"
>
	<header class="hero">
		<h1 class="h-xl">{item.heading}</h1>
		<p class="lead">{fill(item.lead, { count })}</p>
		<p class="checked">{fill(tc.checked, { date })}</p>
	</header>

	<section class="judged" aria-labelledby="judged-title">
		<h2 class="h-section" id="judged-title">{t.judged}</h2>
		<ol>
			{#each item.criteria as c (c)}
				<li class="intro">{c}</li>
			{/each}
		</ol>
	</section>

	<section class="ranking" aria-labelledby="ranking-title">
		<h2 class="h-section" id="ranking-title">{t.ranking}</h2>
		<p class="intro disclosure">{t.disclosure}</p>
		<ol class="cards">
			{#each apps as a, n (a.id)}
				<AppCard app={a} rank={n + 1} facts={roundup.facts} />
			{/each}
		</ol>
	</section>

	<p class="intro landing">
		<a class="link" href={href(roundup.landing)}>{item.landing}</a>
	</p>

	<section class="method" aria-labelledby="method-title">
		<h2 class="h-section" id="method-title">{tc.method.title}</h2>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p class="intro">{@html fill(t.method, { date })}</p>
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

	.judged,
	.method {
		max-width: 44rem;
		margin-inline: auto;
	}

	.h-section {
		margin-bottom: var(--space-24);
		font-size: clamp(1.75rem, 3vw, 2.5rem);
	}

	.judged ol {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		margin: 0;
		padding: 0 0 0 1.4em;
	}

	.ranking {
		max-width: 64rem;
		margin: var(--section-gap) auto 0;
	}

	.ranking .h-section,
	.disclosure {
		text-align: center;
	}

	.disclosure {
		max-width: 40rem;
		margin: 0 auto clamp(2rem, 4vw, 3rem);
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-20);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.landing {
		margin: var(--section-gap) 0 0;
		text-align: center;
	}

	.method {
		margin-top: var(--section-gap);
	}

	@media (max-width: 48rem) {
		.cards {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
