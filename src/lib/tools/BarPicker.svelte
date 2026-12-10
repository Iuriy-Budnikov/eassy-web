<script lang="ts">
	import { m, num } from '$lib/i18n';
	import { setup } from './plate-setup.svelte';
	import { BARS, type BarId } from './plates';
	import type { Unit } from './units.svelte';

	/**
	 * The bar picker shared by the Tools that load a bar: the standard bars
	 * and a custom one, written to the shared plate setup.
	 */
	let { unit, onchange }: { unit: Unit; onchange?: () => void } = $props();

	const t = $derived(m().plates.calc);

	/** A weight with its unit, as the language writes it: "2,5 kg". */
	const w = (n: number) => `${num(Math.round(n * 100) / 100)} ${unit}`;

	function choose(id: BarId) {
		setup.bar = id;
		onchange?.();
	}
</script>

<div class="field">
	<span class="label" id="bar-label">{t.bar}</span>
	<div class="pills" role="radiogroup" aria-labelledby="bar-label">
		{#each BARS as bar (bar.id)}
			<button
				type="button"
				role="radio"
				aria-checked={setup.bar === bar.id}
				onclick={() => choose(bar.id)}
			>
				<span>{t.bars[bar.id]}</span>
				<span class="sub">{w(bar.weight[unit])}</span>
			</button>
		{/each}
		<button
			type="button"
			role="radio"
			aria-checked={setup.bar === 'custom'}
			onclick={() => choose('custom')}
		>
			<span>{t.bars.custom}</span>
			<span class="sub">{w(setup.custom)}</span>
		</button>
	</div>
	{#if setup.bar === 'custom'}
		<div class="custom">
			<label for="custom-bar">{t.barWeight}</label>
			<span class="small-number">
				<input
					id="custom-bar"
					type="number"
					inputmode="decimal"
					min="0"
					step="any"
					bind:value={setup.custom}
					oninput={() => onchange?.()}
				/>
				<span class="unit">{unit}</span>
			</span>
		</div>
	{/if}
</div>

<style>
	.field {
		display: grid;
		gap: var(--space-12);
	}

	.label,
	label {
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	/* Apple Store-style option pills. */
	.pills {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-8);
	}

	.pills button {
		display: flex;
		align-items: center;
		justify-content: space-between;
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

	.pills .sub {
		white-space: nowrap;
		color: var(--fg-muted);
		font-size: var(--font-size-150);
	}

	.pills button:hover {
		border-color: var(--fg-muted);
	}

	.pills button[aria-checked='true'] {
		border-color: var(--lime-ink);
		box-shadow: inset 0 0 0 1px var(--lime-ink);
		background: var(--lime-soft);
	}

	.pills button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.custom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);
	}

	.small-number {
		display: flex;
		align-items: baseline;
		gap: var(--space-8);
		padding-block: var(--space-8);
		border-bottom: 1px solid var(--border-strong);
		transition: border-color var(--duration-fast) var(--ease-out);
	}

	.small-number:focus-within {
		border-color: var(--lime-ink);
	}

	input {
		width: 5ch;
		min-width: 0;
		padding: 0;
		border: 0;
		background: none;
		color: var(--fg);
		font: inherit;
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		font-variant-numeric: tabular-nums;
		text-align: right;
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

	.unit {
		color: var(--fg-muted);
		font-size: var(--font-size-150);
	}

	@media (max-width: 52rem) {
		/* Name over weight, so "Women’s 35 lb" never wraps mid-pill. */
		.pills button {
			flex-direction: column;
			align-items: flex-start;
			gap: 0;
		}
	}
</style>
