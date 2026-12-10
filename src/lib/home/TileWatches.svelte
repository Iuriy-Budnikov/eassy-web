<script lang="ts">
	import { screen as realScreen } from '$lib/i18n';
	import { framesShown, prime } from './first-frame';
	import { build3D, near } from './three-gate';
	/**
	 * A watch tile's art: a row of 3D Apple Watch Ultras (the Hero's model)
	 * that turn in to face the reader each time the tile becomes current and
	 * back when it's left, each looping a 60 fps recording (tile-watches.ts):
	 *
	 * - workout: left, the template list scrolling; centre, a set started,
	 *   finished, logged and rested (cross-faded into a loop); right, the
	 *   workout summary scrolling
	 * - effort: left, the Add Effort picker stepping 5 → 7 → 3 → 5; right,
	 *   the same summary scrolling. Both turn in together, from either side
	 *
	 * Stills live in /media/<clip>/, renders of this scene at 2x
	 * (<clip>-3d-{large,small}-{start,end}) — re-render them when the turn or
	 * framing changes. A still of the first
	 * pose sits under the canvas until it has drawn, and stays if WebGL or the
	 * video fails; readers who ask for less motion get the last pose and never
	 * load three.js.
	 */
	let {
		clip,
		active,
		warm = false,
		alt
	}: {
		clip: 'workout' | 'effort';
		active: boolean;
		/** Next to the current card: load the recordings now. */
		warm?: boolean;
		alt: string;
	} = $props();

	const SCREENS = {
		workout: ['/media/workout/workout-loop-left', '/media/workout/workout-loop-center', '/media/workout/workout-loop-right'],
		effort: ['/media/effort/effort-loop-picker', '/media/workout/workout-loop-right']
	};
	const screens = $derived(SCREENS[clip].map(realScreen));
	const art = $derived(realScreen(`/media/${clip}/${clip}-3d`));
	const small = '(max-width: 734px)';
	const still = '(prefers-reduced-motion: reduce)';

	let canvas = $state<HTMLCanvasElement>();
	let videos = $state<HTMLVideoElement[]>([]);
	let drawn = $state(false);
	let stage = $state<import('./tile-watches').TileWatches>();
	let turnSeconds: number | undefined;
	let turn = 0;

	$effect(() => {
		const count = screens.length;
		if (!canvas || videos.filter(Boolean).length < count || window.matchMedia(still).matches) return;
		let disposed = false;
		let resize: ResizeObserver | undefined;
		(async () => {
			await near(canvas!);
			if (disposed) return;
			const { mod, s } = await build3D(async () => {
				const mod = await import('./tile-watches');
				const s = await mod.createTileWatches(canvas!, videos.slice(0, count), {
					model: '/models/hero-watch.glb',
					row: mod.ROWS[clip]
				});
				return { mod, s };
			});
			if (disposed) return s.dispose();
			turnSeconds = mod.spanOf(mod.ROWS[clip]);
			stage = s;
			if (import.meta.env.DEV) ((window as any).tilePhones ??= {})[clip] = { phone: s, videos };
			resize = new ResizeObserver(() => {
				s.resize();
				s.render(turn);
			});
			resize.observe(canvas!);
		})().catch(() => {
			// No WebGL, or the model failed: the still stays up.
		});
		return () => {
			disposed = true;
			resize?.disconnect();
			stage?.dispose();
		};
	});

	$effect(() => {
		if (!warm || window.matchMedia(still).matches) return;
		prime(videos.filter(Boolean), () => active);
	});

	// Forward while current, backward once left, on the turn's own clock;
	// the loops restart with each visit and pause on the way out.
	$effect(() => {
		const s = stage;
		if (!s || !turnSeconds) return;
		const span = turnSeconds;
		const forward = active;
		const shown = framesShown(forward ? videos : []);
		for (const v of videos) {
			if (forward) {
				v.currentTime = 0;
				void v.play().catch(() => {});
			} else v.pause();
		}
		let raf = 0;
		let last = performance.now();
		const loop = () => {
			const now = performance.now();
			turn = Math.min(span, Math.max(0, turn + ((forward ? 1 : -1) * (now - last)) / 1000));
			last = now;
			s.render(turn);
			if (forward && shown()) drawn = true;
			if (forward || turn > 0) raf = requestAnimationFrame(loop);
		};
		loop();
		return () => cancelAnimationFrame(raf);
	});
</script>

<picture class:behind={drawn}>
	<source media="{still} and {small}" srcset="{art}-small-end.webp" />
	<source media={still} srcset="{art}-large-end-1x.webp 1x, {art}-large-end.webp 2x" />
	<source media={small} srcset="{art}-small-start.webp" />
	<img
		class="art"
		src="{art}-large-start-1x.webp"
		srcset="{art}-large-start-1x.webp 1x, {art}-large-start.webp 2x"
		{alt}
		width="2520"
		height="1224"
		loading="lazy"
	/>
</picture>
<canvas bind:this={canvas} class="art" class:drawn aria-hidden="true"></canvas>
<!-- The screens; never shown themselves. -->
{#each screens as screen, i (screen)}
	<video bind:this={videos[i]} muted playsinline preload="auto" loop aria-hidden="true" hidden>
		<source src="{screen}.av1.mp4" type="video/mp4; codecs=av01.0.04M.08" />
		<source src="{screen}.mp4" type="video/mp4" />
	</video>
{/each}

<style>
	.art {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	canvas.art {
		opacity: 0;
	}

	canvas.art.drawn {
		opacity: 1;
	}

	/* The canvas is transparent around the phone; nothing may show through. */
	picture.behind {
		visibility: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		canvas.art {
			display: none;
		}
	}
</style>
