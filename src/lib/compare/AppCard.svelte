<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { fill, href, lang, m } from '$lib/i18n';
	import { factKey, listKey, say, type App, type Fact, type FactKey } from '.';

	/**
	 * One app in an Alternatives page or a Roundup: its rank, name, what it
	 * stands out for, a few of its facts with their sources, and a link —
	 * the App Store for eassy (marked as ours), the Comparison page for the
	 * others.
	 */
	let { app, rank, facts }: { app: App; rank: number; facts: readonly FactKey[] } = $props();

	const ta = $derived(m().alternatives);
	const tc = $derived(m().compare);
	const ours = $derived(app.id === 'eassy');
	const best = $derived(app.strengths[0]);
	const known = (f: Fact) => f.value !== 'Unknown' && f.source !== '';
</script>

<li class="tile" class:ours>
	<div class="top">
		<span class="rank">{rank}</span>
		<h3>{app.name}</h3>
		{#if ours}<span class="badge">{ta.ours}</span>{/if}
	</div>
	{#if best}
		<p class="best">
			<strong>{ta.best}:</strong>
			{say(lang(), listKey(app.id, 'strengths', 0), best)}
		</p>
	{/if}
	<dl>
		{#each facts as key (key)}
			{@const f = app.facts[key]}
			<div>
				<dt>{tc.rows[key]}</dt>
				<dd>
					{#if known(f)}
						{say(lang(), factKey(app.id, key), f)}
						<a
							class="source"
							href={f.source}
							rel={ours ? undefined : 'nofollow noopener'}
							target={ours ? undefined : '_blank'}>{tc.source}</a
						>
					{:else}
						<span class="unknown">{fill(tc.unknown, { name: app.name })}</span>
					{/if}
				</dd>
			</div>
		{/each}
	</dl>
	{#if ours}
		<a class="link" href={APP_STORE_URL}>{ta.download}</a>
	{:else}
		<a class="link" href={href(`/compare/${app.id}`)}>{fill(ta.compareWith, { name: app.name })}</a>
	{/if}
</li>

<style>
	li {
		display: flex;
		flex-direction: column;
		gap: var(--space-16);
		padding: clamp(1.5rem, 3vw, 2.25rem);
	}

	li.ours {
		outline: 1px solid var(--lime-ink);
		outline-offset: -1px;
	}

	.top {
		display: flex;
		align-items: baseline;
		gap: var(--space-12);
	}

	.rank {
		font-family: var(--font-display);
		font-size: var(--font-size-350);
		font-weight: var(--weight-bold);
		color: var(--fg-3);
	}

	h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.375rem, 2.2vw, 1.75rem);
		font-weight: var(--weight-bold);
		letter-spacing: -0.02em;
	}

	.badge {
		margin-inline-start: auto;
		padding: 0.15em 0.6em;
		border-radius: var(--radius-round);
		background: var(--lime-ink);
		color: #000;
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
	}

	.best {
		margin: 0;
		font-size: var(--type-intro);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.best strong {
		color: var(--fg);
		font-weight: var(--weight-semibold);
	}

	dl {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		margin: 0;
		flex: 1;
	}

	dt {
		font-size: var(--font-size-100);
		font-weight: var(--weight-semibold);
		color: var(--fg-3);
	}

	dd {
		margin: var(--space-4) 0 0;
		font-size: var(--font-size-150);
		line-height: 1.45;
		color: var(--fg-muted);
	}

	.source {
		margin-inline-start: var(--space-4);
		font-size: var(--font-size-100);
		color: var(--fg-3);
		text-decoration: underline;
		text-underline-offset: 0.15em;
		white-space: nowrap;
	}

	.source:hover {
		color: var(--fg);
	}

	.unknown {
		font-style: italic;
	}
</style>
