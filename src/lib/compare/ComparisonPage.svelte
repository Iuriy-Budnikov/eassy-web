<script lang="ts">
	import { fill, fitTitle, href, lang, LANGUAGES, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import {
		ALTERNATIVES,
		datedDescription,
		app,
		longDate,
		factKey,
		FACT_KEYS,
		lastChecked,
		listKey,
		say,
		sourceLink,
		type CompetitorId,
		type Fact
	} from '.';

	/**
	 * A Comparison page (GLOSSARY.md): eassy and one competitor side by side,
	 * from the competitor dataset. Factual and sourced: every cell links to the
	 * page that states it, the page shows when the facts were checked, and it
	 * says where the competitor is stronger. No competitor logos.
	 */
	let { id }: { id: CompetitorId } = $props();

	const t = $derived(m().compare);
	const them = $derived(app(id));
	const us = app('eassy');
	const path = $derived(href(`/compare/${id}`));
	const checkedIso = $derived(lastChecked(us, them));
	const date = $derived(longDate(checkedIso, LANGUAGES[lang()].tag));
	const name = $derived(them.name);

	const rows = $derived(
		FACT_KEYS.map((key) => ({
			key,
			label: t.rows[key],
			cells: [us, them].map((a) => ({ app: a, fact: a.facts[key], text: say(lang(), factKey(a.id, key), a.facts[key]) }))
		}))
	);

	const known = (f: Fact) => f.value !== 'Unknown' && f.source !== '';

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'WebPage',
			name: fill(t.heading, { name }),
			description: fill(t.meta.description, { name, date }),
			url: absolute(path),
			dateModified: checkedIso,
			inLanguage: LANGUAGES[lang()].tag,
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) }
		}
	]);
</script>

<SearchPage
	dates={{ dateModified: checkedIso }}
	title={fitTitle(t.meta.title, { name })}
	description={datedDescription(t.meta.description, { name, date })}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/compare') },
		{ name: fill(t.heading, { name }), path }
	]}
	{jsonLd}
	placement="compare-{id}"
>
	<header class="hero">
		<h1 class="h-xl">{fill(t.heading, { name })}</h1>
		<p class="lead">{t.lead}</p>
		<p class="checked">{fill(t.checked, { date })}</p>
	</header>

	<div class="scroll">
		<table>
			<caption class="visually-hidden">{fill(t.table, { name })}</caption>
			<thead>
				<tr>
					<td></td>
					<th scope="col" class="us">eassy</th>
					<th scope="col">{name}</th>
				</tr>
			</thead>
			<tbody>
				{#each rows as row (row.key)}
					<tr>
						<th scope="row">{row.label}</th>
						{#each row.cells as cell (cell.app.id)}
							<td class:us={cell.app.id === 'eassy'} data-app={cell.app.name}>
								{#if known(cell.fact)}
									{cell.text}
									<a
										class="source"
										{...sourceLink(cell.fact.source)}
										aria-label={fill(t.sourceFor, { app: cell.app.name, row: row.label })}
										>{t.source}</a
									>
								{:else}
									<span class="unknown">{fill(t.unknown, { name: cell.app.name })}</span>
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div class="lists">
		<section aria-labelledby="stronger-title">
			<h2 class="h-section" id="stronger-title">{fill(t.stronger, { name })}</h2>
			<ul>
				{#each them.strengths.filter(known) as f (f.value)}
					<li class="intro">
						{say(lang(), listKey(id, 'strengths', them.strengths.indexOf(f)), f)}
						<a class="source" {...sourceLink(f.source)}>{t.source}</a>
					</li>
				{/each}
			</ul>
		</section>
		<section aria-labelledby="different-title">
			<h2 class="h-section" id="different-title">{t.different}</h2>
			<ul>
				{#each us.strengths as f, i (f.value)}
					<li class="intro">
						{say(lang(), listKey('eassy', 'strengths', i), f)}
						<a class="source" {...sourceLink(f.source)}>{t.source}</a>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	{#if ALTERNATIVES[id]}
		<p class="intro alternatives">
			<a class="link" href={href(`/alternatives/${id}`)}>{fill(t.alternativesLink, { name })}</a>
		</p>
	{/if}

	<section class="method" aria-labelledby="method-title">
		<h2 class="h-section" id="method-title">{t.method.title}</h2>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p class="intro">{@html t.method.body}</p>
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

	.scroll {
		max-width: 64rem;
		margin-inline: auto;
		overflow-x: auto;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		table-layout: fixed;
		font-size: var(--type-intro);
		line-height: 1.45;
	}

	th,
	td {
		padding: var(--space-16) var(--space-16) var(--space-16) 0;
		border-bottom: 1px solid var(--border-strong);
		text-align: left;
		vertical-align: top;
	}

	thead th {
		font-family: var(--font-display);
		font-size: var(--font-size-350);
		font-weight: var(--weight-bold);
	}

	thead th.us {
		color: var(--lime-ink);
	}

	tbody th {
		width: 24%;
		font-weight: var(--weight-semibold);
	}

	tbody td {
		color: var(--fg-muted);
	}

	tbody td.us {
		color: var(--fg);
	}

	.source {
		margin-inline-start: var(--space-4);
		font-size: var(--font-size-100);
		color: var(--fg-3);
		text-decoration: underline;
		text-underline-offset: 0.15em;
		white-space: nowrap;
	}

	.source:hover {
		color: var(--fg);
	}

	.unknown {
		font-style: italic;
	}

	.lists {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(2rem, 5vw, 4rem);
		max-width: 64rem;
		margin: var(--section-gap) auto 0;
	}

	.lists .h-section,
	.method .h-section {
		margin-bottom: var(--space-24);
		font-size: clamp(1.75rem, 3vw, 2.5rem);
	}

	.lists ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.alternatives {
		margin: var(--section-gap) 0 0;
		text-align: center;
	}

	.method {
		max-width: 44rem;
		margin: var(--section-gap) auto 0;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (max-width: 48rem) {
		.lists {
			grid-template-columns: minmax(0, 1fr);
		}

		/* The row's label goes above its two cells. */
		table,
		tbody,
		tr {
			display: block;
		}

		thead {
			display: none;
		}

		tbody tr {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: var(--space-16);
			padding: var(--space-16) 0;
			border-bottom: 1px solid var(--border-strong);
		}

		tbody th {
			grid-column: 1 / -1;
			width: auto;
			padding: 0 0 var(--space-8);
			border: 0;
		}

		tbody td {
			padding: 0;
			border: 0;
		}

		tbody td::before {
			display: block;
			margin-bottom: var(--space-4);
			font-size: var(--font-size-100);
			font-weight: var(--weight-semibold);
			color: var(--fg-3);
			content: attr(data-app);
		}
	}
</style>
