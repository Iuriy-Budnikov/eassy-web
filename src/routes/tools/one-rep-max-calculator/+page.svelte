<script lang="ts">
	import { onMount } from 'svelte';

	import { captureToolUsed } from '$lib/analytics';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import { EPLEY, FORMULAS, MAX_REPS, isValidSet } from '$lib/tools/one-rep-max';
	import { loadUnit, setUnit, units, type Unit } from '$lib/tools/units.svelte';

	const PATH = '/tools/one-rep-max-calculator';
	const LB_PER_KG = 2.20462;

	// The prerendered example: 225 lb for 5, a common bench set.
	let weight = $state(225);
	let reps = $state(5);

	const valid = $derived(isValidSet(weight, reps));
	const estimates = $derived(
		FORMULAS.map((f) => ({ ...f, value: valid ? f.estimate(weight, reps) : null }))
	);
	const headline = $derived(estimates[0].value);

	/** Rounded to what a lifter would load: whole lb, half kg. */
	function format(value: number | null, unit: Unit): string {
		if (value === null) return '—';
		const step = unit === 'kg' ? 0.5 : 1;
		const rounded = Math.round(value / step) * step;
		return `${rounded.toLocaleString('en-US')} ${unit}`;
	}

	onMount(() => {
		const before = units.unit;
		loadUnit();
		if (units.unit !== before) weight = convert(weight, before, units.unit);
	});

	function convert(value: number, from: Unit, to: Unit): number {
		if (from === to) return value;
		const next = to === 'kg' ? value / LB_PER_KG : value * LB_PER_KG;
		const step = to === 'kg' ? 0.5 : 1;
		return Math.round(next / step) * step;
	}

	function chooseUnit(unit: Unit) {
		if (unit === units.unit) return;
		weight = convert(weight, units.unit, unit);
		setUnit(unit);
	}

	function used() {
		if (isValidSet(weight, reps)) captureToolUsed('one-rep-max');
	}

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
	<h1 class="h-section">One rep max calculator</h1>
	<p class="intro">
		Enter the weight and reps of a hard set and get your estimated <strong>one rep max</strong> — the
		most you could lift for a single rep — without having to test it.
	</p>

	<form class="tile calc" onsubmit={(e) => e.preventDefault()}>
		<div class="fields">
			<label>
				<span>Weight lifted</span>
				<span class="input">
					<input
						type="number"
						inputmode="decimal"
						min="0"
						step="any"
						bind:value={weight}
						oninput={used}
					/>
					<span class="suffix">{units.unit}</span>
				</span>
			</label>

			<label>
				<span>Reps</span>
				<input
					type="number"
					inputmode="numeric"
					min="1"
					max={MAX_REPS}
					step="1"
					bind:value={reps}
					oninput={used}
				/>
			</label>

			<fieldset class="units">
				<legend>Units</legend>
				{#each ['lb', 'kg'] as const as unit (unit)}
					<button
						type="button"
						aria-pressed={units.unit === unit}
						onclick={() => chooseUnit(unit)}>{unit}</button
					>
				{/each}
			</fieldset>
		</div>

		<output class="result" aria-live="polite">
			<span class="label">Estimated 1RM</span>
			<span class="value">{format(headline, units.unit)}</span>
			{#if !valid}
				<span class="hint">Enter a weight and between 1 and {MAX_REPS} reps.</span>
			{/if}
		</output>

		<table class="formulas">
			<caption class="visually-hidden">Estimated 1RM by formula</caption>
			<thead>
				<tr><th scope="col">Formula</th><th scope="col">Estimated 1RM</th></tr>
			</thead>
			<tbody>
				{#each estimates as f (f.id)}
					<tr>
						<th scope="row">{f.name}</th>
						<td>{format(f.value, units.unit)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</form>

	<article class="prose">
		<h2>How the one rep max is estimated</h2>
		<p>
			The headline number uses the <strong>Epley formula</strong>, the one most coaches and apps
			default to: <code>{EPLEY.expression}</code>. A single rep returns the weight itself. The table
			shows two other common formulas beside it, so you can see how far the estimates spread for
			your set.
		</p>
		<ul>
			{#each FORMULAS as f (f.id)}
				<li><strong>{f.name}:</strong> <code>{f.expression}</code></li>
			{/each}
		</ul>

		<h2>Why only up to {MAX_REPS} reps</h2>
		<p>
			Every formula is fitted to sets close to failure at low reps. Past about 10–12 reps,
			endurance matters more than strength and the estimates drift apart quickly. For the closest
			number, use a set of 2–6 reps taken to within a rep or two of failure.
		</p>

		<h2>Using your 1RM</h2>
		<p>
			Most programs prescribe working weights as a percentage of your one rep max — 75% for sets of
			about 8, 85% for sets of about 5. Re-estimate after every few weeks of training rather than
			testing a true max, which is slow to recover from and carries more risk of injury.
		</p>

		<h2>Track it automatically</h2>
		<p>
			eassy shows an estimated max for every exercise, worked out with the same Epley formula from
			your best logged set, as you train on your iPhone or Apple Watch. Smart Progression then
			suggests the next weight to try.
		</p>
	</article>
</SearchPage>

<style>
	h1 {
		margin-bottom: var(--space-16);
	}

	.calc {
		display: grid;
		gap: var(--space-32);
		margin-top: var(--space-48);
		padding: clamp(var(--space-24), 4vw, var(--space-48));
	}

	.fields {
		display: grid;
		grid-template-columns: 1fr 1fr auto;
		gap: var(--space-16);
		align-items: end;
	}

	label {
		display: grid;
		gap: var(--space-8);
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	.input {
		position: relative;
		display: block;
	}

	input {
		box-sizing: border-box;
		width: 100%;
		height: 3rem;
		padding: 0 var(--space-16);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-700);
		background: var(--bg);
		color: var(--fg);
		font: inherit;
		font-size: var(--font-size-350);
	}

	.input input {
		padding-inline-end: 3rem;
	}

	input:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.suffix {
		position: absolute;
		inset-block: 0;
		inset-inline-end: var(--space-16);
		display: flex;
		align-items: center;
		color: var(--fg-muted);
		pointer-events: none;
	}

	.units {
		display: flex;
		margin: 0;
		padding: 0;
		border: 0;
		height: 3rem;
		border-radius: var(--radius-round);
		background: var(--bg);
		overflow: hidden;
	}

	.units legend {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}

	.units button {
		min-width: 3.5rem;
		padding: 0 var(--space-16);
		border: 0;
		background: none;
		color: var(--fg-muted);
		font: inherit;
		cursor: pointer;
	}

	.units button[aria-pressed='true'] {
		background: var(--fg);
		color: var(--bg);
		border-radius: var(--radius-round);
	}

	.units button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: -2px;
	}

	.result {
		display: grid;
		gap: var(--space-4);
	}

	.result .label {
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	.result .value {
		font-family: var(--font-display);
		font-size: var(--type-stat);
		font-weight: var(--weight-bold);
		line-height: 1;
		letter-spacing: -0.04em;
		color: var(--lime-ink);
		font-variant-numeric: tabular-nums;
	}

	.result .hint {
		color: var(--warn);
		font-size: var(--font-size-100);
	}

	.formulas {
		width: 100%;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}

	.formulas th,
	.formulas td {
		padding: var(--space-12) 0;
		border-top: 1px solid var(--border-strong);
		text-align: start;
		font-weight: var(--weight-regular);
	}

	.formulas thead th {
		border-top: 0;
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	.formulas td {
		text-align: end;
	}

	.formulas thead th:last-child {
		text-align: end;
	}

	.prose {
		max-width: var(--width-prose);
		margin-top: var(--space-80);
	}

	.prose h2 {
		margin: var(--space-56) 0 var(--space-16);
		font-size: clamp(1.5rem, 2.6vw, 2rem);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
	}

	.prose p,
	.prose li {
		color: var(--fg-muted);
		font-size: var(--type-intro);
		line-height: 1.6;
	}

	.prose strong {
		color: var(--fg);
		font-weight: var(--weight-medium);
	}

	.prose code {
		padding: 0.1em 0.35em;
		border-radius: var(--radius-400);
		background: var(--code-bg);
		color: var(--fg);
		font-size: 0.9em;
	}

	@media (max-width: 40rem) {
		.fields {
			grid-template-columns: 1fr 1fr;
		}

		.units {
			grid-column: 1 / -1;
			justify-self: start;
		}
	}
</style>
