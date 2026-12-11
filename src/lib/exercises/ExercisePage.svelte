<script lang="ts">
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { fill, href, lang, LANGUAGES, m, num } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { ONE_REP_MAX_PATH } from '$lib/tools/lifts';
	import { image, LIFT_EXERCISES, MUSCLES, musclePath, type Exercise, type Muscle } from '.';
	import { groupPath, type Group } from './equipment';

	/**
	 * An Exercise page (docs/seo-sitemap.md, Phase 2): one exercise from the
	 * app's library, with its image, the muscles it works, how to do it, form
	 * cues, common mistakes, breathing and safety. The image is the app's own,
	 * on white, so it sits in a white card on the black page (ADR 0001).
	 * HowTo JSON-LD carries the steps.
	 */
	let {
		exercise: e,
		similar,
		alternatives = false
	}: {
		exercise: Exercise;
		similar: { slug: string; name: string }[];
		/** Whether it has an alternatives page. */
		alternatives?: boolean;
	} = $props();

	const t = $derived(m().exercises);
	const path = $derived(href(`/exercises/${e.slug}`));
	const main = $derived(e.muscles[0]?.name);
	/** The main muscle's hub, where it has one in this language. */
	const hub = $derived(
		e.indexed && MUSCLES.includes(e.main as Muscle) ? href(musclePath(e.main as Muscle)) : null
	);

	/** A barbell lift links to the 1RM calculator, set up for it when it's one of the three. */
	const oneRepMax = $derived.by(() => {
		if (!e.groups.includes('barbell')) return null;
		const lift = Object.entries(LIFT_EXERCISES).find(([, slug]) => slug === e.slug)?.[0];
		return href(lift ? `${ONE_REP_MAX_PATH}/${lift}` : ONE_REP_MAX_PATH);
	});

	/** A rest range in minutes when it's whole minutes, otherwise seconds. */
	function rest(r: { min: number; max: number }): string {
		const minutes = r.min >= 60 && r.min % 60 === 0 && r.max % 60 === 0;
		return minutes
			? fill(t.minutes, { min: num(r.min / 60), max: num(r.max / 60) })
			: fill(t.seconds, { min: num(r.min), max: num(r.max) });
	}

	/** A list as the language writes it: "a, b and c". */
	const list = (items: string[]) =>
		new Intl.ListFormat(LANGUAGES[lang()].numbers, { type: 'conjunction' }).format(items);

	/** Questions filled from the exercise's own data, the same five on every page. */
	const faq = $derived.by(() => {
		const f = t.faq;
		const out: { q: string; a: string }[] = [];
		const [first, ...secondary] = e.muscles;
		if (first) {
			const others = secondary.filter((x) => x.activation >= 4).slice(0, 4).map((x) => x.name);
			out.push({
				q: fill(f.muscleQ, { name: e.name }),
				a: fill(others.length ? f.muscleA : f.muscleOnly, {
					main: first.name,
					n: num(first.activation),
					others: list(others)
				})
			});
		}
		if (e.reps) {
			const reps =
				e.reps.min === e.reps.max ? num(e.reps.min) : `${num(e.reps.min)}–${num(e.reps.max)}`;
			out.push({
				q: f.setsQ,
				a: e.rest ? fill(f.setsA, { reps, rest: rest(e.rest) }) : fill(f.repsOnly, { reps })
			});
		}
		out.push({
			q: f.equipQ,
			a: e.equipment.length ? fill(f.equipA, { list: list(e.equipment) }) : f.equipNone
		});
		if (e.difficulty && e.difficulty in f.level) {
			out.push({
				q: fill(f.levelQ, { name: e.name }),
				a: f.level[e.difficulty as keyof typeof f.level]
			});
		}
		if (e.mistakes.length) {
			const keepCase = lang() === 'de';
			const items = e.mistakes
				.slice(0, 3)
				.map((x) => x.replace(/\.$/, ''))
				.map((x, i) => (i === 0 || keepCase ? x : x.charAt(0).toLocaleLowerCase() + x.slice(1)));
			out.push({ q: f.mistakesQ, a: `${list(items)}.` });
		}
		return out;
	});

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'HowTo',
			name: e.name,
			description: e.description,
			image: absolute(image(e.slug, 960)),
			tool: e.equipment.map((name) => ({ '@type': 'HowToTool', name })),
			step: e.steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text }))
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
	title={e.search
		? fill(t.meta.titleSearch, { name: e.name, search: e.search })
		: fill(t.meta.title, { name: e.name })}
	description={fill(t.meta.description, { name: e.name })}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/exercises') },
		{ name: e.name, path }
	]}
	{jsonLd}
	reload
	placement="exercise"
>
	<header class="hero">
		<figure class="card">
			<img
				src={image(e.slug, 960)}
				srcset="{image(e.slug, 480)} 480w, {image(e.slug, 960)} 960w"
				sizes="(max-width: 48rem) 100vw, 30rem"
				alt={fill(t.alt, { name: e.name })}
				width="960"
				height="960"
				fetchpriority="high"
			/>
		</figure>
		<div class="intro">
			<h1 class="h-xl">{e.name}</h1>
			<p class="lead">{e.description}</p>
			<dl class="facts">
				{#if main}
					<div>
						<dt>{t.facts.muscle}</dt>
						<dd>
							{#if hub}<a class="hub" href={hub}>{main}</a>{:else}{main}{/if}
						</dd>
					</div>
				{/if}
				<div>
					<dt>{t.facts.equipment}</dt>
					<dd>{e.equipment.length ? e.equipment.join(', ') : t.facts.bodyweight}</dd>
					{#if e.indexed}
						<dd class="groups">
							{#each e.groups as g (g)}
								<a class="hub" href={href(groupPath(g as Group))}
									>{t.equipment.titles[g as Group]}</a
								>
							{/each}
						</dd>
					{/if}
				</div>
				{#if e.difficulty}
					<div>
						<dt>{t.facts.difficulty}</dt>
						<dd>{t.difficulty[e.difficulty as keyof typeof t.difficulty] ?? e.difficulty}</dd>
					</div>
				{/if}
				{#if e.reps}
					<div>
						<dt>{t.facts.reps}</dt>
						<dd>{num(e.reps.min)}–{num(e.reps.max)}</dd>
					</div>
				{/if}
				{#if e.rest}
					<div>
						<dt>{t.facts.rest}</dt>
						<dd>{rest(e.rest)}</dd>
					</div>
				{/if}
			</dl>
		</div>
	</header>

	<section class="block" aria-labelledby="how-title">
		<h2 class="h-section" id="how-title">{t.how}</h2>
		<ol class="steps">
			{#each e.steps as step, i (i)}
				<li>{step}</li>
			{/each}
		</ol>
	</section>

	<section class="block" aria-labelledby="muscles-title">
		<h2 class="h-section" id="muscles-title">{t.muscles}</h2>
		<p class="note">{t.musclesLead}</p>
		<ul class="muscles">
			{#each e.muscles as muscle, i (i)}
				<li>
					<span class="muscle">{muscle.name}</span>
					<span class="bar" aria-hidden="true"
						><span style:width="{muscle.activation * 10}%"></span></span
					>
					<span class="score">{num(muscle.activation)}</span>
				</li>
			{/each}
		</ul>
	</section>

	<div class="block pair">
		<section aria-labelledby="cues-title">
			<h2 class="h-section" id="cues-title">{t.cues}</h2>
			<ul class="list">
				{#each e.cues as cue, i (i)}
					<li>{cue}</li>
				{/each}
			</ul>
		</section>
		<section aria-labelledby="mistakes-title">
			<h2 class="h-section" id="mistakes-title">{t.mistakes}</h2>
			<ul class="list">
				{#each e.mistakes as mistake, i (i)}
					<li>{mistake}</li>
				{/each}
			</ul>
		</section>
	</div>

	{#if e.breathing}
		<section class="block" aria-labelledby="breathing-title">
			<h2 class="h-section" id="breathing-title">{t.breathing}</h2>
			<p class="intro-text">{e.breathing}</p>
		</section>
	{/if}

	{#if e.safety.length}
		<section class="block" aria-labelledby="safety-title">
			<h2 class="h-section" id="safety-title">{t.safety}</h2>
			<ul class="list">
				{#each e.safety as note, i (i)}
					<li>{note}</li>
				{/each}
			</ul>
		</section>
	{/if}

	<div class="faq">
		<Questions items={faq} />
	</div>

	{#if similar.length}
		<section class="block" aria-labelledby="similar-title">
			<h2 class="h-section" id="similar-title">{t.similar}</h2>
			{#if alternatives}
				<p class="swap-link">
					<a class="link" href={href(`/exercises/${e.slug}/alternatives`)}
						>{fill(t.swaps.link, { name: e.name })}</a
					>
				</p>
			{/if}
			<ul class="similar">
				{#each similar as s (s.slug)}
					<li>
						<a href={href(`/exercises/${s.slug}`)}>
							<span class="thumb"
								><img src={image(s.slug, 480)} alt="" width="480" height="480" loading="lazy" /></span
							>
							<span>{s.name}</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<p class="all">
		{#if oneRepMax}<a class="split sm" href={oneRepMax}><span class="split-text"><Roll text={t.oneRepMax} /></span><span class="split-arrow"><Arrow size={18} /></span></a>{/if}
		<a class="split sm" href={href('/exercises')}><span class="split-text"><Roll text={t.all} /></span><span class="split-arrow"><Arrow size={18} /></span></a>
	</p>
</SearchPage>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: center;
		max-width: 64rem;
		margin: 0 auto;
	}

	.card {
		margin: 0;
		overflow: hidden;
		border-radius: var(--radius-card);
		background: #fff;
	}

	.card img {
		display: block;
		width: 100%;
		height: auto;
	}

	.intro {
		display: flex;
		flex-direction: column;
		gap: var(--space-20);
	}

	/* White: the global .intro would set it grey with the copy under it. */
	.intro h1 {
		margin: 0;
		color: var(--fg);
	}

	.lead {
		margin: 0;
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-16) var(--space-24);
		margin: var(--space-8) 0 0;
	}

	dt {
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-3);
	}

	dd {
		margin: var(--space-4) 0 0;
		font-size: var(--font-size-150);
		color: var(--fg);
	}

	.hub {
		color: var(--fg);
		text-decoration: underline;
		text-decoration-color: var(--fg-3);
		text-underline-offset: 0.2em;
	}

	.groups {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		font-size: var(--font-size-100);
	}

	.hub:hover {
		text-decoration-color: var(--lime-ink);
	}

	.block {
		max-width: 44rem;
		margin: clamp(3.5rem, 7vw, 5.5rem) auto 0;
	}

	.h-section {
		margin: 0 0 var(--space-24);
		font-size: clamp(1.75rem, 3vw, 2.5rem);
	}

	.note {
		margin: calc(-1 * var(--space-12)) 0 var(--space-24);
		color: var(--fg-muted);
	}

	.steps {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		margin: 0;
		padding: 0 0 0 1.4em;
		font-size: var(--type-intro);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.steps li::marker {
		font-weight: var(--weight-bold);
		color: var(--lime-ink);
	}

	.muscles {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.muscles li {
		display: grid;
		grid-template-columns: minmax(8rem, 14rem) 1fr 2ch;
		gap: var(--space-16);
		align-items: center;
	}

	.muscle {
		color: var(--fg);
	}

	.bar {
		height: 0.5rem;
		border-radius: var(--radius-round);
		background: var(--surface);
		overflow: hidden;
	}

	.bar span {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: var(--lime-ink);
	}

	.score {
		text-align: end;
		font-variant-numeric: tabular-nums;
		color: var(--fg-muted);
	}

	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-40);
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		margin: 0;
		padding: 0 0 0 1.2em;
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.intro-text {
		margin: 0;
		font-size: var(--type-intro);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.faq {
		max-width: 44rem;
		margin: clamp(3.5rem, 7vw, 5.5rem) auto 0;
	}

	.swap-link {
		margin: calc(-1 * var(--space-8)) 0 var(--space-24);
	}

	.similar {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-20);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.similar a {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		color: var(--fg);
		font-size: var(--font-size-150);
		text-decoration: none;
	}

	.similar a:hover span:last-child {
		text-decoration: underline;
		text-underline-offset: 0.15em;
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

	.all {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-24);
		margin: var(--section-gap) 0 0;
		text-align: center;
	}

	@media (max-width: 48rem) {
		.hero,
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}

		.muscles li {
			grid-template-columns: minmax(6rem, 9rem) 1fr 2ch;
		}

		.similar {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
