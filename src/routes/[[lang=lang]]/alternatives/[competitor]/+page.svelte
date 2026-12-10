<script lang="ts">
	import AlternativesPage from '$lib/compare/AlternativesPage.svelte';

	let { data } = $props();
</script>

{#key data.id}
	<AlternativesPage id={data.id} />
{/key}
