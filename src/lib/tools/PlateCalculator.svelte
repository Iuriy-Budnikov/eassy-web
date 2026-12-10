<script lang="ts">
	import { onMount } from 'svelte';

	import { captureToolUsed } from '$lib/analytics';
	import LoadedBar from './LoadedBar.svelte';
	import {
		BARS,
		MAX_TARGET,
		PLATE_PRESET,
		PLATE_SIZES,
		formatPlate,
		groupPlates,
		loadBar,
		type BarId
	} from './plates';
	import { PLATE_STEP, convertWeight, loadUnit, setUnit, units, type Unit } from './units.svelte';

	/**
	 * The Plate calculator as one large tile, after Apple's product pages:
	 * the target, the bar and the plates on hand on the left, the loaded bar
	 * on the right.
	 *
	 * The bar and the plates switched off are remembered between visits, next
	 * to the unit, so a returning lifter sees their own gym.
	 */

	const SETUP_KEY = 'eassy_plate_setup';

	type Setup = {
		bar: BarId;
		custom: { unit: Unit; weight: number };
		off: Record<Unit, number[]>;
	};

	const defaultOff = (unit: Unit) => PLATE_SIZES[unit].filter((p) => !p.on).map((p) => p.weight);

	// Prerendered in lb, like the One rep max calculator: 225 lb on a 45 lb bar.
	let target = $state(PLATE_PRESET.lb);
	let barId = $state<BarId>('barbell');
	let custom = $state(BARS[0].weight.lb);
	let off = $state<Record<Unit, number[]>>({ lb: defaultOff('lb'), kg: defaultOff('kg') });
	let restored = false;

	const unit = $derived(units.unit);
	const barWeight = $derived(
		barId === 'custom' ? custom : BARS.find((b) => b.id === barId)!.weight[unit]
	);
	const sizes = $derived(PLATE_SIZES[unit]);
	const available = $derived(
		sizes.filter((p) => !off[unit].includes(p.weight)).map((p) => p.weight)
	);
	const tooHeavy = $derived(target > MAX_TARGET[unit]);
	const load = $derived(tooHeavy ? ({ kind: 'none' } as const) : loadBar(target, barWeight, available));
	const groups = $derived(load.kind === 'plates' ? groupPlates(load.perSide) : []);

	onMount(() => {
		const before = units.unit;
		loadUnit();
		// A kg reader gets the kg preset, not a converted one (100 kg, not 102).
		if (units.unit !== before) {
			target = PLATE_PRESET[units.unit];
			custom = BARS[0].weight[units.unit];
		}
		try {
			const saved = JSON.parse(localStorage.getItem(SETUP_KEY) ?? 'null') as Setup | null;
			if (saved) {
				if (saved.bar === 'custom' || BARS.some((b) => b.id === saved.bar)) barId = saved.bar;
				if (saved.bar === 'custom' && Number.isFinite(saved.custom?.weight)) {
					custom = convertWeight(saved.custom.weight, saved.custom.unit, units.unit);
				}
				for (const u of ['lb', 'kg'] as const) {
					if (Array.isArray(saved.off?.[u])) off[u] = saved.off[u].filter(Number.isFinite);
				}
			}
		} catch {
			// Private modes and stale data: start from the defaults.
		}
		restored = true;
	});

	$effect(() => {
		const setup: Setup = { bar: barId, custom: { unit, weight: custom }, off: $state.snapshot(off) };
		if (!restored) return;
		try {
			localStorage.setItem(SETUP_KEY, JSON.stringify(setup));
		} catch {
			// Non-fatal: the setup lasts for this page only.
		}
	});

	function used() {
		if (load.kind === 'plates') captureToolUsed('plate-calculator');
	}

	function chooseUnit(next: Unit) {
		if (next === unit) return;
		target = convertWeight(target, unit, next);
		// A custom bar in use converts; one never picked keeps a round default.
		custom = barId === 'custom' ? convertWeight(custom, unit, next) : BARS[0].weight[next];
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

	function chooseBar(id: BarId) {
		barId = id;
		used();
	}

	function togglePlate(weight: number) {
		off[unit] = off[unit].includes(weight)
			? off[unit].filter((w) => w !== weight)
			: [...off[unit], weight];
		used();
	}

	const fmt = (n: number) => formatPlate(Math.round(n * 100) / 100);
</script>

<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label="Plate calculator">
	<div class="inputs">
		<div class="row head">
			<span class="step-label">Your bar</span>
			<div class="segmented" role="radiogroup" aria-label="Units">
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
			<label for="target">Target weight</label>
			<div class="stepper">
				<button
					type="button"
					class="round"
					aria-label="Less weight"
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
				<button type="button" class="round" aria-label="More weight" onclick={() => stepTarget(1)}
					>+</button
				>
			</div>
		</div>

		<div class="field">
			<span class="label" id="bar-label">Bar</span>
			<div class="pills bars" role="radiogroup" aria-labelledby="bar-label">
				{#each BARS as bar (bar.id)}
					<button
						type="button"
						role="radio"
						aria-checked={barId === bar.id}
						onclick={() => chooseBar(bar.id)}
					>
						<span>{bar.name}</span>
						<span class="sub">{bar.weight[unit]} {unit}</span>
					</button>
				{/each}
				<button
					type="button"
					role="radio"
					aria-checked={barId === 'custom'}
					onclick={() => chooseBar('custom')}
				>
					<span>Custom</span>
					<span class="sub">{fmt(custom)} {unit}</span>
				</button>
			</div>
			{#if barId === 'custom'}
				<div class="custom">
					<label for="custom-bar">Bar weight</label>
					<span class="small-number">
						<input
							id="custom-bar"
							type="number"
							inputmode="decimal"
							min="0"
							step="any"
							bind:value={custom}
							oninput={used}
						/>
						<span class="unit">{unit}</span>
					</span>
				</div>
			{/if}
		</div>

		<div class="field">
			<span class="label" id="plates-label">Plates you have</span>
			<div class="pills plates" role="group" aria-labelledby="plates-label">
				{#each sizes as plate (plate.weight)}
					<button
						type="button"
						aria-pressed={!off[unit].includes(plate.weight)}
						aria-label="{formatPlate(plate.weight)} {unit} plates"
						onclick={() => togglePlate(plate.weight)}>{formatPlate(plate.weight)}</button
					>
				{/each}
			</div>
		</div>
	</div>

	<div class="answer">
		<output for="target custom-bar" aria-live="polite">
			<span class="step-label">Each side</span>

			<LoadedBar plates={load.kind === 'plates' ? load.perSide : []} {unit} />

			<span class="each">
				{#if load.kind === 'plates' && groups.length > 0}
					{#each groups as g, i (g.weight)}
						{#if i > 0}<span class="sep" aria-hidden="true">·</span>{/if}
						<span class="group"
							>{formatPlate(g.weight)}{#if g.count > 1}<span class="times"
									>&nbsp;×&nbsp;{g.count}</span
								>{/if}</span
						>
					{/each}
					<span class="value-unit">{unit}</span>
				{:else}
					<span class="empty">No plates</span>
				{/if}
			</span>

			<span class="basis">
				{#if load.kind === 'none'}
					{#if tooHeavy}
						That’s past any lift on record. Enter up to {MAX_TARGET[unit].toLocaleString('en-US')}
						{unit}.
					{:else}
						Enter the weight you want on the bar.
					{/if}
				{:else if load.kind === 'bar-only'}
					{fmt(load.target)}&nbsp;{unit} is no more than the bar itself: {fmt(load.bar)}&nbsp;{unit}
					on its own.
				{:else if load.short === 0}
					<strong>{fmt(load.total)}&nbsp;{unit}</strong>: the {fmt(barWeight)}&nbsp;{unit} bar and
					{fmt((load.total - barWeight) / 2)}&nbsp;{unit} on each side.
				{:else}
					<strong
						>{fmt(load.short)}&nbsp;{unit} short of {fmt(target)}&nbsp;{unit}.</strong
					>
					{fmt(load.total)}&nbsp;{unit} is the closest you can load with these plates.
					{#if load.next !== null}Next up: {fmt(load.next)}&nbsp;{unit}.{/if}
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

	.number,
	.small-number {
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

	.number:focus-within,
	.small-number:focus-within {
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

	.small-number input {
		width: 5ch;
		font: inherit;
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		text-align: right;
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

	.small-number .unit {
		font-size: var(--font-size-150);
	}

	.custom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
	}

	/* Apple Store-style option pills. */
	.pills {
		display: grid;
		gap: var(--space-8);
	}

	.pills.bars {
		grid-template-columns: repeat(2, minmax(0, 1fr));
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

	.pills.bars button {
		justify-content: space-between;
	}

	.pills .sub {
		white-space: nowrap;
		color: var(--fg-muted);
		font-size: var(--font-size-150);
	}

	.pills button:hover {
		border-color: var(--fg-muted);
	}

	.pills button[aria-checked='true'],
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

	.basis strong {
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

		/* Name over weight, so "Women’s 35 lb" never wraps mid-pill. */
		.pills.bars button {
			flex-direction: column;
			align-items: flex-start;
			gap: 0;
		}
	}
</style>
