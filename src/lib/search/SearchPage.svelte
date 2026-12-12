<script lang="ts">
	import type { Snippet } from 'svelte';

	import { page } from '$app/state';

	import AppStoreBadge from '$lib/AppStoreBadge.svelte';
	import Footer from '$lib/Footer.svelte';
	import SiteHeader from '$lib/SiteHeader.svelte';
	import { href, lang, LANGUAGES, lookup, m, pageTitle } from '$lib/i18n';
	import { absolute, type Crumb } from '$lib/search/site';

	import SectionNav from './SectionNav.svelte';
	import { copyNav, type SectionNav as Nav } from './section-nav';

	/**
	 * The shell every Search page (GLOSSARY.md) sits in: the site header,
	 * breadcrumbs (in the header), the Section nav floating at the foot of the screen where it has one, the page,
	 * a closing call to download, and the footer, with
	 * the head tags a Search page needs (title, description, canonical, Open
	 * Graph, and JSON-LD — the page's own plus a BreadcrumbList built from
	 * `crumbs`). Black like the rest of the site (ADR 0001).
	 *
	 * `crumbs` runs from the homepage to this page; the last one is this page.
	 */
	let {
		title,
		description,
		crumbs,
		jsonLd = [],
		reload = false,
		placement,
		dates,
		children
	}: {
		title: string;
		description: string;
		crumbs: Crumb[];
		/** Structured data for the page itself (e.g. WebApplication). */
		jsonLd?: object[];
		/**
		 * Every link on the page is a full page load: for the pages whose data
		 * comes from a server load, which ship without __data.json
		 * (scripts/strip-page-data.mjs).
		 */
		reload?: boolean;
		/** App Store click placement for analytics, e.g. "tool-1rm". */
		placement: string;
		/**
		 * When the content was first published and last changed, as article meta
		 * tags; from the page's server load when not given.
		 */
		dates?: { datePublished?: string; dateModified?: string };
		children: Snippet;
	} = $props();

	const path = $derived(crumbs[crumbs.length - 1].path);

	/** From the page's server load, or built from the copy; none on a hub. */
	const nav = $derived(
		(page.data.nav as Nav | undefined) ?? copyNav(lookup(path)?.key ?? '', lang(), m())
	);
	const url = $derived(absolute(path));
	const when = $derived(
		dates ?? (page.data.dates as { datePublished?: string; dateModified?: string } | undefined) ?? {}
	);

	/**
	 * A dated page is also an Article (headline, dates, eassy as author), so
	 * search and AI tools can read when it was written; unless the page's own
	 * JSON-LD already is one.
	 */
	const article = $derived(
		when.dateModified && !jsonLd.some((d) => (d as { '@type'?: string })['@type'] === 'Article')
			? [
					{
						'@context': 'https://schema.org',
						'@type': 'Article',
						headline: pageTitle(title),
						description,
						inLanguage: LANGUAGES[lang()].tag,
						url,
						mainEntityOfPage: url,
						...when,
						author: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) },
						publisher: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) }
					}
				]
			: []
	);

	const structured = $derived([
		...jsonLd,
		...article,
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: crumbs.map((c, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: c.name,
				item: absolute(c.path)
			}))
		}
	]);

	// `</` can't appear inside the script element, so escape it in the JSON.
	const ldJson = $derived(JSON.stringify(structured).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<title>{pageTitle(title)}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	{#if when.datePublished}<meta property="article:published_time" content={when.datePublished} />{/if}
	{#if when.dateModified}<meta property="article:modified_time" content={when.dateModified} />{/if}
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

<div class="shell" data-sveltekit-reload={reload ? '' : undefined}>
<SiteHeader {crumbs} />

<div class="page">
	<main>
		{@render children()}
	</main>

	<section class="close" aria-labelledby="close-title">
		<h2 class="h-section" id="close-title">{m().common.close.title}</h2>
		<p class="lead">{m().common.close.lead}</p>
		<AppStoreBadge {placement} />
		<p class="meta">{m().common.close.meta}</p>
	</section>
</div>

<Footer />

{#if nav}
	<!-- Room under the footer for the Section nav floating over it. -->
	<div class="nav-room"></div>
	<SectionNav {nav} {path} name={crumbs[crumbs.length - 1].name} {placement} />
{/if}
</div>

<style>
	.shell {
		display: contents;
	}

	/* As wide as the homepage's sections; each page sets its own measure. */
	.page {
		box-sizing: border-box;
		max-width: var(--width-page);
		margin-inline: auto;
		padding: var(--space-24) var(--gutter) 0;
	}

	main {
		min-width: 0;
		padding-block: var(--space-40) 0;
	}

	.nav-room {
		height: 5rem;
	}

	.close {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-24);
		padding: var(--section-gap) 0;
		text-align: center;
	}

	.close .lead {
		max-width: 32ch;
	}

	.meta {
		margin: 0;
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}
</style>
