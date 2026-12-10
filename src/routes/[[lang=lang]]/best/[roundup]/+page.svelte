<script lang="ts">
	import RoundupPage from '$lib/compare/RoundupPage.svelte';

	let { data } = $props();
</script>

{#key data.id}
	<RoundupPage id={data.id} />
{/key}
