<script lang="ts">
	import Icon from "@iconify/svelte";
	import LocationLink from "$lib/theme/LocationLink.svelte";
	import { mapsLink } from "$lib/maps";
	import { workspaces } from "$lib/onboarding";
</script>

<div class="grid grid-cols-1 gap-px bg-[var(--arc-line)] md:grid-cols-3">
	{#each workspaces as workspace (workspace.name)}
		<div class="flex flex-col gap-2 bg-[var(--arc-surface)] p-5 sm:p-6">
			<div class="text-[15px] font-bold text-[var(--arc-ink)]">{workspace.name}</div>
			<div class="flex items-start gap-2 text-[13px] text-[var(--arc-muted)]">
				<Icon icon="mdi:map-marker-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
				<LocationLink location={workspace.place} mapsUrl={mapsLink(workspace.mapQuery)} showIcon={false} />
			</div>
			<p class="arc-note m-0 text-[14px] leading-[1.6]">{workspace.text}</p>
			<div class="mt-auto flex items-start gap-2 pt-2 text-[13px] font-medium text-[var(--arc-ink-2)]">
				<Icon icon="mdi:key-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
				{workspace.access}
			</div>
		</div>
	{/each}
</div>
