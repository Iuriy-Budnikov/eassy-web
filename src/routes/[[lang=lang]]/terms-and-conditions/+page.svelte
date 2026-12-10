<script lang="ts">
	import LegalPage from '$lib/LegalPage.svelte';

	let { data } = $props();
</script>

<LegalPage meta={data.meta}>
	<data.Content />
</LegalPage>
