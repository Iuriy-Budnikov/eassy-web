<script lang="ts">
	/**
	 * Closer look, after Apple's "Take a closer look" viewer: the Hero device
	 * one screen at a time, stepping through the moments of a workout. Each
	 * Closer look stop is a pill on the left; the active one opens to its
	 * paragraph and the watch crossfades to its screen. Every screen is a real
	 * capture of the watch app (sentiff docs/web/capture-watch.sh).
	 */
	const stops = [
		{
			id: 'start',
			label: 'Start',
			title: 'Pick today’s workout.',
			body: 'Your templates sync from iPhone, favourites first. Tap one and you’re training, with your phone still in your bag.',
			alt: 'The template list on Apple Watch: Back & Biceps and Chest & Triceps Strength under Favourites.'
		},
		{
			id: 'set',
			label: 'Set',
			title: 'Every set, one tap.',
			body: 'The next set waits with its weight and reps. Adjust either on the wrist, then mark it done.',
			alt: 'A workout in progress on Apple Watch: Barbell Bench Press done, the next set ready at 10 reps.'
		},
		{
			id: 'rest',
			label: 'Rest',
			title: 'Rest, timed.',
			body: 'The rest timer starts the moment a set is logged, beside your heart rate, active calories and total weight lifted.',
			alt: 'The metrics page on Apple Watch while resting: rest timer, 118 BPM, 186 active calories, total time and weight lifted.'
		},
		{
			id: 'effort',
			label: 'Effort',
			title: 'Rate how hard it felt.',
			body: 'Add an effort score after the workout. It’s saved to Apple Health alongside the workout itself.',
			alt: 'The Add Effort picker on Apple Watch set to 5, Somewhat Hard.'
		},
		{
			id: 'summary',
			label: 'Done',
			title: 'See what you did.',
			body: 'Time, energy, exercises, sets and volume the moment you finish — and the workout is already on its way to your iPhone.',
			alt: 'The post-workout summary on Apple Watch for Chest & Triceps Strength, 09:16 to 10:09.'
		}
	];

	let active = $state(0);
</script>

<section class="section" id="closer-look" aria-labelledby="closer-look-title">
	<div class="section-inner">
		<h2 class="h-section" id="closer-look-title">Take a closer look.</h2>

		<div class="viewer">
			<div class="stops" role="tablist" aria-label="Moments of a workout">
				{#each stops as s, i (s.id)}
					<div class="stop" class:open={active === i}>
						<button
							type="button"
							role="tab"
							id="stop-tab-{s.id}"
							aria-selected={active === i}
							aria-controls="stop-panel"
							tabindex={active === i ? 0 : -1}
							onclick={() => (active = i)}
							onkeydown={(e) => {
								if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
								e.preventDefault();
								active = (active + (e.key === 'ArrowDown' ? 1 : stops.length - 1)) % stops.length;
								document.getElementById(`stop-tab-${stops[active].id}`)?.focus();
							}}
						>
							<span class="plus" aria-hidden="true"></span>
							{#if active === i}
								<span class="text"><strong>{s.title}</strong> {s.body}</span>
							{:else}
								<span class="text">{s.label}</span>
							{/if}
						</button>
					</div>
				{/each}
			</div>

			<div class="stage" id="stop-panel" role="tabpanel" aria-labelledby="stop-tab-{stops[active].id}">
				{#each stops as s, i (s.id)}
					<img
						src="/media/watch/{s.id}.webp"
						alt={active === i ? s.alt : ''}
						aria-hidden={active !== i}
						class:shown={active === i}
						width="620"
						height="940"
						loading="lazy"
					/>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
	}

	.viewer {
		display: grid;
		grid-template-columns: minmax(0, 22rem) minmax(0, 1fr);
		align-items: center;
		gap: clamp(1.5rem, 4vw, 4rem);
		min-height: min(44rem, 80svh);
		padding: clamp(1.5rem, 3vw, 3rem);
		border-radius: var(--radius-tile);
		background: radial-gradient(120% 90% at 70% 50%, #18181a 0%, #000 70%);
		border: 1px solid var(--border);
	}

	.stops {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-12);
	}

	.stop button {
		display: flex;
		align-items: flex-start;
		gap: var(--space-12);
		max-width: 100%;
		padding: 0.875rem 1.25rem 0.875rem 0.875rem;
		border: 0;
		border-radius: 1.75rem;
		background: rgb(255 255 255 / 10%);
		backdrop-filter: blur(12px);
		color: var(--fg);
		font: inherit;
		font-size: var(--font-size-300);
		font-weight: var(--weight-semibold);
		text-align: start;
		cursor: pointer;
		transition: background-color var(--duration-fast) var(--ease-out);
	}

	.stop button:hover {
		background: rgb(255 255 255 / 16%);
	}

	.stop button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.stop.open button {
		padding: 1.25rem 1.5rem 1.25rem 0.875rem;
		background: rgb(255 255 255 / 12%);
		font-weight: var(--weight-regular);
		line-height: 1.45;
		color: var(--fg-muted);
	}

	.stop.open strong {
		color: var(--fg);
		font-weight: var(--weight-semibold);
	}

	/* A plus that becomes a minus when open. */
	.plus {
		position: relative;
		flex: none;
		width: 1.5rem;
		height: 1.5rem;
		margin-top: 0.05rem;
		border-radius: var(--radius-round);
		background: var(--fg);
	}

	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		inset: 50% 25% auto;
		height: 2px;
		margin-top: -1px;
		border-radius: 1px;
		background: #000;
		transition: transform var(--duration-base) var(--ease-out);
	}

	.plus::after {
		transform: rotate(90deg);
	}

	.open .plus::after {
		transform: rotate(0deg);
	}

	.stage {
		display: grid;
		place-items: center;
	}

	.stage img {
		grid-area: 1 / 1;
		width: min(100%, 24rem);
		height: auto;
		opacity: 0;
		transform: scale(0.97);
		transition:
			opacity var(--duration-slow) var(--ease-out),
			transform var(--duration-slow) var(--ease-out);
	}

	.stage img.shown {
		opacity: 1;
		transform: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.stage img {
			transition: none;
		}
	}

	@media (max-width: 48rem) {
		.viewer {
			grid-template-columns: minmax(0, 1fr);
		}

		.stage {
			order: -1;
		}

		.stage img {
			width: min(80%, 20rem);
		}
	}
</style>
