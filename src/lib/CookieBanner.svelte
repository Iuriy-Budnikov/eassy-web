<script lang="ts">
	import { onMount } from 'svelte';
	import { consent, loadConsent, chooseConsent } from '$lib/consent.svelte';
	import { href, m } from '$lib/i18n';

	onMount(loadConsent);
</script>

{#if consent.value === 'pending'}
	<div class="banner" role="dialog" aria-modal="false" aria-labelledby="cookie-banner-text">
		<p id="cookie-banner-text">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html m().common.cookie.text.replace('{privacy}', href('/privacy-policy'))}
		</p>

		<div class="actions">
			<button type="button" class="decline" onclick={() => chooseConsent('declined')}>
				{m().common.cookie.decline}
			</button>
			<button type="button" class="accept" onclick={() => chooseConsent('accepted')}>
				{m().common.cookie.accept}
			</button>
		</div>
	</div>
{/if}

<style>
	.banner {
		position: fixed;
		inset-inline: var(--space-16);
		bottom: var(--space-16);
		z-index: 100;

		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-16);

		max-width: var(--width-page);
		margin-inline: auto;
		padding: var(--space-16) var(--space-20);

		background: var(--fill-10);
		border: 1px solid var(--hairline);
		border-radius: 1.5rem;
		box-shadow: 0 4px 40px rgb(0 0 0 / 80%);
	}

	p {
		margin: 0;
		max-width: 60ch;
		color: var(--fg-muted);
		font-size: var(--font-size-100);
		line-height: var(--line-height-100);
	}

	p :global(a) {
		color: var(--fg);
		text-underline-offset: 0.15em;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: var(--space-8);
		margin-inline-start: auto;
	}

	button {
		border-radius: var(--radius-plate);
		padding: var(--space-8) var(--space-16);
		font-family: inherit;
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		cursor: pointer;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			border-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}

	.decline {
		background: transparent;
		border: 1px solid var(--hairline-strong);
		color: var(--fg);
	}

	.decline:hover {
		border-color: var(--fill-20);
		background: var(--fill-20);
	}

	.accept {
		background: var(--btn-bg);
		border: 1px solid var(--btn-bg);
		color: var(--btn-fg);
	}

	.accept:hover {
		background: var(--btn-bg-hover);
		border-color: var(--btn-bg-hover);
		color: var(--btn-fg-hover);
	}

	@media (max-width: 40rem) {
		.banner {
			flex-direction: column;
			align-items: stretch;
		}

		.actions {
			margin-inline-start: 0;
		}

		.actions button {
			flex: 1;
		}
	}
</style>
