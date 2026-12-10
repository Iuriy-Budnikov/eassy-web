<script lang="ts">
	import { screen as realScreen } from '$lib/i18n';
	import { framesShown, prime } from './first-frame';
	import { build3D, near } from './three-gate';
	/**
	 * A phone tile's art (Readiness, Training Balance, Smart Progression): a
	 * 3D iPhone that turns in to face the reader each time the tile becomes
	 * current — on Training Balance, rises from below the bottom edge instead
	 * — a recording of the app playing on it (tile-phone.ts):
	 *
	 * - readiness: three looping screens — Today scrolling down and back up, Training Balance flipping 7D/4W, Trends flipping
	 *   Week/Month — on a fan of three phones
	 * - balance: Today, then Training Balance opens on its 7-day chart
	 * - progression: a workout started with Smart Progression (the row at
	 *   140 lb); beside the phone, the Hero watch on the same workout. The
	 *   first set is ticked on the phone and lands on the watch in the same
	 *   frame, the rest timer starting on both: two seamless loops,
	 *   <clip>-loop-{phone,watch}, cut to the same length and kept in step
	 *
	 * Media live in /media/<clip>/: <clip>-screen.{av1.mp4,mp4} (or the
	 * loops) and the stills.
	 *
	 * A render of the first pose sits under the canvas until the canvas has
	 * drawn, and stays if WebGL or the video fails. Readers who ask for less
	 * motion get a render of the last pose and never load three.js. The
	 * renders are this scene at 2x (<clip>-3d-{large,small}-{start,end}.webp);
	 * re-render them when the turn or framing in tile-phone.ts changes.
	 * Training Balance starts below the edge, so nothing sits under its
	 * canvas: it shows the last pose only if the canvas fails.
	 */
	let {
		clip,
		active,
		warm = false,
		alt
	}: {
		clip: 'readiness' | 'balance' | 'progression';
		active: boolean;
		/** Next to the current card: load the recordings now. */
		warm?: boolean;
		alt: string;
	} = $props();

	/** The clip's folder of Real screens, in the current language. */
	const dir = $derived(realScreen(`/media/${clip}`));
	const art = $derived(`${dir}/${clip}-3d`);
	// Readiness loops all three of its screens (centre, left, right) and
	// Smart Progression its phone and watch; Training Balance plays once.
	const looping = $derived(clip !== 'balance');
	const rise = $derived(clip === 'balance');
	const first = $derived(rise ? 'end' : 'start');
	let failed = $state(false);
	const screen = $derived(
		clip === 'readiness'
			? `${dir}/${clip}-loop-center`
			: clip === 'progression'
				? `${dir}/${clip}-loop-phone`
				: `${dir}/${clip}-screen`
	);
	const codec = $derived(
		clip === 'readiness' ? 'av01.0.05M.08' : clip === 'progression' ? 'av01.0.08M.08' : 'av01.0.05M.08'
	);
	const small = '(max-width: 734px)';
	const still = '(prefers-reduced-motion: reduce)';

	let canvas = $state<HTMLCanvasElement>();
	let video = $state<HTMLVideoElement>();
	let left = $state<HTMLVideoElement>();
	let right = $state<HTMLVideoElement>();
	let watchVideo = $state<HTMLVideoElement>();
	let drawn = $state(false);
	let phone = $state<import('./tile-phone').TilePhone>();
	let progressAt: ((s: number) => number) | undefined;
	let turnSeconds: number | undefined;

	$effect(() => {
		if (!canvas || !video || window.matchMedia(still).matches) return;
		let disposed = false;
		let resize: ResizeObserver | undefined;
		(async () => {
			await near(canvas!);
			if (disposed) return;
			const { mod, p } = await build3D(async () => {
				const mod = await import('./tile-phone');
				const p = await mod.createTilePhone(canvas!, video!, {
					model: '/models/tile-phone.glb',
					// Readiness: two more phones fan out behind it (Training Balance
					// and Trends), after Apple's Siri AI tile.
					fan: clip === 'readiness' && left && right ? { left, right } : undefined,
					watch:
						clip === 'progression' && watchVideo
							? { model: '/models/hero-watch.glb', screen: watchVideo }
							: undefined,
					rise
				});
				return { mod, p };
			});
			if (disposed) return p.dispose();
			const at = rise ? mod.riseProgressAt : mod.progressAt;
			progressAt = at;
			turnSeconds = rise ? mod.RISE_SECONDS : mod.TURN_SECONDS;
			phone = p;
			if (import.meta.env.DEV) ((window as any).tilePhones ??= {})[clip] = { phone: p, video };
			resize = new ResizeObserver(() => {
				p.resize();
				p.render(at(turn));
			});
			resize.observe(canvas!);
		})().catch(() => {
			// No WebGL, or the model failed: the still stays up.
			failed = true;
		});
		return () => {
			disposed = true;
			resize?.disconnect();
			phone?.dispose();
		};
	});

	$effect(() => {
		if (!warm || window.matchMedia(still).matches) return;
		prime([video, left, right, watchVideo].filter((v): v is HTMLVideoElement => !!v), () => active);
	});

	// The turn runs on its own clock, `turn` seconds into it: forward while
	// the tile is current, backward once it's left, so the fan closes again
	// as it slides away (and reopens from wherever it was if the reader comes
	// straight back). The clips restart together with each visit (a single
	// clip holds its last frame); on the way out they pause where they are.
	// Smart Progression's two loops are the same length, and the watch is
	// put back on the phone's time each lap so they stay in step.
	let turn = 0;
	$effect(() => {
		const p = phone;
		const clip = video;
		if (!p || !clip || !progressAt || !turnSeconds) return;
		const at = progressAt;
		const span = turnSeconds;
		const forward = active;
		const all = [clip, left, right, watchVideo].filter((v): v is HTMLVideoElement => !!v);
		const follower = watchVideo;
		let lastTime = 0;
		const shown = framesShown(forward ? all : []);
		if (forward) {
			for (const v of all) {
				v.currentTime = 0;
				void v.play().catch(() => {});
			}
		} else {
			for (const v of all) v.pause();
		}
		let raf = 0;
		let last = performance.now();
		const loop = () => {
			const now = performance.now();
			const dt = (now - last) / 1000;
			last = now;
			turn = Math.min(span, Math.max(0, turn + (forward ? dt : -dt)));
			if (follower && !clip.paused) {
				// The phone's loop wrapped: bring the watch back to it.
				if (clip.currentTime < lastTime || Math.abs(follower.currentTime - clip.currentTime) > 0.1)
					follower.currentTime = clip.currentTime;
				lastTime = clip.currentTime;
			}
			p.render(at(turn));
			if (forward && shown()) drawn = true;
			const turning = forward ? turn < span : turn > 0;
			if (turning || (forward && !clip.ended && !clip.paused)) raf = requestAnimationFrame(loop);
		};
		loop();
		return () => cancelAnimationFrame(raf);
	});
</script>

<picture class:behind={drawn} class:pending={rise && !failed}>
	<source media="{still} and {small}" srcset="{art}-small-end.webp" />
	<source media={still} srcset="{art}-large-end-1x.webp 1x, {art}-large-end.webp 2x" />
	<source media={small} srcset="{art}-small-{first}.webp" />
	<img
		class="art"
		src="{art}-large-{first}-1x.webp"
		srcset="{art}-large-{first}-1x.webp 1x, {art}-large-{first}.webp 2x"
		{alt}
		width="2520"
		height="1224"
		loading="lazy"
	/>
</picture>
<canvas bind:this={canvas} class="art" class:drawn aria-hidden="true"></canvas>
<!-- The screen texture; never shown itself. -->
<video bind:this={video} muted playsinline preload="auto" loop={looping} aria-hidden="true" hidden>
	<source src="{screen}.av1.mp4" type="video/mp4; codecs={codec}" />
	<source src="{screen}.mp4" type="video/mp4" />
</video>
{#if clip === 'progression'}
	<!-- The watch's screen: the same workout, the tick landing with the phone's. -->
	<video bind:this={watchVideo} muted playsinline preload="auto" loop aria-hidden="true" hidden>
		<source src="{dir}/{clip}-loop-watch.av1.mp4" type="video/mp4; codecs=av01.0.04M.08" />
		<source src="{dir}/{clip}-loop-watch.mp4" type="video/mp4" />
	</video>
{/if}
{#if clip === 'readiness'}
	<!-- The side phones' screens: Training Balance and Trends, looping. -->
	<video bind:this={left} muted playsinline preload="auto" loop aria-hidden="true" hidden>
		<source src="{dir}/{clip}-loop-left.av1.mp4" type="video/mp4; codecs=av01.0.04M.08" />
		<source src="{dir}/{clip}-loop-left.mp4" type="video/mp4" />
	</video>
	<video bind:this={right} muted playsinline preload="auto" loop aria-hidden="true" hidden>
		<source src="{dir}/{clip}-loop-right.av1.mp4" type="video/mp4; codecs=av01.0.04M.08" />
		<source src="{dir}/{clip}-loop-right.mp4" type="video/mp4" />
	</video>
{/if}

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

	/* Rising: the phone starts out of frame, so the still of it risen waits
	   in case the canvas fails. */
	picture.pending {
		visibility: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		canvas.art {
			display: none;
		}

		picture.pending {
			visibility: visible;
		}
	}
</style>
