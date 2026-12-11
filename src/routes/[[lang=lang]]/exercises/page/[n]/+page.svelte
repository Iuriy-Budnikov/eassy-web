<script lang="ts">
	import Library from '$lib/exercises/Library.svelte';

	/* A later page of the Exercise library (GLOSSARY.md). */
	let { data } = $props();
</script>

{#key data.n}
	<Library n={data.n} items={data.items} filters={data.filters} />
{/key}
