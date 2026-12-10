<script lang="ts">
	import { build3D } from './three-gate';
	import { framesShown } from './first-frame';
	/**
	 * Closer look, after Apple's "Take a closer look" viewer: the Hero device
	 * one Closer look stop at a time, stepping through the moments of a
	 * workout. Each stop is a pill on the left; the current one opens to its
	 * paragraph, and the watch on the right (the Hero's 3D model,
	 * closer-watch.ts) turns a little and plays that stop's recording.
	 *
	 * On wide screens the viewer pins in place and scrolling steps through the
	 * stops, about 70% of a screen each; a pill scrolls to its stop. On narrow
	 * screens it scrolls past like any section and the pills are tapped.
	 *
	 * The pills open as Apple's do: the pill springs to its open size, then
	 * the paragraph rises 28px and fades in.
	 *
	 * Media: each stop's recording (Set and Rest are cut from the workout
	 * tile's set clip: up to the set being confirmed, and from the rest timer
	 * starting), and a render of this scene per stop,
	 * /media/closer/closer-3d-<id>.webp, shown under the canvas until it has
	 * drawn, if WebGL or the video fails, and to readers who ask for less
	 * motion (who never load three.js). Re-render them when POSES or the
	 * framing in closer-watch.ts change.
	 */
	const stops = [
		{
			id: 'start',
			label: 'Start',
			title: 'Pick today’s workout.',
			body: 'Your templates sync from iPhone, favourites first. Tap one and you’re training, with your phone still in your bag.',
			screen: '/media/workout/workout-loop-left',
			alt: 'The template list on Apple Watch Ultra scrolling: Back & Biceps and Chest & Triceps Strength under Favourites.'
		},
		{
			id: 'set',
			label: 'Set',
			title: 'Every set, one tap.',
			body: 'The next set waits with its weight and reps. Adjust either on the wrist, then mark it done.',
			screen: '/media/closer/closer-loop-set',
			alt: 'A set on Apple Watch Ultra: Dumbbell Incline Bench Press, set 2 at 10 reps and 60 lb, started and confirmed.'
		},
		{
			id: 'rest',
			label: 'Rest',
			title: 'Rest, timed.',
			body: 'The rest timer starts the moment a set is logged, beside your heart rate.',
			screen: '/media/closer/closer-loop-rest',
			alt: 'On Apple Watch Ultra the set is ticked off and the rest timer starts counting, beside a heart rate of 134.'
		},
		{
			id: 'effort',
			label: 'Effort',
			title: 'Rate how hard it felt.',
			body: 'Add an effort score after the workout. It’s saved to Apple Health alongside the workout itself.',
			screen: '/media/effort/effort-loop-picker',
			alt: 'The Add Effort picker on Apple Watch Ultra stepping from 5, Somewhat Hard, up to 7 and down to 3.'
		},
		{
			id: 'summary',
			label: 'Done',
			title: 'See what you did.',
			body: 'Time, energy, exercises, sets and volume the moment you finish — and the workout is already on its way to your iPhone.',
			screen: '/media/workout/workout-loop-right',
			alt: 'The post-workout summary on Apple Watch Ultra scrolling through time, energy, exercises, sets and volume.'
		}
	];
	const N = stops.length;
	const wide = '(min-width: 48.0625rem)';
	const still = '(prefers-reduced-motion: reduce)';

	let active = $state(0);

	// ── Scroll: on wide screens the pinned viewer follows the track ──────────

	let track = $state<HTMLElement>();
	let pin = $state<HTMLElement>();
	/** A pill was chosen: the scroll is on its way there, so ignore the stops
	 *  it passes on the way. */
	let heading: number | null = null;
	let headingTimer = 0;

	function span() {
		const r = track!.getBoundingClientRect();
		const top = parseFloat(getComputedStyle(pin!).top) || 0;
		return { r, top, length: r.height - pin!.offsetHeight };
	}

	$effect(() => {
		if (!track || !pin) return;
		const mq = window.matchMedia(wide);
		let raf = 0;
		const update = () => {
			raf = 0;
			if (!mq.matches) return;
			const { r, top, length } = span();
			if (length <= 0) return;
			const p = Math.min(0.9999, Math.max(0, (top - r.top) / length));
			const i = Math.floor(p * N);
			if (heading !== null) {
				if (i !== heading) return;
				heading = null;
			}
			active = i;
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		mq.addEventListener('change', onScroll);
		update();
		return () => {
			window.removeEventListener('scroll', onScroll);
			mq.removeEventListener('change', onScroll);
			cancelAnimationFrame(raf);
		};
	});

	function choose(i: number) {
		active = i;
		if (!track || !pin || !window.matchMedia(wide).matches) return;
		const { r, top, length } = span();
		if (length <= 0) return;
		heading = i;
		clearTimeout(headingTimer);
		// If the reader takes over the scroll, stop waiting for it to arrive.
		headingTimer = window.setTimeout(() => (heading = null), 1500);
		window.scrollTo({
			top: window.scrollY + r.top - top + ((i + 0.5) / N) * length,
			behavior: window.matchMedia(still).matches ? 'auto' : 'smooth'
		});
	}

	// ── Pills: sized from their measured closed and open content ─────────────

	let listWidth = $state(0);
	const sizes = $state(stops.map(() => ({ lw: 0, lh: 0, ch: 0 })));
	const sized = $derived(listWidth > 0 && sizes.every((s) => s.lw > 0 && s.lh > 0 && s.ch > 0));

	// ── The watch ────────────────────────────────────────────────────────────

	let section = $state<HTMLElement>();
	let stage = $state<HTMLElement>();
	let canvas = $state<HTMLCanvasElement>();
	let videos = $state<HTMLVideoElement[]>([]);
	/** The section is close: fetch the recordings and the model. */
	let near = $state(false);
	/** The stage is on screen: run the clock and play. */
	let inView = $state(false);
	let motion = $state(false);
	let drawn = $state(false);
	let watch = $state<import('./closer-watch').CloserWatch>();
	let mod: typeof import('./closer-watch') | undefined;

	$effect(() => {
		if (!section || !stage) return;
		motion = !window.matchMedia(still).matches;
		const nearIO = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) near = true;
			},
			{ rootMargin: '800px 0px' }
		);
		nearIO.observe(section);
		const viewIO = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
		viewIO.observe(stage);
		return () => {
			nearIO.disconnect();
			viewIO.disconnect();
		};
	});

	$effect(() => {
		if (!motion || !near || !canvas || videos.filter(Boolean).length < N) return;
		let disposed = false;
		let resize: ResizeObserver | undefined;
		let w: import('./closer-watch').CloserWatch | undefined;
		(async () => {
			const m = await import('./closer-watch');
			w = await build3D(() =>
				m.createCloserWatch(canvas!, videos.slice(0, N), { model: '/models/hero-watch.glb' })
			);
			if (disposed) return w.dispose();
			mod = m;
			watch = w;
			if (import.meta.env.DEV) ((window as any).tilePhones ??= {}).closer = { watch: w, videos };
			resize = new ResizeObserver(() => {
				w!.resize();
				draw();
			});
			resize.observe(canvas!);
		})().catch(() => {
			// No WebGL, or the model failed: the stills stay up.
		});
		return () => {
			disposed = true;
			resize?.disconnect();
			w?.dispose();
		};
	});

	// The clock. The watch turns from wherever it is toward the current stop's
	// pose; the screen dims to black, changes to that stop's recording (from
	// its start) and comes back up.
	let pose = { ry: 0, rx: 0 };
	let turnFrom = pose;
	let turnTo = pose;
	let turnStart = -Infinity;
	let shown = 0;
	let brightness = 1;
	let started = false;

	function draw() {
		if (watch) watch.render(pose, shown, brightness);
	}

	function play(i: number) {
		videos.forEach((v, j) => {
			if (!v) return;
			if (j === i) {
				v.currentTime = 0;
				void v.play().catch(() => {});
			} else v.pause();
		});
	}

	$effect(() => {
		const target = active;
		if (!watch || !mod) return;
		const p = mod.POSES[target];
		if (!started) {
			// First draw: already at the stop, nothing to turn from.
			started = true;
			pose = turnFrom = turnTo = p;
			shown = target;
			return;
		}
		turnFrom = pose;
		turnTo = p;
		turnStart = performance.now();
	});

	$effect(() => {
		const w = watch;
		const m = mod;
		if (!w || !m || !inView) return;
		void active; // restart the loop when the stop changes
		const ready = framesShown(videos.filter((v, i) => v && i === active));
		if (started && brightness >= 1 && shown === active) play(shown);
		let raf = 0;
		let last = performance.now();
		const loop = () => {
			const now = performance.now();
			const dt = (now - last) / 1000;
			last = now;
			const t = Math.min(1, (now - turnStart) / 1000 / m.TURN_SECONDS);
			pose = m.lerpPose(turnFrom, turnTo, m.ease(t));
			if (shown !== active) {
				brightness -= dt / m.FADE_SECONDS;
				if (brightness <= 0) {
					brightness = 0;
					shown = active;
					play(shown);
				}
			} else brightness = Math.min(1, brightness + dt / m.FADE_SECONDS);
			draw();
			if (ready()) drawn = true;
			raf = requestAnimationFrame(loop);
		};
		loop();
		return () => {
			cancelAnimationFrame(raf);
			videos.forEach((v) => v?.pause());
		};
	});
</script>

<section class="section" id="closer-look" aria-labelledby="closer-look-title" bind:this={section}>
	<div class="section-inner">
		<h2 class="h-section" id="closer-look-title">Take a closer look.</h2>

		<div class="track" bind:this={track} style:--stops={N}>
			<div class="pin" bind:this={pin}>
				<div class="viewer">
					<ul
						class="stops"
						class:sized
						role="tablist"
						aria-label="Moments of a workout"
						aria-orientation="vertical"
						bind:clientWidth={listWidth}
						style:--open-w={listWidth ? `${listWidth}px` : undefined}
					>
						{#each stops as s, i (s.id)}
							{@const open = active === i}
							<li role="presentation">
								<button
									type="button"
									role="tab"
									class="pill"
									class:open
									id="stop-tab-{s.id}"
									aria-selected={open}
									aria-controls="stop-panel"
									tabindex={open ? 0 : -1}
									style:width={sized ? `${open ? listWidth : sizes[i].lw}px` : undefined}
									style:height={sized ? `${open ? sizes[i].ch : sizes[i].lh}px` : undefined}
									onclick={() => choose(i)}
									onkeydown={(e) => {
										if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
										e.preventDefault();
										const next = (active + (e.key === 'ArrowDown' ? 1 : N - 1)) % N;
										choose(next);
										document.getElementById(`stop-tab-${stops[next].id}`)?.focus();
									}}
								>
									<span class="icon" aria-hidden="true"></span>
									<span
										class="label"
										aria-hidden={open}
										bind:offsetWidth={sizes[i].lw}
										bind:offsetHeight={sizes[i].lh}>{s.label}</span
									>
									<span class="content" aria-hidden={!open} bind:offsetHeight={sizes[i].ch}
										><strong>{s.title}</strong> {s.body}</span
									>
								</button>
							</li>
						{/each}
					</ul>

					<div class="stage" id="stop-panel" role="tabpanel" aria-labelledby="stop-tab-{stops[active].id}" bind:this={stage}>
						<div class="art" role="img" aria-label={stops[active].alt}>
							<img
								class:behind={drawn}
								src="/media/closer/closer-3d-{stops[active].id}.webp"
								alt=""
								width="1200"
								height="1200"
								loading="lazy"
							/>
							{#if motion}
								<canvas bind:this={canvas} class:drawn aria-hidden="true"></canvas>
							{/if}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	{#if motion && near}
		<!-- The screens; never shown themselves. -->
		{#each stops as s, i (s.id)}
			<video bind:this={videos[i]} muted playsinline preload="auto" loop aria-hidden="true" hidden>
				<source src="{s.screen}.av1.mp4" type="video/mp4; codecs=av01.0.04M.08" />
				<source src="{s.screen}.mp4" type="video/mp4" />
			</video>
		{/each}
	{/if}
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
		height: min(44rem, calc(100svh - 3.25rem - 3rem));
		padding: clamp(1.5rem, 3vw, 3rem);
		border-radius: var(--radius-tile);
		background: radial-gradient(120% 90% at 70% 50%, #18181a 0%, #000 70%);
		border: 1px solid var(--border);
	}

	/* Wide screens: the viewer pins below the bar while the track scrolls
	   past, one stop per 70% of a screen. */
	@media (min-width: 48.0625rem) {
		.track {
			height: calc(100svh - 3.25rem + (var(--stops) - 1) * 70svh);
		}

		.pin {
			position: sticky;
			top: 3.25rem;
			height: calc(100svh - 3.25rem);
			display: grid;
			align-content: center;
		}
	}

	.stops {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-12);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.stops li {
		max-width: 100%;
	}

	/* A pill: closed, its label; open, its paragraph. Both are laid out at
	   once and measured, and the pill springs between their sizes. */
	.pill {
		position: relative;
		display: block;
		max-width: 100%;
		padding: 0;
		overflow: hidden;
		border: 0;
		border-radius: 1.75rem;
		background: rgb(255 255 255 / 10%);
		backdrop-filter: blur(12px);
		color: var(--fg);
		font: inherit;
		font-size: var(--font-size-300);
		text-align: start;
		cursor: pointer;
		transition:
			width 0.5s cubic-bezier(0.3, 1.3, 0.5, 1),
			height 0.5s cubic-bezier(0.3, 1.3, 0.5, 1),
			background-color 0.25s linear;
	}

	.pill:hover {
		background: rgb(255 255 255 / 16%);
	}

	.pill.open {
		background: rgb(255 255 255 / 12%);
		cursor: default;
	}

	.pill:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	.label,
	.content {
		box-sizing: border-box;
	}

	.label {
		display: block;
		width: max-content;
		padding: 0.875rem 1.25rem 0.875rem 3.125rem;
		font-weight: var(--weight-semibold);
		line-height: 1.5rem;
		white-space: nowrap;
		/* Comes back once the pill has closed. */
		transition: opacity 0.4s ease-in-out 0.35s;
	}

	.content {
		position: absolute;
		top: 0;
		left: 0;
		width: var(--open-w, 22rem);
		padding: 0.85rem 1.5rem 1.1rem 3.125rem;
		line-height: 1.6rem;
		color: var(--fg-muted);
		opacity: 0;
		transform: translateY(28px);
		transition:
			opacity 0.15s ease-in-out,
			transform 0.4s ease-in-out;
	}

	.content strong {
		color: var(--fg);
		font-weight: var(--weight-semibold);
	}

	.open .label {
		opacity: 0;
		transition: opacity 0.15s ease-in-out;
	}

	/* Rises as the pill opens; fades in once it's most of the way there. */
	.open .content {
		opacity: 1;
		transform: none;
		transition:
			opacity 0.5s ease-in-out 0.3s,
			transform 0.4s ease-in-out;
	}

	/* Before the pills are measured (and without script) the open one sizes
	   to its paragraph. */
	.stops:not(.sized) .open .label {
		position: absolute;
	}

	.stops:not(.sized) .open .content {
		position: static;
	}

	/* A plus that becomes a minus when open. */
	.icon {
		position: absolute;
		top: 0.875rem;
		left: 0.875rem;
		width: 1.5rem;
		height: 1.5rem;
		border-radius: var(--radius-round);
		background: var(--fg);
	}

	.icon::before,
	.icon::after {
		content: '';
		position: absolute;
		inset: 50% 25% auto;
		height: 2px;
		margin-top: -1px;
		border-radius: 1px;
		background: #000;
		transition: transform var(--duration-base) var(--ease-out);
	}

	.icon::after {
		transform: rotate(90deg);
	}

	.open .icon::after {
		transform: rotate(0deg);
	}

	.stage {
		position: relative;
		height: 100%;
		min-height: 0;
	}

	.art {
		position: absolute;
		inset: 0;
	}

	.art img,
	.art canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	canvas {
		opacity: 0;
	}

	canvas.drawn {
		opacity: 1;
	}

	/* The canvas is transparent around the watch; nothing may show through. */
	img.behind {
		visibility: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		.pill,
		.label,
		.content,
		.open .label,
		.open .content {
			transition: none;
		}
	}

	@media (max-width: 48rem) {
		.viewer {
			grid-template-columns: minmax(0, 1fr);
			height: auto;
		}

		.stage {
			order: -1;
			height: min(26rem, 60svh);
		}
	}
</style>
