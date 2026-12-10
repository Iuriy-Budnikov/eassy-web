<script lang="ts">
	/**
	 * The app, closing a One rep max calculator page: eassy keeps an
	 * estimated max for every exercise, shown with the Smart Progression
	 * render.
	 */
</script>

<section class="app" aria-labelledby="app-title">
	<div class="copy">
		<span class="eyebrow">eassy</span>
		<h2 class="h-section" id="app-title">Your max, kept current.<br />Every set you log.</h2>
		<p class="intro">
			<strong>eassy works out an estimated max for every exercise</strong> from your best logged set,
			with the same Epley formula, on iPhone and Apple Watch. Smart Progression then suggests the
			next weight to try.
		</p>
	</div>
	<picture>
		<source
			media="(max-width: 52rem)"
			srcset="/media/progression/progression-3d-small-end.webp"
			width="839"
			height="960"
		/>
		<img
			class="shot"
			src="/media/progression/progression-3d-large-end-1x.webp"
			srcset="/media/progression/progression-3d-large-end-1x.webp 1260w, /media/progression/progression-3d-large-end.webp 2520w"
			sizes="(max-width: 80rem) 100vw, 80rem"
			width="1260"
			height="612"
			alt="eassy on Apple Watch and iPhone: Smart Progression suggests adding 5 lb to a barbell bent over row because the target was hit last time."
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
