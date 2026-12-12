<script lang="ts">
	import GuidePage from '$lib/guides/GuidePage.svelte';
	import MuscleGuidePage from '$lib/guides/MuscleGuidePage.svelte';

	let { data } = $props();
</script>

{#if data.kind === 'muscle'}
	{#key data.muscleGuide.muscle}
		<MuscleGuidePage guide={data.muscleGuide} dates={data.dates} />
	{/key}
{:else}
	{#key data.guide.id}
		<GuidePage guide={data.guide} dates={data.dates} />
	{/key}
{/if}
