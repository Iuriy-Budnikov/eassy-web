<script lang="ts">
	import { href, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { ONE_REP_MAX_PATH } from '$lib/tools/lifts';
	import { RPE_CHART_PATH } from '$lib/tools/rpe';
	import RpeChart from '$lib/tools/RpeChart.svelte';
	import TermLinks from '$lib/glossary/TermLinks.svelte';
	import ToolInApp from '$lib/tools/ToolInApp.svelte';

	/*
	 * After the Warm-up calculator's page: a centred claim, the one rep max
	 * input and the chart, a row of tiles on reading RPE and RIR, where the
	 * numbers come from, questions as disclosure rows, and the app itself.
	 * Copy drafted by Claude for the owner to edit.
	 */

	const t = $derived(m().rpe);
	const path = $derived(href(RPE_CHART_PATH));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: t.calc.label,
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
		{ name: t.calc.label, path }
	]}
	{jsonLd}
	placement="tool-rpe"
>
	<header class="hero">
		<span class="eyebrow">{t.eyebrow}</span>
		<h1 class="h-xl">{t.claim[0]}<br />{t.claim[1]}</h1>
		<p class="lead">{@html t.lead}</p>
	</header>

	<RpeChart />

	<p class="intro next">{@html t.toOneRepMax.replace('{href}', href(ONE_REP_MAX_PATH))}</p>

	<section class="block" aria-labelledby="read-title">
		<div class="copy">
			<h2 class="h-section" id="read-title">
				{t.read.title[0]}<br /><span class="h-more">{t.read.title[1]}</span>
			</h2>
			<p class="intro">{t.read.intro}</p>
		</div>

		<ul class="steps">
			{#each t.read.steps as step (step.title)}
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
			<code>{t.source.expression}</code>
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

	<ToolInApp title={t.app.title}>{@html t.app.text}</ToolInApp>
	<TermLinks
		terms={[
			{ id: 'rpe', label: 'RPE' },
			{ id: 'rir', label: 'RIR' }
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

	.next {
		max-width: 44rem;
		margin: var(--space-32) auto 0;
		color: var(--fg-muted);
		text-align: center;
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

	/* Where the numbers come from: the formula, its limits, the sources. */
	.source {
		display: grid;
		gap: var(--space-16);
		max-width: 52rem;
		margin: clamp(var(--space-40), 5vw, var(--space-64)) auto 0;
		padding: clamp(var(--space-24), 4vw, var(--space-48));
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
