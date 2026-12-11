<script lang="ts">
	import TermPage from '$lib/glossary/TermPage.svelte';

	let { data } = $props();
</script>

{#key data.term.id}
	<TermPage term={data.term} />
{/key}
