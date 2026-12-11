<script lang="ts">
	/**
	 * A label that rolls on hover: it slides up and out while a copy slides in
	 * from below (`.roll` in app.css). The roll plays when the nearest link,
	 * button, summary or `.roll-host` around it is hovered.
	 */
	let { text }: { text: string } = $props();
</script>

<span class="roll" data-text={text}><span class="roll-in">{text}</span></span>
