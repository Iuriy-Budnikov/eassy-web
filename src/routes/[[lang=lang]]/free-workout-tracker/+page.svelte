<script lang="ts">
	import { href, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import Footer from '$lib/Footer.svelte';
	import SiteHeader from '$lib/SiteHeader.svelte';
	import CloserLook from '$lib/home/CloserLook.svelte';
	import AtmosphereBreak from '$lib/home/AtmosphereBreak.svelte';
	import Cta from '$lib/home/Cta.svelte';
	import Privacy from '$lib/home/Privacy.svelte';
	import StatGrid from '$lib/home/StatGrid.svelte';
	import LandingHead from '$lib/landing/LandingHead.svelte';
	import MoreFeatures from '$lib/features/MoreFeatures.svelte';
	import Included from '$lib/free/Included.svelte';

	/*
	 * The Free workout tracker Feature landing (GLOSSARY.md), for "free
	 * workout tracker" and "gym log app" searches. A centred claim on price,
	 * the homepage's Stat grid, everything the free app includes, Closer look
	 * as the logging flow, the homepage's Privacy section, questions, the
	 * other Feature landings, then the last Atmosphere break and close.
	 *
	 * Price and privacy claims are the homepage's and the privacy policy's,
	 * as of December 2026: no subscription, in-app purchases (the app uses
	 * StoreKit only to ask for a review), ads or account, and no cloud copy.
	 */

	const t = $derived(m().free);

	let { data } = $props();
</script>

<LandingHead
	path="/free-workout-tracker"
	crumb={t.name}
	title={t.meta.title}
	description={t.meta.description}
	ldDescription={t.meta.ldDescription}
	rating={data.rating}
/>

<SiteHeader />

<main>
	<section class="section top" aria-labelledby="free-title">
		<div class="copy-block head">
			<p class="eyebrow">{t.eyebrow}</p>
			<h1 class="h-xl" id="free-title">{t.title}</h1>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="lead">{@html t.lead}</p>
		</div>
	</section>
	<StatGrid />
	<Included />
	<CloserLook more={false} />
	<Privacy more={false} />
	<div class="section">
		<Questions items={t.faq} />
		<p class="intro roundup">
			<a class="link" href={href('/best/free-workout-tracker')}
				>{m().roundups.items['free-workout-tracker'].heading}</a
			>
		</p>
	</div>
	<MoreFeatures current="/free-workout-tracker" />
	<AtmosphereBreak line={m().home.atmosphere.close} />
	<Cta placement="free-cta" />
</main>

<Footer />

<style>
	.top {
		padding-top: clamp(3rem, 7vw, 5.5rem);
	}

	.roundup {
		margin: var(--space-40) 0 0;
		text-align: center;
	}

	.head {
		display: flex;
		flex-direction: column;
		gap: var(--space-24);
		text-align: center;
	}
</style>
