<script lang="ts">
	import TilePhone from './TilePhone.svelte';
	import TileWatches from './TileWatches.svelte';

	/**
	 * Highlights, built to the measurements of Apple's "Get the highlights"
	 * media-card gallery (apple.com/apple-watch-ultra-4, overview.built.css):
	 *
	 * - section on rgb(17,17,17); header 48/40/32px semibold, 48/40/32px below
	 * - cards min(1260px, 87.5vw) wide at 1260x612 (934x576 ≤1068px, 420x480
	 *   ≤734px), 28px radius, 20px apart, the row inset by
	 *   max(6.25vw, (100vw - 1260px) / 2) so the first card sits in the column
	 * - caption pinned 48/44/32px from the top left, at most 584px wide,
	 *   28/24/17px semibold in rgba(255,255,255,.92) with the key phrase in the
	 *   accent colour; a card's caption slides in 120px and fades as it arrives
	 * - a control bar stuck 32px (20px) above the viewport bottom: a 56px
	 *   blurred pill of 8px dots, 16px apart, the current one stretched to
	 *   48px (32px) and filled over 5s, and a 56px play/pause/replay button
	 *   16px to its right — Apple's own icon paths
	 *
	 * The gallery advances on its own while on screen; the fill of the current
	 * dot is the timer, so pausing it pauses the gallery. With reduced motion
	 * it never autoplays. The row itself is a native scroll-snap scroller, so
	 * swipe and trackpad move it too.
	 *
	 * The card art follows Apple's highlight images: devices on pure black,
	 * watch bands fading into the black, one scale per device across the set
	 * — three watches in a row, a watch beside a phone, a pair of watches.
	 * Each card has a wide image and a portrait one for ≤734px, composed from
	 * the Real screens by sentiff docs/web/compose-highlights.py; the left of
	 * the wide image is left empty for the live-text caption.
	 */
	/**
	 * Where a caption sits, per screen size — Apple's large-/medium-/small-pin-*
	 * classes. Medium falls back to large and small to medium, as theirs do.
	 */
	type Pin = 'top-left' | 'top-center' | 'center-left' | 'bottom-center';
	type Pins = { large: Pin; medium?: Pin; small?: Pin };

	/**
	 * The cards follow Apple's gallery slot by slot: each takes the caption
	 * pins of Apple's card in the same position, and its art the geometry of
	 * Apple's image of the same kind — 1 one subject right of centre (the
	 * runner) and 4 a wrist close-up (HRV) as generated photos with the Real
	 * screen fitted to the watch, 2/7 a phone alone, 3 three watches
	 * (Readiness), 5 a watch beside a phone (Health Age), 6 two watches (Siri).
	 *
	 * `lead` + `accent` (in the accent colour) + `tail` read as one sentence;
	 * `art` names /media/highlights/<art>-{large,small}.webp.
	 */
	const cards: { name: string; lead: string; accent: string; tail: string; pins: Pins; art: string; alt: string }[] = [
		{
			name: 'Log from your wrist',
			lead: 'Log every set from your wrist. Weight, reps and rest on Apple Watch, with ',
			accent: 'your heart rate live',
			tail: '.',
			pins: { large: 'center-left', small: 'bottom-center' },
			art: 'wrist',
			alt: 'A lifter mid kettlebell swing in a black-and-white gym, an Apple Watch Ultra with a red loop band on his wrist.'
		},
		{
			name: 'Training Readiness',
			lead: '',
			accent: 'Training Readiness',
			tail: ' turns sleep, HRV, resting heart rate and recent load into one daily score.',
			pins: { large: 'top-center' },
			art: 'readiness',
			alt: 'iPhone showing eassy’s Today screen at 83% High Readiness, with Hydration and Training Balance below.'
		},
		{
			name: 'A whole workout on the wrist',
			lead: 'Pick a template, log every set, see the summary. ',
			accent: 'The whole workout runs on Apple Watch',
			tail: '.',
			pins: { large: 'top-center' },
			art: 'workout',
			alt: 'Three Apple Watch Ultra screens from one eassy workout: the template list, the next set of Barbell Bench Press, and the finished workout summary.'
		},
		{
			name: 'Next set',
			lead: 'Your next set waits on your wrist, weight and reps ready. ',
			accent: 'One tap logs it',
			tail: '.',
			pins: { large: 'top-left', medium: 'top-center' },
			art: 'next-set',
			alt: 'A lifter resting his forearm on a barbell between sets, an Apple Watch Ultra on his wrist showing the next set of Barbell Bench Press in eassy.'
		},
		{
			name: 'Smart Progression',
			lead: '',
			accent: 'Smart Progression',
			tail: ' suggests small, sensible increases in weight or reps when you’ve earned them.',
			pins: { large: 'top-left', medium: 'top-center' },
			art: 'progression',
			alt: 'iPhone showing a Smart Progression suggestion of +5 lb on Barbell Bent Over Row, 8 reps at 140 lb. The first set is ticked on iPhone and, at the same moment, logged on Apple Watch Ultra beside it, where the rest timer starts.'
		},
		{
			name: 'Effort',
			lead: 'Rate how hard it felt when you finish. ',
			accent: 'Your effort is saved to Apple Health',
			tail: ' with the workout.',
			pins: { large: 'top-center' },
			art: 'effort',
			alt: 'Two Apple Watch Ultras after a workout, angled toward each other: the Add Effort picker stepping from 5, Somewhat Hard, up to 7 and down to 3, and the workout summary with its Add Effort button.'
		},
		{
			name: 'Training Balance',
			lead: '',
			accent: 'Training Balance',
			tail: ' shows when you’re in the productive range — or pushing too hard.',
			pins: { large: 'top-center' },
			art: 'balance',
			alt: 'iPhone showing Training Balance at 0.88, in the sweet spot, with a seven-day chart inside the optimal band.'
		},
	];

	let gallery: HTMLElement;
	let track: HTMLUListElement;
	let current = $state(0);
	/** On screen; the timer only runs while this is true. */
	let inView = $state(false);
	/** The reader's choice: the button toggles it. */
	let playing = $state(true);
	/** The last card's timer ran out: the button offers a replay. */
	let finished = $state(false);

	/** The row is moving — by our animation or the reader's swipe. The timer
	 *  waits for it to come to rest on a card. */
	let moving = $state(false);
	/** Our own scroll animation is running (Apple's `.animating`). */
	let animating = $state(false);

	/** The row's position in cards (1.5 = halfway from the second to the
	 *  third), Apple's `--autoplay-progress`: the dots widen and narrow with
	 *  it, so they travel with the row instead of jumping. */
	let progress = $state(0);
	/** Apple's `.activated`: the control bar makes its entrance the first
	 *  time the gallery comes into view, and the first card's timer starts
	 *  with it. */
	let activated = $state(false);

	const running = $derived(inView && activated && playing && !finished && !moving);

	const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	$effect(() => {
		if (reduced()) playing = false;
		const observer = new IntersectionObserver(
			([e]) => {
				inView = e.isIntersecting;
				if (inView) activated = true;
			},
			{ threshold: 0.5 }
		);
		observer.observe(gallery);
		return () => observer.disconnect();
	});

	function step() {
		const first = track.children[0] as HTMLElement | undefined;
		if (!first) return 1;
		return first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0');
	}

	const nearest = () =>
		Math.min(cards.length - 1, Math.max(0, Math.round(track.scrollLeft / step())));

	/*
	 * The current card is decided only once the row is at rest: a swipe is
	 * followed until it settles (`scrollend`, or a short quiet period where
	 * that event is missing) and our own animation reports its end itself.
	 * Updating it on every scroll event made the index — and with it the
	 * dot's timer — jump through every card the row passed.
	 */
	let quiet: ReturnType<typeof setTimeout>;

	function onScroll() {
		progress = track.scrollLeft / step();
		if (animating) return;
		moving = true;
		clearTimeout(quiet);
		quiet = setTimeout(settle, 150);
	}

	function settle() {
		if (animating) return;
		clearTimeout(quiet);
		moving = false;
		const i = nearest();
		if (i !== current) {
			finished = false;
			current = i;
		}
	}

	let frame = 0;

	/** Scrolls to a card with an ease-in-out curve, snap suspended meanwhile. */
	function go(index: number) {
		const i = Math.max(0, Math.min(cards.length - 1, index));
		current = i;
		cancelAnimationFrame(frame);
		const from = track.scrollLeft;
		const to = i * step();
		if (reduced() || Math.abs(to - from) < 1) {
			track.scrollLeft = to;
			moving = false;
			return;
		}
		const duration = 1000;
		const start = performance.now();
		animating = true;
		moving = true;
		const tick = (now: number) => {
			const t = Math.min(1, (now - start) / duration);
			const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
			track.scrollLeft = from + (to - from) * e;
			// Apple's timer for the next card starts while the row is still
			// arriving (cards change every ~6.6s with a 6.15s fill), so the
			// next fill begins halfway through the move.
			if (t >= 0.55) moving = false;
			if (t < 1) {
				frame = requestAnimationFrame(tick);
			} else {
				animating = false;
				moving = false;
			}
		};
		frame = requestAnimationFrame(tick);
	}

	/**
	 * The reader picked a card — a dot, or a card peeking in at either side.
	 * As on Apple's gallery, that takes the row there and pauses autoplay;
	 * the button then offers Play.
	 */
	function pick(index: number) {
		if (index === current) return;
		finished = false;
		playing = false;
		go(index);
	}

	/** The current dot's fill ran out. */
	function advance() {
		if (current < cards.length - 1) go(current + 1);
		else finished = true;
	}

	function toggle() {
		if (finished) {
			finished = false;
			playing = true;
			go(0);
		} else {
			playing = !playing;
		}
	}

	const buttonLabel = $derived(
		finished ? 'Replay Highlights gallery' : playing ? 'Pause Highlights gallery' : 'Play Highlights gallery'
	);
</script>

<section class="highlights" id="highlights" aria-labelledby="highlights-title">
	<header class="section-header">
		<h2 class="section-header-headline" id="highlights-title">Get the highlights.</h2>
	</header>

	<div class="gallery" bind:this={gallery}>
		<ul
			class="track"
			class:animating
			bind:this={track}
			onscroll={onScroll}
			onscrollend={settle}
			aria-label="Highlights"
		>
			{#each cards as c, i (c.name)}
				<!-- A click on a card peeking in moves to it, as on Apple's; the dots
				     are the keyboard route to the same thing. -->
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
				<li
					class="item"
					class:current={current === i}
					id="highlights-item-{i + 1}"
					onclick={() => pick(i)}
				>
					<div class="card">
						<div
							class="caption-container"
							data-large={c.pins.large}
							data-medium={c.pins.medium ?? c.pins.large}
							data-small={c.pins.small ?? c.pins.medium ?? c.pins.large}
							style:--caption-shift="{(progress - i) * -162}px"
							style:--caption-opacity={Math.pow(Math.max(0, 1 - Math.abs(progress - i)), 3)}
						>
							<p class="caption">
								{c.lead}<em class="accent">{c.accent}</em>{c.tail}
							</p>
						</div>

						{#if c.art === 'readiness' || c.art === 'balance' || c.art === 'progression'}
							<!-- Plays once the tile has slid most of the way in (within 0.4
								     of a step), not from the click: the turn would be over
								     before it arrived. A swipe makes it current only once the
								     row is at rest, which felt late, so a tile the row is
								     settling onto (within 0.15) plays already. Its neighbours
								     load their recordings ahead (`warm`). -->
							<TilePhone
								clip={c.art}
								active={inView && Math.abs(progress - i) < (current === i ? 0.4 : 0.15)}
								warm={activated && Math.abs(progress - i) < 1.5}
								alt={c.alt}
							/>
						{:else if c.art === 'workout' || c.art === 'effort'}
							<TileWatches
								clip={c.art}
								active={inView && Math.abs(progress - i) < (current === i ? 0.4 : 0.15)}
								warm={activated && Math.abs(progress - i) < 1.5}
								alt={c.alt}
							/>
						{:else}
							<picture>
								<source media="(max-width: 734px)" srcset="/media/highlights/{c.art}-small.webp" />
								<img
									class="card-art"
									class:anchor-right={c.pins.large === 'center-left'}
									src="/media/highlights/{c.art}-large-1x.webp"
									srcset="/media/highlights/{c.art}-large-1x.webp 1x, /media/highlights/{c.art}-large.webp 2x"
									alt={c.alt}
									loading={i < 2 ? 'eager' : 'lazy'}
									width="2520"
									height="1224"
								/>
							</picture>
						{/if}
					</div>
				</li>
			{/each}
		</ul>

		<div class="controls" class:activated>
			<div class="pill dotnav">
				<ul role="tablist" aria-label="Highlights tablist">
					{#each cards as c, i (c.name)}
						<li role="presentation">
							<button
								type="button"
								role="tab"
								class="dot"
								class:current={current === i}
								style:--expand={Math.max(0, 1 - Math.abs(i - progress))}
								aria-selected={current === i}
								aria-controls="highlights-item-{i + 1}"
								onclick={() => pick(i)}
							>
								<span class="visually-hidden">{c.name}</span>
								{#if current === i}
									{#key current}
										<span
											class="fill"
											class:running
											class:full={finished}
											onanimationend={advance}
										></span>
									{/key}
								{/if}
							</button>
						</li>
					{/each}
				</ul>
			</div>

			<button type="button" class="pill play" aria-label={buttonLabel} onclick={toggle}>
				{#if finished}
					<svg viewBox="0 0 56 56" aria-hidden="true"
						><path
							d="m36.2448 26.6447c-1.1073 0-2.0052.8978-2.0052 2.0052 0 3.4405-2.7992 6.2397-6.2397 6.2397s-6.2397-2.7992-6.2397-6.2397 2.7992-6.2397 6.2397-6.2397c.0283 0 .0546-.0072.0825-.0083l-1.2839 1.2841c-.7833.7828-.7833 2.0526 0 2.8354.3911.3916.9047.5874 1.4177.5874s1.0266-.1958 1.4177-.5874l4.4406-4.4406c.7833-.7828.7833-2.0526 0-2.8354l-4.657-4.657c-.7823-.7833-2.0531-.7833-2.8354 0-.7833.7828-.7833 2.0526 0 2.8354l.9973.9974c-5.4561.223-9.8295 4.7189-9.8295 10.2287 0 5.6517 4.5983 10.25 10.25 10.25s10.25-4.5983 10.25-10.25c0-1.1073-.8978-2.0052-2.0052-2.0052z"
						/></svg
					>
				{:else if playing}
					<svg viewBox="0 0 56 56" aria-hidden="true"
						><path
							d="m21.7334 36.67h2.5342c1.1483 0 1.7324-.5796 1.7324-1.7193v-13.9015c0-1.12-.5841-1.6898-1.7324-1.7193h-2.5342c-1.1483 0-1.7324.5698-1.7324 1.7193v13.9015c-.0297 1.1396.5544 1.7193 1.7324 1.7193zm9.9992 0h2.5347c1.1485 0 1.7327-.5796 1.7327-1.7193v-13.9015c0-1.12-.5842-1.7193-1.7327-1.7193h-2.5347c-1.1485 0-1.7327.5698-1.7327 1.7193v13.9015c0 1.1396.5545 1.7193 1.7327 1.7193z"
						/></svg
					>
				{:else}
					<svg viewBox="0 0 56 56" aria-hidden="true"
						><path
							d="m23.7555 36.6237c.4478 0 .8598-.1343 1.4241-.4568l10.9178-6.3322c.8598-.5016 1.3614-1.021 1.3614-1.8361 0-.8061-.5016-1.3255-1.3614-1.8271l-10.9178-6.3322c-.5643-.3314-.9762-.4657-1.4241-.4657-.9315 0-1.7555.7165-1.7555 1.9435v13.3629c0 1.227.824 1.9435 1.7555 1.9435z"
						/></svg
					>
				{/if}
			</button>
		</div>
	</div>
</section>

<style>
	.highlights {
		--padding: max(6.25vw, calc((100vw - 1260px) / 2));
		--card-width: min(1260px, 87.5vw);
		--card-ratio: 1260 / 612;
		--caption-top: 48px;
		--caption-left: 48px;
		--caption-width: 584px;
		--caption-width-middle: 400px;
		--dot: 8px;
		--dot-active: 48px;
		--bar-margin: 32px;

		position: relative;
		margin-top: var(--section-gap);
		padding: 200px 0 224px;
		background: rgb(17 17 17);
		scroll-margin-top: 3.25rem;
	}

	@media (max-width: 1068px) {
		.highlights {
			--card-ratio: 934 / 576;
			--caption-top: 44px;
			--caption-left: 44px;
			--caption-width: 555px;
			--caption-width-middle: 320px;
			padding-top: 160px;
			padding-bottom: 176px;
		}
	}

	@media (max-width: 734px) {
		.highlights {
			--card-ratio: 420 / 480;
			--caption-top: 32px;
			--caption-left: 32px;
			--caption-width: calc(100% - var(--caption-left));
			--dot-active: 32px;
			--bar-margin: 20px;
			padding-top: 120px;
			padding-bottom: 144px;
		}
	}

	/* Header — typography-section-header-headline, aligned with the cards. */
	.section-header {
		margin: 0 var(--padding) 48px;
	}

	.section-header-headline {
		max-width: 75%;
		margin: 0;
		font-family: var(--font-display);
		font-size: 48px;
		line-height: 1.0834933333;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.003em;
		color: var(--fg);
	}

	@media (max-width: 1068px) {
		.section-header {
			margin-bottom: 40px;
		}

		.section-header-headline {
			font-size: 40px;
			line-height: 1.1;
			letter-spacing: 0;
		}
	}

	@media (max-width: 734px) {
		.section-header {
			margin-bottom: 32px;
		}

		.section-header-headline {
			max-width: none;
			font-size: 32px;
			line-height: 1.125;
			letter-spacing: 0.004em;
		}
	}

	/* The row. */
	.track {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: var(--card-width);
		column-gap: 20px;
		margin: 0;
		padding: 0 var(--padding);
		list-style: none;
		/* As Apple's .media-card-set .scroll-container: horizontal only. With
		   overflow-y left to default the row could also scroll vertically,
		   which cut the cards' top corners off. */
		overflow-x: scroll;
		overflow-y: hidden;
		overscroll-behavior-x: contain;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: var(--padding);
		scrollbar-width: none;
	}

	.track::-webkit-scrollbar {
		display: none;
	}

	/* Snap would fight the eased scroll; input waits until it lands. */
	.track.animating {
		scroll-snap-type: none;
		pointer-events: none;
	}

	.item {
		scroll-snap-align: start;
		cursor: pointer;
	}

	.item.current {
		cursor: auto;
	}

	.card {
		position: relative;
		container-type: size;
		aspect-ratio: var(--card-ratio);
		isolation: isolate;
		clip-path: inset(1px round 28px);
		border-radius: 28px;
		background: #000;
	}

	/*
	 * Caption — typography-media-card-gallery-headline, pinned per card the
	 * way Apple's large-/medium-/small-pin-* classes do: top and bottom pins
	 * are --caption-width wide (584/555px, full width on small), the
	 * centre-left pin is --caption-width-middle (400/320px); centred pins
	 * centre their text. All sit 48/44/32px in from the card edge.
	 */
	.caption-container {
		position: absolute;
		z-index: 1;
		inset: 0;
		display: flex;
		pointer-events: none;
	}

	@media (min-width: 1069px) {
		.caption-container[data-large='top-left'] {
			align-items: flex-start;
			justify-content: flex-start;
			--caption-align: start;
			--caption-w: var(--caption-width);
		}

		.caption-container[data-large='top-center'] {
			align-items: flex-start;
			justify-content: center;
			--caption-align: center;
			--caption-w: var(--caption-width);
		}

		.caption-container[data-large='center-left'] {
			align-items: center;
			justify-content: flex-start;
			--caption-align: start;
			--caption-w: var(--caption-width-middle);
		}

		.caption-container[data-large='bottom-center'] {
			align-items: flex-end;
			justify-content: center;
			--caption-align: center;
			--caption-w: var(--caption-width);
		}
	}

	@media (min-width: 735px) and (max-width: 1068px) {
		.caption-container[data-medium='top-left'] {
			align-items: flex-start;
			justify-content: flex-start;
			--caption-align: start;
			--caption-w: var(--caption-width);
		}

		.caption-container[data-medium='top-center'] {
			align-items: flex-start;
			justify-content: center;
			--caption-align: center;
			--caption-w: var(--caption-width);
		}

		.caption-container[data-medium='center-left'] {
			align-items: center;
			justify-content: flex-start;
			--caption-align: start;
			--caption-w: var(--caption-width-middle);
		}

		.caption-container[data-medium='bottom-center'] {
			align-items: flex-end;
			justify-content: center;
			--caption-align: center;
			--caption-w: var(--caption-width);
		}
	}

	@media (max-width: 734px) {
		.caption-container[data-small='top-left'] {
			align-items: flex-start;
			justify-content: flex-start;
			--caption-align: start;
			--caption-w: var(--caption-width);
		}

		.caption-container[data-small='top-center'] {
			align-items: flex-start;
			justify-content: center;
			--caption-align: center;
			--caption-w: var(--caption-width);
		}

		.caption-container[data-small='center-left'] {
			align-items: center;
			justify-content: flex-start;
			--caption-align: start;
			--caption-w: var(--caption-width-middle);
		}

		.caption-container[data-small='bottom-center'] {
			align-items: flex-end;
			justify-content: center;
			--caption-align: center;
			--caption-w: var(--caption-width);
		}
	}

	/*
	 * The caption is tied to the row's position, as Apple's is: with
	 * offset = position − card index, it slides by offset × 3 × 120px × −0.45
	 * (−162px a card) and its opacity is (1 − |offset|)³ — computed in the
	 * markup as --caption-shift and --caption-opacity. So it drifts the
	 * opposite way to the card and fades fast, the incoming one arriving from
	 * the right as the outgoing one leaves to the left.
	 */
	.caption {
		width: var(--caption-w);
		max-width: calc(100% - 2 * var(--caption-left));
		margin: var(--caption-top) var(--caption-left);
		font-family: var(--font-display);
		font-size: 28px;
		line-height: 1.1428571429;
		font-weight: var(--weight-semibold);
		letter-spacing: 0.007em;
		color: rgb(255 255 255 / 92%);
		text-align: var(--caption-align);
		text-wrap: balance;
		transform: translateX(var(--caption-shift, 0px));
		opacity: var(--caption-opacity, 1);
	}

	.caption .accent {
		font-style: inherit;
		color: var(--lime-ink);
	}

	@media (max-width: 1068px) {
		.caption {
			font-size: 24px;
			line-height: 1.1666666667;
			letter-spacing: 0.009em;
		}
	}

	@media (max-width: 734px) {
		.caption {
			font-family: var(--font-sans);
			font-size: 17px;
			line-height: 1.2353641176;
			letter-spacing: -0.022em;
		}
	}

	/* Apple's html.reduced-motion: no drift, only the fade. */
	@media (prefers-reduced-motion: reduce) {
		.caption {
			transform: none;
		}
	}

	/* The art fills the card. Its devices are composed to keep clear of the
	   card's caption pins. On medium cards, narrower than the wide image, a
	   centre-left card is cropped from the left (the empty caption side);
	   the others crop evenly. */
	.card-art {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 50%;
	}

	.card-art.anchor-right {
		object-position: 100% 50%;
	}

	@media (max-width: 734px) {
		.card-art.anchor-right {
			object-position: 50% 50%;
		}
	}

	/* Control bar — the all-access pass. */
	.controls {
		position: sticky;
		z-index: 2;
		bottom: var(--bar-margin);
		display: flex;
		justify-content: center;
		gap: 16px;
		margin-top: 32px;
		pointer-events: none;
	}

	.pill {
		display: flex;
		align-items: center;
		box-sizing: border-box;
		height: 56px;
		border: 0;
		border-radius: 28px;
		background: rgb(42 42 45 / 72%);
		backdrop-filter: blur(7px);
		-webkit-backdrop-filter: blur(7px);
		color: rgb(245 245 247);
		pointer-events: auto;
	}

	.dotnav {
		padding: 0 16px;
	}

	/* The entrance, as Apple's: the dots fade in after 740ms, the button
	   scales up from half size after 940ms. */
	.dotnav ul,
	.play {
		opacity: 0;
		transform: scale(0.5);
	}

	.activated .dotnav ul {
		opacity: 1;
		transform: none;
		transition: opacity 100ms ease-in 740ms;
	}

	.activated .play {
		opacity: 1;
		transform: none;
		transition:
			background-color 100ms linear,
			opacity 100ms ease-in 940ms,
			transform 200ms ease-out 940ms;
	}

	@media (prefers-reduced-motion: reduce) {
		.dotnav ul,
		.play {
			opacity: 1;
			transform: none;
		}
	}

	.dotnav ul {
		display: flex;
		align-items: center;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.dot {
		position: relative;
		display: block;
		/* Apple's --item-expand-amount: full width on the card the row is at,
		   easing to a dot as the row moves away from it. */
		width: calc(var(--dot) + (var(--dot-active) - var(--dot)) * var(--expand, 0));
		height: var(--dot);
		margin: 0 8px;
		padding: 0;
		border: 0;
		border-radius: 10px;
		overflow: hidden;
		background: rgb(255 255 255 / 36%);
		cursor: pointer;
		transition: background-color 250ms linear;
	}

	/* A generous hit area around an 8px dot. */
	.dot::before {
		content: '';
		position: absolute;
		inset: -8px;
	}

	.dot:hover:not(.current) {
		background: rgb(255 255 255 / 64%);
	}

	.dot.current {
		cursor: default;
	}

	.dot:focus-visible,
	.play:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	/* The timer: fills the current dot over 5s, paused unless running. */
	.fill {
		position: absolute;
		inset: 0 auto 0 0;
		width: 0;
		border-radius: 10px;
		background: rgb(245 245 247);
		animation: fill 6.15s linear forwards;
		animation-play-state: paused;
	}

	.fill.running {
		animation-play-state: running;
	}

	.fill.full {
		width: 100%;
		animation: none;
	}

	@keyframes fill {
		to {
			width: 100%;
		}
	}

	.play {
		justify-content: center;
		width: 56px;
		padding: 0;
		cursor: pointer;
		transition: background-color 100ms linear;
	}

	.play:hover {
		background: rgb(73 73 76 / 72.6%);
	}

	.play:active {
		background: rgb(57 57 60 / 74.2%);
	}

	.play svg {
		width: 100%;
		height: 100%;
		fill: rgb(245 245 247);
	}
</style>
