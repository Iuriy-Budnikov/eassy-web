<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';

	import { captureToolUsed } from '$lib/analytics';
	import { fill, m, plural } from '$lib/i18n';
	import type { LiftSet } from './lift-set.svelte';
	import { FORMULAS, MAX_REPS, isValidSet } from './one-rep-max';
	import {
		PLATE_STEP,
		convertWeight,
		formatWeight,
		loadUnit,
		setUnit,
		units,
		type Unit
	} from './units.svelte';

	/**
	 * The One rep max calculator as one large tile, after Apple's product
	 * pages: inputs on the left, the answer on the right.
	 *
	 * Reps are chosen from pills rather than typed, so the set is always one
	 * the formulas can estimate from; weight is typed or stepped by a pair of
	 * the smallest common plates.
	 */
	let {
		set,
		label,
		lift
	}: {
		set: LiftSet;
		/** The form's accessible name; the main calculator's by default. */
		label?: string;
		/** The Lift variant's slug, for analytics. */
		lift?: string;
	} = $props();

	const t = $derived(m().oneRepMax);

	const REP_CHOICES = Array.from({ length: MAX_REPS }, (_, i) => i + 1);

	const estimates = $derived(
		FORMULAS.map((f) => ({ ...f, value: set.valid ? f.estimate(set.weight, set.reps) : null }))
	);
	const headline = $derived(set.oneRepMax);

	// The big number counts to each new answer rather than jumping. It starts
	// at the prerendered answer so the HTML and the first paint agree.
	const shown = new Tween(
		untrack(() => headline ?? 0),
		{ duration: 450, easing: cubicOut }
	);
	$effect(() => {
		if (headline === null) return;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		shown.set(headline, reduce ? { duration: 0 } : undefined);
	});

	// The HTML is prerendered in lb; a reader whose unit is kg gets the
	// preset's kg set rather than a converted one (100 kg, not 102).
	onMount(() => {
		const before = units.unit;
		loadUnit();
		if (units.unit !== before) set.weight = set.preset[units.unit];
	});

	function chooseUnit(unit: Unit) {
		if (unit === units.unit) return;
		set.weight = convertWeight(set.weight, units.unit, unit);
		setUnit(unit);
	}

	function used() {
		if (isValidSet(set.weight, set.reps)) captureToolUsed('one-rep-max', lift);
	}

	function stepWeight(direction: 1 | -1) {
		const step = PLATE_STEP[units.unit];
		const base = Number.isFinite(set.weight) ? set.weight : 0;
		// Move to the next step on the grid, so 223 + 5 lands on 225, not 228.
		const next =
			direction > 0
				? Math.floor(base / step) * step + step
				: Math.ceil(base / step) * step - step;
		set.weight = Math.max(step, next);
		used();
	}

	function chooseReps(n: number) {
		set.reps = n;
		used();
	}
</script>

<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label={label ?? t.name}>
	<div class="inputs">
		<div class="row head">
			<span class="step-label">{t.calc.yourSet}</span>
			<div class="segmented" role="radiogroup" aria-label={m().common.units}>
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
			<label for="weight">{t.calc.weight}</label>
			<div class="stepper">
				<button
					type="button"
					class="round"
					aria-label={t.calc.less}
					onclick={() => stepWeight(-1)}>−</button
				>
				<span class="number">
					<input
						id="weight"
						type="number"
						inputmode="decimal"
						min="0"
						step="any"
						bind:value={set.weight}
						oninput={used}
					/>
					<span class="unit">{units.unit}</span>
				</span>
				<button type="button" class="round" aria-label={t.calc.more} onclick={() => stepWeight(1)}
					>+</button
				>
			</div>
		</div>

		<div class="field">
			<span class="label" id="reps-label">{t.calc.reps}</span>
			<div class="pills" role="radiogroup" aria-labelledby="reps-label">
				{#each REP_CHOICES as n (n)}
					<button
						type="button"
						role="radio"
						aria-checked={set.reps === n}
						onclick={() => chooseReps(n)}>{n}</button
					>
				{/each}
			</div>
		</div>
	</div>

	<div class="answer">
		<output for="weight" aria-live="polite">
			<span class="step-label">{t.calc.estimated}</span>
			<span class="value">
				{headline === null ? '—' : formatWeight(shown.current, units.unit)}<span class="value-unit"
					>{units.unit}</span
				>
			</span>
			<span class="basis">
				{#if set.valid}
					{fill(t.calc.from, {
						weight: `${formatWeight(set.weight, units.unit)}\u00a0${units.unit}`,
						reps: `${set.reps}\u00a0${plural(set.reps, t.repsWord)}`
					})}
				{:else}
					{t.calc.enter}
				{/if}
			</span>
		</output>

		<dl class="others">
			{#each estimates.slice(1) as f (f.id)}
				<div>
					<dt>{f.name}</dt>
					<dd>{formatWeight(f.value, units.unit)} {units.unit}</dd>
				</div>
			{/each}
		</dl>
	</div>
</form>

<style>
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

	@media (max-width: 52rem) {
		.calc {
			grid-template-columns: 1fr;
		}

		.answer {
			border-inline-start: 0;
			border-top: 1px solid var(--border-strong);
		}
	}
</style>
