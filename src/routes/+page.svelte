<script lang="ts">
	import { APP_STORE_URL } from '$lib';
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

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'eassy',
		applicationCategory: 'HealthApplication',
		operatingSystem: 'iOS',
		description:
			'A strength workout tracker for iPhone and Apple Watch with Training Readiness, Smart Progression, workout templates, and Apple Health integration.',
		url: 'https://eassy.app/',
		downloadUrl: APP_STORE_URL,
		offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }
	};
</script>

<svelte:head>
	<title>eassy — Less app. More training.</title>
	<meta
		name="description"
		content="Free strength tracking for iPhone and Apple Watch. Log your workouts, understand your readiness, and see your progress over time. No account required."
	/>
	<link rel="canonical" href="https://eassy.app/" />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content="eassy — Less app. More training." />
	<meta
		property="og:description"
		content="Free, minimal strength tracking for iPhone and Apple Watch."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://eassy.app/" />
	<meta property="og:image" content="https://eassy.app/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="eassy — Less app. More training." />
	<meta
		name="twitter:description"
		content="Free, minimal strength tracking for iPhone and Apple Watch."
	/>
	<meta name="twitter:image" content="https://eassy.app/og.jpg" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>`}
</svelte:head>

<SiteHeader />

<main>
	<Hero />
	<Highlights />
	<CloserLook />
	<AtmosphereBreak line="Recovery is part of the program." />
	<Readiness />
	<AtmosphereBreak line="Every set counts toward the next." />
	<Progress />
	<StatGrid />
	<Privacy />
	<Faq />
	<AtmosphereBreak line="Show up. eassy does the rest." />
	<Cta />
</main>

<Footer />
