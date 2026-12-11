<script lang="ts">
	import AlternativesPage from '$lib/exercises/AlternativesPage.svelte';

	let { data } = $props();
</script>

{#key data.exercise.slug}
	<AlternativesPage exercise={data.exercise} swaps={data.swaps} />
{/key}
