<script lang="ts">
	/**
	 * Objections, grouped in the order they come up — before downloading, in
	 * the first week, and about data — as native disclosure rows in one
	 * column. Answers match /support, which goes into more depth.
	 */
	const groups = [
		{
			title: 'Before you download',
			items: [
				{ q: 'How much does eassy cost?', a: 'eassy is free to download and use.' },
				{
					q: 'Do I need an Apple Watch?',
					a: 'No. eassy works fully on iPhone. Apple Watch adds wrist-based workout tracking and keeps your session in sync.'
				},
				{ q: 'Do I need to create an account?', a: 'No. There is no sign-up or account required.' }
			]
		},
		{
			title: 'Your first week',
			items: [
				{
					q: 'What is Training Readiness?',
					a: 'A daily score that combines your recent training load, sleep, HRV, and resting heart rate to show how ready you are to train.'
				},
				{
					q: 'What is Training Balance?',
					a: 'It shows how your recent training load compares with the workload your body has adapted to — helping you see when you’re in a productive range or pushing too hard.'
				},
				{
					q: 'Does eassy automatically increase my weights?',
					a: 'Smart Progression can suggest small increases in weight or reps based on your previous workouts. You always stay in control.'
				},
				{
					q: 'Can I use my own workout plans?',
					a: 'Yes. Create your own templates, edit exercises, sets and reps, build supersets, and reuse them whenever you train.'
				}
			]
		},
		{
			title: 'Your data',
			items: [
				{
					q: 'Does eassy work with Apple Health?',
					a: 'Yes. eassy can import workouts and use permitted health data to power features like Readiness, heart-rate charts, and Training Balance.'
				},
				{
					q: 'Where is my data stored?',
					a: 'Your workout and health data stays on your device. eassy does not require cloud storage or an account to work.'
				}
			]
		}
	];
</script>

<section class="section" id="faq" aria-labelledby="faq-title">
	<div class="wrap">
		<h2 class="h-section" id="faq-title">Questions? Answers.</h2>

		{#each groups as g (g.title)}
			<h3 class="group">{g.title}</h3>
			<ul>
				{#each g.items as item (item.q)}
					<li>
						<details name="faq">
							<summary>{item.q}</summary>
							<p>{item.a}</p>
						</details>
					</li>
				{/each}
			</ul>
		{/each}

		<p class="intro more">Anything else? <a href="/support">Visit support</a>.</p>
	</div>
</section>

<style>
	.wrap {
		max-width: var(--width-prose);
		margin-inline: auto;
	}

	.h-section {
		margin-bottom: clamp(2rem, 4vw, 3rem);
		text-align: center;
	}

	.group {
		margin: var(--space-40) 0 var(--space-8);
		font-size: var(--font-size-150);
		font-weight: var(--weight-semibold);
		color: var(--fg-muted);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		border-bottom: 1px solid var(--border-strong);
	}

	summary {
		position: relative;
		padding: var(--space-20) 2.5rem var(--space-20) 0;
		font-size: var(--font-size-350);
		font-weight: var(--weight-semibold);
		letter-spacing: -0.015em;
		list-style: none;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	/* A plus that turns into a cross when open. */
	summary::after {
		content: '+';
		position: absolute;
		top: 50%;
		right: 0.25rem;
		font-size: 1.75rem;
		font-weight: var(--weight-regular);
		line-height: 1;
		color: var(--fg-muted);
		transform: translateY(-50%);
		transition: transform var(--duration-base) var(--ease-out);
	}

	details[open] summary::after {
		transform: translateY(-50%) rotate(45deg);
	}

	summary:focus-visible {
		outline: 2px solid var(--lime-ink);
		outline-offset: 4px;
		border-radius: var(--radius-200);
	}

	details::details-content {
		height: 0;
		overflow: clip;
		transition:
			height var(--duration-base) var(--ease-out),
			content-visibility var(--duration-base) allow-discrete;
	}

	details[open]::details-content {
		height: auto;
	}

	details p {
		margin: 0;
		padding: 0 2.5rem var(--space-24) 0;
		font-size: var(--type-intro);
		line-height: 1.5;
		color: var(--fg-muted);
	}

	.more {
		margin-top: var(--space-40);
		text-align: center;
	}

	@media (prefers-reduced-motion: reduce) {
		details::details-content,
		summary::after {
			transition: none;
		}
	}
</style>
