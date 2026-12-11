<script lang="ts">
	import { href, m } from '$lib/i18n';

	import ExerciseFilters from './ExerciseFilters.svelte';
	import type { ExerciseFilter } from './filter';

	/**
	 * The head of the Exercise library and its hubs, after Flatstudio's cases
	 * page: the Section's badge, the title set large on the left (the library's
	 * in short sentences closing on a grey ampersand), the lead, and the
	 * muscle and equipment filters.
	 */
	let {
		title,
		lead,
		filters,
		amp = false,
		guide
	}: {
		title: string;
		lead: string;
		filters: ExerciseFilter[];
		/** Close the title on Flatstudio's grey "&": there's more than it names. */
		amp?: boolean;
		/** A link under the lead: the "best <muscle> exercises" Guide. */
		guide?: { path: string; title: string };
	} = $props();

	const t = $derived(m().exercises);
	const library = $derived(href('/exercises'));
</script>

<header class="head">
	{#if amp}
		<span class="badge accent">{t.hub.crumb}</span>
	{:else}
		<a class="badge accent" href={library}>{t.hub.crumb}</a>
	{/if}
	<h1 class="title">{title}{#if amp}{' '}<span class="amp" aria-hidden="true">&amp;</span>{/if}</h1>
	<p class="lead">{lead}</p>
	{#if guide}<a class="link" href={guide.path}>{guide.title}</a>{/if}
	<ExerciseFilters {filters} />
</header>

<style>
	.head {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-24);
		margin: 0 0 clamp(3rem, 6vw, 5rem);
	}

	.title {
		max-width: 22ch;
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(2.75rem, 6.4vw, 5.75rem);
		font-weight: var(--weight-bold);
		line-height: 1;
		letter-spacing: -0.04em;
		text-wrap: balance;
	}

	.amp {
		color: var(--fg-3);
	}

	.lead {
		max-width: 44rem;
		margin: 0;
	}

	.link {
		margin-top: calc(-1 * var(--space-8));
	}

	.head :global(.filters) {
		margin-top: var(--space-8);
	}
</style>
