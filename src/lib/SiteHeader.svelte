<script lang="ts">
	import mark from '$lib/assets/eassy-mark.svg';
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import { href, m } from '$lib/i18n';

	/**
	 * The site header, after Apple's product-page local nav: the product name
	 * on the left and a small pill button on the right, on a translucent black
	 * bar that sticks to the top. No section links; Support and the legal
	 * pages are in the footer.
	 */
</script>

<header class="topbar">
	<div class="topbar-inner">
		<a class="wordmark" href={href('/')}>
			<img src={mark} alt="" width="59" height="12" />
			<span>eassy</span>
		</a>

		<a class="btn btn-primary cta" href={APP_STORE_URL} onclick={() => captureAppStoreClick('header')}
			>{m().common.download}</a
		>
	</div>
</header>

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 20;
		border-bottom: 1px solid rgb(255 255 255 / 12%);
		background: rgb(0 0 0 / 72%);
		backdrop-filter: blur(20px) saturate(1.8);
		-webkit-backdrop-filter: blur(20px) saturate(1.8);
	}

	.topbar-inner {
		display: flex;
		align-items: center;
		gap: var(--space-24);
		box-sizing: border-box;
		height: 3.25rem;
		max-width: var(--width-page);
		margin-inline: auto;
		padding-inline: var(--gutter);
	}

	/* The eyes sit on the text's baseline: 12px tall, that centres them on
	   the lowercase letters (x-height ~11px at 21px), where centring in the
	   line box would leave them high. */
	.wordmark {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-8);
		font-size: 1.3125rem;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	/* The eyes from the app icon, without its square: at this size the
	   square version reads as four dots. */
	.wordmark img {
		width: auto;
		height: 12px;
	}

	.cta {
		height: 1.75rem;
		margin-inline-start: auto;
		padding-inline: 0.75rem;
		font-size: var(--type-tag);
	}
</style>
