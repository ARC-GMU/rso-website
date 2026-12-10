<script lang="ts">
	import Icon from "@iconify/svelte";
	import LocationLink from "$lib/theme/LocationLink.svelte";
	import type { Meeting } from "$lib/meetings";

	let { meetings }: { meetings: Meeting[] } = $props();
</script>

<div class="grid grid-cols-1 gap-px bg-[var(--arc-line)] {meetings.length > 1 ? 'md:grid-cols-2' : ''}">
	{#each meetings as meeting (meeting.title)}
		<div class="flex flex-col gap-3 bg-[var(--arc-surface)] p-5 sm:p-6">
			<div class="flex items-center gap-3">
				<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
					<Icon icon={meeting.icon} class="text-xl" />
				</span>
				<div class="text-[16px] font-bold text-[var(--arc-ink)]">{meeting.title}</div>
			</div>
			<div class="flex flex-col gap-2 text-[14px] font-medium text-[var(--arc-ink-2)]">
				<div class="flex items-start gap-2">
					<Icon icon="mdi:clock-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
					{meeting.time}
				</div>
				{#if meeting.location}
					<div class="flex items-start gap-2">
						<Icon icon="mdi:map-marker-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
						<LocationLink location={meeting.location} mapsUrl={meeting.mapsUrl} showIcon={false} />
					</div>
				{/if}
			</div>
			{#if meeting.text}
				<p class="arc-body m-0 text-[15px]">{meeting.text}</p>
			{/if}
			{#if meeting.note}
				<p class="arc-note m-0 text-[14px]">{meeting.note}</p>
			{/if}
		</div>
	{/each}
</div>
