<script lang="ts">
	import { num } from '$lib/i18n';
	import { plateSize, PLATE_SIZES } from './plates';
	import type { Unit } from './units.svelte';

	/**
	 * One sleeve of the loaded bar, drawn to scale in millimetres: the inner
	 * collar on the left, the plates against it heaviest first. Plates are
	 * greys from light (heaviest) to dark, the site being black (ADR 0001).
	 * The plates are also given as text beside it, so the picture is
	 * decoration for screen readers.
	 */
	let { plates, unit }: { plates: number[]; unit: Unit } = $props();

	const HEIGHT = 470;
	const MID = HEIGHT / 2;
	const SHAFT = 40;
	const COLLAR = 26;
	const SLEEVE = 415;
	const GAP = 1.5;

	const GREYS = ['#e5e5ea', '#c7c7cc', '#aeaeb2', '#8e8e93', '#6e6e73', '#545458', '#48484a', '#3a3a3c'];

	const drawn = $derived.by(() => {
		let x = SHAFT + COLLAR;
		return plates.map((weight, i) => {
			const size = plateSize(unit, weight)!;
			const shade = PLATE_SIZES[unit].indexOf(size);
			const plate = {
				key: `${i}-${weight}`,
				x,
				y: MID - size.diameter / 2,
				w: size.thickness,
				h: size.diameter,
				fill: GREYS[shade],
				ink: shade < 4 ? '#1d1d1f' : '#f5f5f7',
				// Between the rim and the sleeve, where the plate is clear to read.
				ly: (MID - size.diameter / 2 + MID - 25) / 2,
				label: size.thickness >= 14 ? num(weight) : ''
			};
			x += size.thickness + GAP;
			return plate;
		});
	});

	// The sleeve grows past its real length if the plates don't fit on it.
	const loaded = $derived(drawn.reduce((sum, p) => sum + p.w + GAP, 0));
	const sleeve = $derived(Math.max(SLEEVE, loaded + 30));
	const width = $derived(SHAFT + COLLAR + sleeve);
</script>

<svg class="bar" viewBox="0 0 {width} {HEIGHT}" aria-hidden="true">
	<rect x="0" y={MID - 14} width={SHAFT + 2} height="28" rx="2" fill="#3a3a3c" />
	<rect x={SHAFT} y={MID - 60} width={COLLAR} height="120" rx="4" fill="#636366" />
	<rect x={SHAFT + COLLAR} y={MID - 25} width={sleeve} height="50" rx="4" fill="#48484a" />
	{#each drawn as p (p.key)}
		<g>
			<rect x={p.x} y={p.y} width={p.w} height={p.h} rx="4" fill={p.fill} />
			{#if p.label}
				<text
					x={p.x + p.w / 2}
					y={p.ly}
					transform="rotate(-90 {p.x + p.w / 2} {p.ly})"
					text-anchor="middle"
					dominant-baseline="central"
					fill={p.ink}>{p.label}</text
				>
			{/if}
		</g>
	{/each}
</svg>

<style>
	.bar {
		display: block;
		width: 100%;
		height: auto;
		max-height: 22rem;
	}

	text {
		font-family: var(--font-display);
		font-size: 22px;
		font-weight: 600;
	}
</style>
