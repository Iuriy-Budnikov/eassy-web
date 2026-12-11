<script lang="ts">
	import GuidePage from '$lib/guides/GuidePage.svelte';

	let { data } = $props();
</script>

{#key data.guide.id}
	<GuidePage guide={data.guide} />
{/key}
