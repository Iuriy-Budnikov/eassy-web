<script lang="ts">
	import { href, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import {
		DOTS,
		FORMULAS,
		IPF_GL,
		WILKS,
		WILKS2,
		type Equipment,
		type Event,
		type Formula,
		type Sex
	} from './strength-score';
	import StrengthScoreCalculator from './StrengthScoreCalculator.svelte';
	import ToolInApp from './ToolInApp.svelte';
	import TermLinks from '$lib/glossary/TermLinks.svelte';

	/*
	 * One Strength score page (Wilks, DOTS or IPF GL), after the RPE chart's:
	 * a centred claim, the calculator with the other two scores under it, a
	 * row of tiles on reading the scale, the formula with its published
	 * coefficients (in the prerendered HTML) and sources, questions, and the
	 * app. Copy drafted by Claude for the owner to edit.
	 */
	let { formula }: { formula: Formula } = $props();

	const t = $derived(m().strength[formula]);
	const c = $derived(m().strength.calc);
	const table = $derived(m().strength.table);
	const path = $derived(href(FORMULAS.find((f) => f.id === formula)!.path));

	const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];
	const SEXES: Sex[] = ['men', 'women'];

	/** The polynomial tables this page prints: Wilks and Wilks2, or DOTS. */
	const polys = $derived(
		formula === 'wilks'
			? [
					{ name: m().strength.names.wilks, numerator: 500, poly: WILKS },
					{ name: m().strength.names.wilks2, numerator: 600, poly: WILKS2 }
				]
			: formula === 'dots'
				? [{ name: m().strength.names.dots, numerator: 500, poly: DOTS }]
				: []
	);

	const IPF_ROWS = (['powerlifting', 'bench'] as Event[]).flatMap((event) =>
		(['classic', 'equipped'] as Equipment[]).flatMap((equipment) =>
			SEXES.map((sex) => ({ event, equipment, sex, abc: IPF_GL[event][equipment][sex] }))
		)
	);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: t.name,
			url: absolute(path),
			applicationCategory: 'HealthApplication',
			operatingSystem: 'Any',
			browserRequirements: 'Requires JavaScript',
			description: t.ldDescription,
			offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) }
		}
	]);
</script>

<!-- eslint-disable svelte/no-at-html-tags -->
<SearchPage
	title={t.title}
	description={t.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: m().tools.crumb, path: href('/tools') },
		{ name: t.name, path }
	]}
	{jsonLd}
	placement="tool-{formula === 'ipfGl' ? 'ipf-gl' : formula}"
>
	<header class="hero">
		<span class="eyebrow">{t.eyebrow}</span>
		<h1 class="h-xl">{t.claim[0]}<br />{t.claim[1]}</h1>
		<p class="lead">{@html t.lead}</p>
	</header>

	<StrengthScoreCalculator {formula} />

	<section class="block" aria-labelledby="scale-title">
		<div class="copy">
			<h2 class="h-section" id="scale-title">
				{t.scale.title[0]}<br /><span class="h-more">{t.scale.title[1]}</span>
			</h2>
			<p class="intro">{t.scale.intro}</p>
		</div>

		<ul class="steps">
			{#each t.scale.steps as step (step.title)}
				<li class="tile">
					<span class="tag">{step.tag}</span>
					<h3>{step.title}</h3>
					<p>{step.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section class="block" aria-labelledby="source-title">
		<div class="copy">
			<h2 class="h-section" id="source-title">{t.source.title}</h2>
			<p class="intro">{t.source.intro}</p>
		</div>

		<div class="tile source">
			{#each t.source.expressions as expression (expression)}
				<code>{expression}</code>
			{/each}

			{#each polys as p (p.name)}
				<div class="scroll">
				<table>
					<caption>{p.name}</caption>
					<thead>
						<tr>
							<th scope="col">{table.coefficient}</th>
							<th scope="col">{c.men}</th>
							<th scope="col">{c.women}</th>
						</tr>
					</thead>
					<tbody>
						{#each p.poly.men.coefficients as _, i (i)}
							<tr>
								<th scope="row">{LETTERS[i]}</th>
								<td>{p.poly.men.coefficients[i]}</td>
								<td>{p.poly.women.coefficients[i]}</td>
							</tr>
						{/each}
					</tbody>
				</table>
				</div>
			{/each}

			{#if formula === 'ipfGl'}
				<div class="scroll">
				<table>
					<caption>{m().strength.names.ipfGl}</caption>
					<thead>
						<tr>
							<th scope="col">{c.event}</th>
							<th scope="col" class="text">{c.equipment}</th>
							<th scope="col" class="text">{c.sex}</th>
							<th scope="col">A</th>
							<th scope="col">B</th>
							<th scope="col">C</th>
						</tr>
					</thead>
					<tbody>
						{#each IPF_ROWS as row (`${row.event}-${row.equipment}-${row.sex}`)}
							<tr>
								<th scope="row">{row.event === 'bench' ? c.benchOnly : c.powerlifting}</th>
								<td class="text">{row.equipment === 'classic' ? c.classic : c.equipped}</td>
								<td class="text">{row.sex === 'men' ? c.men : c.women}</td>
								{#each row.abc as value, i (i)}
									<td>{value}</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
				</div>
			{/if}

			<p>{t.source.caveat}</p>
			<ul class="refs">
				{#each t.source.refs as ref (ref)}
					<li>{@html ref}</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="block">
		<Questions items={t.questions} />
	</section>

	<ToolInApp title={m().strength.app.title}>{@html m().strength.app.text}</ToolInApp>
	<TermLinks
		terms={[
			{ id: 'wilks-score', label: 'Wilks' },
			{ id: 'dots-score', label: 'DOTS' },
			{ id: 'ipf-gl-points', label: 'IPF GL' }
		]}
	/>
</SearchPage>

<style>
	/* Hero ---------------------------------------------------------------- */

	.hero {
		max-width: var(--width-copy);
		margin: clamp(var(--space-32), 6vw, var(--space-80)) auto 0;
		text-align: center;
	}

	.hero h1 {
		margin-bottom: var(--space-24);
	}

	.hero .lead {
		max-width: 38ch;
		margin-inline: auto;
	}

	/* Sections ------------------------------------------------------------ */

	.block {
		margin-top: var(--section-gap);
	}

	.copy {
		max-width: var(--width-copy);
		margin-inline: auto;
		text-align: center;
	}

	.copy .intro {
		max-width: 46rem;
		margin: var(--space-24) auto 0;
	}

	.steps {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-20);
		margin: clamp(var(--space-40), 5vw, var(--space-64)) 0 0;
		padding: 0;
		list-style: none;
	}

	.steps .tile {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		padding: clamp(var(--space-24), 3vw, var(--space-40));
	}

	.steps .tag {
		color: var(--lime-ink);
	}

	.steps h3 {
		margin: 0;
		font-size: var(--type-tile);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
	}

	.steps p {
		margin: 0;
		color: var(--fg-muted);
		line-height: 1.5;
	}

	/* Where the numbers come from: the formula, its coefficients, the sources. */
	.source {
		display: grid;
		gap: var(--space-16);
		max-width: 52rem;
		margin: clamp(var(--space-40), 5vw, var(--space-64)) auto 0;
		min-width: 0;
		padding: clamp(var(--space-24), 4vw, var(--space-48));
	}

	/* A wide coefficient table scrolls on its own; the copy around it stays put. */
	.scroll {
		min-width: 0;
		overflow-x: auto;
	}

	.source code {
		font-family: var(--font-display);
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		color: var(--lime-ink);
	}

	.source p {
		margin: 0;
		color: var(--fg-muted);
		line-height: 1.5;
	}

	table {
		width: 100%;
		margin-top: var(--space-8);
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}

	caption {
		padding-bottom: var(--space-8);
		font-weight: var(--weight-semibold);
		text-align: left;
	}

	th,
	td {
		padding: var(--space-8) var(--space-12) var(--space-8) 0;
		border-top: 1px solid var(--border-strong);
		text-align: right;
		white-space: nowrap;
	}

	th:first-child,
	.text {
		text-align: left;
	}

	tbody th {
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
	}

	thead th {
		border-top: 0;
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	td {
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: var(--font-size-100);
	}

	td.text {
		font-family: inherit;
	}

	.refs {
		display: grid;
		gap: var(--space-8);
		margin: 0;
		padding: var(--space-16) 0 0;
		border-top: 1px solid var(--border-strong);
		list-style: none;
		color: var(--fg-muted);
		font-size: var(--font-size-150);
		line-height: 1.5;
	}

	/* Small screens ------------------------------------------------------- */

	@media (max-width: 52rem) {
		.steps {
			grid-template-columns: 1fr;
		}
	}
</style>
