<script lang="ts">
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
			<ul>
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
		max-width: var(--width-prose);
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

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		border-bottom: 1px solid var(--border-strong);
	}

	summary {
		position: relative;
		padding: var(--space-20) 2.5rem var(--space-20) 0;
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.015em;
		list-style: none;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	/* A plus that turns into a cross when open. */
	summary::after {
		content: '+';
		position: absolute;
		top: 50%;
		right: 0.25rem;
		font-size: 1.75rem;
		font-weight: var(--weight-regular);
		line-height: 1;
		color: var(--fg-muted);
		transform: translateY(-50%);
		transition: transform var(--duration-base) var(--ease-out);
	}

	details[open] summary::after {
		transform: translateY(-50%) rotate(45deg);
	}

	summary:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 4px;
		border-radius: var(--radius-200);
	}

	details::details-content {
		height: 0;
		overflow: clip;
		transition:
			height var(--duration-base) var(--ease-out),
			content-visibility var(--duration-base) allow-discrete;
	}

	details[open]::details-content {
		height: auto;
	}

	details p {
		margin: 0;
		padding: 0 2.5rem var(--space-24) 0;
		font-size: var(--type-intro);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.more {
		margin-top: var(--space-40);
		text-align: center;
	}

	@media (prefers-reduced-motion: reduce) {
		details::details-content,
		summary::after {
			transition: none;
		}
	}
</style>
