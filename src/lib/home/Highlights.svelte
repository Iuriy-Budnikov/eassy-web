<script lang="ts">
	import PhoneVideo from '$lib/PhoneVideo.svelte';

	/**
	 * Highlights, after Apple's "Get the highlights" gallery: one tile per
	 * headline feature, a short line of copy over a real screen. The row is a
	 * native scroll-snap scroller; the arrows and dots only drive and follow
	 * it, so swipe, trackpad and keyboard scrolling all work on their own.
	 *
	 * Tiles are pure black rather than Apple's grey because two of them hold
	 * the screen recordings, which are composited with `screen` and need black
	 * beneath them; a hairline gives every tile its edge.
	 */
	type Media =
		| { kind: 'watch' | 'phone'; src: string; alt: string }
		| { kind: 'video'; src: string; poster: string; alt: string }
		| { kind: 'type'; figure: string; unit: string };

	const tiles: { claim: string; rest: string; media: Media }[] = [
		{
			claim: 'Training Readiness.',
			rest: 'Know how ready you are before the first set.',
			media: {
				kind: 'phone',
				src: '/media/iphone/readiness.webp',
				alt: 'The eassy Today screen on iPhone showing 83% High Readiness, Hydration and Training Balance.'
			}
		},
		{
			claim: 'Log from your wrist.',
			rest: 'Weight, reps and rest on Apple Watch, with your heart rate live.',
			media: {
				kind: 'watch',
				src: '/media/watch/rest.webp',
				alt: 'eassy on Apple Watch Ultra resting between sets: rest timer at 1:08, 118 BPM, 186 active calories.'
			}
		},
		{
			claim: 'Smart Progression.',
			rest: 'Small, sensible increases in weight or reps when you’ve earned them.',
			media: {
				kind: 'phone',
				src: '/media/iphone/progression.webp',
				alt: 'An eassy workout on iPhone with a Smart Progression suggestion of +5 lb on Barbell Bent Over Row.'
			}
		},
		{
			claim: 'Training Balance.',
			rest: 'See when you’re in the productive range — or pushing too hard.',
			media: {
				kind: 'video',
				src: '/media/training-balance.mp4',
				poster: '/media/training-balance-poster.jpg',
				alt: 'The Training Balance screen in eassy, showing a seven-day training load chart.'
			}
		},
		{
			claim: 'Trends.',
			rest: 'Load, volume, duration and energy, by week, month or year.',
			media: {
				kind: 'video',
				src: '/media/trends.mp4',
				poster: '/media/trends-poster.jpg',
				alt: 'The Trends screen in eassy, showing monthly training load, volume and summary totals.'
			}
		},
		{
			claim: 'Templates.',
			rest: 'Start from a large library, or build your own with supersets.',
			media: {
				kind: 'phone',
				src: '/media/iphone/templates.webp',
				alt: 'Saved Templates in eassy on iPhone: favourites and generated templates with filters.'
			}
		},
		{
			claim: 'No account. No cloud.',
			rest: 'Your workouts and health data stay on your iPhone.',
			media: { kind: 'type', figure: '0', unit: 'accounts to create' }
		}
	];

	let track: HTMLOListElement;
	let current = $state(0);

	function step() {
		const first = track.children[0] as HTMLElement | undefined;
		if (!first) return 1;
		return first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0');
	}

	function onScroll() {
		current = Math.min(tiles.length - 1, Math.max(0, Math.round(track.scrollLeft / step())));
	}

	function go(index: number) {
		const i = Math.max(0, Math.min(tiles.length - 1, index));
		const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		track.scrollTo({ left: i * step(), behavior: smooth ? 'smooth' : 'auto' });
	}
</script>

<section class="section highlights" id="highlights" aria-labelledby="highlights-title">
	<div class="section-inner">
		<h2 class="h-section" id="highlights-title">Get the highlights.</h2>
	</div>

	<ol class="track" bind:this={track} onscroll={onScroll} aria-label="Highlights">
		{#each tiles as t, i (t.claim)}
			<li class="tile card" class:video={t.media.kind === 'video'} aria-label="{i + 1} of {tiles.length}">
				<p class="caption"><strong>{t.claim}</strong> {t.rest}</p>

				<div class="media {t.media.kind}">
					{#if t.media.kind === 'watch' || t.media.kind === 'phone'}
						<img
							src={t.media.src}
							alt={t.media.alt}
							loading="lazy"
							width={t.media.kind === 'watch' ? 620 : 735}
							height={t.media.kind === 'watch' ? 940 : 1500}
						/>
					{:else if t.media.kind === 'video'}
						<PhoneVideo
							src={t.media.src}
							poster={t.media.poster}
							label={t.media.alt}
							maxWidth="17rem"
						/>
					{:else if t.media.kind === 'type'}
						<span class="figure">{t.media.figure}</span>
						<span class="unit">{t.media.unit}</span>
					{/if}
				</div>
			</li>
		{/each}
	</ol>

	<div class="controls">
		<div class="dots" aria-hidden="true">
			{#each tiles as t, i (t.claim)}
				<span class:on={current === i}></span>
			{/each}
		</div>
		<div class="arrows">
			<button type="button" onclick={() => go(current - 1)} disabled={current === 0} aria-label="Previous highlight"
				>‹</button
			>
			<button
				type="button"
				onclick={() => go(current + 1)}
				disabled={current === tiles.length - 1}
				aria-label="Next highlight">›</button
			>
		</div>
	</div>
</section>

<style>
	.highlights .h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
	}

	/* The row runs to the viewport edges but its first tile lines up with the
	   page column, as Apple's does. */
	.track {
		--inset: max(var(--gutter), calc((100vw - var(--width-page)) / 2));
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: min(82vw, 25rem);
		column-gap: var(--space-20);
		margin: 0;
		padding: 0 var(--inset) var(--space-8);
		list-style: none;
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: var(--inset);
		scrollbar-width: none;
	}

	.track::-webkit-scrollbar {
		display: none;
	}

	.card {
		display: flex;
		flex-direction: column;
		height: min(42rem, 72svh);
		background: #000;
		border: 1px solid var(--border);
		scroll-snap-align: start;
	}

	.caption {
		margin: 0;
		padding: clamp(1.75rem, 3vw, 2.5rem) clamp(1.5rem, 2.6vw, 2.25rem) 0;
		font-size: var(--type-tile);
		line-height: 1.2;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg-muted);
	}

	.caption strong {
		color: var(--fg);
		font-weight: inherit;
	}

	.media {
		position: relative;
		flex: 1;
		min-height: 0;
	}

	/* Phones rise out of the bottom edge, cropped like a product shot. */
	.media.phone img {
		position: absolute;
		left: 50%;
		bottom: 0;
		width: 72%;
		height: auto;
		transform: translate(-50%, 38%);
	}

	.media.watch {
		display: grid;
		place-items: center;
	}

	.media.watch img {
		width: 86%;
		height: auto;
		margin-top: var(--space-24);
	}

	.media.video {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		overflow: hidden;
	}

	.media.video :global(.frame) {
		transform: translateY(30%);
	}

	.media.type {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.figure {
		font-family: var(--font-display);
		font-size: clamp(9rem, 22vw, 14rem);
		line-height: 0.9;
		font-weight: var(--weight-bold);
		letter-spacing: -0.06em;
		color: var(--lime-ink);
	}

	.unit {
		font-size: var(--type-tile);
		font-weight: var(--weight-semibold);
		color: var(--fg);
	}

	.controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: var(--width-page);
		margin: var(--space-24) auto 0;
		padding-inline: var(--gutter);
	}

	.dots {
		display: flex;
		gap: var(--space-8);
		padding: 0.75rem 1rem;
		border-radius: var(--radius-round);
		background: var(--p3);
	}

	.dots span {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: var(--radius-round);
		background: var(--fg-3);
		transition:
			width var(--duration-base) var(--ease-out),
			background-color var(--duration-base) var(--ease-out);
	}

	.dots span.on {
		width: 2rem;
		background: var(--fg);
	}

	.arrows {
		display: flex;
		gap: var(--space-12);
	}

	.arrows button {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0 0 0.15rem;
		border: 0;
		border-radius: var(--radius-round);
		background: var(--p3);
		color: var(--fg);
		font: inherit;
		font-size: 1.5rem;
		line-height: 1;
		cursor: pointer;
		transition: opacity var(--duration-fast) var(--ease-out);
	}

	.arrows button:disabled {
		opacity: 0.35;
		cursor: default;
	}

	.arrows button:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}
</style>
