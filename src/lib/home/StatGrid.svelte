<script lang="ts">
	import { fill, m, num } from '$lib/i18n';

	/**
	 * The Stat grid: four big numbers, each over a short label, as
	 * Flatstudio's industry tiles (four across, two by two on a tablet). Catalogue sizes are floored to the hundred below the
	 * app's bundled catalogue (1,178 templates, 1,742 exercises in December
	 * 2026) so pruning it never makes the page wrong.
	 */
	const t = $derived(m().home.stats);
	const stats = $derived([
		{ figure: fill(t.atLeast, { n: num(1100) }), label: t.templates },
		{ figure: fill(t.atLeast, { n: num(1700) }), label: t.exercises },
		{ figure: t.price, label: t.free },
		{ figure: num(0), label: t.accounts }
	]);
</script>

<section class="section" aria-labelledby="stats-title">
	<div class="section-inner">
		<div class="section-head">
			<h2 class="h-section" id="stats-title">{t.title[0]}<br /><span class="h-more">{t.title[1]}</span></h2>
		</div>

		<ul class="grid">
			{#each stats as s (s.label)}
				<li class="tile">
					<span class="figure">{s.figure}</span>
					<span class="label">{s.label}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	/* Flatstudio's industry tiles: four grey cards, the figure at the top
	   and its label at the foot, every second one set lower. */
	.grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-16);
		margin: clamp(2.5rem, 5vw, 4rem) 0 0;
		padding: 0 0 2.5rem;
		list-style: none;
	}

	.tile {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: var(--space-32);
		min-height: 16rem;
		padding: var(--space-40);
	}

	.tile:nth-child(2n) {
		translate: 0 2.5rem;
	}

	.figure {
		font-family: var(--font-display);
		font-size: clamp(3rem, 5.5vw, 5rem);
		line-height: 1;
		font-weight: var(--weight-bold);
		letter-spacing: -0.05em;
		color: var(--lime-ink);
	}

	.label {
		font-size: var(--font-size-350);
		line-height: 1.3;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.015em;
		color: var(--fg);
	}

	@media (max-width: 64rem) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 40rem) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-8);
			padding-bottom: 0;
		}

		.tile {
			min-height: 0;
			padding: var(--space-32);
		}

		.tile:nth-child(2n) {
			translate: none;
		}
	}
</style>
