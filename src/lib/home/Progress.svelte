<script lang="ts">
	/**
	 * Progress, after Apple's "Run circles around your data": a large claim,
	 * then one feature per row — headline, a paragraph, the screen — with the
	 * screen alternating sides. Copy is condensed from the FAQ and /support.
	 */
	const features = [
		{
			id: 'progression',
			eyebrow: 'Smart Progression',
			title: 'Add weight when you’ve earned it.',
			body: 'After five logged workouts, eassy starts suggesting small, sensible increases in weight or reps from what you actually lifted. It holds steady after a long break or on a low-readiness day.',
			strong: 'You always decide.',
			alt: 'An eassy workout on iPhone: Barbell Bent Over Row at 140 lb with a Smart Progression note, +5 lb because you hit your target last time.'
		},
		{
			id: 'balance',
			eyebrow: 'Training Balance',
			title: 'Know when to push, hold, or recover.',
			body: 'Training Balance compares your recent load with the workload your body has adapted to, and shows whether you’re Optimal, Detraining, or at higher risk.',
			strong: 'The trend, not the day.',
			alt: 'The Training Balance screen on iPhone: 0.88, in the sweet spot, with a seven-day chart inside the optimal band.'
		},
		{
			id: 'trends',
			eyebrow: 'Trends',
			title: 'Progress, without the noise.',
			body: 'Load, volume, duration and energy by week, month or year, each set beside the period before it. Workouts from Apple Health fill in the rest.',
			strong: 'Zoom out without losing the thread.',
			alt: 'The Trends screen on iPhone: last month against October, with training load, volume, duration and energy totals.'
		}
	];
</script>

<section class="section" id="progress" aria-labelledby="progress-title">
	<div class="section-inner">
		<div class="copy-block head">
			<p class="eyebrow">Progress</p>
			<h2 class="h-xl" id="progress-title">Strength you can read.</h2>
			<p class="lead">
				Every set you log adds to the picture. <strong>eassy turns it into what to do next</strong> —
				more weight, more reps, or the same again until you’re ready.
			</p>
		</div>

		<ul class="rows">
			{#each features as f, i (f.id)}
				<li class="row" class:flip={i % 2 === 1}>
					<img
						class="rise"
						src="/media/iphone/{f.id}.webp"
						alt={f.alt}
						width="735"
						height="1500"
						loading="lazy"
					/>
					<div class="text">
						<p class="eyebrow small">{f.eyebrow}</p>
						<h3 class="h-section">{f.title}</h3>
						<p class="intro">{f.body} <strong>{f.strong}</strong></p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.head {
		display: flex;
		flex-direction: column;
		gap: var(--space-24);
		text-align: center;
	}

	.rows {
		display: flex;
		flex-direction: column;
		gap: clamp(5rem, 10vw, 9rem);
		max-width: 64rem;
		margin: clamp(4rem, 8vw, 7rem) auto 0;
		padding: 0;
		list-style: none;
	}

	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(2rem, 6vw, 6rem);
	}

	.row img {
		justify-self: center;
		width: min(100%, 20rem);
		height: auto;
	}

	.row.flip img {
		order: 2;
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
	}

	.eyebrow.small {
		margin: 0;
		font-size: var(--font-size-300);
	}

	@media (max-width: 48rem) {
		.row {
			grid-template-columns: minmax(0, 1fr);
		}

		.row.flip img {
			order: 0;
		}

		.row img {
			width: min(75%, 18rem);
		}
	}
</style>
