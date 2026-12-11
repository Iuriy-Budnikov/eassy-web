<script lang="ts">
	import { accordion } from '$lib/ui/accordion';
	import { highlight } from '$lib/ui/highlight';
	import { fill, href, m } from '$lib/i18n';

	/**
	 * Objections, grouped in the order they come up — before downloading, in
	 * the first week, and about data — as native disclosure rows. As on
	 * Flatstudio, the heading and the pointer to /support hold the left
	 * column, the questions the right. Answers match /support, which goes
	 * into more depth.
	 */
	const t = $derived(m().home.faq);
</script>

<section class="section" id="faq" aria-labelledby="faq-title">
	<div class="section-inner wrap">
		<div class="aside">
			<h2 class="h-section" id="faq-title">{t.title}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="intro more">{@html fill(t.more, { support: href('/support') })}</p>
		</div>

		<div class="list">
			{#each t.groups as g (g.title)}
				<h3 class="group">{g.title}</h3>
				<ul class="faq" use:highlight={'details:not([open])'} use:accordion>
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
		</div>
	</div>
</section>

<style>
	.wrap {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		align-items: start;
		gap: var(--space-40) clamp(2rem, 5vw, 5rem);
	}

	/* The heading stays in view while the questions scroll past. */
	.aside {
		position: sticky;
		top: calc(var(--header-h) + var(--space-24));
		display: flex;
		flex-direction: column;
		gap: var(--space-20);
	}

	.aside > * {
		margin: 0;
	}

	.group {
		margin: var(--space-40) 0 var(--space-12) var(--space-40);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	.group:first-child {
		margin-top: 0;
	}

	@media (max-width: 62rem) {
		.wrap {
			grid-template-columns: minmax(0, 1fr);
		}

		.aside {
			position: static;
		}
	}

	@media (max-width: 47.9375rem) {
		.group {
			margin-inline-start: var(--space-24);
		}
	}
</style>
