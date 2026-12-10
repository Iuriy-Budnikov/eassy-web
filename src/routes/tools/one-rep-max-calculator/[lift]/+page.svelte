<script lang="ts">
	import { untrack } from 'svelte';

	import Questions from '$lib/search/Questions.svelte';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';
	import LiftPills from '$lib/tools/LiftPills.svelte';
	import { LiftSet } from '$lib/tools/lift-set.svelte';
	import { ONE_REP_MAX_PATH } from '$lib/tools/lifts';
	import ToolInApp from '$lib/tools/ToolInApp.svelte';
	import OneRepMaxCalculator from '$lib/tools/OneRepMaxCalculator.svelte';
	import PercentTable from '$lib/tools/PercentTable.svelte';
	import { units } from '$lib/tools/units.svelte';

	/*
	 * A Lift variant (GLOSSARY.md): the main calculator's page, set up for one
	 * lift. The formulas are explained once, on the main page; this one adds
	 * how to test that lift safely and questions about it.
	 */
	let { data } = $props();
	const lift = $derived(data.lift);

	// A fresh set from the lift's preset whenever the page changes lift; the
	// unit is read but not tracked, so switching kg/lb keeps the set.
	const set = $derived(new LiftSet(lift.preset, untrack(() => units.unit)));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: `${lift.name} 1RM calculator`,
			url: absolute(lift.path),
			applicationCategory: 'HealthApplication',
			operatingSystem: 'Any',
			browserRequirements: 'Requires JavaScript',
			description: lift.description,
			offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute('/') }
		}
	]);
</script>

<SearchPage
	title={lift.title}
	description={lift.description}
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Tools', path: '/tools' },
		{ name: 'One rep max calculator', path: ONE_REP_MAX_PATH },
		{ name: lift.name, path: lift.path }
	]}
	{jsonLd}
	placement={`tool-1rm-${lift.slug}`}
>
	<header class="hero">
		<span class="eyebrow">{lift.name} 1RM calculator</span>
		<h1 class="h-xl">{lift.claim[0]}<br />{lift.claim[1]}</h1>
		<p class="lead">{lift.lead}</p>
	</header>

	<OneRepMaxCalculator {set} label="{lift.name} one rep max calculator" lift={lift.slug} />
	<LiftPills current={lift.slug} />

	<section class="block" aria-labelledby="percent-title">
		<div class="copy">
			<h2 class="h-section" id="percent-title">Your {lift.name.toLowerCase()} weights.<br />Every percentage.</h2>
			<p class="intro">
				Most programs prescribe weights as a percentage of your one rep max. Here is each one from
				your {lift.name.toLowerCase()} max, rounded to what you can load on the bar.
			</p>
		</div>
		<PercentTable oneRepMax={set.oneRepMax} />
	</section>

	<section class="block" aria-labelledby="testing-title">
		<div class="tile testing">
			<h2 class="h-section" id="testing-title">{lift.testing.title}</h2>
			<p class="intro">{lift.testing.intro}</p>
			<ol>
				{#each lift.testing.steps as step, i (i)}
					<li>{step}</li>
				{/each}
			</ol>
			<p class="more">
				How the estimate is worked out, and how it compares across formulas, is on the
				<a href={ONE_REP_MAX_PATH}>one rep max calculator</a>.
			</p>
		</div>
	</section>

	<section class="block">
		<Questions items={lift.questions} />
	</section>

	<ToolInApp title={['Your max, kept current.', 'Every set you log.']}>
		<strong>eassy works out an estimated max for every exercise</strong> from your best logged set,
		with the same Epley formula, on iPhone and Apple Watch. Smart Progression then suggests the next
		weight to try.
	</ToolInApp>
</SearchPage>

<style>
	.hero {
		max-width: var(--width-copy);
		margin: clamp(var(--space-32), 6vw, var(--space-80)) auto 0;
		text-align: center;
	}

	.hero h1 {
		margin-bottom: var(--space-24);
	}

	.hero .lead {
		max-width: 38ch;
		margin-inline: auto;
	}

	.block {
		margin-top: var(--section-gap);
	}

	.copy {
		max-width: var(--width-copy);
		margin-inline: auto;
		text-align: center;
	}

	.copy .intro {
		max-width: 46rem;
		margin: var(--space-24) auto 0;
	}

	.testing {
		max-width: 56rem;
		margin-inline: auto;
		padding: clamp(var(--space-32), 5vw, var(--space-64));
	}

	.testing .intro {
		margin: var(--space-16) 0 0;
		color: var(--fg-muted);
	}

	.testing ol {
		display: grid;
		gap: var(--space-20);
		margin: var(--space-32) 0 0;
		padding: 0;
		list-style: none;
		counter-reset: step;
	}

	.testing li {
		position: relative;
		padding-inline-start: 3rem;
		font-size: var(--type-intro);
		line-height: 1.5;
		counter-increment: step;
	}

	.testing li::before {
		content: counter(step);
		position: absolute;
		top: 0.1em;
		left: 0;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--lime-soft);
		color: var(--lime-ink);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
	}

	.testing .more {
		margin: var(--space-32) 0 0;
		padding-top: var(--space-24);
		border-top: 1px solid var(--border-strong);
		color: var(--fg-muted);
		font-size: var(--font-size-150);
	}

	/* As .intro links in app.css: lime and underlined at rest. */
	.testing .more a {
		color: var(--lime-ink);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}
</style>
