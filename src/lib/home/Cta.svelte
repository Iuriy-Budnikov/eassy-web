<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import AppStoreBadge from '$lib/AppStoreBadge.svelte';
	import { m } from '$lib/i18n';
	import Arrow from '$lib/ui/Arrow.svelte';

	/**
	 * The close: Flatstudio's giant call to action, as a link to the App Store
	 * (docs/adr/0004), then the buy block that ends Apple's product pages under
	 * a dotted rule: the app icon, the brand line, the download. It sits straight after the last
	 * Atmosphere break.
	 *
	 * The icon's eyes blink as the app's launch splash blinks them (sentiff
	 * EyesMark.swift): lids shut to 6% in 90 ms, open in 110 ms. Once as the
	 * close comes into view, then now and again — sometimes twice — while it
	 * stays there. Readers who ask for less motion get the still icon.
	 */
	/** Where the download was clicked, for analytics: the homepage's by default. */
	let { placement = 'cta' }: { placement?: string } = $props();

	const t = $derived(m().home.cta);
	let eyes = $state<SVGGElement>();

	$effect(() => {
		const el = eyes;
		if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let timer = 0;
		const blink = () =>
			el.animate(
				[
					{ transform: 'scaleY(1)', easing: 'ease-in' },
					{ transform: 'scaleY(0.06)', offset: 0.45, easing: 'ease-out' },
					{ transform: 'scaleY(1)' }
				],
				{ duration: 200 }
			).finished;
		const next = (delay: number) => {
			timer = window.setTimeout(async () => {
				await blink();
				if (Math.random() < 0.3) {
					await new Promise((r) => setTimeout(r, 120));
					await blink();
				}
				next(2500 + Math.random() * 3500);
			}, delay);
		};
		const io = new IntersectionObserver(([e]) => {
			clearTimeout(timer);
			if (e.isIntersecting) next(350);
		});
		io.observe(el);
		return () => {
			clearTimeout(timer);
			io.disconnect();
		};
	});
</script>

<section class="cta" aria-labelledby="cta-title">
	<!-- Flatstudio's giant "Talk to us", as a link to the App Store: the words
	     swap on hover and the arrow in its square turns to point the way. -->
	<a
		class="big"
		href={APP_STORE_URL}
		aria-label="{t.big[0]}, {t.big[1]}: {m().common.download}"
		onclick={() => captureAppStoreClick(`${placement}-big`)}
	>
		<span class="words" aria-hidden="true">
			<span class="rest">{t.big[0]}</span>
			<span class="swap">{t.big[1]}</span>
		</span>
		<span class="box" aria-hidden="true"><Arrow size={48} /></span>
	</a>

	<div class="foot">
	<!-- The app icon ($lib/assets/eassy-icon.svg), inline so its eyes can blink. -->
	<svg class="icon" viewBox="0 0 500 500" width="96" height="96" aria-hidden="true">
		<rect width="500" height="500" fill="#000" />
		<g class="eyes" bind:this={eyes}>
			<g transform="translate(46 215)">
				<g transform="translate(228 0)">
					<ellipse fill="#fff" cx="90.397351" cy="34.5154207" rx="90.397351" ry="26.0263158" />
					<ellipse fill="#000" cx="90.397351" cy="33.9101576" rx="33.7483444" ry="33.8947368" />
				</g>
				<g transform="translate(0 1)">
					<ellipse fill="#fff" cx="90.1033333" cy="33.5154207" rx="89.8966667" ry="26.0263158" />
					<ellipse fill="#000" cx="89.5" cy="34.1206839" rx="33.7866667" ry="33.8947368" />
				</g>
			</g>
		</g>
	</svg>
	<div class="copy">
		<h2 class="h-section" id="cta-title">{t.title[0]} <span class="h-more">{t.title[1]}</span></h2>
		<p class="meta">{t.lead} {t.meta}</p>
	</div>
	<AppStoreBadge {placement} />
	</div>
</section>

<style>
	.cta {
		display: flex;
		flex-direction: column;
		gap: clamp(2.5rem, 5vw, 4rem);
		box-sizing: border-box;
		max-width: var(--width-page);
		margin-inline: auto;
		padding: clamp(4rem, 8vw, 7rem) var(--gutter) var(--section-gap);
	}

	.big {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-24);
		color: var(--fg);
		text-decoration: none;
	}

	/* Both phrasings in one cell, so the swap never moves the layout. */
	.words {
		display: grid;
		flex: 1 1 auto;
		min-width: 0;
		font-family: var(--font-display);
		font-size: clamp(3.25rem, 11vw, 13.5rem);
		font-weight: var(--weight-bold);
		line-height: 0.9;
		letter-spacing: -0.055em;
		text-wrap: balance;
	}

	.rest,
	.swap {
		grid-area: 1 / 1;
		transition:
			opacity var(--duration-roll) ease-out,
			translate var(--duration-roll) var(--ease-out);
	}

	.swap {
		color: var(--lime-ink);
		opacity: 0;
		translate: 0 0.08em;
	}

	.big:hover .rest {
		opacity: 0;
		translate: 0 -0.08em;
	}

	.big:hover .swap {
		opacity: 1;
		translate: none;
	}

	.box {
		display: grid;
		flex: none;
		place-items: center;
		width: clamp(4.5rem, 9vw, 9.5rem);
		aspect-ratio: 1;
		border-radius: clamp(1.25rem, 2.6vw, 2.5rem);
		background: var(--fg);
		color: #000;
		transition: background-color var(--duration-hover);
	}

	.box :global(svg) {
		width: 45%;
		height: 45%;
		transition: transform var(--duration-roll) var(--ease-out);
	}

	.big:hover .box {
		background: var(--lime);
	}

	.big:hover .box :global(svg) {
		transform: rotate(64deg);
	}

	.big:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 6px;
		border-radius: var(--radius-btn);
	}

	@media (prefers-reduced-motion: reduce) {
		.rest,
		.swap,
		.box :global(svg) {
			transition: none;
		}
	}

	/* Under a dotted rule: the icon, the brand line, the badge. */
	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-24) var(--space-32);
		padding-top: clamp(2rem, 4vw, 3rem);
		background: var(--dots);
		background-position: 0 0;
	}

	.copy {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--space-8);
		min-width: min(100%, 18rem);
	}

	.copy h2 {
		font-size: clamp(1.75rem, 3vw, 2.5rem);
	}

	.icon {
		width: clamp(4rem, 6vw, 5rem);
		height: auto;
		border-radius: 22.5%;
		outline: 1px solid var(--border-strong);
		outline-offset: -1px;
	}

	/* Both eyes' whites are centred 249.5 down the icon: the lids close
	   toward that line. */
	.eyes {
		transform-box: view-box;
		transform-origin: 250px 249.5px;
	}

	.meta {
		margin: 0;
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}
</style>
