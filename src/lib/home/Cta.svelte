<script lang="ts">
	import icon from '$lib/assets/eassy-icon.svg';
	import AppStoreBadge from '$lib/AppStoreBadge.svelte';

	/**
	 * The close, after the buy block that ends Apple's product pages: the app
	 * icon, the brand line, the download. It sits straight after the last
	 * Atmosphere break.
	 */
</script>

<section class="cta" aria-labelledby="cta-title">
	<img class="icon" src={icon} alt="" width="96" height="96" />
	<h2 class="h-xl" id="cta-title">Less app.<br />More training.</h2>
	<p class="lead">Free on the App Store for iPhone and Apple Watch.</p>
	<AppStoreBadge placement="cta" />
	<p class="meta">No account. Your data stays on your iPhone.</p>
</section>

<style>
	.cta {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-24);
		padding: clamp(4rem, 8vw, 7rem) var(--gutter) var(--section-gap);
		text-align: center;
	}

	.icon {
		width: clamp(4.5rem, 8vw, 6rem);
		height: auto;
		border-radius: 22.5%;
		outline: 1px solid var(--border-strong);
		outline-offset: -1px;
	}

	.meta {
		margin: 0;
		font-size: var(--font-size-150);
		color: var(--fg-muted);
	}
</style>
