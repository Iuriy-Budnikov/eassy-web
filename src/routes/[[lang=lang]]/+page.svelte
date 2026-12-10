<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href, m } from '$lib/i18n';
	import { absolute } from '$lib/search/site';
	import Footer from '$lib/Footer.svelte';
	import SiteHeader from '$lib/SiteHeader.svelte';
	import Hero from '$lib/home/Hero.svelte';
	import Highlights from '$lib/home/Highlights.svelte';
	import CloserLook from '$lib/home/CloserLook.svelte';
	import AtmosphereBreak from '$lib/home/AtmosphereBreak.svelte';
	import Readiness from '$lib/home/Readiness.svelte';
	import Progress from '$lib/home/Progress.svelte';
	import StatGrid from '$lib/home/StatGrid.svelte';
	import Privacy from '$lib/home/Privacy.svelte';
	import Faq from '$lib/home/Faq.svelte';
	import Cta from '$lib/home/Cta.svelte';

	/*
	 * The page follows Apple's Watch Ultra product page, built around one Hero
	 * device — Apple Watch: a huge claim over the watch, Highlights, a Closer
	 * look at the workout on the wrist, then the deeper sections (Readiness,
	 * Progress) each opened by an Atmosphere break, the Stat grid, privacy, the
	 * FAQ and the download. Terms are defined in GLOSSARY.md.
	 *
	 * Every screen shown is a real capture of the app's demo persona (sentiff
	 * docs/web). Atmosphere shots are generated and mood only; until one is
	 * supplied its break renders as black with its line.
	 */

	const t = $derived(m().home);
	const url = $derived(absolute(href('/')));

	let { data } = $props();

	// The publisher, which search and AI engines use to name the site (the
	// logo is the app icon, static/logo.png, from sentiff), and the app itself
	// once the App Store has ratings for it: Google rejects SoftwareApplication
	// without one, and a rating is never made up (+page.ts).
	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Organization',
			name: 'eassy',
			url: absolute('/'),
			logo: absolute('/logo.png'),
			email: 'info@eassy.app',
			sameAs: [APP_STORE_URL]
		},
		...(data.rating
			? [
					{
						'@context': 'https://schema.org',
						'@type': 'SoftwareApplication',
						name: 'eassy',
						applicationCategory: 'HealthApplication',
						operatingSystem: 'iOS',
						description: t.meta.ldDescription,
						url,
						downloadUrl: APP_STORE_URL,
						offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
						aggregateRating: {
							'@type': 'AggregateRating',
							ratingValue: data.rating.value,
							ratingCount: data.rating.count
						}
					}
				]
			: [])
	]);
</script>

<svelte:head>
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<link rel="canonical" href={url} />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.share} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:image" content="https://eassy.app/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={t.meta.title} />
	<meta name="twitter:description" content={t.meta.share} />
	<meta name="twitter:image" content="https://eassy.app/og.jpg" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>`}
</svelte:head>

<SiteHeader />

<main>
	<Hero />
	<Highlights />
	<CloserLook />
	<AtmosphereBreak line={t.atmosphere.recovery} />
	<Readiness />
	<AtmosphereBreak line={t.atmosphere.progress} />
	<Progress />
	<StatGrid />
	<Privacy />
	<Faq />
	<AtmosphereBreak line={t.atmosphere.close} />
	<Cta />
</main>

<Footer />
