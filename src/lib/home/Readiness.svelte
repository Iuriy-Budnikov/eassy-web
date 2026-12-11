<script lang="ts">
	import { href, m, num } from '$lib/i18n';
	import { featurePath } from '$lib/features';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import ScrollPhone from './ScrollPhone.svelte';

	/**
	 * Training Readiness: Flatstudio's section head (a badge, the claim, grey
	 * copy with the point in white, set left), then the screen beside a big
	 * stat and one card per signal the score is built from, as Flatstudio's
	 * "What we do" cards. The phone stays on black: its recording is blended
	 * onto it (docs/adr/0001). Copy follows the FAQ and /support.
	 */
	const t = $derived(m().home.readiness);
	/** Sleep, HRV, resting heart rate and recent training load. */
	const SIGNALS = 4;
</script>

<section class="section" id="readiness" aria-labelledby="readiness-title">
	<div class="section-inner">
		<div class="section-head">
			<p class="badge accent">{t.eyebrow}</p>
			<h2 class="h-xl" id="readiness-title">{t.title}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="lead">{@html t.lead}</p>
		</div>

		<div class="body">
			<div class="phone rise">
				<ScrollPhone clip="readiness-info" side="left" alt={t.alt} />
			</div>

			<div class="side">
				<div class="stat">
					<span class="figure">{num(SIGNALS)}</span>
					<span class="what">{t.stat}</span>
				</div>

				<ul class="signals">
					{#each t.signals as s (s.name)}
						<li>
							<h3>{s.name}</h3>
							<p>{s.body}</p>
						</li>
					{/each}
				</ul>

				<p class="note">{t.note}</p>
				<p class="more">
					<a class="split sm" href={href(featurePath('readiness'))}
						><span class="split-text"><Roll text={m().features.readiness.link} /></span><span
							class="split-arrow"><Arrow size={18} /></span
						></a
					>
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(2rem, 5vw, 5rem);
		margin-top: clamp(3.5rem, 7vw, 6rem);
	}

	.phone {
		justify-self: center;
		width: min(100%, 27rem, 42svh);
	}

	.side {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-32);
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

	/* A card per signal: its name, a dotted rule, what it says. */
	.signals {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-8);
		width: 100%;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.signals li {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		padding: var(--space-32);
		border-radius: var(--radius-card);
		background: var(--fill-10);
	}

	.signals h3 {
		margin: 0;
		font-size: var(--font-size-350);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
	}

	.signals h3::after {
		content: '';
		display: block;
		height: 4px;
		margin-top: var(--space-16);
		background: var(--dots);
	}

	.signals p {
		margin: 0;
		font-size: var(--font-size-150);
		line-height: 1.45;
		color: var(--fg-muted);
	}

	.more,
	.note {
		margin: 0;
	}

	.note {
		font-size: var(--font-size-150);
		line-height: 1.45;
		color: var(--fg-muted);
	}

	@media (max-width: 64rem) {
		.signals {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 48rem) {
		.body {
			grid-template-columns: minmax(0, 1fr);
		}

		.phone {
			width: min(100%, 23rem, 44svh);
		}

		.signals {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 30rem) {
		.signals {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
