<script lang="ts">
	import { untrack } from 'svelte';

	import { fill, href, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import LiftPills from '$lib/tools/LiftPills.svelte';
	import { LiftSet } from '$lib/tools/lift-set.svelte';
	import { MAIN_PRESET, ONE_REP_MAX_PATH } from '$lib/tools/lifts';
	import ToolInApp from '$lib/tools/ToolInApp.svelte';
	import { FORMULAS, MAX_REPS } from '$lib/tools/one-rep-max';
	import OneRepMaxCalculator from '$lib/tools/OneRepMaxCalculator.svelte';
	import PercentTable from '$lib/tools/PercentTable.svelte';
	import { units } from '$lib/tools/units.svelte';

	/*
	 * After Apple's product pages: a centred claim, the calculator as one large
	 * tile, the lifts it is also set up for, the %1RM table, then the formulas
	 * as tiles, questions as disclosure rows, and the app itself.
	 */

	const t = $derived(m().oneRepMax);
	const path = $derived(href(ONE_REP_MAX_PATH));

	// The prerendered example: 225 lb for 5, a common bench set.
	const set = new LiftSet(MAIN_PRESET, untrack(() => units.unit));

	const estimates = $derived(
		FORMULAS.map((f) => ({
			...f,
			...t.formulas[f.id],
			value: set.valid ? f.estimate(set.weight, set.reps) : null
		}))
	);

	const questions = $derived(
		t.questions.map(({ q, a }) => ({ q: fill(q, { max: MAX_REPS }), a: fill(a, { max: MAX_REPS }) }))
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
	placement="tool-1rm"
>
	<header class="hero">
		<span class="eyebrow">{t.name}</span>
		<h1 class="h-xl">{t.claim[0]}<br />{t.claim[1]}</h1>
		<p class="lead">{@html t.lead}</p>
	</header>

	<OneRepMaxCalculator {set} />
	<LiftPills />

	<section class="block" aria-labelledby="percent-title">
		<div class="copy">
			<h2 class="h-section" id="percent-title">{t.percent.title[0]}<br /><span class="h-more">{t.percent.title[1]}</span></h2>
			<p class="intro">{t.percent.intro}</p>
		</div>
		<PercentTable oneRepMax={set.oneRepMax} />
	</section>

	<section class="block" aria-labelledby="formulas-title">
		<div class="copy">
			<h2 class="h-section" id="formulas-title">{t.formulas.title}</h2>
			<p class="intro">{t.formulas.intro}</p>
		</div>

		<ul class="formulas">
			{#each estimates as f (f.id)}
				<li class="tile" class:primary={f.id === 'epley'}>
					<span class="tag">{f.id === 'epley' ? t.formulas.used : t.formulas.compare}</span>
					<h3>{f.name}</h3>
					<code>{f.expression}</code>
					<p>{f.note}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section class="block">
		<Questions items={questions} />
	</section>

	<ToolInApp title={t.app.title}>{@html t.app.text}</ToolInApp>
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

	.formulas {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-20);
		margin: clamp(var(--space-40), 5vw, var(--space-64)) 0 0;
		padding: 0;
		list-style: none;
	}

	.formulas .tile {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		padding: clamp(var(--space-24), 3vw, var(--space-40));
	}

	.formulas .tile.primary {
		box-shadow: inset 0 0 0 1px var(--lime-ink);
	}

	.formulas .primary .tag {
		color: var(--lime-ink);
	}

	.formulas h3 {
		margin: 0;
		font-size: var(--type-tile);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
	}

	.formulas code {
		font-family: var(--font-mono);
		font-size: var(--font-size-150);
		color: var(--fg);
	}

	.formulas p {
		margin: 0;
		color: var(--fg-muted);
		line-height: 1.5;
	}

	/* Small screens ------------------------------------------------------- */

	@media (max-width: 52rem) {
		.formulas {
			grid-template-columns: 1fr;
		}
	}
</style>
