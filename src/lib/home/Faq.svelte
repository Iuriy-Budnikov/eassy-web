<script lang="ts">
	import { highlight } from '$lib/ui/highlight';
	import { fill, href, m } from '$lib/i18n';

	/**
	 * Objections, grouped in the order they come up — before downloading, in
	 * the first week, and about data — as native disclosure rows in one
	 * column. Answers match /support, which goes into more depth.
	 */
	const t = $derived(m().home.faq);
</script>

<section class="section" id="faq" aria-labelledby="faq-title">
	<div class="wrap">
		<h2 class="h-section" id="faq-title">{t.title}</h2>

		{#each t.groups as g (g.title)}
			<h3 class="group">{g.title}</h3>
			<ul class="faq" use:highlight={'details:not([open])'}>
				{#each g.items as item (item.q)}
					<li>
						<details name="faq">
							<summary>{item.q}</summary>
							<p>{item.a}</p>
						</details>
					</li>
				{/each}
			</ul>
		{/each}

		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p class="intro more">{@html fill(t.more, { support: href('/support') })}</p>
	</div>
</section>

<style>
	.wrap {
		max-width: 56rem;
		margin-inline: auto;
	}

	.h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
		text-align: center;
	}

	.group {
		margin: var(--space-40) 0 var(--space-8);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	.more {
		margin-top: var(--space-40);
		text-align: center;
	}

</style>
