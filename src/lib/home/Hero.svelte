<script lang="ts">
	import Roll from '$lib/ui/Roll.svelte';
	import { framesShown } from './first-frame';
	import { build3D } from './three-gate';
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import { m, screen } from '$lib/i18n';
	import type { Pose } from './hero-watch';

	/**
	 * The headline follows Flatstudio's hero (docs/adr/0004): a badge, then a
 * large headline set left in the page column, the Hero clip playing small
 * inside its first line and its second sentence in grey. The media and the
 * action under it are still Apple's, below.
 *
 * The rest was built to Apple's Watch Ultra 4 media hero
	 * (section-media-hero, media-layout-inline-center, headline-uppercase):
	 *
	 * Measured on apple.com at 1920x873 and copied, from the bottom of the
	 * sticky header down (the section is as tall as its content):
	 *
	 * - 78px, then the headline (8px of it padding, as Apple's): 64/56/32px semibold, set in capitals. Apple's
	 *   product logo above it is left out; the site header names the app
	 * - 25px, then the media: a 1680x594 frame, never wider than the
	 *   viewport, 24px above and below; at most 540x594 on small screens
	 * - the action laid over the bottom of the media, as Apple's Buy: a 14px
	 *   pill whose top sits 125px above the media's bottom, then 25px, then
	 *   two lines of 14px semibold; 60px under them to the next section.
	 *   On small screens it follows the media instead
	 *
 * The media is the Hero watch (GLOSSARY.md, docs/adr/0002): a 3D Apple Watch
 * Ultra rendered live, the Hero clip looping on its screen (its end
 * cross-faded into its start). Like Apple's, the watch turns once, from the
 * reader's first move (three-gate.ts):
 * three-quarters toward the reader with the case in shadow, it lies back and
 * turns its crown to the reader as the light comes up, and stays. A render of its first pose sits
 * under the canvas until the canvas has drawn, and stays if WebGL or the
 * video fails. Readers who ask for less motion get a render of the last pose
 * and never load three.js.
 *
 * The stills (static/media/hero/hero-3d-*.webp) are this scene rendered at
 * 2x at each pose, from window.heroWatch in dev; re-render them whenever
 * the poses in hero-watch.ts change.
 */

	/**
	 * The homepage's Hero by default. The Apple Watch Feature landing sets its
	 * own headline, button placement and `scene`: another recording on the
	 * screen, another turn, and the stills rendered at its poses.
	 */
	let {
		title,
		placement = 'hero',
		scene
	}: {
		title?: string[];
		placement?: string;
		scene?: {
			/** Path prefix of the stills: `<art>-wide-start.webp` and the rest. */
			art: string;
			/** The recording, without its `.mp4` / `.av1.mp4` ending. */
			recording: string;
			start: Pose;
			end: Pose;
			/** Poses for the square frame on phones. */
			narrow: { start: Pose; end: Pose };
			alt: string;
		};
	} = $props();

	const t = $derived(m().home.hero);
	const headline = $derived(title ?? t.title);
	const art = $derived(screen(scene?.art ?? '/media/hero/hero-3d'));
	const recording = $derived(screen(scene?.recording ?? '/media/hero/hero-screen'));
	const alt = $derived(scene?.alt ?? t.alt);
	const small = '(max-width: 734px)';
	const still = '(prefers-reduced-motion: reduce)';

	let media = $state<HTMLDivElement>();
	let canvas = $state<HTMLCanvasElement>();
	let video = $state<HTMLVideoElement>();
	let drawn = $state(false);
	let thumb = $state<HTMLVideoElement>();
	let playing = $state(false);

	// The inline clip plays only for readers who don't ask for less motion.
	$effect(() => {
		if (!thumb || window.matchMedia(still).matches) return;
		thumb.play().catch(() => {});
	});

	$effect(() => {
		if (!media || !canvas || !video || window.matchMedia(still).matches) return;
		const clip = video;
		let disposed = false;
		let raf = 0;
		let cleanup = () => {};

		(async () => {
			const { watch, progressAt } = await build3D(async () => {
				const m = await import('./hero-watch');
				const watch = await m.createHeroWatch(canvas!, clip, {
					model: '/models/hero-watch.glb',
					start: scene?.start,
					end: scene?.end,
					narrow: scene?.narrow
				});
				return { watch, progressAt: m.progressAt };
			});
			if (disposed) return watch.dispose();
			if (import.meta.env.DEV) (window as any).heroWatch = { watch, clip };

			// The turn runs once, on its own clock from the first frame played;
			// the clip loops under it.
			let started = 0;
			const shown = framesShown([clip]);
			const draw = () => {
				watch.render(progressAt(started ? (performance.now() - started) / 1000 : 0));
				if (shown()) drawn = true;
			};
			// Draw every frame while the clip plays; paused, only a resize redraws.
			const loop = () => {
				draw();
				if (!clip.paused) raf = requestAnimationFrame(loop);
			};
			const resize = new ResizeObserver(() => {
				watch.resize();
				draw();
			});
			resize.observe(canvas!);
			clip.addEventListener('playing', () => {
				started ||= performance.now();
				cancelAnimationFrame(raf);
				loop();
			});
			cleanup = () => {
				resize.disconnect();
				watch.dispose();
			};
			// Safari can refuse play() even when muted; the still stays up.
			await clip.play().catch(() => {});
		})().catch(() => {
			// No WebGL, or the model failed: the still stays up.
		});

		return () => {
			disposed = true;
			cancelAnimationFrame(raf);
			cleanup();
		};
	});
</script>

<section class="hero" aria-labelledby="hero-title">
	<div class="header">
		<span class="badge">{t.badge}</span>
		<h1 class="headline" id="hero-title">
			<!-- The Hero clip, small and inline at the start of the headline, as
			     Flatstudio sets its showreel. Left out with reduced motion. -->
			<span class="thumb" class:playing aria-hidden="true">
				<video bind:this={thumb} muted loop playsinline preload="none" onplaying={() => (playing = true)}>
					<source src="{recording}.av1.mp4" type="video/mp4; codecs=av01.0.01M.08" />
					<source src="{recording}.mp4" type="video/mp4" />
				</video>
			</span>
			{headline[0]} <span class="h-more">{headline[1]}</span>
		</h1>
	</div>

	<div class="media" class:standing={scene} bind:this={media}>
		<picture class:behind={drawn}>
			<source media="{still} and {small}" srcset="{art}-square-end.webp" />
			<source media={still} srcset="{art}-wide-end-1x.webp 1x, {art}-wide-end.webp 2x" />
			<source media={small} srcset="{art}-square-start.webp" />
			<img
				src="{art}-wide-start-1x.webp"
				srcset="{art}-wide-start-1x.webp 1x, {art}-wide-start.webp 2x"
				{alt}
				width="3360"
				height="1188"
				fetchpriority="high"
			/>
		</picture>
		<canvas bind:this={canvas} class:drawn aria-hidden="true"></canvas>
		<!-- The screen texture; never shown itself. -->
		<video bind:this={video} muted loop playsinline preload="auto" aria-hidden="true" hidden>
			<source src="{recording}.av1.mp4" type="video/mp4; codecs=av01.0.01M.08" />
			<source src="{recording}.mp4" type="video/mp4" />
		</video>
	</div>

	<div class="detail">
		<a
			class="btn btn-primary btn-sm"
			href={APP_STORE_URL}
			onclick={() => captureAppStoreClick(placement)}><Roll text={m().common.download} /></a
		>
		<ul class="pricing">
			{#each t.pricing as line (line)}
				<li>{line}</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.hero {
		--marquee-padding: 78px;
		--marquee-padding-reduced: 24px;

		display: flex;
		flex-direction: column;
		align-items: center;
		box-sizing: border-box;
		overflow: hidden;
		text-align: center;
		background: #000;
	}

	@media (max-width: 1068px) {
		.hero {
			--marquee-padding: 64px;
		}
	}

	@media (max-width: 734px) {
		.hero {
			--marquee-padding: 48px;
		}
	}

	/* The headline block, in the page column and set left. */
	.header {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-24);
		box-sizing: border-box;
		width: 100%;
		max-width: var(--width-page);
		padding: var(--marquee-padding) var(--gutter) 0;
		text-align: start;
	}

	.header + .media {
		margin-top: 25px;
	}

	/* Phones: the headline, the watch and the download all fit the first
	   screen, with Safari's bars showing. */
	@media (max-width: 734px) {
		.header {
			gap: var(--space-16);
			padding-top: 28px;
		}

		.header + .media {
			margin-top: 8px;
		}
	}

	.badge {
		color: var(--fg-muted);
	}

	/* Flatstudio's hero headline: bold, tight, sentence case. */
	.headline {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 7.6vw, 7.5rem);
		line-height: 1;
		font-weight: var(--weight-bold);
		letter-spacing: -0.04em;
		color: var(--fg);
		text-wrap: balance;
	}

	/* The clip as a rounded plate the height of the capitals. */
	.thumb {
		display: inline-block;
		width: 1.4em;
		height: 0.74em;
		margin-inline-end: 0.12em;
		overflow: hidden;
		border-radius: 0.22em;
		background: var(--fill-20);
		vertical-align: baseline;
	}

	.thumb video {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transition: opacity 0.4s;
	}

	.thumb.playing video {
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.thumb {
			display: none;
		}
	}

	/* As Apple's media-hero video: 1680x594, scaled down with the viewport
	   below 1680px wide. */
	.media {
		--aspect: 1680 / 594;
		position: relative;
		box-sizing: content-box;
		width: min(100vw, 1680px);
		aspect-ratio: var(--aspect);
		padding-block: var(--marquee-padding-reduced);
		animation: hero-in 1.4s cubic-bezier(0.25, 0.1, 0.25, 1) both;
	}

	/* Phones: the square frame, cut down to what the screen's height leaves
	   once the bar, badge, headline, button and pricing lines are counted
	   (about 27rem). The watch keeps its width (hero-watch.ts frames by width on
	   narrow frames), so only the black above and below it goes. */
	@media (max-width: 734px) {
		.media {
			width: min(100vw, 540px);
			aspect-ratio: auto;
			height: clamp(15rem, calc(100svh - 27rem), calc(min(100vw, 540px) * 594 / 540));
		}
	}

	/* The band fades into the black at the bottom, under the action. */
	.media img,
	.media canvas {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		mask-image: linear-gradient(to bottom, #000 80%, transparent);
	}

	/* A standing watch's band runs past the top of the frame: fade it out
	   there too, rather than cut it on a straight line. */
	.media.standing img,
	.media.standing canvas {
		mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 80%, transparent);
	}

	/* Over the still, shown once it has drawn so a slow start never
	   flashes black. */
	.media canvas {
		position: absolute;
		top: var(--marquee-padding-reduced);
		left: 0;
		height: calc(100% - 2 * var(--marquee-padding-reduced));
		opacity: 0;
	}

	.media canvas.drawn {
		opacity: 1;
	}

	/* The canvas fades out at the bottom; nothing may show through it. */
	.media picture.behind {
		visibility: hidden;
	}

	@keyframes hero-in {
		from {
			opacity: 0;
			transform: translateY(24px) scale(0.98);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.media {
			animation: none;
		}

		.media canvas {
			display: none;
		}
	}

	/* Over the bottom of the media, where the band has faded out. Apple's
	   button sits 125px above the 1680px-wide media's bottom: its 24px
	   padding plus 101px, which scales with the media. */
	.detail {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 25px;
		margin-top: calc(-1 * var(--marquee-padding-reduced) - min(100vw, 1680px) * 101 / 1680);
		padding: 0 var(--gutter) 60px;
	}

	@media (max-width: 734px) {
		.detail {
			gap: var(--marquee-padding-reduced);
			margin-top: 0;
			padding-bottom: 48px;
		}
	}

	/* typography-media-hero-body-reduced. */
	.pricing {
		display: flex;
		flex-direction: column;
		gap: 0;
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 14px;
		line-height: 1.2857742857;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.016em;
		color: #f5f5f7;
	}
</style>
