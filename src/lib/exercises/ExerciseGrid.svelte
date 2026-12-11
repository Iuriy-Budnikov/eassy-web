<script lang="ts">
	import { onMount } from 'svelte';

	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { m } from '$lib/i18n';
	import Arrow from '$lib/ui/Arrow.svelte';
	import Roll from '$lib/ui/Roll.svelte';
	import { seeMore } from '$lib/ui/see-more';

	import { image } from '.';

	/**
	 * Exercises as Flatstudio's case cards, on the Exercise library and its
	 * hubs: a white card with a badge (the main muscle, or the level on a
	 * muscle's own hub), the name set large, and the app's image under it.
	 * Four across with every other column lower, two on a tablet and on a
	 * phone, where the badge gives way.
	 *
	 * Paged, on the Exercise library (`perPage`): the grid starts at page
	 * `first` and ends on a link to the next page, which loads it in place as
	 * the reader nears it (or is clicked), and the address follows the page
	 * being read (replaced, not pushed). Without JavaScript the link is a link.
	 * The hubs list every card: they're how a crawler reaches each Exercise page.
	 */
	let {
		items,
		perPage,
		first = 1,
		pages = 1,
		path,
		next
	}: {
		items: { slug: string; name: string; path: string; badge?: string }[];
		perPage?: number;
		/** The page the grid starts at. */
		first?: number;
		/** How many pages there are. */
		pages?: number;
		/** A page's localised path. */
		path?: (n: number) => string;
		/** The label of the link to the next page. */
		next?: string;
	} = $props();

	/** Pages shown, from `first`. */
	let loaded = $state(1);
	const start = $derived(perPage ? (first - 1) * perPage : 0);
	const visible = $derived(perPage ? items.slice(start, start + loaded * perPage) : items);
	const following = $derived(first + loaded);

	let list: HTMLUListElement;

	/** The page a card starts, for the first card of each page. */
	const starts = (i: number) => (perPage && i % perPage === 0 ? first + i / perPage : undefined);

	function load(event?: Event) {
		if (following > pages) return;
		event?.preventDefault();
		loaded += 1;
	}

	/** Loads the next page each time the link to it comes within a few screens. */
	function auto(node: HTMLElement) {
		// Near the screen, or already scrolled past (a jump to the end).
		const due = (e: IntersectionObserverEntry) => e.isIntersecting || e.boundingClientRect.top < 0;
		const observer = new IntersectionObserver((entries) => entries.some(due) && load(), {
			rootMargin: '0px 0px 1200px 0px'
		});
		observer.observe(node);
		return { destroy: () => observer.disconnect() };
	}

	/** The page whose first card is the last one above the middle of the screen. */
	function reading(): number {
		let n = first;
		for (const li of list.querySelectorAll<HTMLElement>('li[data-page]')) {
			if (li.getBoundingClientRect().top > innerHeight / 2) break;
			n = Number(li.dataset.page);
		}
		return n;
	}

	onMount(() => {
		if (!perPage || !path) return;
		let frame = 0;
		const scroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const to = path(reading());
				if (to !== location.pathname) replaceState(to, page.state);
			});
		};
		addEventListener('scroll', scroll, { passive: true });
		return () => {
			removeEventListener('scroll', scroll);
			cancelAnimationFrame(frame);
		};
	});
</script>

<ul class="grid card-grid" bind:this={list} use:seeMore={{ items: 'a', label: m().common.seeMore }}>
	{#each visible as e, i (e.slug)}
		<li data-page={starts(i)}>
			<a href={e.path}>
				{#if e.badge}<span class="tag">{e.badge}</span>{/if}
				<span class="name">{e.name}</span>
				<img src={image(e.slug, 480)} alt="" width="480" height="480" loading="lazy" decoding="async" />
			</a>
		</li>
	{/each}
</ul>
{#if perPage && path && following <= pages}
	<p class="next">
		<!-- Keyed, so a new observer checks again once the next page is in. -->
		{#key following}
			<a class="split sm" href={path(following)} use:auto onclick={load}
				><span class="split-text"><Roll text={next ?? ''} /></span><span class="split-arrow"><Arrow size={18} /></span></a
			>
		{/key}
	</p>
{/if}

<style>
	/* Tighter than the shared grid: these cards are small and there are hundreds. */
	@media (min-width: 48rem) {
		.grid {
			gap: var(--space-16);
			padding-bottom: 1.5rem;
		}

		.grid > li:nth-child(2n) {
			translate: 0 1.5rem;
		}
	}

	/* Four across on a wide screen, the second and fourth columns lower. */
	@media (min-width: 62rem) {
		.grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: var(--space-16);
			padding-bottom: 2.5rem;
		}

		.grid > li:nth-child(2n) {
			translate: 0 2.5rem;
		}

		.grid > li:nth-child(3n + 2):not(:nth-child(2n)) {
			translate: none;
		}
	}

	.next {
		margin: clamp(3rem, 6vw, 4.5rem) 0 0;
		text-align: center;
	}

	li[data-page] {
		scroll-margin-top: calc(var(--header-h) + var(--space-16));
	}

	a {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-12);
		box-sizing: border-box;
		height: 100%;
		padding: var(--space-20) var(--space-20) var(--space-8);
		overflow: hidden;
		border-radius: 2rem;
		background: #fff;
		color: var(--brand-ink);
		text-decoration: none;
	}

	a:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 3px;
	}

	.tag {
		padding: 0.375rem 0.75rem;
		border-radius: var(--radius-round);
		background: var(--brand-ink);
		color: #fff;
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		line-height: 1.2;
	}

	.name {
		font-family: var(--font-display);
		font-size: clamp(1.0625rem, 1.35vw, 1.25rem);
		font-weight: var(--weight-bold);
		line-height: 1.15;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}

	img {
		display: block;
		width: 76%;
		height: auto;
		margin: auto auto 0;
	}

	/* Two across on a phone, not Flatstudio's one: there are hundreds. */
	@media (max-width: 47.9375rem) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		a {
			gap: var(--space-8);
			padding: var(--space-16) var(--space-16) 0;
			border-radius: 1.5rem;
		}

		.tag {
			display: none;
		}

		.name {
			font-size: 1rem;
			letter-spacing: -0.01em;
		}

		img {
			width: 100%;
		}
	}
</style>
