<script lang="ts">
	import { onMount } from 'svelte';

	import { captureToolUsed } from '$lib/analytics';
	import { fill, href, m, num, pct, plural } from '$lib/i18n';
	import { MAX_TARGET, PLATE_CALCULATOR_PATH, plateLink } from './plates';
	import { REP_ROWS, RPE_STEPS, percentOf, readRpeLink, rirOf } from './rpe';
	import {
		PLATE_STEP,
		convertWeight,
		loadUnit,
		roundToPlates,
		roundWeight,
		setUnit,
		units,
		type Unit
	} from './units.svelte';

	/**
	 * The RPE chart: a one rep max input as a slim tile, then the chart as one
	 * large table tile, reps down the side and RPE (with its RIR) across.
	 *
	 * The input starts empty, so the prerendered chart is percentages only,
	 * the table people search for. A one rep max turns every cell into a
	 * weight rounded to a pair of the smallest plates, with its percentage
	 * under it and a link to the Plate calculator. A link from the One rep max
	 * calculator can carry the max (`#1rm=140&unit=kg`), read once the page is
	 * running.
	 */

	const t = $derived(m().rpe.calc);

	/** Empty until the reader types one; an emptied input binds undefined. */
	let oneRepMax = $state<number | null | undefined>(null);

	const unit = $derived(units.unit);
	const tooHeavy = $derived(oneRepMax != null && oneRepMax > MAX_TARGET[unit]);
	const max = $derived(
		oneRepMax != null && Number.isFinite(oneRepMax) && oneRepMax > 0 && !tooHeavy
			? oneRepMax
			: null
	);
	const platesPath = $derived(href(PLATE_CALCULATOR_PATH));

	const rows = $derived(
		REP_ROWS.map((reps) => ({
			reps,
			cells: RPE_STEPS.map((rpe) => {
				const percent = percentOf(reps, rpe);
				return {
					rpe,
					percent,
					// 100% is the max itself, as the reader typed it; the rest are
					// rounded to plates.
					weight:
						max === null
							? null
							: percent === 100
								? roundWeight(max, unit)
								: roundToPlates((max * percent) / 100, unit)
				};
			})
		}))
	);

	onMount(() => {
		loadUnit();
		const link = readRpeLink(location.hash.slice(1) || location.search);
		if (link) {
			// The linking Tool's unit, for this view only.
			units.unit = link.unit;
			oneRepMax = link.oneRepMax;
		}
	});

	function used() {
		if (max !== null) captureToolUsed('rpe-chart');
	}

	function chooseUnit(next: Unit) {
		if (next === unit) return;
		if (max !== null) oneRepMax = convertWeight(max, unit, next);
		setUnit(next);
	}

	function stepMax(direction: 1 | -1) {
		const step = PLATE_STEP[unit];
		const base = max ?? 0;
		// Move to the next step on the grid, so 223 + 5 lands on 225, not 228.
		const next =
			direction > 0
				? Math.floor(base / step) * step + step
				: Math.ceil(base / step) * step - step;
		oneRepMax = Math.max(step, next);
		used();
	}
</script>

<!-- eslint-disable svelte/no-at-html-tags -->
<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label={t.label}>
	<div class="row head">
		<label for="one-rep-max">{t.yourMax}</label>
		<div class="segmented" role="radiogroup" aria-label={m().common.units}>
			{#each ['lb', 'kg'] as const as u (u)}
				<button type="button" role="radio" aria-checked={unit === u} onclick={() => chooseUnit(u)}
					>{u}</button
				>
			{/each}
		</div>
	</div>

	<div class="stepper">
		<button type="button" class="round" aria-label={t.less} onclick={() => stepMax(-1)}>−</button>
		<span class="number">
			<input
				id="one-rep-max"
				type="number"
				inputmode="decimal"
				min="0"
				step="any"
				placeholder="—"
				bind:value={oneRepMax}
				oninput={used}
			/>
			<span class="unit">{unit}</span>
		</span>
		<button type="button" class="round" aria-label={t.more} onclick={() => stepMax(1)}>+</button>
	</div>

	<p class="note" aria-live="polite">
		{#if tooHeavy}
			{fill(t.tooHeavy, { max: num(MAX_TARGET[unit]), unit })}
		{:else if max === null}
			{t.empty}
		{:else}
			{fill(t.filled, { step: num(PLATE_STEP[unit], 1), unit })}
		{/if}
	</p>
</form>

<div class="tile table-tile">
	<p class="legend" id="rpe-legend">{t.legend}</p>
	<div class="scroll" role="region" aria-labelledby="rpe-legend" tabindex="-1">
		<div class="inner">
			<table>
				<caption class="visually-hidden">{t.caption}</caption>
				<thead>
					<tr>
						<th scope="row" class="corner">{t.rpe}</th>
						{#each RPE_STEPS as rpe (rpe)}
							<th scope="col" id="rpe-{rpe}">{num(rpe, 1)}</th>
						{/each}
					</tr>
					<tr class="rir">
						<th scope="row" class="corner">{t.rir}</th>
						{#each RPE_STEPS as rpe (rpe)}
							<th scope="col">{num(rirOf(rpe), 1)}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each rows as row (row.reps)}
						<tr>
							<th scope="row">
								{row.reps}<span class="visually-hidden">&nbsp;{plural(row.reps, m().oneRepMax.repsWord)}</span>
							</th>
							{#each row.cells as cell (cell.rpe)}
								<td class:top={cell.rpe === 10 && row.reps === 1}>
									{#if cell.weight === null}
										<span class="pct">{pct(cell.percent, 1)}</span>
									{:else}
										<a
											href={plateLink(platesPath, cell.weight, unit)}
											aria-label={fill(t.openPlates, { weight: `${num(cell.weight)} ${unit}` })}
										>
											<span class="weight">{num(cell.weight)}</span>
											<span class="sub">{pct(cell.percent, 1)}</span>
										</a>
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
	<p class="foot">{@html t.foot.replace('{href}', platesPath)}</p>
</div>

<style>
	/* Input --------------------------------------------------------------- */

	.calc {
		display: grid;
		gap: var(--space-24);
		max-width: 36rem;
		margin: clamp(var(--space-48), 7vw, var(--space-96)) auto 0;
		padding: clamp(var(--space-24), 4vw, var(--space-48));
	}

	.row.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
	}

	label {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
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

	.number input::placeholder {
		color: var(--fg-muted);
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

	.note {
		margin: 0;
		color: var(--fg-muted);
		text-align: center;
	}

	.segmented button:focus-visible,
	.round:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	/* Chart --------------------------------------------------------------- */

	.table-tile {
		max-width: 68rem;
		margin: var(--space-20) auto 0;
		padding: clamp(var(--space-16), 3vw, var(--space-40)) 0;
	}

	.legend,
	.foot {
		margin: 0;
		padding-inline: clamp(var(--space-20), 4vw, var(--space-48));
		color: var(--fg-muted);
		font-size: var(--font-size-150);
	}

	.foot {
		margin-top: var(--space-16);
	}

	/*
	 * Sideways on a phone, the reps column pinned. The tile's inset lives on
	 * the first cell and the table's wrapper, not the scroller, so nothing
	 * shows to the left of the pinned column.
	 */
	.scroll {
		--inset: clamp(var(--space-20), 4vw, var(--space-48));
		overflow-x: auto;
		margin-top: var(--space-16);
		outline: none;
	}

	/*
	 * The right inset is the wrapper's, so every RPE column is the same width
	 * and the inset still scrolls with the table.
	 */
	.inner {
		box-sizing: border-box;
		width: max-content;
		min-width: 100%;
		padding-inline-end: var(--inset);
	}

	table {
		width: 100%;
		min-width: 40rem;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}

	th,
	td {
		padding: var(--space-12) var(--space-8);
		text-align: right;
		white-space: nowrap;
	}

	th:first-child {
		position: sticky;
		left: 0;
		z-index: 1;
		padding-inline: var(--inset) var(--space-16);
		background: var(--p3);
		text-align: left;
	}

	thead th {
		font-size: var(--font-size-300);
		font-weight: var(--weight-semibold);
	}

	thead .rir th {
		padding-top: 0;
		font-size: var(--font-size-100);
		font-weight: var(--weight-regular);
		color: var(--fg-muted);
	}

	thead .corner {
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	/*
	 * Row rules are drawn, not bordered, so they can stop at the inset on
	 * both sides: the pinned cell draws its own from the inset on.
	 */
	tbody tr {
		background: linear-gradient(var(--border-strong), var(--border-strong)) no-repeat 0 0 / 100%
			1px;
	}

	tbody th:first-child {
		background:
			linear-gradient(var(--border-strong), var(--border-strong)) no-repeat var(--inset) 0 /
				100% 1px,
			var(--p3);
	}

	tbody th {
		font-weight: var(--weight-semibold);
	}

	.pct {
		font-size: var(--font-size-300);
	}

	a {
		display: inline-grid;
		justify-items: end;
		color: inherit;
		text-decoration: none;
	}

	a:hover .weight {
		color: var(--lime-ink);
	}

	a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
		border-radius: 4px;
	}

	.weight {
		font-size: var(--font-size-300);
		font-weight: var(--weight-semibold);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.sub {
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	.top .pct,
	.top .weight {
		color: var(--lime-ink);
	}
</style>
