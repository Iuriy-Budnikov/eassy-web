<script lang="ts">
	import { accordion } from '$lib/ui/accordion';
	import { highlight } from '$lib/ui/highlight';
	import { m } from '$lib/i18n';

	/**
	 * A Search page's questions and answers, in the homepage FAQ's style: the
	 * heading in a left column and the questions as native disclosure rows on
	 * the right, where the page gives it the width; stacked where it doesn't
	 * (a container query, so a narrow column on a wide screen stacks too).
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
	<div class="wrap">
		<h2 class="h-section" id="questions-title">{title}</h2>
		<ul class="faq" use:highlight={'details:not([open])'} use:accordion>
			{#each items as item (item.q)}
				<li>
					<details name="questions">
						<summary>{item.q}</summary>
						<p>{item.a}</p>
					</details>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.questions {
		container-type: inline-size;
	}

	.wrap {
		display: grid;
		gap: clamp(1.5rem, 3vw, 2.5rem);
	}

	.h-section {
		margin: 0;
		font-size: clamp(1.75rem, 3vw, 2.5rem);
	}

	@container (min-width: 56rem) {
		.wrap {
			grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
			align-items: start;
			gap: clamp(2rem, 5vw, 5rem);
		}

		.h-section {
			position: sticky;
			top: calc(var(--header-h) + var(--space-24));
		}
	}
</style>
