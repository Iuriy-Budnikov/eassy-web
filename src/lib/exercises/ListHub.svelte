<script lang="ts">
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { fill, fit, href, lang, LANGUAGES, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	import ExerciseGrid from './ExerciseGrid.svelte';
	import ExercisesHead from './ExercisesHead.svelte';
	import type { ExerciseFilter } from './filter';

	/**
	 * A Muscle, Equipment or Combination hub (GLOSSARY.md): the Exercise
	 * library's head with the filters set to this hub, its exercises as
	 * cards, most popular first, and in English the exercises that aren't
	 * indexed as dotted rows, so every Exercise page is reachable from a hub.
	 */
	let {
		title,
		lead,
		more,
		key,
		placement,
		items: exercises,
		english,
		guide,
		parent,
		filters,
		badge
	}: {
		title: string;
		lead: string;
		more: string;
		/** The hub's English path. */
		key: string;
		placement: string;
		items: { slug: string; name: string; difficulty?: string | null; muscle?: string }[];
		english: { slug: string; name: string }[];
		/** The "best <muscle> exercises" Guide, on a Muscle hub. */
		guide?: { slug: string; title: string };
		/** The hub above this one, for a muscle × equipment hub. */
		parent?: { name: string; key: string };
		filters: ExerciseFilter[];
		/** What each card's badge names: its main muscle, or on a muscle's own hubs its level. */
		badge: 'muscle' | 'level';
	} = $props();

	const t = $derived(m().exercises);
	const path = $derived(href(key));
	const items = $derived(
		exercises.map((e) => ({
			slug: e.slug,
			name: e.name,
			path: href(`/exercises/${e.slug}`),
			badge:
				badge === 'muscle'
					? e.muscle
					: e.difficulty
						? t.difficulty[e.difficulty as keyof typeof t.difficulty]
						: undefined
		}))
	);

	/** Two questions filled from the list: the most popular, and the beginner-level ones. */
	const faq = $derived.by(() => {
		const f = t.hubFaq;
		const q = t.swaps.quote;
		const list = (names: string[]) =>
			new Intl.ListFormat(LANGUAGES[lang()].numbers, { type: 'conjunction' }).format(
				names.map((n) => `${q[0]}${n}${q[1]}`)
			);
		const named = lang() === 'de' ? title : title.charAt(0).toLocaleLowerCase() + title.slice(1);
		const out: { q: string; a: string }[] = [];
		if (exercises.length >= 3) {
			out.push({
				q: fill(f.bestQ, { title: named }),
				a: fill(f.bestA, { list: list(exercises.slice(0, 3).map((e) => e.name)) })
			});
		}
		const easy = exercises.filter((e) => e.difficulty === 'Beginner').slice(0, 3);
		if (easy.length) {
			out.push({ q: f.beginnerQ, a: fill(f.beginnerA, { list: list(easy.map((e) => e.name)) }) });
		}
		return out;
	});

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: title,
			numberOfItems: items.length,
			itemListElement: items.map((e, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: e.name,
				url: absolute(e.path)
			}))
		},
		...(faq.length
			? [
					{
						'@context': 'https://schema.org',
						'@type': 'FAQPage',
						mainEntity: faq.map((x) => ({
							'@type': 'Question',
							name: x.q,
							acceptedAnswer: { '@type': 'Answer', text: x.a }
						}))
					}
				]
			: [])
	]);
</script>

<SearchPage
	title={fit(t.muscle.meta.titles, { title })}
	description={fit(t.muscle.meta.descriptions, { title }, 160)}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/exercises') },
		...(parent ? [{ name: parent.name, path: href(parent.key) }] : []),
		{ name: title, path }
	]}
	{jsonLd}
	reload
	{placement}
>
	<ExercisesHead
		{title}
		{lead}
		{filters}
		guide={guide && { path: href(`/guides/${guide.slug}`), title: guide.title }}
	/>

	<ExerciseGrid {items} />

	{#if faq.length}
		<div class="faq">
			<Questions items={faq} />
		</div>
	{/if}

	{#if english.length}
		<section class="more" aria-labelledby="more-title">
			<h2 class="h-section" id="more-title">{more}</h2>
			<ul>
				{#each english as e (e.slug)}
					<li><a href={href(`/exercises/${e.slug}`)}><Roll text={e.name} /></a></li>
				{/each}
			</ul>
		</section>
	{/if}

	<p class="all">
		<a class="split sm" href={href('/exercises')}><span class="split-text"><Roll text={t.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a>
	</p>
</SearchPage>

<style>
	/* The page column's full width: Questions sets its heading beside the
	   questions when there's room. */
	.faq {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}

	.more {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}

	.more .h-section {
		margin: 0 0 var(--space-24);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	/* Dotted rows in columns, each name rolling on hover. */
	.more ul {
		columns: 3 16rem;
		gap: var(--space-32);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.more li {
		break-inside: avoid;
		background: var(--dots);
		background-position: 0 100%;
	}

	.more a {
		display: block;
		padding: var(--space-12) 0 var(--space-12);
		color: var(--fg-muted);
		font-weight: var(--weight-medium);
		text-decoration: none;
		transition: color var(--duration-hover);
	}

	.more a:hover {
		color: var(--fg);
	}

	.more a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.all {
		margin: clamp(3.5rem, 7vw, 5.5rem) 0 0;
		text-align: center;
	}
</style>
