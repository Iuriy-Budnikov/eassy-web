<script lang="ts">
	import { untrack } from 'svelte';

	import { LIFT_EXERCISES } from '$lib/exercises';
	import { href, m } from '$lib/i18n';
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
	const t = $derived(m().lifts[lift.slug]);
	const path = $derived(href(lift.path));

	// A fresh set from the lift's preset whenever the page changes lift; the
	// unit is read but not tracked, so switching kg/lb keeps the set.
	const set = $derived(new LiftSet(lift.preset, untrack(() => units.unit)));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: t.calculator,
			url: absolute(path),
			applicationCategory: 'HealthApplication',
			operatingSystem: 'Any',
			browserRequirements: 'Requires JavaScript',
			description: t.description,
			offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
			publisher: { '@type': 'Organization', name: 'eassy', url: absolute(href('/')) }
		}
	]);
</script>

<!-- eslint-disable svelte/no-at-html-tags -->
<SearchPage
	title={t.title}
	description={t.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: m().tools.crumb, path: href('/tools') },
		{ name: m().oneRepMax.name, path: href(ONE_REP_MAX_PATH) },
		{ name: t.name, path }
	]}
	{jsonLd}
	placement={`tool-1rm-${lift.slug}`}
>
	<header class="hero">
		<span class="eyebrow">{t.calculator}</span>
		<h1 class="h-xl">{t.claim[0]}<br />{t.claim[1]}</h1>
		<p class="lead">{t.lead}</p>
	</header>

	<OneRepMaxCalculator {set} label={t.calculator} lift={lift.slug} />
	<LiftPills current={lift.slug} />

	<section class="block" aria-labelledby="percent-title">
		<div class="copy">
			<h2 class="h-section" id="percent-title">{t.percent.title[0]}<br /><span class="h-more">{t.percent.title[1]}</span></h2>
			<p class="intro">{t.percent.intro}</p>
		</div>
		<PercentTable oneRepMax={set.oneRepMax} />
	</section>

	<section class="block" aria-labelledby="testing-title">
		<div class="tile testing">
			<h2 class="h-section" id="testing-title">{t.testing.title}</h2>
			<p class="intro">{t.testing.intro}</p>
			<ol>
				{#each t.testing.steps as step, i (i)}
					<li>{step}</li>
				{/each}
			</ol>
			<p class="more">{@html m().oneRepMax.variant.more.replace('{href}', href(ONE_REP_MAX_PATH))}</p>
			<p class="more">
				<a class="link" href={href(`/exercises/${LIFT_EXERCISES[lift.slug]}`)} data-sveltekit-reload>{m().exercises.form}</a>
			</p>
		</div>
	</section>

	<section class="block">
		<Questions items={t.questions} />
	</section>

	<ToolInApp title={m().oneRepMax.app.title}>{@html m().oneRepMax.app.text}</ToolInApp>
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
	.testing .more :global(a) {
		color: var(--lime-ink);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}
</style>
