<script lang="ts">
	import { onMount } from 'svelte';

	import { captureToolUsed } from '$lib/analytics';
	import { fill, m, num } from '$lib/i18n';
	import BarPicker from './BarPicker.svelte';
	import LoadedBar from './LoadedBar.svelte';
	import {
		barWeight,
		platesOn,
		restoreSetup,
		saveSetup,
		setup,
		switchSetupUnit
	} from './plate-setup.svelte';
	import { MAX_TARGET, PLATE_PRESET, PLATE_SIZES, groupPlates, loadBar, readPlateLink } from './plates';
	import { PLATE_STEP, convertWeight, loadUnit, setUnit, units, type Unit } from './units.svelte';

	/**
	 * The Plate calculator as one large tile, after Apple's product pages:
	 * the target, the bar and the plates on hand on the left, the loaded bar
	 * on the right.
	 *
	 * The bar and plates are the shared plate setup, remembered between
	 * visits. A link from another Tool can carry the target
	 * (`#weight=135&unit=lb`), read once the page is running.
	 */

	// Prerendered in lb, like the One rep max calculator: 225 lb on a 45 lb bar.
	let target = $state(PLATE_PRESET.lb);

	const unit = $derived(units.unit);
	const bar = $derived(barWeight(unit));
	const sizes = $derived(PLATE_SIZES[unit]);
	const available = $derived(platesOn(unit));
	const tooHeavy = $derived(target > MAX_TARGET[unit]);
	const load = $derived(tooHeavy ? ({ kind: 'none' } as const) : loadBar(target, bar, available));
	const groups = $derived(load.kind === 'plates' ? groupPlates(load.perSide) : []);

	onMount(() => {
		const before = units.unit;
		loadUnit();
		const link = readPlateLink(location.hash.slice(1) || location.search);
		if (link) {
			// The linking Tool's unit, for this view only.
			units.unit = link.unit;
			target = link.weight;
		} else if (units.unit !== before) {
			// A kg reader gets the kg preset, not a converted one (100 kg, not 102).
			target = PLATE_PRESET[units.unit];
		}
		restoreSetup(units.unit);
	});

	$effect(() => saveSetup(unit));

	function used() {
		if (load.kind === 'plates') captureToolUsed('plate-calculator');
	}

	function chooseUnit(next: Unit) {
		if (next === unit) return;
		target = convertWeight(target, unit, next);
		switchSetupUnit(unit, next);
		setUnit(next);
	}

	function stepTarget(direction: 1 | -1) {
		const step = PLATE_STEP[unit];
		const base = Number.isFinite(target) ? target : 0;
		// Move to the next step on the grid, so 223 + 5 lands on 225, not 228.
		const next =
			direction > 0
				? Math.floor(base / step) * step + step
				: Math.ceil(base / step) * step - step;
		target = Math.max(step, next);
		used();
	}

	function togglePlate(weight: number) {
		const off = setup.off[unit];
		setup.off[unit] = off.includes(weight) ? off.filter((w) => w !== weight) : [...off, weight];
		used();
	}

	const t = $derived(m().plates.calc);

	/** A weight with its unit, as the language writes it: "2,5 kg". */
	const w = (n: number) => `${num(Math.round(n * 100) / 100)}\u00a0${unit}`;
</script>

<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label={t.label}>
	<div class="inputs">
		<div class="row head">
			<span class="step-label">{t.yourBar}</span>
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
			<label for="target">{t.target}</label>
			<div class="stepper">
				<button
					type="button"
					class="round"
					aria-label={t.less}
					onclick={() => stepTarget(-1)}>−</button
				>
				<span class="number">
					<input
						id="target"
						type="number"
						inputmode="decimal"
						min="0"
						step="any"
						bind:value={target}
						oninput={used}
					/>
					<span class="unit">{unit}</span>
				</span>
				<button type="button" class="round" aria-label={t.more} onclick={() => stepTarget(1)}
					>+</button
				>
			</div>
		</div>

		<BarPicker {unit} onchange={used} />

		<div class="field">
			<span class="label" id="plates-label">{t.plates}</span>
			<div class="pills plates" role="group" aria-labelledby="plates-label">
				{#each sizes as plate (plate.weight)}
					<button
						type="button"
						aria-pressed={!setup.off[unit].includes(plate.weight)}
						aria-label={fill(t.plateLabel, { weight: num(plate.weight), unit })}
						onclick={() => togglePlate(plate.weight)}>{num(plate.weight)}</button
					>
				{/each}
			</div>
		</div>
	</div>

	<div class="answer">
		<output for="target custom-bar" aria-live="polite">
			<span class="step-label">{t.eachSide}</span>

			<LoadedBar plates={load.kind === 'plates' ? load.perSide : []} {unit} />

			<span class="each">
				{#if load.kind === 'plates' && groups.length > 0}
					{#each groups as g, i (g.weight)}
						{#if i > 0}<span class="sep" aria-hidden="true">·</span>{/if}
						<span class="group"
							>{num(g.weight)}{#if g.count > 1}<span class="times"
									>&nbsp;×&nbsp;{g.count}</span
								>{/if}</span
						>
					{/each}
					<span class="value-unit">{unit}</span>
				{:else}
					<span class="empty">{t.noPlates}</span>
				{/if}
			</span>

			<span class="basis">
				<!-- eslint-disable svelte/no-at-html-tags -->
				{#if load.kind === 'none'}
					{tooHeavy ? fill(t.tooHeavy, { max: num(MAX_TARGET[unit]), unit }) : t.empty}
				{:else if load.kind === 'bar-only'}
					{fill(t.barOnly, { target: w(load.target), bar: w(load.bar) })}
				{:else if load.short === 0}
					{@html fill(t.exact, {
						total: w(load.total),
						bar: w(bar),
						side: w((load.total - bar) / 2)
					})}
				{:else}
					{@html fill(t.short, { short: w(load.short), target: w(target), total: w(load.total) })}
					{#if load.next !== null}{fill(t.next, { next: w(load.next) })}{/if}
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
		gap: var(--space-8);
		padding-block: var(--space-8);
		border-bottom: 1px solid var(--border-strong);
		transition: border-color var(--duration-fast) var(--ease-out);
	}

	.number {
		justify-content: center;
	}

	.number:focus-within {
		border-color: var(--lime-ink);
	}

	input {
		min-width: 0;
		padding: 0;
		border: 0;
		background: none;
		color: var(--fg);
		font-variant-numeric: tabular-nums;
		appearance: textfield;
		-moz-appearance: textfield;
	}

	.number input {
		width: 5ch;
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 4.6vw, 3.25rem);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.03em;
		text-align: center;
	}

	input::-webkit-inner-spin-button,
	input::-webkit-outer-spin-button {
		appearance: none;
		margin: 0;
	}

	input:focus {
		outline: none;
	}

	.unit {
		color: var(--fg-muted);
		font-size: var(--font-size-350);
	}

	/* Apple Store-style option pills. */
	.pills {
		display: grid;
		gap: var(--space-8);
	}

	.pills.plates {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}

	.pills button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-8);
		min-height: 2.75rem;
		padding: var(--space-8) var(--space-12);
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
			background-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}

	.pills button:hover {
		border-color: var(--fg-muted);
	}

	.pills button[aria-pressed='true'] {
		border-color: var(--lime-ink);
		box-shadow: inset 0 0 0 1px var(--lime-ink);
		background: var(--lime-soft);
	}

	/* A plate switched off reads as missing from the rack. */
	.pills button[aria-pressed='false'] {
		color: var(--fg-3);
		text-decoration: line-through;
	}

	.segmented button:focus-visible,
	.round:focus-visible,
	.pills button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	output {
		display: grid;
		gap: var(--space-20);
	}

	.each {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-4) var(--space-12);
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 5vw, 3.5rem);
		font-weight: var(--weight-bold);
		line-height: 1.05;
		letter-spacing: -0.04em;
		color: var(--lime-ink);
		font-variant-numeric: tabular-nums;
	}

	.times {
		color: var(--fg);
		font-weight: var(--weight-semibold);
	}

	.sep {
		color: var(--fg-3);
	}

	.value-unit {
		font-size: 0.4em;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg-muted);
	}

	.empty {
		color: var(--fg-3);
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
