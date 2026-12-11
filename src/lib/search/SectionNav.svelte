<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { captureAppStoreClick } from '$lib/analytics';
	import { href, m } from '$lib/i18n';

	import { SECTION_HUBS, type GroupId, type NavLink, type SectionId, type SectionNav } from './section-nav';

	/**
	 * The Section nav (GLOSSARY.md): a pill floating at the foot of the screen
	 * that names the reader's page and opens upward onto every page in its
	 * Section, theirs marked, scrolled to where they are. The download button
	 * rides beside it.
	 */
	let {
		nav,
		path,
		name,
		placement
	}: {
		nav: SectionNav;
		/** This page's path, in its language. */
		path: string;
		/** This page's name, as its last breadcrumb has it. */
		name: string;
		/** App Store click placement for analytics. */
		placement: string;
	} = $props();

	let open = $state(false);
	let root: HTMLElement | undefined = $state();
	let panel: HTMLDivElement | undefined = $state();

	const title = $derived.by(() => {
		const t = m();
		const titles: Record<SectionId, string> = {
			exercises: t.exercises.hub.crumb,
			programs: t.programs.hub.crumb,
			guides: t.guides.hub.crumb,
			glossary: t.glossary.hub.crumb,
			tools: t.tools.crumb,
			compare: t.compare.hub.crumb
		};
		return titles[nav.section];
	});

	const heading = (id: GroupId) => {
		const t = m();
		const headings: Record<GroupId, string> = {
			muscles: t.exercises.muscle.by,
			equipment: t.exercises.equipment.by,
			principles: t.guides.principles,
			muscleGuides: t.guides.byMuscle,
			comparisons: t.compare.hub.comparisons,
			alternatives: t.compare.hub.alternatives,
			roundups: t.roundups.hub
		};
		return headings[id];
	};

	const currentOf = (l: NavLink) => (l.path === path ? 'page' : l.current ? 'true' : undefined);

	// Closed again on the next page.
	$effect(() => {
		void path;
		open = false;
	});

	// Opened at the reader's own link, which in a long hub can be far down.
	$effect(() => {
		if (!open || !panel) return;
		const mine = panel.querySelector<HTMLElement>('[aria-current]');
		if (mine) panel.scrollTop = mine.offsetTop - panel.clientHeight / 2 + mine.offsetHeight / 2;
		measure();
	});

	/** Where the list is scrolled to, for the indicator: thumb size and offset as fractions, and whether there's more above or below. */
	let scroll = $state({ size: 1, offset: 0, above: false, below: false });

	function measure() {
		if (!panel) return;
		const { scrollTop, scrollHeight, clientHeight } = panel;
		const size = Math.min(1, clientHeight / scrollHeight);
		const max = scrollHeight - clientHeight;
		scroll = {
			size,
			offset: max > 0 ? (scrollTop / max) * (1 - size) : 0,
			above: scrollTop > 2,
			below: scrollTop < max - 2
		};
	}

	function outside(event: MouseEvent) {
		if (open && root && !root.contains(event.target as Node)) open = false;
	}

	function escape(event: KeyboardEvent) {
		if (open && event.key === 'Escape') open = false;
	}
</script>

<svelte:window onclick={outside} onkeydown={escape} />

{#snippet links(items: NavLink[], nested = false)}
	<ul class:nested>
		{#each items as l (l.path)}
			<li>
				<a href={l.path} aria-current={currentOf(l)} class:parent={!!l.children}>{l.name}</a>
				{#if l.children}
					{@render links(l.children, true)}
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<nav class="section-nav" aria-label={title} bind:this={root}>
	<div class="sheet" class:open>
	<div
		class="panel"
		class:above={scroll.above}
		class:below={scroll.below}
		id="section-nav-panel"
		bind:this={panel}
		onscroll={measure}
	>
		<a class="hub" href={href(SECTION_HUBS[nav.section])}>{title}</a>
		{#each nav.groups as group, i (group.id ?? i)}
			{#if group.id}
				<p class="heading">{heading(group.id)}</p>
			{/if}
			{@render links(group.links)}
		{/each}
	</div>
	{#if scroll.size < 1}
		<!-- The scroll indicator, in place of the system scrollbar. -->
		<div class="track" aria-hidden="true">
			<span class="thumb" style:height="{scroll.size * 100}%" style:top="{scroll.offset * 100}%"></span>
		</div>
	{/if}
	</div>

	<div class="bar">
		<button
			type="button"
			class="pill"
			aria-expanded={open}
			aria-controls="section-nav-panel"
			onclick={() => (open = !open)}
		>
			<svg viewBox="0 0 14 14" width="12" height="12" aria-hidden="true">
				{#if open}
					<path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.6" fill="none" />
				{:else}
					<path d="M2 4.5h10M2 9.5h10" stroke="currentColor" stroke-width="1.6" fill="none" />
				{/if}
			</svg>
			<span>{name}</span>
		</button>
		<a class="download" href={APP_STORE_URL} onclick={() => captureAppStoreClick(`${placement}-nav`)}>
			{m().common.download}
			<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
				<path d="M3 9l6-6M4 3h5v5" stroke="currentColor" stroke-width="1.5" fill="none" />
			</svg>
		</a>
	</div>
</nav>

<style>
	/* Fixed at the foot of the screen, centred, over the page. */
	.section-nav {
		position: fixed;
		left: 50%;
		bottom: max(var(--space-16), env(safe-area-inset-bottom));
		z-index: 30;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-8);
		width: min(24rem, calc(100vw - 2 * var(--space-16)));
		transform: translateX(-50%);
		font-size: var(--font-size-150);
		/* The closed sheet still takes its room above the bar: let clicks through it. */
		pointer-events: none;
	}

	.bar {
		pointer-events: auto;
		display: flex;
		gap: var(--space-8);
	}

	.pill,
	.download {
		display: inline-flex;
		align-items: center;
		gap: var(--space-8);
		height: 2.75rem;
		padding-inline: var(--space-16);
		border-radius: var(--radius-round);
		font: inherit;
		font-weight: var(--weight-semibold);
		box-shadow: 0 8px 32px rgb(0 0 0 / 50%);
	}

	.pill {
		flex: 1;
		min-width: 0;
		border: 1px solid var(--border-strong);
		background: rgb(22 22 23 / 86%);
		backdrop-filter: blur(20px) saturate(1.8);
		-webkit-backdrop-filter: blur(20px) saturate(1.8);
		color: var(--fg);
		text-align: start;
		cursor: pointer;
	}

	.pill span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.pill svg {
		flex: none;
	}

	.download {
		flex: none;
		border: 0;
		background: var(--fg);
		color: #000;
		text-decoration: none;
	}

	.pill:focus-visible,
	.download:focus-visible,
	.panel a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 2px;
	}

	/* The list, opening upward from the pill. */
	/* Grows up out of the pill: always laid out, so it can animate both ways. */
	.sheet {
		position: relative;
		overflow: hidden;
		visibility: hidden;
		opacity: 0;
		transform: translateY(12px) scale(0.96);
		transform-origin: 50% 100%;
		pointer-events: none;
		transition:
			opacity 0.2s var(--ease-out),
			transform 0.32s cubic-bezier(0.32, 0.72, 0, 1),
			visibility 0s linear 0.32s;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-700);
		background: rgb(22 22 23 / 92%);
		backdrop-filter: blur(20px) saturate(1.8);
		-webkit-backdrop-filter: blur(20px) saturate(1.8);
		box-shadow: 0 16px 48px rgb(0 0 0 / 60%);
	}

	.sheet.open {
		visibility: visible;
		opacity: 1;
		transform: none;
		pointer-events: auto;
		transition:
			opacity 0.2s var(--ease-out),
			transform 0.32s cubic-bezier(0.32, 0.72, 0, 1),
			visibility 0s;
	}

	/* The links follow the sheet in, a beat behind. */
	.sheet .panel {
		opacity: 0;
		transform: translateY(6px);
		transition:
			opacity 0.15s var(--ease-out),
			transform 0.3s var(--ease-out);
	}

	.sheet.open .panel {
		opacity: 1;
		transform: none;
		transition-delay: 0.06s;
	}

	.pill svg {
		transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
	}

	.pill[aria-expanded='true'] svg {
		transform: rotate(90deg);
	}

	.thumb {
		transition: top 0.08s linear;
	}

	@media (prefers-reduced-motion: reduce) {
		.sheet,
		.sheet.open,
		.sheet .panel,
		.pill svg {
			transition: none;
			transform: none;
		}
	}

	/* No system scrollbar: the track below shows where the list is. */
	.panel {
		max-height: min(60vh, 30rem);
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: var(--space-12) var(--space-20) var(--space-12) var(--space-12);
		scrollbar-width: none;
		--fade: 2.5rem;
	}

	.panel::-webkit-scrollbar {
		display: none;
	}

	/* The list fades out at an edge with more past it. */
	.panel.above {
		mask-image: linear-gradient(to bottom, transparent, #000 var(--fade));
	}

	.panel.below {
		mask-image: linear-gradient(to top, transparent, #000 var(--fade));
	}

	.panel.above.below {
		mask-image: linear-gradient(
			to bottom,
			transparent,
			#000 var(--fade),
			#000 calc(100% - var(--fade)),
			transparent
		);
	}

	.track {
		position: absolute;
		top: var(--space-16);
		bottom: var(--space-16);
		right: var(--space-8);
		width: 3px;
		border-radius: var(--radius-round);
		background: rgb(255 255 255 / 8%);
		pointer-events: none;
	}

	.thumb {
		position: absolute;
		left: 0;
		right: 0;
		min-height: 1.5rem;
		border-radius: inherit;
		background: rgb(255 255 255 / 45%);
	}

	.hub {
		display: block;
		padding: var(--space-8) var(--space-12);
		color: var(--fg);
		font-weight: var(--weight-semibold);
		text-decoration: none;
	}

	.heading {
		margin: var(--space-16) 0 var(--space-4);
		padding-inline: var(--space-12);
		color: var(--fg-3);
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	ul.nested {
		margin: var(--space-4) 0 var(--space-8) var(--space-12);
	}

	li a {
		display: block;
		padding: var(--space-8) var(--space-12);
		border-radius: var(--radius-500);
		color: var(--fg-muted);
		line-height: 1.3;
		text-decoration: none;
		transition:
			color var(--duration-fast) var(--ease-out),
			background var(--duration-fast) var(--ease-out);
	}

	li a:hover {
		background: var(--border);
		color: var(--fg);
	}

	a.parent {
		color: var(--fg);
	}

	/* The reader's page, lit like the pill's own download button. */
	li a[aria-current] {
		background: var(--fg);
		color: #000;
		font-weight: var(--weight-semibold);
	}
</style>
