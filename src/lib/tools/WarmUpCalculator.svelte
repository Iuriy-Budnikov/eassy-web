<script lang="ts">
	import { onMount } from 'svelte';

	import { captureToolUsed } from '$lib/analytics';
	import { fill, href, m, num, pct } from '$lib/i18n';
	import BarPicker from './BarPicker.svelte';
	import { barWeight, platesOn, restoreSetup, saveSetup, switchSetupUnit } from './plate-setup.svelte';
	import { MAX_TARGET, PLATE_CALCULATOR_PATH, groupPlates, plateLink } from './plates';
	import { PLATE_STEP, convertWeight, loadUnit, setUnit, units, type Unit } from './units.svelte';
	import { WARM_UP_PRESET, warmUpRamp } from './warm-up';

	/**
	 * The Warm-up calculator as one large tile, after the Plate calculator:
	 * the working weight and the bar on the left, the Warm-up ramp on the
	 * right. The plates are the ones the reader set in the Plate calculator
	 * (the shared plate setup); every set opens there at its weight.
	 */

	// Prerendered in lb, like the other Tools.
	let working = $state(WARM_UP_PRESET.lb);

	const unit = $derived(units.unit);
	const ramp = $derived(warmUpRamp(working, barWeight(unit), platesOn(unit), unit));
	const platesPath = $derived(href(PLATE_CALCULATOR_PATH));

	onMount(() => {
		const before = units.unit;
		loadUnit();
		// A kg reader gets the kg preset, not a converted one (100 kg, not 102).
		if (units.unit !== before) working = WARM_UP_PRESET[units.unit];
		restoreSetup(units.unit);
	});

	$effect(() => saveSetup(unit));

	function used() {
		if (ramp.kind === 'ramp') captureToolUsed('warm-up-calculator');
	}

	function chooseUnit(next: Unit) {
		if (next === unit) return;
		working = convertWeight(working, unit, next);
		switchSetupUnit(unit, next);
		setUnit(next);
	}

	function stepWorking(direction: 1 | -1) {
		const step = PLATE_STEP[unit];
		const base = Number.isFinite(working) ? working : 0;
		// Move to the next step on the grid, so 223 + 5 lands on 225, not 228.
		const next =
			direction > 0
				? Math.floor(base / step) * step + step
				: Math.ceil(base / step) * step - step;
		working = Math.max(step, next);
		used();
	}

	const t = $derived(m().warmUp.calc);

	/** A weight with its unit, as the language writes it: "2,5 kg". */
	const w = (n: number) => `${num(Math.round(n * 100) / 100)} ${unit}`;
</script>

<!-- eslint-disable svelte/no-at-html-tags -->
<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label={t.label}>
	<div class="inputs">
		<div class="row head">
			<span class="step-label">{t.yourLift}</span>
			<div class="segmented" role="radiogroup" aria-label={m().common.units}>
				{#each ['lb', 'kg'] as const as u (u)}
					<button
						type="button"
						role="radio"
						aria-checked={unit === u}
						onclick={() => chooseUnit(u)}>{u}</button
					>
				{/each}
			</div>
		</div>

		<div class="field">
			<label for="working">{t.working}</label>
			<div class="stepper">
				<button
					type="button"
					class="round"
					aria-label={t.less}
					onclick={() => stepWorking(-1)}>−</button
				>
				<span class="number">
					<input
						id="working"
						type="number"
						inputmode="decimal"
						min="0"
						step="any"
						bind:value={working}
						oninput={used}
					/>
					<span class="unit">{unit}</span>
				</span>
				<button type="button" class="round" aria-label={t.more} onclick={() => stepWorking(1)}
					>+</button
				>
			</div>
		</div>

		<BarPicker {unit} onchange={used} />

		<p class="note">{@html fill(t.platesNote, { href: platesPath })}</p>
	</div>

	<div class="answer">
		<output for="working custom-bar" aria-live="polite">
			<span class="step-label">{t.ramp}</span>

			{#if ramp.kind === 'ramp'}
				<table>
					<caption class="visually-hidden">{t.ramp}</caption>
					<thead>
						<tr>
							<th scope="col">{t.weight}</th>
							<th scope="col">{t.reps}</th>
							<th scope="col">{t.eachSide}</th>
						</tr>
					</thead>
					<tbody>
						{#each ramp.sets as set, i (i)}
							<tr class:work={set.kind === 'work'}>
								<th scope="row">
									<span class="weight">{num(set.weight)}<span class="unit">&nbsp;{unit}</span></span>
									<span class="sub">
										{#if set.kind === 'bar'}{t.emptyBar}{:else if set.kind === 'work'}{t.workSets}{:else}{pct(
												set.percent ?? 0
											)}{/if}
									</span>
								</th>
								<td>{set.reps === null ? '—' : `× ${set.reps}`}</td>
								<td>
									<a
										href={plateLink(platesPath, set.weight, unit)}
										aria-label={fill(t.openPlates, { weight: w(set.weight) })}
									>
										{#if set.perSide.length === 0}
											{t.barOnly}
										{:else}
											{groupPlates(set.perSide)
												.map((g) => (g.count > 1 ? `${num(g.weight)} × ${g.count}` : num(g.weight)))
												.join(' · ')}
										{/if}
									</a>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			{/if}

			<span class="basis">
				{#if ramp.kind === 'none'}
					{ramp.tooHeavy ? fill(t.tooHeavy, { max: num(MAX_TARGET[unit]), unit }) : t.empty}
				{:else if ramp.sets.length === 1}
					{fill(t.atBar, { working: w(working), bar: w(barWeight(unit)) })}
				{:else if ramp.short > 0}
					{@html fill(t.short, {
						short: w(ramp.short),
						working: w(working),
						total: w(ramp.sets[ramp.sets.length - 1].weight)
					})}
				{:else}
					{t.howTo}
				{/if}
			</span>
		</output>
	</div>
</form>

<style>
	/* Calculator ---------------------------------------------------------- */

	.calc {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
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
		border-inline-start: 1px solid var(--border-strong);
	}

	.row.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
	}

	.step-label,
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

	input {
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
		font-variant-numeric: tabular-nums;
		text-align: center;
		appearance: textfield;
		-moz-appearance: textfield;
	}

	input::-webkit-inner-spin-button,
	input::-webkit-outer-spin-button {
		appearance: none;
		margin: 0;
	}

	input:focus {
		outline: none;
	}

	.number .unit {
		color: var(--fg-muted);
		font-size: var(--font-size-350);
	}

	.segmented button:focus-visible,
	.round:focus-visible,
	a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.note {
		margin: 0;
		color: var(--fg-muted);
		font-size: var(--font-size-150);
		line-height: 1.5;
	}

	/* The ramp ------------------------------------------------------------ */

	output {
		display: grid;
		gap: var(--space-20);
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}

	th,
	td {
		padding: var(--space-12) 0;
		text-align: right;
		vertical-align: baseline;
	}

	th:first-child {
		text-align: left;
	}

	thead th {
		padding-top: 0;
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	tbody tr {
		border-top: 1px solid var(--border-strong);
	}

	tbody th {
		display: grid;
		font-weight: var(--weight-regular);
	}

	.weight {
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
	}

	.weight .unit,
	.sub {
		font-size: var(--font-size-150);
		font-weight: var(--weight-regular);
		color: var(--fg-muted);
	}

	tbody td:nth-child(2) {
		padding-inline: var(--space-12);
		color: var(--fg-muted);
		white-space: nowrap;
	}

	tbody a {
		color: var(--fg);
		text-decoration: none;
	}

	tbody a::after {
		content: ' ›';
		color: var(--fg-muted);
	}

	tbody a:hover {
		color: var(--lime-ink);
	}

	.work .weight,
	.work .sub {
		color: var(--lime-ink);
	}

	.basis {
		color: var(--fg-muted);
		font-size: var(--font-size-150);
		line-height: 1.5;
	}

	.basis :global(strong) {
		color: var(--fg);
		font-weight: var(--weight-semibold);
	}

	.note :global(a) {
		color: var(--fg);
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
