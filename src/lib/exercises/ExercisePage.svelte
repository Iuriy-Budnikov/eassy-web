<script lang="ts">
	import type { PageDates } from '$lib/server/dates';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { fill, fit, href, lang, LANGUAGES, m, num } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { ONE_REP_MAX_PATH } from '$lib/tools/lifts';
	import { image, LIFT_EXERCISES, MUSCLES, musclePath, type Exercise, type Muscle } from '.';
	import { groupPath, type Group } from './equipment';

	/**
	 * An Exercise page (docs/seo-sitemap.md, Phase 2): one exercise from the
	 * app's library, with its image, the muscles it works, how to do it, form
	 * cues, common mistakes, breathing and safety. Laid out as Flatstudio's
	 * case pages (docs/adr/0004): badges, the name set large, the facts in
	 * columns, the image in a wide card, then each part as a row with its
	 * heading on the left. The image is the app's own, on white, so it sits
	 * in a white card on the black page (ADR 0001).
	 * HowTo JSON-LD carries the steps.
	 */
	let {
		exercise: e,
		similar,
		alternatives = false,
		dates = {}
	}: {
		exercise: Exercise;
		similar: { slug: string; name: string }[];
		/** Whether it has an alternatives page. */
		alternatives?: boolean;
		/** When its content was first published and last changed (JSON-LD). */
		dates?: PageDates;
	} = $props();

	const t = $derived(m().exercises);
	const path = $derived(href(`/exercises/${e.slug}`));
	const main = $derived(e.muscles[0]?.name);
	const level = $derived(
		e.difficulty ? (t.difficulty[e.difficulty as keyof typeof t.difficulty] ?? e.difficulty) : null
	);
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
			...dates,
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
	title={fit(t.meta.titles, { name: e.search ? `${e.name} (${e.search})` : e.name })}
	description={fit(t.meta.descriptions, { name: e.name }, 160)}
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
		<div class="tags">
			{#if main}
				{#if hub}<a class="badge accent" href={hub}>{main}</a>{:else}<span class="badge accent">{main}</span>{/if}
			{/if}
			{#if level}<span class="badge">{level}</span>{/if}
		</div>
		<h1 class="title">{e.name}</h1>
		<p class="lead">{e.description}</p>

		<!-- The facts as Flatstudio's Services / Deliverables columns. -->
		<dl class="facts">
			{#if main}
				<div>
					<dt>{t.facts.muscle}</dt>
					<dd>{#if hub}<a class="hub" href={hub}>{main}</a>{:else}{main}{/if}</dd>
				</div>
			{/if}
			<div>
				<dt>{t.facts.equipment}</dt>
				{#if e.equipment.length}
					{#each e.equipment as item (item)}<dd>{item}</dd>{/each}
				{:else}
					<dd>{t.facts.bodyweight}</dd>
				{/if}
				{#if e.indexed}
					{#each e.groups as g (g)}
						<dd><a class="hub" href={href(groupPath(g as Group))}>{t.equipment.titles[g as Group]}</a></dd>
					{/each}
				{/if}
			</div>
			{#if level}
				<div>
					<dt>{t.facts.difficulty}</dt>
					<dd>{level}</dd>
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
	</header>

	<!-- The app's image is on white: a wide white card, the image centred. -->
	<figure class="shot">
		<img
			src={image(e.slug, 960)}
			srcset="{image(e.slug, 480)} 480w, {image(e.slug, 960)} 960w"
			sizes="(max-width: 48rem) 100vw, 36rem"
			alt={fill(t.alt, { name: e.name })}
			width="960"
			height="960"
			fetchpriority="high"
		/>
	</figure>

	<section class="row" aria-labelledby="how-title">
		<h2 class="h-row" id="how-title">{t.how}</h2>
		<ol class="steps">
			{#each e.steps as step, i (i)}
				<li><span class="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span>{step}</span></li>
			{/each}
		</ol>
	</section>

	<section class="row" aria-labelledby="muscles-title">
		<div class="side">
			<h2 class="h-row" id="muscles-title">{t.muscles}</h2>
			<p class="note">{t.musclesLead}</p>
		</div>
		<!-- A plate per muscle, filled in lime to its activation; the label is
		     drawn twice so it reads white on grey and black on lime. -->
		<ul class="muscles">
			{#each e.muscles as muscle, i (i)}
				<li style:--a="{muscle.activation * 10}%">
					<span class="label"><span>{muscle.name}</span><span class="score">{num(muscle.activation)}</span></span>
					<span class="fill" aria-hidden="true"
						><span class="label"><span>{muscle.name}</span><span class="score">{num(muscle.activation)}</span></span
						></span
					>
				</li>
			{/each}
		</ul>
	</section>

	<section class="row" aria-labelledby="cues-title">
		<h2 class="h-row" id="cues-title">{t.cues}. <span class="h-more">{t.mistakes}.</span></h2>
		<div class="pair">
			<div class="card do">
				<h3>{t.cues}</h3>
				<ul>
					{#each e.cues as cue, i (i)}<li>{cue}</li>{/each}
				</ul>
			</div>
			<div class="card dont">
				<h3>{t.mistakes}</h3>
				<ul>
					{#each e.mistakes as mistake, i (i)}<li>{mistake}</li>{/each}
				</ul>
			</div>
		</div>
	</section>

	{#if e.breathing}
		<section class="row" aria-labelledby="breathing-title">
			<h2 class="h-row" id="breathing-title">{t.breathing}</h2>
			<p class="text">{e.breathing}</p>
		</section>
	{/if}

	{#if e.safety.length}
		<section class="row" aria-labelledby="safety-title">
			<h2 class="h-row" id="safety-title">{t.safety}</h2>
			<ul class="lines">
				{#each e.safety as note, i (i)}<li>{note}</li>{/each}
			</ul>
		</section>
	{/if}

	<div class="faq">
		<Questions items={faq} />
	</div>

	{#if similar.length}
		<section class="related" aria-labelledby="similar-title">
			<div class="related-head">
				<h2 class="h-row" id="similar-title">{t.similar}</h2>
				{#if alternatives}
					<a class="split sm" href={href(`/exercises/${e.slug}/alternatives`)}
						><span class="split-text"><Roll text={fill(t.swaps.link, { name: e.name })} /></span><span
							class="split-arrow"><Arrow size={18} /></span
						></a
					>
				{/if}
			</div>
			<!-- Flatstudio's related cards: the name, a "See more" line, and the
			     exercise's image tilted off the corner, righting itself on hover. -->
			<ul class="cards">
				{#each similar as s (s.slug)}
					<li>
						<a href={href(`/exercises/${s.slug}`)}>
							<span class="name">{s.name}</span>
							<span class="more">{m().common.seeMore} <Arrow size={16} /></span>
							<span class="thumb"><img src={image(s.slug, 480)} alt="" width="480" height="480" loading="lazy" /></span>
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
	/* The head, set left in the page column, as a Flatstudio case opens. */
	.hero {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-24);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
	}

	.title {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(2.75rem, 6.4vw, 5.75rem);
		font-weight: var(--weight-bold);
		line-height: 1;
		letter-spacing: -0.04em;
		text-wrap: balance;
	}

	.lead {
		max-width: 48rem;
		margin: 0;
	}

	/* A row of columns between dotted rules: a grey label over its values. */
	.facts {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
		gap: var(--space-24);
		width: 100%;
		margin: var(--space-16) 0 0;
		padding: var(--space-32) 0;
		/* A dotted rule above and below. */
		background:
			radial-gradient(circle, #3a3a3d 1.2px, transparent 1.3px) 0 0 / 6px 4px repeat-x,
			radial-gradient(circle, #3a3a3d 1.2px, transparent 1.3px) 0 100% / 6px 4px repeat-x;
	}

	.facts div {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
	}

	dt {
		margin-bottom: var(--space-4);
		font-size: var(--font-size-300);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	dd {
		margin: 0;
		font-size: var(--font-size-200);
		font-weight: var(--weight-medium);
		color: var(--fg);
	}

	.hub {
		color: var(--fg);
		text-decoration: underline;
		text-decoration-color: var(--fg-3);
		text-underline-offset: 0.2em;
		transition: text-decoration-color var(--duration-hover);
	}

	.hub:hover {
		text-decoration-color: var(--lime-ink);
	}

	.shot {
		display: flex;
		justify-content: center;
		height: clamp(18rem, 42vw, 36rem);
		margin: clamp(2rem, 4vw, 3rem) 0 0;
		overflow: hidden;
		border-radius: var(--radius-card);
		background: #fff;
	}

	.shot img {
		display: block;
		width: auto;
		height: 100%;
	}

	/* Each part: its heading on the left, the content on the right, a dotted
	   rule above. */
	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		gap: var(--space-24) clamp(2rem, 5vw, 5rem);
		margin-top: clamp(3rem, 6vw, 5rem);
		padding-top: clamp(2rem, 4vw, 3rem);
		background: var(--dots);
		background-position: 0 0;
	}

	.side {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
	}

	.h-row {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 3vw, 2.5rem);
		font-weight: var(--weight-bold);
		line-height: 1.15;
		letter-spacing: -0.03em;
	}

	.note {
		margin: 0;
		font-size: var(--font-size-150);
		line-height: 1.45;
		color: var(--fg-muted);
	}

	ul,
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Steps: a big grey number, the step beside it, dotted rules between. */
	.steps li {
		display: grid;
		grid-template-columns: 3.5rem minmax(0, 1fr);
		gap: var(--space-16);
		padding: var(--space-20) 0;
		font-size: var(--font-size-350);
		font-weight: var(--weight-medium);
		line-height: 1.4;
		letter-spacing: -0.01em;
	}

	.steps li:first-child {
		padding-top: 0;
	}

	.steps li + li {
		background: var(--dots);
		background-position: 0 0;
	}

	.n {
		font-weight: var(--weight-bold);
		color: var(--fg-3);
		font-variant-numeric: tabular-nums;
	}

	/* Muscles: a grey plate filled in lime to the activation. */
	.muscles {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
	}

	.muscles li {
		position: relative;
		height: 3.5rem;
		overflow: hidden;
		border-radius: var(--radius-btn);
		background: var(--fill-10);
	}

	.label {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
		padding-inline: var(--space-20);
		font-weight: var(--weight-semibold);
		color: var(--fg);
	}

	.score {
		font-variant-numeric: tabular-nums;
	}

	.fill {
		position: absolute;
		inset: 0;
		background: var(--lime);
		clip-path: inset(0 calc(100% - var(--a)) 0 0 round var(--radius-btn));
	}

	.fill .label {
		color: var(--brand-ink);
	}

	/* Cues and mistakes: two grey cards, a tick or a cross on each line. */
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-8);
	}

	.card {
		display: flex;
		flex-direction: column;
		gap: var(--space-20);
		padding: var(--space-32);
		border-radius: var(--radius-card);
		background: var(--fill-10);
	}

	.card h3 {
		margin: 0;
		font-size: var(--font-size-300);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	.card ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
	}

	.card li {
		display: grid;
		grid-template-columns: 1.5rem minmax(0, 1fr);
		gap: var(--space-8);
		font-size: var(--font-size-200);
		font-weight: var(--weight-medium);
		line-height: 1.4;
	}

	.card li::before {
		font-weight: var(--weight-bold);
	}

	.do li::before {
		content: '✓';
		color: var(--lime-ink);
	}

	.dont li::before {
		content: '✕';
		color: var(--fg-3);
	}

	.text {
		margin: 0;
		font-size: var(--font-size-350);
		font-weight: var(--weight-medium);
		line-height: 1.45;
		color: var(--fg-muted);
	}

	.lines li {
		padding: var(--space-16) 0;
		font-size: var(--font-size-300);
		font-weight: var(--weight-medium);
		line-height: 1.4;
	}

	.lines li:first-child {
		padding-top: 0;
	}

	.lines li + li {
		background: var(--dots);
		background-position: 0 0;
	}

	.faq {
		margin-top: clamp(3rem, 6vw, 5rem);
		padding-top: clamp(2rem, 4vw, 3rem);
		background: var(--dots);
		background-position: 0 0;
	}

	/* Similar exercises, as Flatstudio's related cards. */
	.related {
		margin-top: clamp(3rem, 6vw, 5rem);
		padding-top: clamp(2rem, 4vw, 3rem);
		background: var(--dots);
		background-position: 0 0;
	}

	.related-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
		margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-16);
	}

	.cards a {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: var(--space-24);
		box-sizing: border-box;
		height: 100%;
		min-height: 13rem;
		padding: var(--space-32) var(--space-24) var(--space-24);
		border: 1px solid var(--hairline-strong);
		border-radius: var(--radius-card);
		color: var(--fg);
		text-decoration: none;
		transition: border-color var(--duration-hover);
	}

	.cards a:hover {
		border-color: var(--fill-20);
	}

	.name {
		max-width: calc(100% - 4rem);
		font-size: var(--font-size-350);
		font-weight: var(--weight-bold);
		line-height: 1.2;
		letter-spacing: -0.02em;
	}

	.more {
		display: inline-flex;
		align-items: center;
		gap: var(--space-4);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
		transition: color var(--duration-hover);
	}

	.more :global(svg) {
		transition: transform var(--duration-hover);
	}

	.cards a:hover .more {
		color: var(--lime-ink);
	}

	.cards a:hover .more :global(svg) {
		transform: rotate(45deg);
	}

	/* Off the top right corner, tilted; it rights itself a little on hover. */
	.thumb {
		position: absolute;
		top: -0.75rem;
		right: -0.75rem;
		width: 5rem;
		height: 5rem;
		overflow: hidden;
		border-radius: 1.125rem;
		background: #fff;
		box-shadow: 0 0 0 4px var(--bg);
		rotate: 12deg;
		transition:
			rotate 0.5s cubic-bezier(0.22, 1, 0.36, 1),
			translate 0.5s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.thumb img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.cards a:hover .thumb {
		rotate: 4deg;
		translate: -0.5rem 0.375rem;
	}

	.all {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-24);
		margin: var(--section-gap) 0 0;
		text-align: center;
	}

	@media (max-width: 64rem) {
		.cards {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 48rem) {
		.row,
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}

		.facts {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.steps li {
			grid-template-columns: 2.5rem minmax(0, 1fr);
			font-size: var(--font-size-300);
		}
	}

	@media (max-width: 30rem) {
		.cards {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
