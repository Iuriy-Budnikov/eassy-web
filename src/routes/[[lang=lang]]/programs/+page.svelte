<script lang="ts">
	import { seeMore } from '$lib/ui/see-more';
	import { fill, href, m, plural } from '$lib/i18n';
	import { programPath } from '$lib/programs';
	import SearchPage from '$lib/search/SearchPage.svelte';
	import { absolute } from '$lib/search/site';

	/* The /programs/ hub: every Program page with its days a week and level. */
	let { data } = $props();

	const t = $derived(m().programs);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: t.hub.heading.replace(/[.。]$/, ''),
			numberOfItems: data.programs.length,
			itemListElement: data.programs.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: p.title,
				url: absolute(href(programPath(p.id)))
			}))
		}
	]);
</script>

<SearchPage
	title={t.hub.title}
	description={t.hub.description}
	crumbs={[
		{ name: m().common.home, path: href('/') },
		{ name: t.hub.crumb, path: href('/programs') }
	]}
	{jsonLd}
	reload
	placement="programs-hub"
>
	<header class="hero">
		<h1 class="h-xl">{t.hub.heading}</h1>
		<p class="lead">{t.hub.lead}</p>
	</header>

	<ul class="programs card-grid" use:seeMore={{ items: 'a', label: m().common.seeMore }}>
		{#each data.programs as p (p.id)}
			<li class="tile">
				<a href={href(programPath(p.id))}>
					<span class="meta"
						>{fill(plural(p.daysPerWeek, t.perWeek), { n: p.daysPerWeek })} · {m().exercises.difficulty[p.level]}</span
					>
					<h2>{p.title}</h2>
					<p>{p.description}</p>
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

	.programs {
		max-width: 72rem;
	}

	.programs a {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		height: 100%;
		box-sizing: border-box;
		min-height: 16rem;
		padding: clamp(2rem, 3vw, 2.5rem);
		color: var(--fg);
		text-decoration: none;
	}

	.meta {
		align-self: flex-start;
		padding: 0.375rem 0.75rem;
		border: 1px solid var(--hairline-strong);
		border-radius: var(--radius-round);
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--lime-ink);
	}

	h2 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.375rem, 2vw, 1.625rem);
		font-weight: var(--weight-bold);
		line-height: 1.2;
		letter-spacing: -0.02em;
	}

	p {
		margin: 0;
		line-height: 1.5;
		color: var(--fg-muted);
	}
</style>
