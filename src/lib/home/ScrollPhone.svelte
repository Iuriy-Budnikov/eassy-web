<script lang="ts" module>
	export type ScrollClip = 'readiness-info' | 'progression-note' | 'balance-scrub' | 'trends-metrics';
</script>

<script lang="ts">
	import { screen } from '$lib/i18n';
	import { build3D } from './three-gate';
	import { framesShown } from './first-frame';

	/**
	 * The phone in Readiness and in each Progress row (GLOSSARY.md;
	 * docs/adr/0002): a 3D iPhone playing a seamless loop of the app that
	 * turns about its upright axis as the reader scrolls past: a phone left of
	 * its copy turns left to right, one right of it right to left, up to ±24°
	 * (±14° on a phone). It stays nearly square to the reader mid-screen and
	 * turns most coming in and going out. The loop plays while it's on screen.
	 *
	 * - readiness-info: Today, ⓘ opens Training Readiness Levels, closes
	 * - progression-note: a Smart Progression workout, its explainer opening
	 * - balance-scrub: Training Balance, a finger walking the chart by day
	 * - trends-metrics: Trends by month, the summary cards tapped in turn
	 *
	 * Media live in /media/<feature>/: <clip>.{av1.mp4,mp4} and <clip>-3d.webp,
	 * a render of the phone square to the reader at 2x. It sits under the
	 * canvas until the canvas has drawn, and stays if WebGL or the video
	 * fails. Readers who ask for less motion get only the render and never load
	 * three.js or the video. Re-render it when the framing below changes.
	 */
	let {
		clip,
		alt,
		side
	}: {
		clip: ScrollClip;
		alt: string;
		/** Which side of its copy the phone sits on: left turns left to right,
		 * right turns right to left. */
		side: 'left' | 'right';
	} = $props();

	const base = $derived(screen(`/media/${clip.split('-')[0]}/${clip}`));
	const narrow = '(max-width: 48rem)';
	const still = '(prefers-reduced-motion: reduce)';
	/** The canvas overhangs the phone's box so the turn is never clipped:
	 * the phone fills its height less this share. */
	const FILL = 1 / 1.08;

	let box = $state<HTMLDivElement>();
	let canvas = $state<HTMLCanvasElement>();
	let video = $state<HTMLVideoElement>();
	/** Within a screen of the viewport: worth loading, keep the scene. */
	let near = $state(false);
	let inView = $state(false);
	let drawn = $state(false);
	let phone = $state<import('./tile-phone').TilePhone>();

	$effect(() => {
		if (!box || window.matchMedia(still).matches) return;
		const nearIO = new IntersectionObserver(([e]) => (near = e.isIntersecting), {
			rootMargin: '100% 0px'
		});
		const viewIO = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
		nearIO.observe(box);
		viewIO.observe(box);
		return () => {
			nearIO.disconnect();
			viewIO.disconnect();
		};
	});

	// The scene exists only while the phone is near, so the page never holds
	// more WebGL contexts than it shows.
	$effect(() => {
		if (!near || !canvas || !video) return;
		let disposed = false;
		let p: import('./tile-phone').TilePhone | undefined;
		let resize: ResizeObserver | undefined;
		(async () => {
			const mod = await import('./tile-phone');
			p = await build3D(() =>
				mod.createTilePhone(canvas!, video!, { model: '/models/tile-phone.glb', fill: FILL })
			);
			if (disposed) return p.dispose();
			phone = p;
			resize = new ResizeObserver(() => p!.resize());
			resize.observe(canvas!);
		})().catch(() => {
			// No WebGL, or the model failed: the still stays up.
		});
		return () => {
			disposed = true;
			resize?.disconnect();
			p?.dispose();
			phone = undefined;
			drawn = false;
		};
	});

	// While on screen: the loop plays, and every frame the phone takes the
	// angle of where it is on the way through the viewport.
	$effect(() => {
		const p = phone;
		const v = video;
		if (!p || !v || !box) return;
		if (!inView) {
			v.pause();
			return;
		}
		const shown = framesShown([v]);
		void v.play().catch(() => {});
		const el = box;
		// Positive turns the screen to face right.
		const sign = side === 'left' ? 1 : -1;
		let amp = 0;
		const turns = () => {
			const a = window.matchMedia(narrow).matches ? 14 : 24;
			if (a === amp) return;
			amp = a;
			p.setTurns({ ry: -sign * a, rx: 0 }, { ry: sign * a, rx: 0 });
		};
		let raf = 0;
		/** Where the phone is on its way through the viewport: 0 as its top
		 * comes up past the bottom edge, 1 as its bottom leaves the top. */
		const place = () => {
			const r = el.getBoundingClientRect();
			const vh = window.innerHeight;
			return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
		};
		// The angle follows the scroll with a little weight, so a flick or a
		// jump eases in rather than snapping, and the turn is cubic about the
		// middle: square to the reader while the copy beside it is read, turning
		// most as it comes in and goes out.
		let t = place();
		let last = performance.now();
		const loop = () => {
			turns();
			const now = performance.now();
			const k = 1 - Math.exp(-((now - last) / 1000) * 7);
			last = now;
			t += (place() - t) * k;
			const x = 2 * t - 1;
			p.render(0.5 + 0.5 * x * x * x);
			if (shown()) drawn = true;
			raf = requestAnimationFrame(loop);
		};
		loop();
		return () => {
			cancelAnimationFrame(raf);
			v.pause();
		};
	});
</script>

<div class="scroll-phone" bind:this={box}>
	<img class="art" class:behind={drawn} src="{base}-3d.webp" {alt} width="1040" height="1910" loading="lazy" />
	<canvas bind:this={canvas} class="art" class:drawn aria-hidden="true"></canvas>
	{#if near}
		<!-- The screen texture; never shown itself. -->
		<video bind:this={video} muted playsinline loop preload="auto" aria-hidden="true" hidden>
			<source src="{base}.av1.mp4" type="video/mp4; codecs=av01.0.08M.08" />
			<source src="{base}.mp4" type="video/mp4" />
		</video>
	{/if}
</div>

<style>
	/* The box is the phone itself, sized by the section; the art overhangs
	   it on every side so the turn has room. */
	.scroll-phone {
		position: relative;
		aspect-ratio: 735 / 1500;
	}

	.art {
		position: absolute;
		top: -4%;
		left: -10%;
		width: 120%;
		height: 108%;
		object-fit: contain;
	}

	canvas.art {
		opacity: 0;
	}

	canvas.art.drawn {
		opacity: 1;
	}

	/* The canvas is transparent around the phone; nothing may show through. */
	img.behind {
		visibility: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		canvas.art {
			display: none;
		}

		img.behind {
			visibility: visible;
		}
	}
</style>
