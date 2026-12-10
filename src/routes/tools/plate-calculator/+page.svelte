<script lang="ts">
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { ONE_REP_MAX_PATH } from '$lib/tools/lifts';
	import PlateCalculator from '$lib/tools/PlateCalculator.svelte';
	import { PLATE_CALCULATOR_PATH } from '$lib/tools/plates';
	import ToolInApp from '$lib/tools/ToolInApp.svelte';

	/*
	 * After Apple's product pages: a centred claim, the calculator as one large
	 * tile, a row of tiles on loading a bar, questions as disclosure rows, and
	 * the app itself. Copy drafted by Claude for the owner to edit.
	 */

	const steps = [
		{
			title: 'Heaviest on first.',
			text: 'Slide the big plates on against the inner collar, then the smaller ones outside them. The calculator lists them in that order.'
		},
		{
			title: 'Same on both sides.',
			text: 'Load one side, then mirror it on the other before you lift. An uneven bar tips and twists, even by a small plate.'
		},
		{
			title: 'Collar every set.',
			text: 'Clip the plates in place so they can’t creep along the sleeve. Spring clips weigh next to nothing; competition collars weigh 2.5 kg each.'
		}
	];

	const questions = [
		{
			q: 'Does the target weight include the bar?',
			a: 'Yes. Enter the total you want to lift, bar included, and the calculator takes the bar off before working out the plates for each side.'
		},
		{
			q: 'How much does a barbell weigh?',
			a: 'A standard Olympic barbell weighs 20 kg, sold as 45 lb in the US (it is really 44 lb). A women’s Olympic bar weighs 15 kg, or 35 lb. If yours is stamped with something else, choose Custom and type it in.'
		},
		{
			q: 'How much does an EZ bar weigh?',
			a: 'It depends on the make: anything from about 7 to 13 kg, or 15 to 30 lb. The calculator assumes 10 kg or 25 lb; check the stamp on yours and use Custom if it differs.'
		},
		{
			q: 'Why can’t it load my exact weight?',
			a: 'Plates go on in pairs, so the smallest jump is twice your smallest plate: 5 lb with 2.5 lb plates, 2.5 kg with 1.25 kg plates. When the target falls between, the calculator loads the closest weight under it and tells you the next one up.'
		},
		{
			q: 'Can I mix kg and lb plates?',
			a: 'You can, but the totals stop being round: a 20 kg plate is 44.1 lb, and a 45 lb plate is 20.4 kg. The calculator works in one unit at a time, so pick the one your plates are marked in.'
		},
		{
			q: 'Do collars count toward the weight?',
			a: 'Spring clips are light enough to ignore. Competition collars weigh 2.5 kg each, so add 5 kg to the bar with Custom if you use them.'
		}
	];

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: 'Plate calculator',
			url: absolute(PLATE_CALCULATOR_PATH),
			applicationCategory: 'HealthApplication',
			operatingSystem: 'Any',
			browserRequirements: 'Requires JavaScript',
			description:
				'Work out which plates to load on each side of a barbell for any target weight, in kg or lb, for your bar and the plates you have.',
			offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute('/') }
		}
	];
</script>

<SearchPage
	title="Plate Calculator — Barbell Plates per Side, kg & lb — eassy"
	description="Enter a target weight and see which plates to load on each side of the bar. Choose your bar and the plates your gym has. Works in kg and lb."
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Tools', path: '/tools' },
		{ name: 'Plate calculator', path: PLATE_CALCULATOR_PATH }
	]}
	{jsonLd}
	placement="tool-plates"
>
	<header class="hero">
		<span class="eyebrow">Plate calculator</span>
		<h1 class="h-xl">Any weight.<br />Loaded right.</h1>
		<p class="lead">
			Enter the weight you want on the bar. See the <strong>plates to load on each side</strong>, for
			your bar and the plates your gym has.
		</p>
	</header>

	<PlateCalculator />

	<p class="intro next">
		Know your max? The <a href={ONE_REP_MAX_PATH}>one rep max calculator</a> gives your weight at every
		percentage.
	</p>

	<section class="block" aria-labelledby="loading-title">
		<div class="copy">
			<h2 class="h-section" id="loading-title">Load it right.<br />Every time.</h2>
			<p class="intro">
				A few habits keep the bar level, the plates put, and the number on it the one you meant to
				lift.
			</p>
		</div>

		<ul class="steps">
			{#each steps as step, i (step.title)}
				<li class="tile">
					<span class="tag">{i + 1}</span>
					<h3>{step.title}</h3>
					<p>{step.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section class="block">
		<Questions items={questions} />
	</section>

	<ToolInApp title={['The next weight.', 'Suggested every set.']}>
		<strong>Smart Progression suggests the next weight to try</strong> for every exercise, from the sets
		you log on iPhone and Apple Watch. Load it, lift it, log it.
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

	/* Small screens ------------------------------------------------------- */

	@media (max-width: 52rem) {
		.steps {
			grid-template-columns: 1fr;
		}
	}
</style>
