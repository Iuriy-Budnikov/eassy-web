<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/eassy-favicon.svg';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { LANGUAGES, alternates, lookup } from '$lib/i18n';
	import { absolute } from '$lib/search/site';
	import CookieBanner from '$lib/CookieBanner.svelte';
	import { capturePageview } from '$lib/analytics';

	let { children } = $props();

	// `afterNavigate` runs once after the initial render and again after every
	// client-side navigation, so it covers the landing page and each subsequent
	// one with a single call site. `capturePageview` boots PostHog on demand and
	// no-ops entirely for a visitor who has not accepted, so this is safe to run
	// unconditionally — and not awaited, since rendering must not wait on it.
	afterNavigate(() => {
		void capturePageview();
	});

	// Every Language version names the others, English as the default
	// (docs/adr/0003-language-url-scheme.md).
	const current = $derived(lookup(page.url.pathname));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	{#if current}
		<meta property="og:locale" content={LANGUAGES[current.lang].ogLocale} />
		{#each alternates(current.key) as alt (alt.lang)}
			<link rel="alternate" hreflang={LANGUAGES[alt.lang].tag} href={absolute(alt.path)} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={absolute(current.key)} />
	{/if}
</svelte:head>

{@render children()}

{#if page.data.m}
	<CookieBanner />
{/if}
