<script lang="ts">
	import { onMount } from 'svelte';

	import { captureToolUsed } from '$lib/analytics';
	import { fill, href, lang, LANGUAGES, m, num } from '$lib/i18n';
	import {
		FORMULAS,
		score,
		wilks2,
		type Equipment,
		type Event,
		type Formula,
		type Sex
	} from './strength-score';
	import { LB_PER_KG, convertWeight, loadUnit, setUnit, units, type Unit } from './units.svelte';

	/**
	 * A Strength score calculator (GLOSSARY.md), set up for one formula: sex
	 * and units, bodyweight and total, then that formula's score large (with
	 * Wilks2 under it on the Wilks page) and the other two formulas small, each
	 * linking to its own page. Only the IPF GL page has its equipment and
	 * event switches; elsewhere IPF GL is Classic Powerlifting and says so.
	 *
	 * The inputs start empty, so the prerendered page carries no one's score.
	 */
	let { formula }: { formula: Formula } = $props();

	const t = $derived(m().strength.calc);
	const names = $derived(m().strength.names);

	/** Bodyweights past this, in kg, aren't a person's. */
	const MAX_BODYWEIGHT_KG = 300;
	/** Past any total on record: equipped totals reach about 1,300 kg. */
	const MAX_TOTAL: Record<Unit, number> = { kg: 1500, lb: 3300 };

	let sex = $state<Sex>('men');
	let equipment = $state<Equipment>('classic');
	let event = $state<Event>('powerlifting');
	/** Empty until the reader types; an emptied input binds undefined. */
	let bodyweight = $state<number | null | undefined>(null);
	let total = $state<number | null | undefined>(null);

	const unit = $derived(units.unit);
	const toKg = (value: number) => (unit === 'kg' ? value : value / LB_PER_KG);
	const valid = (value: number | null | undefined): value is number =>
		value != null && Number.isFinite(value) && value > 0;

	const bodyweightTooHeavy = $derived(valid(bodyweight) && toKg(bodyweight) > MAX_BODYWEIGHT_KG);
	const totalTooHeavy = $derived(valid(total) && total > MAX_TOTAL[unit]);
	const ready = $derived(
		valid(bodyweight) && valid(total) && !bodyweightTooHeavy && !totalTooHeavy
	);

	const kg = $derived(
		ready ? { bodyweight: toKg(bodyweight as number), total: toKg(total as number) } : null
	);

	/** Each formula's score for what's typed; IPF GL at this page's settings only on its own page. */
	const scores = $derived(
		FORMULAS.map((f) => ({
			...f,
			value:
				kg === null
					? null
					: f.id === 'ipfGl' && formula === 'ipfGl'
						? score('ipfGl', sex, kg.bodyweight, kg.total, equipment, event)
						: score(f.id, sex, kg.bodyweight, kg.total)
		}))
	);
	const main = $derived(scores.find((s) => s.id === formula)!);
	const others = $derived(scores.filter((s) => s.id !== formula));
	const second = $derived(kg === null ? null : wilks2(sex, kg.bodyweight, kg.total));

	/** Points as the language writes them, always to two places: 412.30, 412,30. */
	const points = (value: number | null) =>
		value === null
			? '—'
			: value.toLocaleString(LANGUAGES[lang()].numbers, {
					minimumFractionDigits: 2,
					maximumFractionDigits: 2
				});

	const totalLabel = $derived(formula === 'ipfGl' && event === 'bench' ? t.bench : t.total);

	onMount(loadUnit);

	function used() {
		if (ready) captureToolUsed(FORMULAS.find((f) => f.id === formula)!.path.split('/').pop()!);
	}

	function chooseUnit(next: Unit) {
		if (next === unit) return;
		if (valid(bodyweight)) bodyweight = convertWeight(bodyweight, unit, next);
		if (valid(total)) total = convertWeight(total, unit, next);
		setUnit(next);
	}
</script>

{#snippet segmented<T extends string>(
	label: string,
	options: { value: T; text: string }[],
	current: T,
	choose: (value: T) => void
)}
	<div class="segmented" role="radiogroup" aria-label={label}>
		{#each options as o (o.value)}
			<button
				type="button"
				role="radio"
				aria-checked={current === o.value}
				onclick={() => {
					choose(o.value);
					used();
				}}>{o.text}</button
			>
		{/each}
	</div>
{/snippet}

<form class="tile calc" onsubmit={(e) => e.preventDefault()} aria-label={names[formula]}>
	<div class="row">
		{@render segmented(
			t.sex,
			[
				{ value: 'men', text: t.men },
				{ value: 'women', text: t.women }
			],
			sex,
			(v) => (sex = v)
		)}
		{@render segmented(
			m().common.units,
			[
				{ value: 'lb', text: 'lb' },
				{ value: 'kg', text: 'kg' }
			],
			unit,
			chooseUnit
		)}
	</div>

	{#if formula === 'ipfGl'}
		<div class="row">
			{@render segmented(
				t.equipment,
				[
					{ value: 'classic', text: t.classic },
					{ value: 'equipped', text: t.equipped }
				],
				equipment,
				(v) => (equipment = v)
			)}
			{@render segmented(
				t.event,
				[
					{ value: 'powerlifting', text: t.powerlifting },
					{ value: 'bench', text: t.benchOnly }
				],
				event,
				(v) => (event = v)
			)}
		</div>
	{/if}

	<div class="fields">
		<div class="field">
			<label for="bodyweight">{t.bodyweight}</label>
			<span class="number">
				<input
					id="bodyweight"
					type="number"
					inputmode="decimal"
					min="0"
					step="any"
					placeholder="—"
					bind:value={bodyweight}
					oninput={used}
				/>
				<span class="unit">{unit}</span>
			</span>
		</div>
		<div class="field">
			<label for="total">{totalLabel}</label>
			<span class="number">
				<input
					id="total"
					type="number"
					inputmode="decimal"
					min="0"
					step="any"
					placeholder="—"
					bind:value={total}
					oninput={used}
				/>
				<span class="unit">{unit}</span>
			</span>
		</div>
	</div>

	<div class="result" aria-live="polite">
		<span class="name">{names[formula]}</span>
		<output class="score" class:empty={main.value === null}>{points(main.value)}</output>
		{#if formula === 'wilks'}
			<span class="second">{names.wilks2} <strong>{points(second)}</strong></span>
		{/if}
	</div>

	<p class="note">
		{#if bodyweightTooHeavy}
			{fill(t.bodyweightTooHeavy, {
				max: num(unit === 'kg' ? MAX_BODYWEIGHT_KG : Math.round(MAX_BODYWEIGHT_KG * LB_PER_KG)),
				unit
			})}
		{:else if totalTooHeavy}
			{fill(t.totalTooHeavy, { max: num(MAX_TOTAL[unit]), unit })}
		{:else if formula === 'ipfGl'}
			{t.benchNote}
		{:else}
			{t.singleLift}
		{/if}
	</p>
</form>

<ul class="others" aria-label={t.others}>
	{#each others as o (o.id)}
		<li>
			<a class="tile" href={href(o.path)}>
				<span class="name">{names[o.id]}</span>
				<span class="value">{points(o.value)}</span>
				{#if o.id === 'ipfGl'}
					<span class="sub">{t.ipfGlDefault}</span>
				{/if}
			</a>
		</li>
	{/each}
</ul>

<style>
	.calc {
		display: grid;
		gap: var(--space-24);
		max-width: 40rem;
		margin: clamp(var(--space-48), 7vw, var(--space-96)) auto 0;
		padding: clamp(var(--space-24), 4vw, var(--space-48));
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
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

	.segmented button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.fields {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-24);
	}

	.field {
		display: grid;
		gap: var(--space-8);
	}

	label {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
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
		font-size: clamp(1.75rem, 3.6vw, 2.5rem);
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
		font-size: var(--font-size-300);
	}

	.result {
		display: grid;
		justify-items: center;
		gap: var(--space-4);
		padding-top: var(--space-8);
	}

	.result .name {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	.score {
		font-family: var(--font-display);
		font-size: clamp(3rem, 8vw, 5rem);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.03em;
		line-height: 1.05;
		color: var(--lime-ink);
		font-variant-numeric: tabular-nums;
	}

	.score.empty {
		color: var(--fg-muted);
	}

	.second {
		color: var(--fg-muted);
		font-variant-numeric: tabular-nums;
	}

	.second strong {
		color: var(--fg);
		font-weight: var(--weight-semibold);
	}

	.note {
		margin: 0;
		color: var(--fg-muted);
		text-align: center;
		font-size: var(--font-size-150);
		line-height: 1.5;
	}

	/* The other two scores, each a way to its own page. */
	.others {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-16);
		max-width: 40rem;
		margin: var(--space-16) auto 0;
		padding: 0;
		list-style: none;
	}

	.others a {
		display: grid;
		gap: var(--space-4);
		height: 100%;
		box-sizing: border-box;
		padding: var(--space-20) var(--space-24);
		color: inherit;
		text-decoration: none;
	}

	.others .name {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.others a:hover .name {
		color: var(--lime-ink);
	}

	.others a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.others .value {
		font-family: var(--font-display);
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		font-variant-numeric: tabular-nums;
	}

	.others .sub {
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}

	@media (max-width: 30rem) {
		.fields,
		.others {
			grid-template-columns: 1fr;
		}
	}
</style>
