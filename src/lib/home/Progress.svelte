<script lang="ts">
	import { href, m } from '$lib/i18n';
	import { featurePath } from '$lib/features';
	import ScrollPhone, { type ScrollClip } from './ScrollPhone.svelte';

	/**
	 * Progress, after Apple's "Run circles around your data": a large claim,
	 * then one feature per row — headline, a paragraph, the screen — with the
	 * screen alternating sides. Copy is condensed from the FAQ and /support;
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
		<div class="copy-block head">
			<p class="eyebrow">{t.eyebrow}</p>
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
						<p class="eyebrow small">{f.eyebrow}</p>
						<h3 class="h-section">{f.title}</h3>
						<p class="intro">{f.body} <strong>{f.strong}</strong></p>
						{#if f.id !== 'trends'}
							<p class="more">
								<a class="link" href={href(featurePath(f.id))}>{m().features[f.id].link}</a>
							</p>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.head {
		display: flex;
		flex-direction: column;
		gap: var(--space-24);
		text-align: center;
	}

	.rows {
		display: flex;
		flex-direction: column;
		gap: clamp(5rem, 10vw, 9rem);
		max-width: 64rem;
		margin: clamp(4rem, 8vw, 7rem) auto 0;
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

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
	}

	.eyebrow.small {
		margin: 0;
		font-size: var(--font-size-300);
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
