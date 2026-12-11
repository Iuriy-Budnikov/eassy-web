<script lang="ts">
	import ListHub from '$lib/exercises/ListHub.svelte';
	import { combosFor } from '$lib/exercises/combo';
	import { groupPath } from '$lib/exercises/equipment';
	import { m } from '$lib/i18n';

	/* An Equipment hub (GLOSSARY.md): the exercises that use one group of equipment. */
	let { data } = $props();

	const t = $derived(m().exercises);
</script>

{#key data.group}
	<ListHub
		title={t.equipment.titles[data.group]}
		lead={t.equipment.lead}
		more={t.equipment.more}
		key={groupPath(data.group)}
		placement="exercises-equipment"
		items={data.items}
		english={data.english}
		links={[{ heading: t.muscle.by, items: combosFor({ group: data.group }) }]}
	/>
{/key}
