<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href, m } from '$lib/i18n';
	import { softwareApplication } from '$lib/rating';
	import { absolute } from '$lib/search/site';
	import Questions from '$lib/search/Questions.svelte';
	import Footer from '$lib/Footer.svelte';
	import SiteHeader from '$lib/SiteHeader.svelte';
	import Hero from '$lib/home/Hero.svelte';
	import CloserLook from '$lib/home/CloserLook.svelte';
	import AtmosphereBreak from '$lib/home/AtmosphereBreak.svelte';
	import Cta from '$lib/home/Cta.svelte';
	import Wrist from '$lib/watch/Wrist.svelte';
	import { ART, END, NARROW, RECORDING, START } from '$lib/watch/hero-scene';

	/*
	 * The Apple Watch Feature landing (GLOSSARY.md): a shorter homepage built
	 * around the Hero device, for people searching for a weightlifting app on
	 * Apple Watch. The homepage's Hero under its own headline, Closer look,
	 * the three points on the wrist, questions about the watch, then the
	 * homepage's last Atmosphere break and close. Full width like the
	 * homepage, so no visible breadcrumbs, but a BreadcrumbList for search.
	 */

	const t = $derived(m().watch);
	const url = $derived(absolute(href('/apple-watch')));

	let { data } = $props();

	// The app itself only once it has App Store ratings ($lib/rating).
	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: m().common.home, item: absolute(href('/')) },
				{ '@type': 'ListItem', position: 2, name: t.crumb, item: url }
			]
		},
		...(data.rating
			? [softwareApplication(data.rating, url, t.meta.ldDescription, APP_STORE_URL)]
			: [])
	]);

	// `</` can't appear inside the script element, so escape it in the JSON.
	const ldJson = $derived(JSON.stringify(jsonLd).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<link rel="canonical" href={url} />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:image" content="https://eassy.app/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={t.meta.title} />
	<meta name="twitter:description" content={t.meta.description} />
	<meta name="twitter:image" content="https://eassy.app/og.jpg" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${ldJson}<\/script>`}
</svelte:head>

<SiteHeader />

<main>
	<Hero
		title={t.hero}
		placement="watch-hero"
		scene={{ art: ART, recording: RECORDING, start: START, end: END, narrow: NARROW, alt: t.heroAlt }}
	/>
	<CloserLook more={false} />
	<Wrist />
	<div class="section">
		<Questions items={t.faq} />
	</div>
	<AtmosphereBreak line={m().home.atmosphere.close} />
	<Cta placement="watch-cta" />
</main>

<Footer />
