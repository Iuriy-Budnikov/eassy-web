<script lang="ts">
	import { href, m } from '$lib/i18n';
	import { termPath } from '.';

	/**
	 * A line linking a tool to the Term pages for the terms it uses, labelled
	 * by their abbreviations (RPE, RIR, DOTS…), which read the same in every
	 * Site language.
	 */
	let { terms }: { terms: { id: string; label: string }[] } = $props();
</script>

<p class="terms" data-sveltekit-reload>
	<a href={href('/glossary')}>{m().glossary.hub.crumb}</a>:
	{#each terms as t, i (t.id)}
		{#if i}<span aria-hidden="true"> · </span>{/if}<a href={href(termPath(t.id))}>{t.label}</a>
	{/each}
</p>

<style>
	.terms {
		margin: var(--space-40) 0 0;
		text-align: center;
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}

	a {
		color: var(--fg);
		text-underline-offset: 0.15em;
	}
</style>
