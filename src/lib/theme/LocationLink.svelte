<script lang="ts">
	import Icon from "@iconify/svelte";
	import { mapsLink } from "$lib/maps";

	let {
		location,
		mapsUrl = "",
		iconClass = "text-base",
		showIcon = true
	}: { location: string; mapsUrl?: string; iconClass?: string; showIcon?: boolean } = $props();

	let href = $derived(mapsLink(location, mapsUrl));
</script>

{#if href}
	<a
		{href}
		target="_blank"
		rel="noopener noreferrer"
		class="inline-flex min-w-0 items-center gap-1.5 text-inherit no-underline hover:text-[var(--arc-accent)] hover:underline"
		title="Open in Google Maps"
	>
		{#if showIcon}
			<Icon icon="mdi:map-marker-outline" class="shrink-0 {iconClass}" />
		{/if}
		<span class="min-w-0 truncate">{location}</span>
		<Icon icon="mdi:open-in-new" class="shrink-0 text-[11px] opacity-60" />
	</a>
{/if}
