<script lang="ts">
	import ProgramPage from '$lib/programs/ProgramPage.svelte';

	let { data } = $props();
</script>

{#key data.program.id}
	<ProgramPage program={data.program} dates={data.dates} />
{/key}
