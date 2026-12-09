<script lang="ts">
	import icon from '$lib/assets/eassy-icon.svg';
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';

	/**
	 * The site header, after Apple's product-page local nav: the product name
	 * on the left, a few quiet links and a small pill button on the right, on a
	 * translucent black bar that sticks to the top. Links are absolute so they
	 * work from the legal pages too.
	 */
	const links = [
		{ href: '/', label: 'Overview' },
		{ href: '/#closer-look', label: 'On your wrist' },
		{ href: '/#faq', label: 'FAQ' },
		{ href: '/support', label: 'Support' }
	];
</script>

<header class="topbar">
	<div class="topbar-inner">
		<a class="wordmark" href="/">
			<img src={icon} alt="" width="22" height="22" />
			<span>eassy</span>
		</a>

		<nav aria-label="Sections">
			{#each links as link (link.href)}
				<a href={link.href}>{link.label}</a>
			{/each}
		</nav>

		<a class="btn btn-primary cta" href={APP_STORE_URL} onclick={() => captureAppStoreClick('header')}
			>Download</a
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

	.wordmark {
		display: inline-flex;
		align-items: center;
		gap: var(--space-8);
		font-size: 1.3125rem;
		font-weight: var(--weight-semibold);
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	.wordmark img {
		border-radius: 22%;
		outline: 1px solid var(--border-strong);
		outline-offset: -1px;
	}

	nav {
		display: flex;
		gap: var(--space-24);
		margin-inline-start: auto;
	}

	nav a {
		font-size: var(--type-tag);
		color: rgb(255 255 255 / 80%);
		text-decoration: none;
		transition: color var(--duration-fast) var(--ease-out);
	}

	nav a:hover {
		color: var(--fg);
	}

	.cta {
		height: 1.75rem;
		padding-inline: 0.75rem;
		font-size: var(--type-tag);
	}

	@media (max-width: 40rem) {
		nav {
			display: none;
		}

		.cta {
			margin-inline-start: auto;
		}
	}
</style>
