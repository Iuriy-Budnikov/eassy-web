<script lang="ts">
	import { href, m, num } from '$lib/i18n';
	import { featurePath } from '$lib/features';
	import ScrollPhone from './ScrollPhone.svelte';

	/**
	 * Training Readiness, after Apple's "Advanced Health and Fitness Tracking"
	 * block: eyebrow, a large claim, grey copy with the point in white, then
	 * the screen beside bold lead-in paragraphs — one per signal the score is
	 * built from — and a big stat callout. Copy follows the FAQ and /support.
	 */
	const t = $derived(m().home.readiness);
	/** Sleep, HRV, resting heart rate and recent training load. */
	const SIGNALS = 4;
</script>

<section class="section" id="readiness" aria-labelledby="readiness-title">
	<div class="section-inner">
		<div class="copy-block head">
			<p class="eyebrow">{t.eyebrow}</p>
			<h2 class="h-xl" id="readiness-title">{t.title}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="lead">{@html t.lead}</p>
		</div>

		<div class="body">
			<div class="phone rise">
				<ScrollPhone
					clip="readiness-info"
					side="left"
					alt={t.alt}
				/>
			</div>

			<div class="side">
				<div class="stat">
					<span class="figure">{num(SIGNALS)}</span>
					<span class="what">{t.stat}</span>
				</div>

				<ul class="signals">
					{#each t.signals as s (s.name)}
						<li class="intro"><strong>{s.name}</strong> {s.body}</li>
					{/each}
				</ul>

				<p class="intro note">{t.note}</p>
				<p class="more"><a class="link" href={href(featurePath('readiness'))}>{m().features.readiness.link}</a></p>
			</div>
		</div>
	</div>
</section>

<style>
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

	.side {
		display: flex;
		flex-direction: column;
		gap: var(--space-40);
	}

	.stat {
		display: flex;
		flex-direction: column;
	}

	.figure {
		font-family: var(--font-display);
		font-size: var(--type-stat);
		line-height: 1;
		font-weight: var(--weight-bold);
		letter-spacing: -0.05em;
		color: var(--lime-ink);
	}

	.what {
		font-size: var(--type-lead);
		font-weight: var(--weight-semibold);
		color: var(--fg);
	}

	.signals {
		display: flex;
		flex-direction: column;
		gap: var(--space-20);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.signals strong {
		font-weight: var(--weight-semibold);
	}

	.more {
		margin: 0;
	}

	.note {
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
	}
</style>
