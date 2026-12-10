<script lang="ts">
	import ScrollPhone, { type ScrollClip } from './ScrollPhone.svelte';

	/**
	 * Progress, after Apple's "Run circles around your data": a large claim,
	 * then one feature per row — headline, a paragraph, the screen — with the
	 * screen alternating sides. Copy is condensed from the FAQ and /support.
	 */
	const features: {
		id: string;
		clip: ScrollClip;
		eyebrow: string;
		title: string;
		body: string;
		strong: string;
		alt: string;
	}[] = [
		{
			id: 'progression',
			clip: 'progression-note',
			eyebrow: 'Smart Progression',
			title: 'Add weight when you’ve earned it.',
			body: 'After five logged workouts, eassy starts suggesting small, sensible increases in weight or reps from what you actually lifted. It holds steady after a long break or on a low-readiness day.',
			strong: 'You always decide.',
			alt: 'An eassy workout on iPhone: Barbell Bent Over Row at 140 lb with a Smart Progression note, +5 lb because you hit your target last time; tapping it opens the explanation.'
		},
		{
			id: 'balance',
			clip: 'balance-scrub',
			eyebrow: 'Training Balance',
			title: 'Know when to push, hold, or recover.',
			body: 'Training Balance compares your recent load with the workload your body has adapted to, and shows whether you’re Optimal, Detraining, or at higher risk.',
			strong: 'The trend, not the day.',
			alt: 'The Training Balance screen on iPhone: a finger walks the seven-day chart day by day, from 1.17 up to 1.28 and down to 0.88 inside the optimal band.'
		},
		{
			id: 'trends',
			clip: 'trends-metrics',
			eyebrow: 'Trends',
			title: 'Progress, without the noise.',
			body: 'Load, volume, duration and energy by week, month or year, each set beside the period before it. Workouts from Apple Health fill in the rest.',
			strong: 'Zoom out without losing the thread.',
			alt: 'The Trends screen on iPhone by month: volume, duration, energy and training load tapped in turn, the chart redrawing for each against the month before.'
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
					<div class="phone rise">
						<ScrollPhone clip={f.clip} side={i % 2 === 1 ? 'right' : 'left'} alt={f.alt} />
					</div>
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

	.row .phone {
		justify-self: center;
		width: min(100%, 27rem, 42svh);
	}

	.row.flip .phone {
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

		.row.flip .phone {
			order: 0;
		}

		.row .phone {
			width: min(100%, 23rem, 44svh);
		}
	}
</style>
