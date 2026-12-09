<script lang="ts">
	import AppStoreBadge from '$lib/AppStoreBadge.svelte';

	/**
	 * The first screen, after Apple's Watch Ultra hero: one short claim set
	 * huge, then the Hero device itself — the watch mid-workout, a set begun.
	 * As the page scrolls the watch settles back from slightly oversized and
	 * the headline fades, driven by CSS scroll timelines; browsers without them
	 * show the finished state. Below: the download, and the three objections
	 * that stop one (price, sign-up, data).
	 */
</script>

<section class="hero">
	<div class="head">
		<p class="eyebrow">eassy for Apple Watch and iPhone</p>
		<h1 class="h-hero">Every rep.<br />On your wrist.</h1>
	</div>

	<div class="device">
		<img
			src="/media/watch/set.webp"
			alt="eassy on Apple Watch Ultra during a workout: Barbell Bench Press done, the first set of Dumbbell Incline Bench Press ready at 10 reps."
			width="620"
			height="940"
			fetchpriority="high"
		/>
	</div>

	<div class="foot">
		<p class="lead">
			Log every set from your wrist, see how recovered you are, and know when to add weight.
			<strong>Strength training for Apple Watch and iPhone.</strong>
		</p>
		<AppStoreBadge placement="hero" />
		<p class="meta">Free. No account. Your data stays on your iPhone.</p>
	</div>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: clamp(3rem, 8vw, 6rem) var(--gutter) 0;
		text-align: center;
	}

	.head {
		position: relative;
		z-index: 1;
	}

	.device {
		width: min(26rem, 72vw, 50svh);
		margin-top: clamp(1rem, 3vw, 2.5rem);
	}

	.device img {
		display: block;
		width: 100%;
		height: auto;
	}

	.foot {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-24);
		max-width: 44rem;
		margin-top: clamp(2.5rem, 5vw, 4rem);
	}

	.meta {
		margin: 0;
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	@supports (animation-timeline: scroll()) {
		@media (prefers-reduced-motion: no-preference) {
			.device {
				animation: settle linear both;
				animation-timeline: scroll(root);
				animation-range: 0 70svh;
				transform-origin: 50% 20%;
			}

			.head {
				animation: fade linear both;
				animation-timeline: scroll(root);
				animation-range: 0 50svh;
			}
		}
	}

	@keyframes settle {
		from {
			transform: scale(1.12);
		}
		to {
			transform: scale(0.94);
		}
	}

	@keyframes fade {
		to {
			opacity: 0.15;
			transform: translateY(-2rem);
		}
	}
</style>
