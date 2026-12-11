<script lang="ts">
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

	<ul class="programs">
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
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
		gap: var(--space-20);
		max-width: 64rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	.programs a {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		height: 100%;
		padding: clamp(1.5rem, 3vw, 2.25rem);
		color: var(--fg);
		text-decoration: none;
	}

	.meta {
		font-size: var(--font-size-100);
		color: var(--lime-ink);
	}

	h2 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 2vw, 1.5rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.01em;
	}

	.programs a:hover h2 {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	p {
		margin: 0;
		line-height: 1.5;
		color: var(--fg-muted);
	}
</style>
