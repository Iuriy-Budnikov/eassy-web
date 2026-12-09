<script lang="ts">
	/**
	 * The Stat grid, after Apple's battery block: two by two, a big number
	 * over a short label. Catalogue sizes are floored to the hundred below the
	 * app's bundled catalogue (1,178 templates, 1,742 exercises in December
	 * 2026) so pruning it never makes the page wrong.
	 */
	const stats = [
		{ figure: '1,100+', label: 'workout templates to start from' },
		{ figure: '1,700+', label: 'exercises in the library' },
		{ figure: '$0', label: 'to download and use' },
		{ figure: '0', label: 'accounts to create' }
	];
</script>

<section class="section" aria-labelledby="stats-title">
	<div class="section-inner">
		<h2 class="h-section copy-block" id="stats-title">Everything you need to train.<br />Nothing you don’t.</h2>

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
