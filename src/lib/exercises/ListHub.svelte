<script lang="ts">
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { fill, href, lang, LANGUAGES, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	import ExerciseGrid from './ExerciseGrid.svelte';

	/**
	 * A Muscle or Equipment hub (GLOSSARY.md): a heading, its exercises as
	 * cards, most popular first, and in English the exercises that aren't
	 * indexed as a plain list, so every Exercise page is reachable from a hub.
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
		links = []
	}: {
		title: string;
		lead: string;
		more: string;
		/** The hub's English path. */
		key: string;
		placement: string;
		items: { slug: string; name: string; difficulty?: string | null }[];
		english: { slug: string; name: string }[];
		/** The "best <muscle> exercises" Guide, on a Muscle hub. */
		guide?: { slug: string; title: string };
		/** The hub above this one, for a muscle × equipment hub. */
		parent?: { name: string; key: string };
		/** Related hubs to list under a heading, by English path. */
		links?: { heading: string; items: { key: string; title: string }[] }[];
	} = $props();

	const t = $derived(m().exercises);
	const path = $derived(href(key));
	const items = $derived(exercises.map((e) => ({ ...e, path: href(`/exercises/${e.slug}`) })));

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
	title={fill(t.muscle.meta.title, { title })}
	description={fill(t.muscle.meta.description, { title })}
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
	<header class="hero">
		<h1 class="h-xl">{title}</h1>
		<p class="lead">{lead}</p>
	</header>

	{#if guide}
		<p class="guide"><a class="link" href={href(`/guides/${guide.slug}`)}>{guide.title}</a></p>
	{/if}

	{#each links as group (group.heading)}
		{#if group.items.length}
			<nav class="related" aria-label={group.heading}>
				<h2 class="h-section">{group.heading}</h2>
				<ul>
					{#each group.items as l (l.key)}
						<li><a href={href(l.key)}>{l.title}</a></li>
					{/each}
				</ul>
			</nav>
		{/if}
	{/each}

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
					<li><a href={href(`/exercises/${e.slug}`)}>{e.name}</a></li>
				{/each}
			</ul>
		</section>
	{/if}

	<p class="all">
		<a class="split sm" href={href('/exercises')}><span class="split-text"><Roll text={t.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a>
	</p>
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

	.related {
		max-width: 64rem;
		margin: 0 auto clamp(2.5rem, 5vw, 3.5rem);
	}

	.related .h-section {
		margin: 0 0 var(--space-16);
		font-size: clamp(1.25rem, 2vw, 1.5rem);
	}

	.related ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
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

	/* The page column's full width: Questions sets its heading beside the
	   questions when there's room. */
	.faq {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}

	.guide {
		margin: calc(-1 * var(--space-24)) 0 clamp(2.5rem, 5vw, 4rem);
		text-align: center;
	}

	.more {
		max-width: 64rem;
		margin: clamp(4rem, 8vw, 6rem) auto 0;
	}

	.more .h-section {
		margin: 0 0 var(--space-24);
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.more ul {
		columns: 3 14rem;
		gap: var(--space-24);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.more li {
		break-inside: avoid;
		padding: var(--space-4) 0;
	}

	.more a {
		color: var(--fg-muted);
		text-decoration: none;
	}

	.more a:hover {
		color: var(--fg);
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.all {
		margin: clamp(3.5rem, 7vw, 5.5rem) 0 0;
		text-align: center;
	}
</style>
