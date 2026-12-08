<script lang="ts">
	import { onMount } from "svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import FilterBar from "$lib/theme/FilterBar.svelte";
	import FilterSegment from "$lib/theme/FilterSegment.svelte";
	import FilterSelect from "$lib/theme/FilterSelect.svelte";
	import type { FilterOption } from "$lib/theme/filters";
	import EventList, { type ClubEvent } from "$lib/components/EventList.svelte";
	import NextEventCard from "$lib/components/NextEventCard.svelte";
	import Icon from "@iconify/svelte";
	import { apiRoot, type ScheduleEntry } from "$lib/theme/content";

	const allTeams = "all";

	let schedule = $state<ScheduleEntry[]>([]);
	let upcoming = $state<ClubEvent[]>([]);
	let past = $state<ClubEvent[]>([]);
	let loading = $state(true);
	let timeFilter = $state("upcoming");
	let teamFilter = $state(allTeams);

	const timeOptions: FilterOption[] = [
		{ value: "upcoming", label: "Upcoming" },
		{ value: "past", label: "Past" },
		{ value: "all", label: "All" }
	];

	let teamOptions = $derived.by<FilterOption[]>(() => {
		const teams = new Map<string, string>();
		for (const event of [...upcoming, ...past]) {
			for (const team of event.subTeams ?? []) teams.set(team.id, team.name);
		}
		const options = [...teams].map(([value, label]) => ({ value, label }));
		options.sort((a, b) => a.label.localeCompare(b.label));
		return [{ value: allTeams, label: "All Teams" }, ...options];
	});

	function matchesTeam(event: ClubEvent): boolean {
		if (teamFilter === allTeams) return true;
		return (event.subTeams ?? []).some((team) => team.id === teamFilter);
	}

	let filteredUpcoming = $derived(upcoming.filter(matchesTeam));
	let filteredPast = $derived(past.filter(matchesTeam));
	let nextEvent = $derived(upcoming[0] ?? null);
	let showCalendar = $state(false);

	onMount(async () => {
		try {
			const res = await fetch(`${apiRoot}/public/club/events`, { cache: "no-store" });
			if (res.ok) {
				const data = await res.json();
				schedule = data.schedule ?? [];
				upcoming = data.upcoming ?? [];
				past = data.past ?? [];
			}
		} catch (e) {
			console.error("Error fetching events:", e);
		} finally {
			loading = false;
		}
	});

	const calendarId =
		"4c826a39964247488f072f2a32faf5716741eaf7fb6aaebe19eae29af306330b%40group.calendar.google.com";
</script>

<Page title="Events" description="Upcoming meetings, workshops, and events from the Autonomous Robotics Club.">
	{#if loading}
		<Panel flush>
			<Skeleton variant="rows" count={4} />
		</Panel>
	{:else}
		{#if nextEvent || schedule.length > 0}
			<div class="grid grid-cols-1 gap-6 {nextEvent && schedule.length > 0 ? 'lg:grid-cols-[minmax(0,1fr)_320px]' : ''}">
				{#if nextEvent}
					<NextEventCard event={nextEvent} />
				{/if}
				{#if schedule.length > 0}
					<section class="arc-panel flex flex-col">
						<div class="arc-label border-b border-[var(--arc-line)] px-5 py-3 text-[11px]">WEEKLY MEETINGS</div>
						<ul class="m-0 flex flex-1 list-none flex-col justify-center divide-y divide-[var(--arc-line-soft)] p-0">
							{#each schedule as entry}
								<li class="flex items-center justify-between gap-4 px-5 py-3">
									<span class="inline-flex items-center gap-2 text-[14px] font-bold text-[var(--arc-ink)]">
										<Icon icon="mdi:calendar-week" class="text-base text-[var(--arc-accent)]" />
										{entry.day}
									</span>
									<span class="text-[13px] text-[var(--arc-muted)]">{entry.time}</span>
								</li>
							{/each}
						</ul>
						<a
							href="https://calendar.google.com/calendar/render?cid={calendarId}"
							target="_blank"
							rel="noopener noreferrer"
							class="arc-link inline-flex items-center gap-1 border-t border-[var(--arc-line)] px-5 py-3"
						>
							<Icon icon="mdi:calendar-sync-outline" class="text-base" />
							SUBSCRIBE TO CALENDAR
						</a>
					</section>
				{/if}
			</div>
		{/if}

		<FilterBar
			canClear={timeFilter !== "upcoming" || teamFilter !== allTeams}
			onClear={() => {
				timeFilter = "upcoming";
				teamFilter = allTeams;
			}}
		>
			<FilterSegment label="SHOW" options={timeOptions} bind:selected={timeFilter} />
			{#if teamOptions.length > 1}
				<FilterSelect label="TEAM" options={teamOptions} bind:selected={teamFilter} />
			{/if}
		</FilterBar>

		{#if timeFilter !== "past"}
			<Panel title="UPCOMING" flush>
				<EventList events={filteredUpcoming} emptyText="No upcoming events match these filters." />
			</Panel>
		{/if}

		{#if timeFilter !== "upcoming"}
			<Panel title="PAST" flush>
				<EventList events={filteredPast} emptyText="No past events match these filters." past />
			</Panel>
		{/if}

		<section class="arc-panel">
			<button
				type="button"
				aria-expanded={showCalendar}
				class="flex w-full cursor-pointer items-center gap-3 border-none bg-transparent px-5 py-4 text-left hover:bg-[var(--arc-fill)]"
				onclick={() => (showCalendar = !showCalendar)}
			>
				<Icon icon="mdi:calendar-month-outline" class="text-xl text-[var(--arc-accent)]" />
				<span class="flex-1 text-[14px] font-bold tracking-[0.06em] text-[var(--arc-ink)]">
					{showCalendar ? "HIDE" : "SHOW"} FULL CALENDAR
				</span>
				<Icon icon="mdi:chevron-down" class="text-xl text-[var(--arc-muted)] transition-transform {showCalendar ? 'rotate-180' : ''}" />
			</button>
			{#if showCalendar}
				<div class="border-t border-[var(--arc-line)] sm:p-4">
					<iframe
						src="https://calendar.google.com/calendar/embed?src={calendarId}&ctz=America%2FNew_York"
						title="Autonomous Robotics Club calendar"
						class="hidden h-[600px] w-full border border-[var(--arc-line)] sm:block"
						loading="lazy"
					></iframe>
					<iframe
						src="https://calendar.google.com/calendar/embed?src={calendarId}&ctz=America%2FNew_York&mode=AGENDA"
						title="Autonomous Robotics Club calendar (agenda view)"
						class="block h-[600px] w-full border-none sm:hidden"
						loading="lazy"
					></iframe>
				</div>
			{/if}
		</section>
	{/if}
</Page>
