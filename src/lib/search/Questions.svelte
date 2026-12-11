<script lang="ts">
	import { highlight } from '$lib/ui/highlight';
	import { m } from '$lib/i18n';

	/**
	 * A Search page's questions and answers, in the homepage FAQ's style:
	 * native disclosure rows in one column under a centred headline.
	 */
	let {
		title = m().common.questions,
		items
	}: {
		title?: string;
		items: { q: string; a: string }[];
	} = $props();
</script>

<section class="questions" aria-labelledby="questions-title">
	<h2 class="h-section" id="questions-title">{title}</h2>
	<ul class="faq" use:highlight={'details:not([open])'}>
		{#each items as item (item.q)}
			<li>
				<details name="questions">
					<summary>{item.q}</summary>
					<p>{item.a}</p>
				</details>
			</li>
		{/each}
	</ul>
</section>

<style>
	.questions {
		max-width: 56rem;
		margin-inline: auto;
	}

	.h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
		text-align: center;
	}

</style>
