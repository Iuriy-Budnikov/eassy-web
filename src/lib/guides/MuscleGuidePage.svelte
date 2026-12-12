<script lang="ts">
	import type { PageDates } from '$lib/server/dates';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { image, musclePath, type Muscle } from '$lib/exercises';
	import { fill, href, lang, LANGUAGES, m, num } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/**
	 * A "best <muscle> exercises" Guide (docs/seo-sitemap.md, Phase 3): a
	 * written intro, then a ranked pick from the app's exercise data with
	 * the facts it was picked on, questions, and a link to the Muscle hub.
	 * Article, ItemList and FAQPage JSON-LD.
	 */
	let {
		guide: g,
		dates = {}
	}: {
		dates?: PageDates;
		guide: {
			muscle: string;
			slug: string;
			title: string;
			description: string;
			intro: string[];
			faq: { q: string; a: string }[];
			picks: { slug: string; name: string; activation: number; equipment: string[]; difficulty: string | null }[];
		};
	} = $props();

	const t = $derived(m().guides);
	const e = $derived(m().exercises);
	const path = $derived(href(`/guides/${g.slug}`));
	const hub = $derived(href(musclePath(g.muscle as Muscle)));
	const muscleName = $derived(e.muscle.titles[g.muscle as keyof typeof e.muscle.titles]);

	/** The facts a pick was made on, as one line. */
	const facts = (p: (typeof g.picks)[number]) =>
		[
			fill(t.activation, { n: num(p.activation) }),
			p.equipment.length ? p.equipment.join(', ') : e.facts.bodyweight,
			p.difficulty ? (e.difficulty[p.difficulty as keyof typeof e.difficulty] ?? p.difficulty) : null
		]
			.filter(Boolean)
			.join(' · ');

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
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: g.title,
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: g.picks.length,
			itemListElement: g.picks.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: p.name,
				url: absolute(href(`/exercises/${p.slug}`))
			}))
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
	placement="guide-muscle"
>
	<article>
		<p class="eyebrow">{t.eyebrow}</p>
		<h1 class="h-xl">{g.title}</h1>
		{#each g.intro as p, i (i)}
			<p class={i === 0 ? 'lead' : 'intro'}>{p}</p>
		{/each}

		<h2 class="h-section">{t.picks}</h2>
		<p class="intro">{t.picked}</p>
		<ol class="picks">
			{#each g.picks as p, i (p.slug)}
				<li>
					<a href={href(`/exercises/${p.slug}`)}>
						<span class="rank">{i + 1}</span>
						<span class="thumb"
							><img src={image(p.slug, 480)} alt="" width="480" height="480" loading="lazy" /></span
						>
						<span class="what">
							<span class="name">{p.name}</span>
							<span class="facts">{facts(p)}</span>
						</span>
					</a>
				</li>
			{/each}
		</ol>

		<p class="hub"><a class="link" href={hub}>{muscleName}</a></p>
	</article>

	<div class="faq">
		<Questions items={g.faq} />
	</div>

	<p class="all"><a class="split sm" href={href('/guides')}><span class="split-text"><Roll text={t.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a></p>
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
		margin: 0 0 var(--space-20);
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

	.picks {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		margin: var(--space-24) 0 0;
		padding: 0;
		list-style: none;
	}

	.picks a {
		display: grid;
		grid-template-columns: 2ch 5.5rem 1fr;
		gap: var(--space-16);
		align-items: center;
		color: var(--fg);
		text-decoration: none;
	}

	.rank {
		font-family: var(--font-display);
		font-size: var(--font-size-350, 1.75rem);
		font-weight: var(--weight-bold);
		color: var(--fg-3);
	}

	.thumb {
		display: block;
		overflow: hidden;
		border-radius: 1.5rem;
		background: #fff;
	}

	.thumb img {
		display: block;
		width: 100%;
		height: auto;
	}

	.what {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.name {
		font-family: var(--font-display);
		font-size: var(--font-size-200, 1.25rem);
		font-weight: var(--weight-bold);
	}

	.picks a:hover .name {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.facts {
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	.hub {
		margin: var(--space-32) 0 0;
	}

	/* The page column's full width: Questions sets its heading beside the
	   questions when there's room. */
	.faq {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}

	.all {
		max-width: 44rem;
		margin: clamp(3rem, 6vw, 4.5rem) auto 0;
	}
</style>
