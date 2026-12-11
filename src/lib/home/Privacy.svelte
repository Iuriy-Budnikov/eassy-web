<script lang="ts">
	import { href, m } from '$lib/i18n';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';

	/** The line linking to the Free workout tracker landing, which the
	 *  landing itself, showing this same section, leaves out. */
	let { more = true }: { more?: boolean } = $props();

	const t = $derived(m().home.privacy);
</script>

<!--
	Privacy, after Apple's "Great powers come with great privacy" set as
	Flatstudio's manifesto: a badge, the claim and one paragraph set left,
	then split buttons to the policy and the free tracker. Every claim is from /support "Where your data is
	stored" and "Turning off usage analytics".
-->
<section class="section" id="privacy" aria-labelledby="privacy-title">
	<div class="section-inner">
		<div class="section-head">
			<p class="badge accent">{t.eyebrow}</p>
			<h2 class="h-xl" id="privacy-title">{t.title}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="lead">{@html t.lead}</p>
			<div class="links">
				<a class="split sm" href={href('/privacy-policy')}
					><span class="split-text"><Roll text={t.link} /></span><span class="split-arrow"
						><Arrow size={18} /></span
					></a
				>
				{#if more}
					<a class="split sm" href={href('/free-workout-tracker')}
						><span class="split-text"><Roll text={m().free.link} /></span><span class="split-arrow"
							><Arrow size={18} /></span
						></a
					>
				{/if}
			</div>
		</div>
	</div>
</section>

<style>
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-12);
	}
</style>
