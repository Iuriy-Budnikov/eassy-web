<script lang="ts">
	import { m } from '$lib/i18n';
	import type { AppRating } from '$lib/rating';
	import Questions from '$lib/search/Questions.svelte';
	import Footer from '$lib/Footer.svelte';
	import SiteHeader from '$lib/SiteHeader.svelte';
	import AtmosphereBreak from '$lib/home/AtmosphereBreak.svelte';
	import Cta from '$lib/home/Cta.svelte';
	import ScrollPhone from '$lib/home/ScrollPhone.svelte';
	import LandingHead from '$lib/landing/LandingHead.svelte';
	import MoreFeatures from './MoreFeatures.svelte';
	import { FEATURES, type FeatureId } from '.';

	/**
	 * A Feature landing for one headline feature (GLOSSARY.md), after the
	 * Apple Watch one: full width like the homepage. A centred claim, the
	 * feature's 3D phone from its homepage section beside how it works, the
	 * levels or zones as the app's own info sheet lists them, a note where
	 * the feature reads health data, questions, the other Feature landings,
	 * then the homepage's last Atmosphere break and close.
	 */
	let { id, rating }: { id: FeatureId; rating: AppRating | null } = $props();

	const feature = $derived(FEATURES.find((f) => f.id === id)!);
	const t = $derived(m().features[id]);
	const alt = $derived(
		id === 'readiness' ? m().home.readiness.alt : m().home.progress.features[id].alt
	);
</script>

<LandingHead
	path={feature.path}
	crumb={t.name}
	title={t.meta.title}
	description={t.meta.description}
	ldDescription={t.meta.ldDescription}
	{rating}
/>

<SiteHeader />

<main>
	<section class="section top" aria-labelledby="feature-title">
		<div class="section-inner">
			<div class="copy-block head">
				<p class="eyebrow">{t.eyebrow}</p>
				<h1 class="h-xl" id="feature-title">{t.title}</h1>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				<p class="lead">{@html t.lead}</p>
			</div>

			<div class="body">
				<div class="phone">
					<ScrollPhone clip={feature.clip} side="left" {alt} />
				</div>
				<ul class="points">
					{#each t.points as p (p.title)}
						<li class="intro"><strong>{p.title}</strong> {p.body}</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section class="section" aria-labelledby="table-title">
		<div class="section-inner narrow">
			<h2 class="h-section" id="table-title">{t.table.title}</h2>
			<p class="intro table-intro">{t.table.intro}</p>
			<div class="scroll">
				<table>
					<thead>
						<tr>
							{#each t.table.columns as c (c)}
								<th scope="col">{c}</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each t.table.rows as row (row[0])}
							<tr>
								<th scope="row">{row[0]}</th>
								<td class="num">{row[1]}</td>
								<td>{row[2]}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			{#if t.note}
				<p class="note">{t.note}</p>
			{/if}
		</div>
	</section>

	<div class="section">
		<Questions items={t.faq} />
	</div>

	<MoreFeatures current={feature.path} />
	<AtmosphereBreak line={m().home.atmosphere.close} />
	<Cta placement="feature-{id}-cta" />
</main>

<Footer />

<style>
	.top {
		padding-top: clamp(3rem, 7vw, 5.5rem);
	}

	.head {
		display: flex;
		flex-direction: column;
		gap: var(--space-24);
		text-align: center;
	}

	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(2rem, 6vw, 6rem);
		max-width: 64rem;
		margin: clamp(3.5rem, 7vw, 6rem) auto 0;
	}

	.phone {
		justify-self: end;
		width: min(100%, 27rem, 42svh);
	}

	.points {
		display: flex;
		flex-direction: column;
		gap: var(--space-20);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.points strong {
		font-weight: var(--weight-semibold);
	}

	.narrow {
		max-width: 52rem;
	}

	.h-section {
		text-align: center;
	}

	.table-intro {
		margin: var(--space-16) auto clamp(2rem, 4vw, 3rem);
		max-width: 40rem;
		text-align: center;
	}

	.scroll {
		overflow-x: auto;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--type-intro);
		line-height: 1.45;
	}

	th,
	td {
		padding: var(--space-16) var(--space-16) var(--space-16) 0;
		border-bottom: 1px solid var(--border-strong);
		text-align: left;
		vertical-align: top;
	}

	thead th {
		padding-top: 0;
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	tbody th {
		font-weight: var(--weight-semibold);
		white-space: nowrap;
	}

	.num {
		white-space: nowrap;
		color: var(--lime-ink);
		font-variant-numeric: tabular-nums;
	}

	tbody td:last-child {
		color: var(--fg-muted);
	}

	.note {
		margin: var(--space-24) 0 0;
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	@media (max-width: 48rem) {
		.body {
			grid-template-columns: minmax(0, 1fr);
		}

		.phone {
			justify-self: center;
			width: min(100%, 23rem, 44svh);
		}

		/* Three columns don't fit: the meaning goes under the name and range. */
		thead {
			display: none;
		}

		tbody tr {
			display: grid;
			grid-template-columns: auto 1fr;
			column-gap: var(--space-12);
			padding: var(--space-16) 0;
			border-bottom: 1px solid var(--border-strong);
		}

		tbody th,
		tbody td {
			padding: 0;
			border: 0;
		}

		tbody td:last-child {
			grid-column: 1 / -1;
			margin-top: var(--space-8);
		}
	}
</style>
