<script lang="ts">
	import { featurePath } from '$lib/features';
	import { href, m } from '$lib/i18n';
	import type { Messages } from '$lib/i18n/messages';

	/**
	 * What the free app includes, on the Free workout tracker landing: every
	 * part of eassy in a grid of short tiles, those with a Feature landing
	 * linking to it. Copy is under free.included, by id.
	 */
	type ItemId = keyof Messages['free']['included']['items'];
	const ORDER: { id: ItemId; path?: string }[] = [
		{ id: 'logging', path: '/apple-watch' },
		{ id: 'templates' },
		{ id: 'exercises' },
		{ id: 'progression', path: featurePath('progression') },
		{ id: 'readiness', path: featurePath('readiness') },
		{ id: 'balance', path: featurePath('balance') },
		{ id: 'trends' },
		{ id: 'health' }
	];

	const t = $derived(m().free.included);
	const items = $derived(ORDER.map((o) => ({ ...o, ...t.items[o.id] })));
</script>

<section class="section" aria-labelledby="included-title">
	<div class="section-inner">
		<h2 class="h-section" id="included-title">{t.title}</h2>
		<ul>
			{#each items as item (item.id)}
				<li>
					<h3>
						{#if item.path}
							<a href={href(item.path)}>{item.name}</a>
						{:else}
							{item.name}
						{/if}
					</h3>
					<p>{item.body}</p>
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
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: clamp(1.5rem, 3vw, 2.5rem) clamp(1.25rem, 3vw, 2.5rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		padding-top: var(--space-16);
		border-top: 1px solid var(--border-strong);
	}

	h3 {
		margin: 0 0 var(--space-8);
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.015em;
	}

	h3 a {
		color: var(--fg);
		text-decoration: underline;
		text-decoration-color: var(--border-strong);
		text-underline-offset: 0.2em;
	}

	h3 a:hover {
		text-decoration-color: currentColor;
	}

	h3 a::after {
		content: ' ›';
		color: var(--lime-ink);
	}

	p {
		margin: 0;
		color: var(--fg-muted);
		font-size: var(--type-intro);
		line-height: 1.5;
	}

	@media (max-width: 64rem) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 30rem) {
		ul {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
