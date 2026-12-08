<script lang="ts">
	import Icon from "@iconify/svelte";
	import type { SafetyLink } from "$lib/safety";

	let { links }: { links: SafetyLink[] } = $props();
</script>

<div class="flex flex-wrap gap-2">
	{#each links as link (link.href)}
		<a
			href={link.href}
			target="_blank"
			rel="noopener noreferrer"
			class="arc-tag inline-flex items-center gap-1.5 no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
		>
			{link.label}
			<Icon icon="mdi:open-in-new" class="text-[12px]" />
		</a>
	{/each}
</div>
