<script lang="ts">
	import { image } from '.';

	/**
	 * Exercises as cards: the app's image in a white card, the name, and a
	 * line under it (the main muscle on the /exercises/ hub). Shared by the
	 * hub and the Muscle and Equipment hubs.
	 */
	let { items }: { items: { slug: string; name: string; path: string; muscle?: string }[] } =
		$props();
</script>

<ul class="grid">
	{#each items as e (e.slug)}
		<li>
			<a href={e.path}>
				<span class="card">
					<img
						src={image(e.slug, 480)}
						alt=""
						width="480"
						height="480"
						loading="lazy"
						decoding="async"
					/>
				</span>
				<span class="name">{e.name}</span>
				{#if e.muscle}<span class="muscle">{e.muscle}</span>{/if}
			</a>
		</li>
	{/each}
</ul>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
		gap: clamp(1.5rem, 3vw, 2.5rem) var(--space-20);
		max-width: 64rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	a {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		color: var(--fg);
		text-decoration: none;
	}

	.card {
		display: block;
		overflow: hidden;
		margin-bottom: var(--space-8);
		border-radius: var(--radius-card, 1.5rem);
		background: #fff;
	}

	.card img {
		display: block;
		width: 100%;
		height: auto;
		transition: transform 0.4s ease;
	}

	a:hover .card img {
		transform: scale(1.03);
	}

	.name {
		font-family: var(--font-display);
		font-size: var(--font-size-200, 1.25rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.01em;
	}

	a:hover .name {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.muscle {
		font-size: var(--font-size-100);
		color: var(--fg-muted);
	}
</style>
