<script lang="ts">
	import { image } from '$lib/exercises';
	import { href, m } from '$lib/i18n';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/*
	 * The /exercises/ hub: every Exercise page, most popular first, as a
	 * card with the app's image, the exercise's name and its main muscle.
	 */
	let { data } = $props();

	const t = $derived(m().exercises);
	const items = $derived(data.items.map((e) => ({ ...e, path: href(`/exercises/${e.slug}`) })));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: t.hub.heading.replace(/[.。]$/, ''),
			numberOfItems: items.length,
			itemListElement: items.map((e, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: e.name,
				url: absolute(e.path)
			}))
		}
	]);
</script>

<SearchPage
	title={t.hub.title}
	description={t.hub.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/exercises') }
	]}
	{jsonLd}
	placement="exercises-hub"
>
	<header class="hero">
		<h1 class="h-xl">{t.hub.heading}</h1>
		<p class="lead">{t.hub.lead}</p>
	</header>

	<ul class="grid">
		{#each items as e (e.slug)}
			<li>
				<a href={e.path}>
					<span class="card">
						<img
							src={image(e.slug, 480)}
							alt=""
							width="480"
							height="480"
							loading="lazy"
							decoding="async"
						/>
					</span>
					<span class="name">{e.name}</span>
					{#if e.muscle}<span class="muscle">{e.muscle}</span>{/if}
				</a>
			</li>
		{/each}
	</ul>
</SearchPage>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-20);
		max-width: var(--width-copy);
		margin: 0 auto clamp(2.5rem, 5vw, 4rem);
		text-align: center;
	}

	.lead {
		max-width: 40rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
		gap: clamp(1.5rem, 3vw, 2.5rem) var(--space-20);
		max-width: 64rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	a {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		color: var(--fg);
		text-decoration: none;
	}

	.card {
		display: block;
		overflow: hidden;
		margin-bottom: var(--space-8);
		border-radius: var(--radius-card, 1.5rem);
		background: #fff;
	}

	.card img {
		display: block;
		width: 100%;
		height: auto;
		transition: transform 0.4s ease;
	}

	a:hover .card img {
		transform: scale(1.03);
	}

	.name {
		font-family: var(--font-display);
		font-size: var(--font-size-200, 1.25rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.01em;
	}

	a:hover .name {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.muscle {
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}
</style>
