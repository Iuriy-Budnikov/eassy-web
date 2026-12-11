<script lang="ts">
	/** The site's arrow: a diagonal up and to the right, turned 45° on hover to point the way. */
	let { size = 20 }: { size?: number } = $props();
</script>

<svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true" focusable="false">
	<path
		d="M5.5 14.5 14.5 5.5M7 5.5h7.5V13"
		fill="none"
		stroke="currentColor"
		stroke-width="1.9"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
