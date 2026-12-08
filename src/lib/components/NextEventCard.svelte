<script lang="ts">
	import Icon from "@iconify/svelte";
	import AddToCalendar from "$lib/theme/AddToCalendar.svelte";
	import LocationLink from "$lib/theme/LocationLink.svelte";
	import EventDateBlock from "$lib/components/EventDateBlock.svelte";
	import type { ClubEvent } from "$lib/components/EventList.svelte";

	let { event }: { event: ClubEvent } = $props();
</script>

<section class="arc-panel flex flex-1 flex-col">
	<div class="arc-label border-b border-[var(--arc-line)] px-5 py-3 text-[11px] text-[var(--arc-accent)]">NEXT UP</div>
	<div class="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-center">
		<EventDateBlock date={event.date} large />
		<div class="min-w-0 flex-1">
			<a href="/events/{event.id}" class="text-[20px] leading-tight font-bold text-[var(--arc-ink)] no-underline hover:text-[var(--arc-accent)]">
				{event.title}
			</a>
			<div class="mt-2 flex flex-col gap-1 text-[13px] text-[var(--arc-muted)]">
				{#if event.timeRange}
					<span class="inline-flex items-center gap-2">
						<Icon icon="mdi:clock-outline" class="text-base" />
						{event.timeRange}
					</span>
				{/if}
				{#if event.location}
					<LocationLink location={event.location} mapsUrl={event.mapsUrl} />
				{/if}
			</div>
			{#if (event.subTeams ?? []).length > 0}
				<div class="mt-2 flex flex-wrap gap-1.5">
					{#each event.subTeams ?? [] as team (team.id)}
						<span class="arc-tag">{team.name.toUpperCase()}</span>
					{/each}
				</div>
			{/if}
		</div>
	</div>
	<div class="flex flex-wrap items-center gap-2 border-t border-[var(--arc-line)] bg-[var(--arc-fill)] px-5 py-3">
		<a href="/events/{event.id}" class="arc-btn-small inline-flex items-center gap-2 border-[var(--arc-accent)] bg-[var(--arc-accent)] text-[var(--arc-on-accent)] hover:text-[var(--arc-on-accent)]">
			DETAILS
			<Icon icon="mdi:arrow-right" class="text-base" />
		</a>
		<AddToCalendar {event} url="/events/{event.id}" />
	</div>
</section>
