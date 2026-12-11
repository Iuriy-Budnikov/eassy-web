<script lang="ts">
	import { seeMore } from '$lib/ui/see-more';
	import { href, m } from '$lib/i18n';
	import { FEATURES } from '.';

	/**
	 * The other Feature landings, as tiles at the foot of each one: Apple
	 * Watch, the three headline features and the free tracker, less the page
	 * it sits on — four tiles, two by two.
	 */
	let { current }: { current: string } = $props();

	const items = $derived(
		[
			{ path: '/apple-watch', name: m().watch.crumb, summary: m().features.watchSummary },
			...FEATURES.map((f) => ({
				path: f.path,
				name: m().features[f.id].name,
				summary: m().features[f.id].summary
			})),
			{ path: '/free-workout-tracker', name: m().free.name, summary: m().free.summary }
		].filter((i) => i.path !== current)
	);
</script>

<section class="section" aria-labelledby="more-title">
	<div class="section-inner">
		<h2 class="h-section" id="more-title">{m().features.more}</h2>
		<ul use:seeMore={{ items: 'a', label: m().common.seeMore }}>
			{#each items as item (item.path)}
				<li class="tile">
					<a href={href(item.path)}>
						<h3>{item.name}</h3>
						<p>{item.summary}</p>
						<span class="link" aria-hidden="true">{m().features.open}</span>
					</a>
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
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-20);
		max-width: 52rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	a {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		height: 100%;
		box-sizing: border-box;
		padding: clamp(2rem, 3vw, 2.5rem);
		color: var(--fg);
		text-decoration: none;
	}

	h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.375rem, 2.2vw, 1.75rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
	}

	p {
		flex: 1;
		margin: 0;
		color: var(--fg-muted);
		font-size: var(--type-intro);
		line-height: 1.5;
	}

	a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: -2px;
		border-radius: var(--radius-card);
	}

	@media (max-width: 48rem) {
		ul {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
