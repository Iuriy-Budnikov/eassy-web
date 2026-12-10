<script lang="ts">
	import { onMount } from 'svelte';
	import { Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';

	import { captureToolUsed } from '$lib/analytics';
	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { EPLEY, FORMULAS, MAX_REPS, isValidSet } from '$lib/tools/one-rep-max';
	import { loadUnit, setUnit, units, type Unit } from '$lib/tools/units.svelte';

	/*
	 * After Apple's product pages: a centred claim, the calculator as one large
	 * tile (inputs on the left, the answer on the right), then the formulas as
	 * tiles, questions as disclosure rows, and the app itself.
	 *
	 * Reps are chosen from pills rather than typed, so the set is always one
	 * the formulas can estimate from; weight is typed or stepped.
	 */

	const PATH = '/tools/one-rep-max-calculator';
	const LB_PER_KG = 2.20462;
	const REP_CHOICES = Array.from({ length: MAX_REPS }, (_, i) => i + 1);
	/** What one press of − or + adds: a pair of the smallest common plates. */
	const STEP: Record<Unit, number> = { lb: 5, kg: 2.5 };

	// The prerendered example: 225 lb for 5, a common bench set.
	let weight = $state(225);
	let reps = $state(5);

	const valid = $derived(isValidSet(weight, reps));
	const estimates = $derived(
		FORMULAS.map((f) => ({ ...f, value: valid ? f.estimate(weight, reps) : null }))
	);
	const headline = $derived(estimates[0].value);

	// The big number counts to each new answer rather than jumping. It starts
	// at the prerendered answer so the HTML and the first paint agree.
	const shown = new Tween(EPLEY.estimate(225, 5), { duration: 450, easing: cubicOut });
	$effect(() => {
		if (headline === null) return;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		shown.set(headline, reduce ? { duration: 0 } : undefined);
	});

	/** Rounded to what a lifter would load: whole lb, half kg. */
	function round(value: number, unit: Unit): number {
		const step = unit === 'kg' ? 0.5 : 1;
		return Math.round(value / step) * step;
	}

	function format(value: number | null, unit: Unit): string {
		return value === null ? '—' : round(value, unit).toLocaleString('en-US');
	}

	function convert(value: number, from: Unit, to: Unit): number {
		if (from === to) return value;
		return round(to === 'kg' ? value / LB_PER_KG : value * LB_PER_KG, to);
	}

	onMount(() => {
		const before = units.unit;
		loadUnit();
		if (units.unit !== before) weight = convert(weight, before, units.unit);
	});

	function chooseUnit(unit: Unit) {
		if (unit === units.unit) return;
		weight = convert(weight, units.unit, unit);
		setUnit(unit);
	}

	function used() {
		if (isValidSet(weight, reps)) captureToolUsed('one-rep-max');
	}

	function stepWeight(direction: 1 | -1) {
		const step = STEP[units.unit];
		const base = Number.isFinite(weight) ? weight : 0;
		// Move to the next step on the grid, so 223 + 5 lands on 225, not 228.
		const next =
			direction > 0
				? Math.floor(base / step) * step + step
				: Math.ceil(base / step) * step - step;
		weight = Math.max(step, next);
		used();
	}

	function chooseReps(n: number) {
		reps = n;
		used();
	}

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
			a: 'Most programs prescribe weights as a percentage of your one rep max: around 85% for sets of 5, around 75% for sets of 8, and around 65% for sets of 12.'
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
			url: absolute(PATH),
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
		{ name: 'One rep max calculator', path: PATH }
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

	<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label="One rep max calculator">
		<div class="inputs">
			<div class="row head">
				<span class="step-label">Your set</span>
				<div class="segmented" role="radiogroup" aria-label="Units">
					{#each ['lb', 'kg'] as const as unit (unit)}
						<button
							type="button"
							role="radio"
							aria-checked={units.unit === unit}
							onclick={() => chooseUnit(unit)}>{unit}</button
						>
					{/each}
				</div>
			</div>

			<div class="field">
				<label for="weight">Weight</label>
				<div class="stepper">
					<button
						type="button"
						class="round"
						aria-label="Less weight"
						onclick={() => stepWeight(-1)}>−</button
					>
					<span class="number">
						<input
							id="weight"
							type="number"
							inputmode="decimal"
							min="0"
							step="any"
							bind:value={weight}
							oninput={used}
						/>
						<span class="unit">{units.unit}</span>
					</span>
					<button type="button" class="round" aria-label="More weight" onclick={() => stepWeight(1)}
						>+</button
					>
				</div>
			</div>

			<div class="field">
				<span class="label" id="reps-label">Reps</span>
				<div class="pills" role="radiogroup" aria-labelledby="reps-label">
					{#each REP_CHOICES as n (n)}
						<button
							type="button"
							role="radio"
							aria-checked={reps === n}
							onclick={() => chooseReps(n)}>{n}</button
						>
					{/each}
				</div>
			</div>
		</div>

		<div class="answer">
			<output for="weight" aria-live="polite">
				<span class="step-label">Estimated one rep max</span>
				<span class="value">
					{headline === null ? '—' : format(shown.current, units.unit)}<span class="value-unit"
						>{units.unit}</span
					>
				</span>
				<span class="basis">
					{#if valid}
						From {format(weight, units.unit)}&nbsp;{units.unit} × {reps}
						{reps === 1 ? 'rep' : 'reps'}, with the Epley formula.
					{:else}
						Enter the weight you lifted.
					{/if}
				</span>
			</output>

			<dl class="others">
				{#each estimates.slice(1) as f (f.id)}
					<div>
						<dt>{f.name}</dt>
						<dd>{format(f.value, units.unit)} {units.unit}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</form>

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

	<section class="block app" aria-labelledby="app-title">
		<div class="copy">
			<span class="eyebrow">eassy</span>
			<h2 class="h-section" id="app-title">Your max, kept current.<br />Every set you log.</h2>
			<p class="intro">
				<strong>eassy works out an estimated max for every exercise</strong> from your best logged set,
				with the same Epley formula, on iPhone and Apple Watch. Smart Progression then suggests the
				next weight to try.
			</p>
		</div>
		<picture>
			<source
				media="(max-width: 52rem)"
				srcset="/media/progression/progression-3d-small-end.webp"
				width="839"
				height="960"
			/>
			<img
				class="shot"
				src="/media/progression/progression-3d-large-end-1x.webp"
				srcset="/media/progression/progression-3d-large-end-1x.webp 1260w, /media/progression/progression-3d-large-end.webp 2520w"
				sizes="(max-width: 80rem) 100vw, 80rem"
				width="1260"
				height="612"
				alt="eassy on Apple Watch and iPhone: Smart Progression suggests adding 5 lb to a barbell bent over row because the target was hit last time."
				loading="lazy"
				decoding="async"
			/>
		</picture>
	</section>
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

	/* Calculator ---------------------------------------------------------- */

	.calc {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		max-width: 68rem;
		margin: clamp(var(--space-48), 7vw, var(--space-96)) auto 0;
	}

	.inputs,
	.answer {
		display: flex;
		flex-direction: column;
		gap: var(--space-32);
		padding: clamp(var(--space-24), 4vw, var(--space-56));
	}

	.answer {
		justify-content: space-between;
		border-inline-start: 1px solid var(--border-strong);
	}

	.row.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
	}

	.step-label,
	.label,
	label {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	.field {
		display: grid;
		gap: var(--space-12);
	}

	/* Apple's segmented control: a recessed track with a raised thumb. */
	.segmented {
		display: inline-flex;
		padding: 2px;
		border-radius: var(--radius-round);
		background: var(--bg);
	}

	.segmented button {
		min-width: 3.25rem;
		height: 2rem;
		padding: 0 var(--space-12);
		border: 0;
		border-radius: var(--radius-round);
		background: none;
		color: var(--fg-muted);
		font: inherit;
		font-size: var(--font-size-150);
		cursor: pointer;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}

	.segmented button[aria-checked='true'] {
		background: var(--border-strong);
		color: var(--fg);
	}

	.stepper {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--space-12);
	}

	.round {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: var(--border-strong);
		color: var(--fg);
		font: inherit;
		font-size: 1.5rem;
		line-height: 1;
		cursor: pointer;
		transition: background-color var(--duration-fast) var(--ease-out);
	}

	.round:hover {
		background: #4a4a4d;
	}

	.round:active {
		transform: scale(0.94);
	}

	.number {
		display: flex;
		align-items: baseline;
		justify-content: center;
		gap: var(--space-8);
		padding-block: var(--space-8);
		border-bottom: 1px solid var(--border-strong);
		transition: border-color var(--duration-fast) var(--ease-out);
	}

	.number:focus-within {
		border-color: var(--lime-ink);
	}

	.number input {
		width: 5ch;
		min-width: 0;
		padding: 0;
		border: 0;
		background: none;
		color: var(--fg);
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 4.6vw, 3.25rem);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.03em;
		text-align: center;
		font-variant-numeric: tabular-nums;
		appearance: textfield;
		-moz-appearance: textfield;
	}

	.number input::-webkit-inner-spin-button,
	.number input::-webkit-outer-spin-button {
		appearance: none;
		margin: 0;
	}

	.number input:focus {
		outline: none;
	}

	.number .unit {
		color: var(--fg-muted);
		font-size: var(--font-size-350);
	}

	/* Reps as Apple Store-style option pills: six to a row, two rows. */
	.pills {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: var(--space-8);
	}

	.pills button {
		height: 2.75rem;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-700);
		background: none;
		color: var(--fg);
		font: inherit;
		font-size: var(--font-size-300);
		font-variant-numeric: tabular-nums;
		cursor: pointer;
		transition:
			border-color var(--duration-fast) var(--ease-out),
			background-color var(--duration-fast) var(--ease-out);
	}

	.pills button:hover {
		border-color: var(--fg-muted);
	}

	.pills button[aria-checked='true'] {
		border-color: var(--lime-ink);
		box-shadow: inset 0 0 0 1px var(--lime-ink);
		background: var(--lime-soft);
	}

	.segmented button:focus-visible,
	.round:focus-visible,
	.pills button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	output {
		display: grid;
		gap: var(--space-12);
	}

	.value {
		display: flex;
		align-items: baseline;
		gap: var(--space-12);
		font-family: var(--font-display);
		font-size: clamp(4.5rem, 11vw, 8.5rem);
		font-weight: var(--weight-bold);
		line-height: 0.95;
		letter-spacing: -0.05em;
		color: var(--lime-ink);
		font-variant-numeric: tabular-nums;
	}

	.value-unit {
		font-size: 0.3em;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg-muted);
	}

	.basis {
		color: var(--fg-muted);
		font-size: var(--font-size-150);
		line-height: 1.5;
	}

	.others {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-16);
		margin: 0;
		padding-top: var(--space-24);
		border-top: 1px solid var(--border-strong);
	}

	.others dt {
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	.others dd {
		margin: var(--space-4) 0 0;
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		font-variant-numeric: tabular-nums;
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

	/* The render leaves its left third empty (it was framed for a Progress
	   row), so it is shifted left by that margin to centre the devices. */
	.app .shot {
		display: block;
		width: 100%;
		max-width: 72rem;
		height: auto;
		margin: clamp(var(--space-40), 5vw, var(--space-64)) auto 0;
		translate: -15% 0;
	}

	/* Small screens ------------------------------------------------------- */

	@media (max-width: 52rem) {
		.calc {
			grid-template-columns: 1fr;
		}

		.answer {
			border-inline-start: 0;
			border-top: 1px solid var(--border-strong);
		}

		.formulas {
			grid-template-columns: 1fr;
		}

		/* The phone-sized render centres its devices but leaves its top half
		   and its sides empty, so those are cropped away. */
		.app picture {
			display: block;
			overflow: hidden;
		}

		.app .shot {
			width: 155%;
			max-width: none;
			margin-inline-start: -27.5%;
			aspect-ratio: 839 / 500;
			object-fit: cover;
			object-position: bottom;
			translate: none;
		}
	}
</style>
