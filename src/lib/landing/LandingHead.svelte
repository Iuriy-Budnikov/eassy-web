<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href, m, pageTitle } from '$lib/i18n';
	import { softwareApplication, type AppRating } from '$lib/rating';
	import { absolute } from '$lib/search/site';

	/**
	 * The head of a Feature landing (GLOSSARY.md): title, description,
	 * canonical, Open Graph, and JSON-LD — a BreadcrumbList from the homepage
	 * to the page (the page shows none, being full width like the homepage),
	 * and SoftwareApplication once the App Store has ratings ($lib/rating).
	 */
	let {
		path,
		crumb,
		title,
		description,
		ldDescription,
		rating
	}: {
		/** The page's English path. */
		path: string;
		crumb: string;
		title: string;
		description: string;
		ldDescription: string;
		rating: AppRating | null;
	} = $props();

	const url = $derived(absolute(href(path)));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: m().common.home, item: absolute(href('/')) },
				{ '@type': 'ListItem', position: 2, name: crumb, item: url }
			]
		},
		...(rating ? [softwareApplication(rating, url, ldDescription, APP_STORE_URL)] : [])
	]);

	// `</` can't appear inside the script element, so escape it in the JSON.
	const ldJson = $derived(JSON.stringify(jsonLd).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<title>{pageTitle(title)}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:image" content="https://eassy.app/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://eassy.app/og.jpg" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${ldJson}<\/script>`}
</svelte:head>
