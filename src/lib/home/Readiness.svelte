<script lang="ts">
	import ScrollPhone from './ScrollPhone.svelte';

	/**
	 * Training Readiness, after Apple's "Advanced Health and Fitness Tracking"
	 * block: eyebrow, a large claim, grey copy with the point in white, then
	 * the screen beside bold lead-in paragraphs — one per signal the score is
	 * built from — and a big stat callout. Copy follows the FAQ and /support.
	 */
	const signals = [
		{
			name: 'Sleep, HRV and resting heart rate.',
			body: 'Read from Apple Health and compared with your own normal over the preceding weeks, not a population average.'
		},
		{
			name: 'Recent training load.',
			body: 'What your last sessions asked of you, from the workouts you log in eassy.'
		},
		{
			name: 'It changes the plan.',
			body: 'On a low-readiness day Smart Progression holds your targets instead of pushing you.'
		},
		{
			name: 'No guessing.',
			body: 'Until there’s enough history to compare against, eassy shows that it’s building your baseline rather than inventing a score.'
		}
	];
</script>

<section class="section" id="readiness" aria-labelledby="readiness-title">
	<div class="section-inner">
		<div class="copy-block head">
			<p class="eyebrow">Training Readiness</p>
			<h2 class="h-xl" id="readiness-title">Train by how you’ve recovered.</h2>
			<p class="lead">
				Some days are for a new best, some are for holding steady.
				<strong>Training Readiness turns your recovery into one daily score</strong>, so you know
				which day it is before the first set.
			</p>
		</div>

		<div class="body">
			<div class="phone rise">
				<ScrollPhone
					clip="readiness-info"
					side="left"
					alt="The eassy Today screen on iPhone at 83% High Readiness; the ⓘ button opens Training Readiness Levels, from Prime above 95% down to Low, and it closes again."
				/>
			</div>

			<div class="side">
				<div class="stat">
					<span class="figure">4</span>
					<span class="what">signals in one score, every day</span>
				</div>

				<ul class="signals">
					{#each signals as s (s.name)}
						<li class="intro"><strong>{s.name}</strong> {s.body}</li>
					{/each}
				</ul>

				<p class="intro note">
					Readiness needs Apple Health access and works best with Apple Watch. Without them, eassy
					still logs and plans your training.
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.head {
		display: flex;
		flex-direction: column;
		gap: var(--space-24);
		text-align: center;
	}

	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(2rem, 6vw, 6rem);
		max-width: 64rem;
		margin: clamp(3.5rem, 7vw, 6rem) auto 0;
	}

	.phone {
		justify-self: end;
		width: min(100%, 27rem, 42svh);
	}

	.side {
		display: flex;
		flex-direction: column;
		gap: var(--space-40);
	}

	.stat {
		display: flex;
		flex-direction: column;
	}

	.figure {
		font-family: var(--font-display);
		font-size: var(--type-stat);
		line-height: 1;
		font-weight: var(--weight-bold);
		letter-spacing: -0.05em;
		color: var(--lime-ink);
	}

	.what {
		font-size: var(--type-lead);
		font-weight: var(--weight-semibold);
		color: var(--fg);
	}

	.signals {
		display: flex;
		flex-direction: column;
		gap: var(--space-20);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.signals strong {
		font-weight: var(--weight-semibold);
	}

	.note {
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	@media (max-width: 48rem) {
		.body {
			grid-template-columns: minmax(0, 1fr);
		}

		.phone {
			justify-self: center;
			width: min(100%, 23rem, 44svh);
		}
	}
</style>
