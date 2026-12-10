<script lang="ts">
	import { untrack } from 'svelte';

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

	// The prerendered example: 225 lb for 5, a common bench set.
	const set = new LiftSet(MAIN_PRESET, untrack(() => units.unit));

	const estimates = $derived(
		FORMULAS.map((f) => ({ ...f, value: set.valid ? f.estimate(set.weight, set.reps) : null }))
	);

	const questions = [
		{
			q: 'How accurate is an estimated one rep max?',
			a: 'From a hard set of 2–6 reps, the estimate is usually within a few percent of what you could actually lift. It gets less reliable as reps rise, and it assumes the set was close to failure — a set with plenty left in the tank will read low.'
		},
		{
			q: `Why only up to ${MAX_REPS} reps?`,
			a: `The formulas are fitted to heavy, low-rep sets. Past about 10–12 reps, muscular endurance matters more than strength and the formulas drift apart quickly, so ${MAX_REPS} is where this calculator stops.`
		},
		{
			q: 'Which formula should I use?',
			a: 'Pick one and stick with it — a consistent estimate tracks your progress better than switching between them. Epley is the most common, and it is the one eassy uses in the app.'
		},
		{
			q: 'How do I use my 1RM to choose working weights?',
			a: 'Most programs prescribe weights as a percentage of your one rep max: around 85% for sets of 5, around 75% for sets of 8, and around 65% for sets of 12. The table above works out each weight from your max.'
		},
		{
			q: 'Should I test a true one rep max instead?',
			a: 'You can, with a spotter and a proper warm-up, but it is slow to recover from and carries more risk of injury. For most lifters, re-estimating from a hard set every few weeks is enough.'
		}
	];

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: 'One rep max calculator',
			url: absolute(ONE_REP_MAX_PATH),
			applicationCategory: 'HealthApplication',
			operatingSystem: 'Any',
			browserRequirements: 'Requires JavaScript',
			description:
				'Estimate your one rep max (1RM) from the weight and reps of any set, with the Epley, Brzycki and Lombardi formulas.',
			offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute('/') }
		}
	];
</script>

<SearchPage
	title="One Rep Max Calculator (1RM) — Free, kg & lb — eassy"
	description="Estimate your one rep max from any set of 1 to 12 reps. Uses the Epley formula and compares it with Brzycki and Lombardi. Works in kg and lb."
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Tools', path: '/tools' },
		{ name: 'One rep max calculator', path: ONE_REP_MAX_PATH }
	]}
	{jsonLd}
	placement="tool-1rm"
>
	<header class="hero">
		<span class="eyebrow">One rep max calculator</span>
		<h1 class="h-xl">Know your max.<br />Skip the test.</h1>
		<p class="lead">
			Enter one hard set. Get the <strong>most you could lift for a single rep</strong> — no spotter,
			no max-out day.
		</p>
	</header>

	<OneRepMaxCalculator {set} />
	<LiftPills />

	<section class="block" aria-labelledby="percent-title">
		<div class="copy">
			<h2 class="h-section" id="percent-title">Every percentage.<br />One table.</h2>
			<p class="intro">
				Most programs prescribe weights as a percentage of your one rep max. Here is each one from
				yours, rounded to what you can load on the bar.
			</p>
		</div>
		<PercentTable oneRepMax={set.oneRepMax} />
	</section>

	<section class="block" aria-labelledby="formulas-title">
		<div class="copy">
			<h2 class="h-section" id="formulas-title">One set. Three formulas.</h2>
			<p class="intro">
				Each formula turns a set into an estimate a little differently. A single rep returns the
				weight itself; the gap between them grows with every rep after that.
			</p>
		</div>

		<ul class="formulas">
			{#each estimates as f (f.id)}
				<li class="tile" class:primary={f.id === 'epley'}>
					<span class="tag">{f.id === 'epley' ? 'Used above' : 'For comparison'}</span>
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

	<ToolInApp title={['Your max, kept current.', 'Every set you log.']}>
		<strong>eassy works out an estimated max for every exercise</strong> from your best logged set,
		with the same Epley formula, on iPhone and Apple Watch. Smart Progression then suggests the next
		weight to try.
	</ToolInApp>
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
