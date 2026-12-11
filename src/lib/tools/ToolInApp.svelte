<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * The app, closing a Tool page: a two-line claim and a paragraph about
	 * what eassy does with the same numbers, shown with the Smart Progression
	 * render.
	 */
	import { m, screen } from '$lib/i18n';

	let { title, children }: { title: string[]; children: Snippet } = $props();
</script>

<section class="app" aria-labelledby="app-title">
	<div class="copy">
		<span class="eyebrow">{m().appClose.eyebrow}</span>
		<h2 class="h-section" id="app-title">{title[0]}<br /><span class="h-more">{title[1]}</span></h2>
		<p class="intro">{@render children()}</p>
	</div>
	<picture>
		<source
			media="(max-width: 52rem)"
			srcset={screen('/media/progression/progression-3d-small-end.webp')}
			width="839"
			height="960"
		/>
		<img
			class="shot"
			src={screen('/media/progression/progression-3d-large-end-1x.webp')}
			srcset={`${screen('/media/progression/progression-3d-large-end-1x.webp')} 1260w, ${screen('/media/progression/progression-3d-large-end.webp')} 2520w`}
			sizes="(max-width: 80rem) 100vw, 80rem"
			width="1260"
			height="612"
			alt={m().appClose.alt}
			loading="lazy"
			decoding="async"
		/>
	</picture>
</section>

<style>
	.app {
		margin-top: var(--section-gap);
	}

	.copy {
		max-width: var(--width-copy);
		margin-inline: auto;
		text-align: center;
	}

	.copy .intro {
		max-width: 46rem;
		margin: var(--space-24) auto 0;
	}

	/* The render leaves its left third empty (it was framed for a Progress
	   row), so it is shifted left by that margin to centre the devices. */
	.app .shot {
		display: block;
		width: 100%;
		max-width: 72rem;
		height: auto;
		margin: clamp(var(--space-40), 5vw, var(--space-64)) auto 0;
		translate: -15% 0;
	}

	@media (max-width: 52rem) {
		/* The phone-sized render centres its devices but leaves its top half
		   and its sides empty, so those are cropped away. */
		.app picture {
			display: block;
			overflow: hidden;
		}

		.app .shot {
			width: 155%;
			max-width: none;
			margin-inline-start: -27.5%;
			aspect-ratio: 839 / 500;
			object-fit: cover;
			object-position: bottom;
			translate: none;
		}
	}
</style>
