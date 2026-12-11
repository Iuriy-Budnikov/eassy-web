<script lang="ts">
	import Library from '$lib/exercises/Library.svelte';

	/* The Exercise library's first page (GLOSSARY.md). */
	let { data } = $props();
</script>

<Library n={1} items={data.items} filters={data.filters} />
