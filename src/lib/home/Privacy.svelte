<script lang="ts">
	import { href, m } from '$lib/i18n';

	/** The line linking to the Free workout tracker landing, which the
	 *  landing itself, showing this same section, leaves out. */
	let { more = true }: { more?: boolean } = $props();

	const t = $derived(m().home.privacy);
</script>

<!--
	Privacy, after Apple's "Great powers come with great privacy": one
	paragraph and a link. Every claim is from /support "Where your data is
	stored" and "Turning off usage analytics".
-->
<section class="section" id="privacy" aria-labelledby="privacy-title">
	<div class="copy-block wrap">
		<p class="eyebrow">{t.eyebrow}</p>
		<h2 class="h-xl" id="privacy-title">{t.title}</h2>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p class="lead">{@html t.lead}</p>
		<a class="link" href={href('/privacy-policy')}>{t.link}</a>
		{#if more}
			<a class="link" href={href('/free-workout-tracker')}>{m().free.link}</a>
		{/if}
	</div>
</section>

<style>
	.wrap {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-24);
		text-align: center;
	}
</style>
