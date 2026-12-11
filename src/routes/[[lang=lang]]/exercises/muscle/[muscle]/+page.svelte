<script lang="ts">
	import ListHub from '$lib/exercises/ListHub.svelte';
	import { musclePath } from '$lib/exercises';
	import { combosFor } from '$lib/exercises/combo';
	import { m } from '$lib/i18n';

	/* A Muscle hub (GLOSSARY.md): the exercises whose main muscle this is. */
	let { data } = $props();

	const t = $derived(m().exercises);
</script>

{#key data.muscle}
	<ListHub
		title={t.muscle.titles[data.muscle as keyof typeof t.muscle.titles]}
		lead={t.muscle.lead}
		more={t.muscle.more}
		key={musclePath(data.muscle)}
		placement="exercises-muscle"
		items={data.items}
		english={data.english}
		guide={data.guide}
		links={[{ heading: t.combo.by, items: combosFor({ muscle: data.muscle }) }]}
	/>
{/key}
