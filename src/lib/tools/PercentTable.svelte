<script lang="ts">
	import { href, m, num, pct } from '$lib/i18n';
	import { MAX_REPS } from './one-rep-max';
	import { PLATE_CALCULATOR_PATH } from './plates';
	import { RPE_CHART_PATH, rpeLink } from './rpe';
	import { DOTS_PATH } from './strength-score';
	import { formatWeight, roundToPlates, roundWeight, units } from './units.svelte';
	import { WARM_UP_PATH } from './warm-up';

	/**
	 * Training weights as a percentage of a one rep max, 100% down to 50% in
	 * 5% steps, rounded to what can be loaded on a barbell (100% is the max
	 * itself, as the calculator shows it). Each row also says
	 * about how many reps the weight allows: Epley run backwards, which doesn't
	 * depend on the max, so it is the same on every page.
	 */
	let { oneRepMax }: { oneRepMax: number | null } = $props();

	const PERCENTS = [100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50];

	/** Epley backwards: reps = 30 × (1RM ÷ weight − 1). Past MAX_REPS it says "12+". */
	function repsAt(percent: number): string {
		if (percent === 100) return '1';
		const reps = Math.round(30 * (100 / percent - 1));
		return reps > MAX_REPS ? `${MAX_REPS}+` : String(reps);
	}

	// The RPE chart opens at this max, as it reads on screen.
	const rpeHref = $derived(
		oneRepMax === null
			? href(RPE_CHART_PATH)
			: rpeLink(href(RPE_CHART_PATH), roundWeight(oneRepMax, units.unit), units.unit)
	);

	const rows = $derived(
		PERCENTS.map((percent) => ({
			percent,
			// 100% is the max itself, as the calculator shows it; the rest are
			// rounded to plates.
			weight:
				oneRepMax === null
					? '—'
					: percent === 100
						? formatWeight(oneRepMax, units.unit)
						: num(roundToPlates((oneRepMax * percent) / 100, units.unit)),
			reps: repsAt(percent)
		}))
	);
</script>

<div class="tile table-tile">
	<table>
		<caption class="visually-hidden">{m().oneRepMax.table.caption}</caption>
		<thead>
			<tr>
				<th scope="col">{m().oneRepMax.table.percent}</th>
				<th scope="col">{m().oneRepMax.table.weight}</th>
				<th scope="col">{m().oneRepMax.table.reps}</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.percent)}
				<tr class:max={row.percent === 100}>
					<th scope="row">{pct(row.percent)}</th>
					<td>{row.weight}<span class="unit">&nbsp;{units.unit}</span></td>
					<td>{row.reps}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
<!-- eslint-disable svelte/no-at-html-tags -->
<p class="intro next">
	{@html m().oneRepMax.toPlates.replace('{href}', href(PLATE_CALCULATOR_PATH))}
	{@html m().oneRepMax.toWarmUp.replace('{href}', href(WARM_UP_PATH))}
	{@html m().oneRepMax.toRpe.replace('{href}', rpeHref)}
	{@html m().oneRepMax.toScore.replace('{href}', href(DOTS_PATH))}
</p>

<style>
	.table-tile {
		max-width: 44rem;
		margin: clamp(var(--space-40), 5vw, var(--space-64)) auto 0;
		padding: clamp(var(--space-16), 3vw, var(--space-32)) clamp(var(--space-20), 4vw, var(--space-48));
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}

	th,
	td {
		padding: var(--space-16) 0;
		text-align: right;
	}

	th:first-child {
		text-align: left;
	}

	thead th {
		padding-top: var(--space-8);
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	tbody tr {
		border-top: 1px solid var(--border-strong);
	}

	tbody th {
		font-weight: var(--weight-regular);
		color: var(--fg-muted);
	}

	tbody td:nth-child(2) {
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
	}

	tbody td:last-child {
		color: var(--fg-muted);
	}

	.unit {
		font-size: var(--font-size-150);
		font-weight: var(--weight-regular);
		color: var(--fg-muted);
	}

	.next {
		max-width: 44rem;
		margin: var(--space-24) auto 0;
		color: var(--fg-muted);
		text-align: center;
	}

	.max td:nth-child(2),
	.max th {
		color: var(--lime-ink);
	}
</style>
