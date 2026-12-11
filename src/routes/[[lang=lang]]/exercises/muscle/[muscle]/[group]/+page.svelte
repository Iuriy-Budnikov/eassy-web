<script lang="ts">
	import ListHub from '$lib/exercises/ListHub.svelte';
	import { comboPath, musclePath, type Muscle } from '$lib/exercises';
	import { comboTitle } from '$lib/exercises/combo';
	import { groupPath, type Group } from '$lib/exercises/equipment';
	import { m } from '$lib/i18n';

	/* A muscle × equipment hub ("dumbbell chest exercises"), under its Muscle hub. */
	let { data } = $props();

	const t = $derived(m().exercises);
	const muscle = $derived(data.muscle as Muscle);
</script>

{#key `${data.muscle}/${data.group}`}
	<ListHub
		title={comboTitle(data.muscle, data.group)}
		lead={t.combo.lead}
		more={t.muscle.more}
		key={comboPath(muscle, data.group)}
		placement="exercises-combo"
		items={data.items}
		english={data.english}
		parent={{ name: t.muscle.titles[muscle], key: musclePath(muscle) }}
		links={[
			{
				heading: t.equipment.by,
				items: [{ key: groupPath(data.group as Group), title: t.equipment.titles[data.group as Group] }]
			}
		]}
	/>
{/key}
