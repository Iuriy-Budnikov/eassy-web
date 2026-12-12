<script lang="ts">
	import ExercisePage from '$lib/exercises/ExercisePage.svelte';

	let { data } = $props();
</script>

{#key data.exercise.slug}
	<ExercisePage exercise={data.exercise} similar={data.similar} alternatives={data.alternatives} dates={data.dates} />
{/key}
