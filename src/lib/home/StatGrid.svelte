<script lang="ts">
	import { fill, m, num } from '$lib/i18n';

	/**
	 * The Stat grid, after Apple's battery block: two by two, a big number
	 * over a short label. Catalogue sizes are floored to the hundred below the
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
		<h2 class="h-section copy-block" id="stats-title">{t.title[0]}<br /><span class="h-more">{t.title[1]}</span></h2>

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
	h2 {
		margin-inline: auto;
		text-align: center;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-20);
		max-width: 64rem;
		margin: clamp(2.5rem, 5vw, 4rem) auto 0;
		padding: 0;
		list-style: none;
	}

	.tile {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		padding: clamp(2rem, 4vw, 3.5rem);
	}

	.figure {
		font-family: var(--font-display);
		font-size: var(--type-stat);
		line-height: 1;
		font-weight: var(--weight-bold);
		letter-spacing: -0.05em;
		color: var(--lime-ink);
	}

	.label {
		font-size: var(--type-lead);
		line-height: 1.3;
		font-weight: var(--weight-semibold);
		color: var(--fg);
	}

	@media (max-width: 40rem) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
