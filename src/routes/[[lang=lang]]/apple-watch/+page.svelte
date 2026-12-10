<script lang="ts">
	import { href, m } from '$lib/i18n';
	import Questions from '$lib/search/Questions.svelte';
	import Footer from '$lib/Footer.svelte';
	import SiteHeader from '$lib/SiteHeader.svelte';
	import Hero from '$lib/home/Hero.svelte';
	import CloserLook from '$lib/home/CloserLook.svelte';
	import AtmosphereBreak from '$lib/home/AtmosphereBreak.svelte';
	import Cta from '$lib/home/Cta.svelte';
	import LandingHead from '$lib/landing/LandingHead.svelte';
	import MoreFeatures from '$lib/features/MoreFeatures.svelte';
	import Wrist from '$lib/watch/Wrist.svelte';
	import { ART, END, NARROW, RECORDING, START } from '$lib/watch/hero-scene';

	/*
	 * The Apple Watch Feature landing (GLOSSARY.md): a shorter homepage built
	 * around the Hero device, for people searching for a weightlifting app on
	 * Apple Watch. The homepage's Hero under its own headline, Closer look,
	 * the three points on the wrist, questions about the watch, the other
	 * Feature landings, then the homepage's last Atmosphere break and close.
	 */

	const t = $derived(m().watch);

	let { data } = $props();
</script>

<LandingHead
	path="/apple-watch"
	crumb={t.crumb}
	title={t.meta.title}
	description={t.meta.description}
	ldDescription={t.meta.ldDescription}
	rating={data.rating}
/>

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
		<p class="intro roundup">
			<a class="link" href={href('/best/apple-watch-weightlifting-app')}
				>{m().roundups.items['apple-watch-weightlifting-app'].heading}</a
			>
		</p>
	</div>
	<MoreFeatures current="/apple-watch" />
	<AtmosphereBreak line={m().home.atmosphere.close} />
	<Cta placement="watch-cta" />
</main>

<Footer />

<style>
	.roundup {
		margin: var(--space-40) 0 0;
		text-align: center;
	}
</style>
