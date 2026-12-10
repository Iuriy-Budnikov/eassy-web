<script lang="ts">
	import ComparisonPage from '$lib/compare/ComparisonPage.svelte';

	let { data } = $props();
</script>

{#key data.id}
	<ComparisonPage id={data.id} />
{/key}
