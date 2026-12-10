<script lang="ts">
	import FeaturePage from '$lib/features/FeaturePage.svelte';

	let { data } = $props();
</script>

<FeaturePage id="progression" rating={data.rating} />
