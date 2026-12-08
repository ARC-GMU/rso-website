<script lang="ts" module>
	export type EventSubTeam = { id: string; name: string; slug?: string };

	export type ClubEvent = {
		id: string;
		title: string;
		date: string;
		timeRange: string;
		startTime?: string;
		endTime?: string;
		location: string;
		mapsUrl?: string;
		description?: string;
		recurring?: boolean;
		recurrenceSummary?: string;
		subTeams?: EventSubTeam[];
	};
</script>

<script lang="ts">
	import Icon from "@iconify/svelte";
	import EventDateBlock from "$lib/components/EventDateBlock.svelte";
	import { groupByMonth } from "$lib/eventDates";

	let { events, emptyText, past = false }: { events: ClubEvent[]; emptyText: string; past?: boolean } = $props();

	let months = $derived(groupByMonth(events));
</script>

{#if events.length === 0}
	<p class="arc-table-empty">{emptyText}</p>
{:else}
	<div class="flex flex-col">
		{#each months as month (month.key)}
			<div class="arc-label sticky top-16 z-10 border-b border-[var(--arc-line-soft)] bg-[var(--arc-surface)] px-4 py-2 text-[11px] sm:px-6">
				{month.label}
			</div>
			<ul class="m-0 list-none divide-y divide-[var(--arc-line-soft)] p-0">
				{#each month.events as event, index (`${event.id}-${event.date}-${index}`)}
					<li>
						<a
							href="/events/{event.id}"
							class="group flex items-center gap-4 px-4 py-3 no-underline hover:bg-[var(--arc-fill)] sm:px-6"
						>
							<EventDateBlock date={event.date} muted={past} />
							<div class="min-w-0 flex-1">
								<div class="truncate text-[15px] font-bold text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">
									{event.title}
								</div>
								<div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--arc-muted)]">
									{#if event.timeRange}
										<span class="inline-flex items-center gap-1">
											<Icon icon="mdi:clock-outline" class="text-sm" />
											{event.timeRange}
										</span>
									{/if}
									{#if event.location}
										<span class="inline-flex min-w-0 items-center gap-1">
											<Icon icon="mdi:map-marker-outline" class="shrink-0 text-sm" />
											<span class="truncate">{event.location}</span>
										</span>
									{/if}
									{#if event.recurring && event.recurrenceSummary}
										<span class="inline-flex items-center gap-1">
											<Icon icon="mdi:repeat" class="text-sm" />
											{event.recurrenceSummary}
										</span>
									{/if}
								</div>
								{#if (event.subTeams ?? []).length > 0}
									<div class="mt-1.5 flex flex-wrap gap-1.5">
										{#each event.subTeams ?? [] as team (team.id)}
											<span class="text-[10px] font-bold tracking-[0.1em] text-[var(--arc-accent)]">
												{team.name.toUpperCase()}
											</span>
										{/each}
									</div>
								{/if}
							</div>
							<Icon icon="mdi:chevron-right" class="shrink-0 text-xl text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]" />
						</a>
					</li>
				{/each}
			</ul>
		{/each}
	</div>
{/if}
