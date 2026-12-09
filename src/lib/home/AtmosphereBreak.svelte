<script lang="ts">
	/**
	 * An Atmosphere break: a full-bleed Atmosphere shot between two sections,
	 * as a pause, carrying one line of copy — Apple's "Run circles around your
	 * data" image before its fitness section. The shot is a generated photo or
	 * looping clip of training (prompts in docs/atmosphere-shots.md); it is
	 * mood only and never stands in for what the app does.
	 *
	 * Until a shot exists the break renders as black with the line alone, so
	 * the page ships complete without it. A clip plays only while on screen
	 * and never with reduced motion, where its poster stands in.
	 */
	let {
		line,
		image,
		video,
		poster
	}: { line: string; image?: string; video?: string; poster?: string } = $props();

	let clip: HTMLVideoElement | undefined = $state();

	$effect(() => {
		if (!clip || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const el = clip;
		const observer = new IntersectionObserver(
			([entry]) => (entry.isIntersecting ? void el.play().catch(() => {}) : el.pause()),
			{ threshold: 0.2 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<section class="break" class:empty={!image && !video}>
	{#if video}
		<video bind:this={clip} {poster} muted loop playsinline preload="none" aria-hidden="true">
			<source src={video.replace(/\.mp4$/, '.av1.mp4')} type="video/mp4; codecs=av01.0.08M.08" />
			<source src={video} type="video/mp4" />
		</video>
	{:else if image}
		<img src={image} alt="" loading="lazy" />
	{/if}
	<p class="h-xl line">{line}</p>
</section>

<style>
	.break {
		position: relative;
		display: grid;
		align-items: end;
		min-height: min(100svh, 62rem);
		margin-top: var(--section-gap);
		overflow: hidden;
		background: #000;
	}

	.break.empty {
		align-items: center;
		min-height: min(70svh, 44rem);
		background: radial-gradient(60% 55% at 50% 60%, #121214 0%, #000 100%);
	}

	video,
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* The line sits on the shot's darkest band; the fade guarantees it. */
	.break:not(.empty)::after {
		content: '';
		position: absolute;
		inset: 45% 0 0;
		background: linear-gradient(transparent, #000);
	}

	.line {
		position: relative;
		z-index: 1;
		box-sizing: border-box;
		width: 100%;
		max-width: calc(var(--width-page) + 2 * var(--gutter));
		margin: 0 auto;
		padding: 0 var(--gutter) clamp(3rem, 8vw, 6rem);
	}

	.empty .line {
		padding-bottom: 0;
		text-align: center;
		background: linear-gradient(180deg, #fff 30%, #6e6e73);
		background-clip: text;
		-webkit-background-clip: text;
		color: transparent;
	}
</style>
