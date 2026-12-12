<script lang="ts">
	import type { PageDates } from '$lib/server/dates';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { fill, fitTitle, href, m, plural } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { programPath, type Program } from '.';

	/**
	 * A Program page (GLOSSARY.md): one training program as facts — how to
	 * run the week, each day's exercises with sets and reps (linked to their
	 * Exercise pages), how to progress, questions and the program's source.
	 * ExercisePlan and FAQPage JSON-LD.
	 */
	let { program: p, dates = {} }: { program: Program; dates?: PageDates } = $props();

	const t = $derived(m().programs);
	const path = $derived(href(programPath(p.id)));
	const level = $derived(m().exercises.difficulty[p.level]);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ExercisePlan',
			...dates,
			name: p.title,
			description: p.description,
			url: absolute(path),
			activityFrequency: fill(plural(p.daysPerWeek, t.perWeek), { n: p.daysPerWeek }),
			...(p.author ? { author: { '@type': 'Person', name: p.author } } : {})
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: p.faq.map((f) => ({
				'@type': 'Question',
				name: f.q,
				acceptedAnswer: { '@type': 'Answer', text: f.a }
			}))
		}
	]);
</script>

<SearchPage
	title={fitTitle(t.meta.title, { title: p.title })}
	description={p.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/programs') },
		{ name: p.title, path }
	]}
	{jsonLd}
	reload
	placement="program"
>
	<header class="hero">
		<p class="eyebrow">{t.eyebrow}</p>
		<h1 class="h-xl">{p.title}</h1>
		<p class="lead">{p.lead}</p>
		<dl class="facts">
			<div>
				<dt>{t.days}</dt>
				<dd>{fill(plural(p.daysPerWeek, t.perWeek), { n: p.daysPerWeek })}</dd>
			</div>
			<div>
				<dt>{t.level}</dt>
				<dd>{level}</dd>
			</div>
			{#if p.author}
				<div>
					<dt>{t.author}</dt>
					<dd>{p.author}</dd>
				</div>
			{/if}
		</dl>
	</header>

	<section class="block" aria-labelledby="week-title">
		<h2 class="h-section" id="week-title">{t.week}</h2>
		<p class="intro">{p.schedule}</p>
	</section>

	<div class="days">
		{#each p.days as day, i (i)}
			<section class="tile day" aria-labelledby="day-{i}">
				<h3 id="day-{i}">{day.name}</h3>
				<table>
					<thead>
						<tr><th>{t.exercise}</th><th>{t.sets}</th></tr>
					</thead>
					<tbody>
						{#each day.exercises as x, j (j)}
							<tr>
								<td>
									<a href={href(`/exercises/${x.slug}`)}>{x.name}</a>
									{#if x.note}<span class="note">{x.note}</span>{/if}
								</td>
								<td class="sets">{x.sets}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</section>
		{/each}
	</div>

	<section class="block" aria-labelledby="progress-title">
		<h2 class="h-section" id="progress-title">{t.progress}</h2>
		{#each p.progression as para, i (i)}
			<p class="intro">{para}</p>
		{/each}
	</section>

	<div class="faq">
		<Questions items={p.faq} />
	</div>

	{#if p.source}
		<section class="block" aria-labelledby="source-title">
			<h2 class="h-section" id="source-title">{t.source}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="source">{@html p.source}</p>
		</section>
	{/if}

	<p class="all"><a class="split sm" href={href('/programs')}><span class="split-text"><Roll text={t.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a></p>
</SearchPage>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-20);
		max-width: var(--width-copy);
		margin: 0 auto;
		text-align: center;
	}

	.hero h1,
	.hero p {
		margin: 0;
	}

	.facts {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-16) var(--space-40);
		margin: var(--space-8) 0 0;
	}

	dt {
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-3);
	}

	dd {
		margin: var(--space-4) 0 0;
		color: var(--fg);
	}

	.block {
		max-width: 44rem;
		margin: clamp(3.5rem, 7vw, 5.5rem) auto 0;
	}

	.h-section {
		margin: 0 0 var(--space-20);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.intro {
		margin: 0 0 var(--space-20);
		line-height: 1.6;
		color: var(--fg-muted);
	}

	.days {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr));
		gap: var(--space-20);
		max-width: 52rem;
		margin: var(--space-40) auto 0;
	}

	.day {
		padding: clamp(1.25rem, 2.5vw, 2rem);
	}

	h3 {
		margin: 0 0 var(--space-16);
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 2vw, 1.5rem);
		font-weight: var(--weight-bold);
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--font-size-150);
	}

	th {
		padding: 0 0 var(--space-8);
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-3);
		text-align: start;
	}

	td {
		padding: var(--space-8) 0;
		border-top: 1px solid var(--surface);
		vertical-align: top;
	}

	td a {
		color: var(--fg);
		text-underline-offset: 0.15em;
	}

	.note {
		margin-inline-start: var(--space-8);
		font-size: var(--font-size-100);
		color: var(--lime-ink);
	}

	.sets {
		padding-inline-start: var(--space-12);
		text-align: end;
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
		color: var(--fg-muted);
	}

	/* The page column's full width: Questions sets its heading beside the
	   questions when there's room. */
	.faq {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}

	.source {
		margin: 0;
		font-size: var(--font-size-150);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.all {
		max-width: 44rem;
		margin: clamp(3rem, 6vw, 4.5rem) auto 0;
	}
</style>
