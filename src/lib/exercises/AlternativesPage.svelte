<script lang="ts">
	import { fill, fit, href, lang, LANGUAGES, m, num } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { image } from '.';

	/**
	 * An exercise's alternatives page (docs/seo-sitemap.md, Phase 4): the
	 * swaps from the app's data that work the same muscles, the closest first,
	 * with how alike each is, how they were picked, and questions filled from
	 * the same data. ItemList and FAQPage JSON-LD.
	 */
	let {
		exercise: e,
		swaps
	}: {
		exercise: { slug: string; name: string; muscle: string };
		swaps: {
			slug: string;
			name: string;
			match: number;
			group: string;
			equipment: string[];
			difficulty: string | null;
		}[];
	} = $props();

	const x = $derived(m().exercises);
	const t = $derived(x.swaps);
	const path = $derived(href(`/exercises/${e.slug}/alternatives`));

	const quote = (name: string) => `${t.quote[0]}${name}${t.quote[1]}`;
	const list = (items: string[]) =>
		new Intl.ListFormat(LANGUAGES[lang()].numbers, { type: 'conjunction' }).format(items.map(quote));

	const facts = (s: (typeof swaps)[number]) =>
		[
			fill(t.match, { n: num(s.match) }),
			s.equipment.length ? s.equipment.join(', ') : x.facts.bodyweight,
			s.difficulty ? (x.difficulty[s.difficulty as keyof typeof x.difficulty] ?? s.difficulty) : null
		]
			.filter(Boolean)
			.join(' · ');

	const faq = $derived.by(() => {
		const out: { q: string; a: string }[] = [];
		if (swaps.length >= 2) {
			out.push({
				q: fill(t.bestQ, { name: e.name }),
				a: fill(t.bestA, {
					first: quote(swaps[0].name),
					rest: list(swaps.slice(1, 3).map((s) => s.name))
				})
			});
		}
		const home = swaps.filter((s) => s.group === 'bodyweight' || s.group === 'bands').slice(0, 3);
		if (home.length) {
			out.push({ q: fill(t.homeQ, { name: e.name }), a: fill(t.homeA, { list: list(home.map((s) => s.name)) }) });
		}
		const dumbbell = swaps.filter((s) => s.group === 'dumbbell').slice(0, 3);
		if (dumbbell.length) {
			out.push({ q: fill(t.dbQ, { name: e.name }), a: fill(t.dbA, { list: list(dumbbell.map((s) => s.name)) }) });
		}
		return out;
	});

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: fill(t.heading, { name: e.name }),
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: swaps.length,
			itemListElement: swaps.map((s, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: s.name,
				url: absolute(href(`/exercises/${s.slug}`))
			}))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: faq.map((f) => ({
				'@type': 'Question',
				name: f.q,
				acceptedAnswer: { '@type': 'Answer', text: f.a }
			}))
		}
	]);
</script>

<SearchPage
	title={fit(t.metaTitles, { name: e.name })}
	description={fit(t.metaDescs, { name: e.name }, 160)}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: x.hub.crumb, path: href('/exercises') },
		{ name: e.name, path: href(`/exercises/${e.slug}`) },
		{ name: fill(t.link, { name: e.name }), path }
	]}
	{jsonLd}
	reload
	placement="exercise-alternatives"
>
	<article>
		<h1 class="h-xl">{fill(t.heading, { name: e.name })}</h1>
		<p class="lead">{fill(t.lead, { name: e.name, muscle: e.muscle })}</p>

		<ol class="swaps">
			{#each swaps as s, i (s.slug)}
				<li>
					<a href={href(`/exercises/${s.slug}`)}>
						<span class="rank">{i + 1}</span>
						<span class="thumb"
							><img src={image(s.slug, 480)} alt="" width="480" height="480" loading="lazy" /></span
						>
						<span class="what">
							<span class="name">{s.name}</span>
							<span class="facts">{facts(s)}</span>
						</span>
					</a>
				</li>
			{/each}
		</ol>

		<p class="how">{fill(t.how, { name: e.name })}</p>
		<p class="back"><a class="link" href={href(`/exercises/${e.slug}`)}>{fill(t.back, { name: e.name })}</a></p>
	</article>

	{#if faq.length}
		<div class="faq">
			<Questions items={faq} />
		</div>
	{/if}
</SearchPage>

<style>
	article {
		max-width: 44rem;
		margin: 0 auto;
	}

	h1 {
		margin: 0 0 var(--space-24);
	}

	.lead {
		margin: 0;
	}

	.swaps {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		margin: clamp(2.5rem, 5vw, 3.5rem) 0 0;
		padding: 0;
		list-style: none;
	}

	.swaps a {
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

	.swaps a:hover .name {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.facts {
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	.how {
		margin: var(--space-32) 0 0;
		font-size: var(--font-size-150);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.back {
		margin: var(--space-24) 0 0;
	}

	/* The page column's full width: Questions sets its heading beside the
	   questions when there's room. */
	.faq {
		margin: clamp(4rem, 8vw, 6rem) 0 0;
	}
</style>
