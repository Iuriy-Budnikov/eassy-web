<script lang="ts">
	import AppStoreBadge from '$lib/AppStoreBadge.svelte';
	import { m } from '$lib/i18n';

	/**
	 * The close, after the buy block that ends Apple's product pages: the app
	 * icon, the brand line, the download. It sits straight after the last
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
	<h2 class="h-xl" id="cta-title">{t.title[0]}<br /><span class="h-more">{t.title[1]}</span></h2>
	<p class="lead">{t.lead}</p>
	<AppStoreBadge {placement} />
	<p class="meta">{t.meta}</p>
</section>

<style>
	.cta {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-24);
		padding: clamp(4rem, 8vw, 7rem) var(--gutter) var(--section-gap);
		text-align: center;
	}

	.icon {
		width: clamp(4.5rem, 8vw, 6rem);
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
