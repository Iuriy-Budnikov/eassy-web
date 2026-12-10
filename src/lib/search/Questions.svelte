<script lang="ts">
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
	<ul>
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
		max-width: var(--width-prose);
		margin-inline: auto;
	}

	.h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
		text-align: center;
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

	/* A plus that turns into a cross when open, as on the homepage FAQ. */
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

	@media (prefers-reduced-motion: reduce) {
		details::details-content,
		summary::after {
			transition: none;
		}
	}
</style>
