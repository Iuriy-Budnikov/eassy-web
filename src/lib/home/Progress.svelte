<script lang="ts">
	import { href, m } from '$lib/i18n';
	import { featurePath } from '$lib/features';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import ScrollPhone, { type ScrollClip } from './ScrollPhone.svelte';

	/**
	 * Progress, after Apple's "Run circles around your data" in Flatstudio's
	 * dress: the section head set left, then one feature per row — the screen
	 * on black beside a grey card with the eyebrow, headline and paragraph —
	 * with the screen alternating sides. Copy is condensed from the FAQ and /support;
	 * each row's is under its id in home.progress. Rows with a Feature
	 * landing link to it.
	 */
	const ROWS: { id: 'progression' | 'balance' | 'trends'; clip: ScrollClip }[] = [
		{ id: 'progression', clip: 'progression-note' },
		{ id: 'balance', clip: 'balance-scrub' },
		{ id: 'trends', clip: 'trends-metrics' }
	];
	const t = $derived(m().home.progress);
	const features = $derived(ROWS.map((row) => ({ ...row, ...t.features[row.id] })));
</script>

<section class="section" id="progress" aria-labelledby="progress-title">
	<div class="section-inner">
		<div class="section-head">
			<p class="badge accent">{t.eyebrow}</p>
			<h2 class="h-xl" id="progress-title">{t.title}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="lead">{@html t.lead}</p>
		</div>

		<ul class="rows">
			{#each features as f, i (f.id)}
				<li class="row" class:flip={i % 2 === 1}>
					<div class="phone rise">
						<ScrollPhone clip={f.clip} side={i % 2 === 1 ? 'right' : 'left'} alt={f.alt} />
					</div>
					<div class="text">
						<p class="badge accent">{f.eyebrow}</p>
						<h3 class="h-section">{f.title}</h3>
						<p class="intro">{f.body} <strong>{f.strong}</strong></p>
						{#if f.id !== 'trends'}
							<p class="more">
<a class="split sm" href={href(featurePath(f.id))}
									><span class="split-text"><Roll text={m().features[f.id].link} /></span><span class="split-arrow"
										><Arrow size={18} /></span
									></a
								>
							</p>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.rows {
		display: flex;
		flex-direction: column;
		gap: clamp(5rem, 10vw, 9rem);
		margin: clamp(4rem, 8vw, 7rem) 0 0;
		padding: 0;
		list-style: none;
	}

	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(2rem, 6vw, 6rem);
	}

	.row .phone {
		justify-self: center;
		width: min(100%, 27rem, 42svh);
	}

	.row.flip .phone {
		order: 2;
	}

	.more {
		margin: 0;
	}

	/* The row's copy in a grey card; the phone beside it stays on black. */
	.text {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-20);
		padding: clamp(2rem, 4vw, 3.5rem);
		border-radius: var(--radius-card);
		background: var(--fill-10);
	}

	.text > * {
		margin: 0;
	}

	@media (max-width: 48rem) {
		.row {
			grid-template-columns: minmax(0, 1fr);
		}

		.row.flip .phone {
			order: 0;
		}

		.row .phone {
			width: min(100%, 23rem, 44svh);
		}
	}
</style>
