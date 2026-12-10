<script lang="ts">
	import { m } from '$lib/i18n';

	/**
	 * The Apple Watch Feature landing's three points on the wrist (sets, rest,
	 * heart rate), side by side after Closer look: an eyebrow, a claim and a
	 * paragraph each, with no media. Closer look above already shows each
	 * moment, so this adds what a recording can't: the Digital Crown, the
	 * overdue haptic, training with the iPhone out of range, Apple Health.
	 */
	const t = $derived(m().watch.wrist);
</script>

<section class="section" aria-labelledby="wrist-title">
	<div class="section-inner">
		<h2 class="h-section" id="wrist-title">{t.title}</h2>
		<ul>
			{#each t.points as p (p.eyebrow)}
				<li>
					<p class="eyebrow">{p.eyebrow}</p>
					<h3>{p.title}</h3>
					<p class="intro">{p.body}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
		text-align: center;
	}

	ul {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1.5rem, 4vw, 4rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	h3 {
		margin: 0 0 var(--space-12);
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 2.4vw, 2rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
		line-height: 1.15;
	}

	@media (max-width: 48rem) {
		ul {
			grid-template-columns: minmax(0, 1fr);
			max-width: 36rem;
			margin-inline: auto;
		}
	}
</style>
